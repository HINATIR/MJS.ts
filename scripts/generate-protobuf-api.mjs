import fs from "node:fs";
import path from "node:path";
import protobuf from "protobufjs";

const rootDir = process.cwd();
const protoPath = path.join(rootDir, "proto", "liqi.proto");
const generatedTypesPath = path.join(rootDir, "src", "types.ts");

const parsed = protobuf.parse(fs.readFileSync(protoPath, "utf8"), new protobuf.Root(), {
    keepCase: true,
    alternateCommentMode: true,
});
const root = parsed.root;
root.resolveAll();

const types = [];
const enums = [];
const services = [];

function walk(namespace, prefix = "") {
    for (const item of namespace.nestedArray ?? []) {
        const fullName = item.fullName.replace(/^\./, "");
        if (item instanceof protobuf.Type) {
            types.push(item);
            walk(item, fullName);
        } else if (item instanceof protobuf.Enum) {
            enums.push(item);
        } else if (item instanceof protobuf.Service) {
            services.push(item);
        } else if (item.nestedArray) {
            walk(item, fullName);
        }
    }
}

walk(root);

const shortName = (name) => name.replace(/^\./, "").split(".").at(-1);
const usedNames = new Map();
const typeNames = new Map();

for (const item of [...enums, ...types]) {
    const base = shortName(item.fullName);
    const count = usedNames.get(base) ?? 0;
    usedNames.set(base, count + 1);
    const name = count === 0 ? base : `${item.fullName.replace(/^\./, "").replaceAll(".", "_")}`;
    typeNames.set(item.fullName.replace(/^\./, ""), name);
}

function tsType(field) {
    if (field.map) {
        return `Record<string, ${resolvedType(field.resolvedType)}>`;
    }
    const type = resolvedType(field.resolvedType ?? field.type);
    return field.repeated ? `${type}[]` : type;
}

function resolvedType(type) {
    if (!type) return "unknown";
    const scalar = {
        double: "number", float: "number",
        int32: "number", uint32: "number", sint32: "number",
        fixed32: "number", sfixed32: "number",
        int64: "number", uint64: "number", sint64: "number",
        fixed64: "number", sfixed64: "number",
        bool: "boolean", string: "string", bytes: "Buffer",
    }[type];
    if (scalar) return scalar;
    return typeNames.get(String(type).replace(/^\./, "")) ?? shortName(String(type));
}

function quote(value) {
    return JSON.stringify(value);
}

const typeLines = [
    "/* eslint-disable */",
    "// このファイルは scripts/generate-protobuf-api.mjs から自動生成されます。",
    "// 直接編集せず、npm run generate を実行してください。",
    "",
    "export type JsonObject = Record<string, unknown>;",
    "",
    "export interface ClientOptions {",
    "    protoPath?: string | string[];",
    "    timeoutMs?: number;",
    "    headers?: Record<string, string>;",
    "}",
    "",
    "export interface RequestOptions {",
    "    requestType?: string | null;",
    "    responseType?: string | null;",
    "    payloadBytes?: Uint8Array;",
    "    wrapRpcRequest?: boolean;",
    "    timeoutMs?: number;",
    "}",
    "",
    "export interface DecodedResponse<T = JsonObject> {",
    "    apiName: string;",
    "    sequenceId: number;",
    "    error: JsonObject | null;",
    "    payload: T | null;",
    "    payloadBytes: Buffer;",
    "    rpcResponse: JsonObject | null;",
    "    rpcResponseBytes: Buffer;",
    "    raw: Buffer;",
    "}",
    "",
    "export interface SessionOptions extends ClientOptions {",
    "    token: string;",
    "    uid: string;",
    "    gatewayUrl?: string;",
    "    routeId?: string;",
    "    clientType?: string;",
    "    clientVersionUrl?: string;",
    "    resourceVersion?: string;",
    "    clientVersion?: string;",
    "    oauthType?: number;",
    "    heartbeatIntervalMs?: number;",
    "    contract?: string;",
    "    randomKey?: string;",
    "    userAgent?: string;",
    '    client?: import("./client.js").MajsoulWssClient;',
    "}",
    "",
];

for (const item of enums) {
    const name = typeNames.get(item.fullName.replace(/^\./, ""));
    typeLines.push(`export enum ${name} {`);
    for (const [key, value] of Object.entries(item.values)) {
        typeLines.push(`    ${key} = ${value},`);
    }
    typeLines.push("}", "");
}

for (const item of types) {
    const name = typeNames.get(item.fullName.replace(/^\./, ""));
    typeLines.push(`export interface ${name} {`);
    for (const field of item.fieldsArray) {
        const fieldName = /^[A-Za-z_$][\w$]*$/.test(field.name)
            ? field.name
            : JSON.stringify(field.name);
        typeLines.push(`    ${fieldName}?: ${tsType(field)};`);
    }
    typeLines.push("}", "");
}

typeLines.push(
    "export interface LoginStartup {",
    "    requestConnection: ResRequestConnection | null;",
    "    oauth2Auth: ResOauth2Auth;",
    "    oauth2Check: ResOauth2Check;",
    "    oauth2Login: ResLogin;",
    "    heartbeat: ResCommon | null;",
    "    loginBeat: ResCommon | null;",
    "}",
    "",
);

fs.writeFileSync(generatedTypesPath, `${typeLines.join("\n")}\n`);

const excluded = {
    Lobby: new Set([
        "oauth2Auth", "oauth2Check", "oauth2Login", "loginBeat",
        "fetchAccountInfo", "fetchAccountInfoExtra", "fetchGameRecord",
        "fetchGameRecordsDetail", "readGameRecord",
    ]),
    Route: new Set(["requestConnection", "heartbeat"]),
};

for (const service of services) {
    const serviceName = shortName(service.fullName);
    const className = `${serviceName}MethodsApi`;
    const apiLines = [
        "/* eslint-disable */",
        "// このファイルは scripts/generate-protobuf-api.mjs から自動生成されます。",
        'import type { JsonObject } from "./types.js";',
        'import type * as Types from "./types.js";',
        "",
        "type ApiRequest = (apiName: string, payload: JsonObject) => Promise<unknown>;",
        "",
    ];
    apiLines.push(`export class ${className} {`);
    apiLines.push("    constructor(private readonly sendRequest: ApiRequest) {}", "");
    for (const [methodName, method] of Object.entries(service.methods)) {
        if (excluded[serviceName]?.has(methodName)) continue;
        const requestName = typeNames.get(method.resolvedRequestType.fullName.replace(/^\./, "")) ?? shortName(method.requestType);
        const responseName = typeNames.get(method.resolvedResponseType.fullName.replace(/^\./, "")) ?? shortName(method.responseType);
        apiLines.push(
            `    ${methodName}(payload: Types.${requestName} = {}): Promise<Types.${responseName}> {`,
            `        return this.sendRequest(${quote(`lq.${serviceName}.${methodName}`)}, payload as JsonObject) as Promise<Types.${responseName}>;`,
            "    }",
            "",
        );
    }
    apiLines.push("}", "");
    const outputPath = path.join(
        rootDir,
        "src",
        `generated-${serviceName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replace(/^-/, "")}-api.ts`,
    );
    fs.writeFileSync(outputPath, `${apiLines.join("\n")}\n`);
}
console.log(`Generated ${types.length} messages, ${enums.length} enums, ${services.length} services.`);
