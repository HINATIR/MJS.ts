import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const source = (name) => fs.readFileSync(path.join(root, "src", name), "utf8");

function methodsFrom(file, className) {
    const text = source(file);
    const start = text.indexOf(`export class ${className}`);
    const open = text.indexOf("{", start);
    const body = text.slice(open + 1, text.lastIndexOf("}"));
    return body.replace(/\s*constructor\(private readonly sendRequest: ApiRequest\) \{\}\s*/, "");
}

const lobbyMethods = methodsFrom("generated-lobby-api.ts", "LobbyMethodsApi")
    .replaceAll("this.sendRequest", "this.session.request");
const fastTestMethods = methodsFrom("generated-fast-test-api.ts", "FastTestMethodsApi")
    .replaceAll("this.sendRequest", "this.session.request");

const lobbyCustom = `
    oauth2Auth(options: { force?: boolean; uid?: string } = {}) {
        if (!this.session.enableOauth2Auth && !options.force) {
            return {
                skipped: true,
                reason: "oauth2Auth is disabled for access-token login.",
            };
        }
        return this.session.request<Types.ResOauth2Auth>("lq.Lobby.oauth2Auth", {
            type: this.session.oauthType,
            code: this.session.token,
            uid: options.uid ?? this.session.uid,
            client_version_string: this.session.clientVersion,
        });
    }

    oauth2Check() {
        return this.session.request<Types.ResOauth2Check>("lq.Lobby.oauth2Check", {
            type: this.session.oauthType,
            access_token: this.session.majsoulAccessToken ?? this.session.token,
        });
    }

    oauth2Login() {
        return this.session.request<Types.ResLogin>("lq.Lobby.oauth2Login", {
            type: this.session.oauthType,
            access_token: this.session.majsoulAccessToken ?? this.session.token,
            reconnect: false,
            device: {
                platform: "pc",
                hardware: "pc",
                os: "windows",
                os_version: "win10",
                is_browser: true,
                software: "Firefox",
                sale_platform: "web",
                screen_width: 2048,
                screen_height: 362,
                user_agent: this.session.userAgent,
            },
            random_key: this.session.randomKey,
            client_version: {
                resource: this.session.resourceVersion + ".w",
                package: "4.0.12",
            },
            currency_platforms: [1, 3, 5, 9, 12],
            client_version_string: this.session.clientVersion,
            tag: "jp",
        } as JsonObject);
    }

    loginBeat() {
        return this.session.request<Types.ResCommon>("lq.Lobby.loginBeat", {
            contract: this.session.contract,
        });
    }

    fetchAccountInfo(accountId: string | number): Promise<Types.ResAccountInfo> {
        return this.session.request("lq.Lobby.fetchAccountInfo", {
            account_id: Number(accountId),
        });
    }

    fetchAccountInfoExtra(
        accountId: string | number,
        playerCountType: number,
        gameCategory: number,
    ) {
        return this.session.request<Types.ResFetchAccountInfoExtra>(
            "lq.Lobby.fetchAccountInfoExtra",
            {
                account_id: Number(accountId),
                category: playerCountType,
                type: gameCategory,
            },
        );
    }

    fetchGameRecord(matchUUID: string): Promise<Types.ResGameRecord> {
        return this.session.request("lq.Lobby.fetchGameRecord", {
            game_uuid: String(matchUUID),
            client_version_string: this.session.clientVersion,
        });
    }

    fetchGameRecordsDetail(
        matchUUID: string | string[],
    ): Promise<Types.ResGameRecordsDetail> {
        return this.session.request("lq.Lobby.fetchGameRecordsDetail", {
            uuid_list: (Array.isArray(matchUUID) ? matchUUID : [matchUUID]).map(
                String,
            ),
        });
    }

    readGameRecord(matchUUID: string): Promise<Types.ResCommon> {
        return this.session.request<Types.ResCommon>("lq.Lobby.readGameRecord", {
            game_uuid: String(matchUUID),
            client_version_string: this.session.clientVersion,
        });
    }
`;

fs.writeFileSync(
    path.join(root, "src", "lobby.ts"),
    `import type { JsonObject } from "./types.js";
import type * as Types from "./types.js";
import type { MahjongSoulSession } from "./session.js";

export const PlayerCount = Object.freeze({
    YONMA: 1,
    SANMA: 2,
});

export const GameCategory = Object.freeze({
    RANKED: 1,
    FRIEND: 2,
    OTHER: 3,
});

export class LobbyApi {
    constructor(private readonly session: MahjongSoulSession) {}
${lobbyMethods}
${lobbyCustom}
}
`,
);

const routeMethods = methodsFrom("generated-route-api.ts", "RouteMethodsApi")
    .replaceAll("this.sendRequest", "this.session.request");
fs.writeFileSync(
    path.join(root, "src", "route.ts"),
    `import protobuf from "protobufjs";
import type { JsonObject } from "./types.js";
import type * as Types from "./types.js";
import type { MahjongSoulSession } from "./session.js";

export class RouteApi {
    constructor(private readonly session: MahjongSoulSession) {}

    requestConnection() {
        const payload = this.session.client.encodePayload(
            "ReqRequestConnection",
            {
                type: 1,
                route_id: this.session.routeId,
                timestamp: Math.floor(Date.now() / 1000),
                platform: this.session.clientType,
            },
        );
        return this.session.request("lq.Route.requestConnection", {}, {
            requestType: null,
            responseType: "ResRequestConnection",
            payloadBytes: payload,
            timeoutMs: 5000,
        });
    }

    heartbeat() {
        const n = ++this.session.noOperationCounter;
        return this.session.request("lq.Route.heartbeat", {
            delay: 0,
            no_operation_counter: n,
            platform: 11,
        });
    }
${routeMethods}
}
`,
);

fs.writeFileSync(
    path.join(root, "src", "fast-test.ts"),
    `import type { JsonObject } from "./types.js";
import type * as Types from "./types.js";
import type { MahjongSoulSession } from "./session.js";

export class FastTestApi {
    constructor(private readonly session: MahjongSoulSession) {}
${fastTestMethods}
}
`,
);

for (const name of [
    "generated-lobby-api.ts",
    "generated-route-api.ts",
    "generated-fast-test-api.ts",
]) {
    fs.rmSync(path.join(root, "src", name), { force: true });
}
