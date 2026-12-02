import crypto from "node:crypto";
import WebSocket from "ws";
import { normalizeVersion } from "./client-version.js";
import { MajsoulWssClient } from "./client.js";
import { LobbyApi } from "./lobby.js";
import { RouteApi } from "./route.js";
import { FastTestApi } from "./fast-test.js";
import type { JsonObject, RequestOptions, SessionOptions } from "./types.js";
import type {
    LoginStartup,
    ResLogin,
    ResOauth2Auth,
    ResOauth2Check,
} from "./types.js";
const PREFIX = "WebGL_2022-";
export class MahjongSoulSession {
    readonly lq: {
        Lobby: LobbyApi;
        Route: RouteApi;
        FastTest: FastTestApi;
    };
    readonly client: MajsoulWssClient;
    readonly gatewayUrl: string;
    readonly routeId: string;
    readonly clientType: string;
    readonly oauthType: number;
    readonly contract: string;
    readonly randomKey: string;
    readonly userAgent: string;
    readonly heartbeatIntervalMs: number;
    token: string;
    uid: string;
    resourceVersion: string | null;
    clientVersion: string | null;
    majsoulAccessToken: string | null = null;
    enableOauth2Auth = true;
    noOperationCounter = 0;
    private heartbeatTimer: NodeJS.Timeout | null = null;
    constructor(options: SessionOptions) {
        if (!options.token?.trim())
            throw new Error("Mahjong Soul token is required.");
        if (!options.uid?.trim())
            throw new Error("Mahjong Soul OAuth uid is required.");
        if (!options.clientVersion?.trim() && !options.resourceVersion?.trim())
            throw new Error(
                "Mahjong Soul client version is required. Set clientVersion or resourceVersion.",
            );
        this.token = options.token.trim();
        this.uid = options.uid.trim();
        this.gatewayUrl =
            options.gatewayUrl ?? "wss://jpgs.mahjongsoul.com/gateway";
        this.routeId = options.routeId ?? "jp-1";
        this.clientType = options.clientType ?? "Web";
        this.oauthType = options.oauthType ?? 21;
        this.contract = options.contract ?? "";
        this.randomKey = options.randomKey ?? crypto.randomUUID();
        this.userAgent =
            options.userAgent ??
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";
        this.heartbeatIntervalMs = options.heartbeatIntervalMs ?? 15000;
        this.resourceVersion = normalizeVersion(
            options.resourceVersion ?? options.clientVersion,
        );
        this.clientVersion = this.resourceVersion
            ? `${PREFIX}${this.resourceVersion}`
            : null;
        this.client = options.client ?? new MajsoulWssClient(options);
        this.lq = {
            Lobby: new LobbyApi(this),
            Route: new RouteApi(this),
            FastTest: new FastTestApi(this),
        };
    }
    async connect() {
        await this.client.connect(this.gatewayUrl);
        return this;
    }
    async ensureClientVersion() {
        if (!this.resourceVersion)
            throw new Error("Mahjong Soul client version is not configured.");
        this.clientVersion = `${PREFIX}${this.resourceVersion}`;
        return this.clientVersion;
    }
    async start(): Promise<LoginStartup> {
        await this.ensureClientVersion();
        const result = await this.login();
        this.startKeepAlive();
        return result;
    }
    async login(): Promise<LoginStartup> {
        if (!this.client.ws || this.client.ws.readyState !== WebSocket.OPEN)
            await this.connect();
        const result = {} as LoginStartup;
        result.requestConnection = await this.lq.Route.requestConnection();
        result.oauth2Auth = (await this.lq.Lobby.oauth2Auth()) as ResOauth2Auth;
        this.majsoulAccessToken = result.oauth2Auth.access_token ?? null;
        if (!this.majsoulAccessToken)
            throw new Error("oauth2Auth did not return access_token.");
        result.oauth2Check =
            (await this.lq.Lobby.oauth2Check()) as ResOauth2Check;
        result.oauth2Login = (await this.lq.Lobby.oauth2Login()) as ResLogin;
        result.heartbeat = await this.lq.Route.heartbeat();
        result.loginBeat = await this.lq.Lobby.loginBeat();
        return result;
    }
    request<T = JsonObject>(
        apiName: string,
        payload: JsonObject = {},
        options: RequestOptions = {},
    ): Promise<T> {
        return this.client
            .sendRequest(apiName, payload, options)
            .then((result) => {
                const error =
                    result.error ??
                    ((result.payload as JsonObject | null)?.error as
                        JsonObject | undefined);
                if (error?.code !== undefined) {
                    const e = new Error(
                        `${apiName} failed with Mahjong Soul error ${error.code}`,
                    ) as Error & {
                        code?: unknown;
                        response?: unknown;
                        mahjongSoulError?: unknown;
                    };
                    e.code = error.code;
                    e.mahjongSoulError = error;
                    e.response = result;
                    throw e;
                }
                return result.payload as T;
            });
    }
    startKeepAlive() {
        this.stopKeepAlive();
        this.heartbeatTimer = setInterval(
            () => void this.lq.Route.heartbeat().catch(() => undefined),
            this.heartbeatIntervalMs,
        );
    }
    stopKeepAlive() {
        if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
    }
    close() {
        this.stopKeepAlive();
        this.client.close();
    }
}
