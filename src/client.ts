import fs from "node:fs";
import { fileURLToPath } from "node:url";
import protobuf from "protobufjs";
import WebSocket from "ws";
import {
  decodeApiMessage,
  encodeApiMessage,
  frameApiName,
  MSG_NOTIFY,
  MSG_REQUEST,
  MSG_RESPONSE,
  normalizeApiName,
} from "./protocol.js";
import type {
  ClientOptions,
  DecodedResponse,
  JsonObject,
  RequestOptions,
} from "./types.js";

const defaultProtoPath = fileURLToPath(
  new URL("../proto/liqi.proto", import.meta.url),
);
type Pending = {
  apiName: string;
  responseType: string | null;
  resolve: (value: DecodedResponse) => void;
  reject: (error: Error) => void;
  timer: NodeJS.Timeout;
};

export class MajsoulWssClient {
  readonly timeoutMs: number;
  ws: WebSocket | null = null;
  private root: protobuf.Root | null = null;
  private sequenceId = 0;
  private pending = new Map<number, Pending>();
  private methods = new Map<string, protobuf.Method | null>();
  onUnhandledMessage?: (message: unknown) => void;
  constructor(private readonly options: ClientOptions = {}) {
    this.timeoutMs = options.timeoutMs ?? 15000;
  }

  async loadProto(): Promise<protobuf.Root> {
    if (!this.root) {
      const root = new protobuf.Root();
      const paths = this.options.protoPath
        ? Array.isArray(this.options.protoPath)
          ? this.options.protoPath
          : [this.options.protoPath]
        : [defaultProtoPath];
      for (const file of paths)
        protobuf.parse(fs.readFileSync(file, "utf8"), root, {
          keepCase: true,
          alternateCommentMode: true,
        });
      root.resolveAll();
      this.root = root;
    }
    return this.root;
  }
  async connect(url: string): Promise<void> {
    await this.loadProto();
    this.ws = new WebSocket(url, {
      headers: {
        Origin: "https://game.mahjongsoul.com",
        "User-Agent": "Mozilla/5.0",
        ...this.options.headers,
      },
    });
    this.ws.on("message", (data) => this.handleMessage(data));
    this.ws.on("close", () => this.rejectAll(new Error("websocket closed.")));
    this.ws.on("error", (error) => this.rejectAll(error));
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("websocket connection timed out.")),
        this.timeoutMs,
      );
      this.ws!.once("open", () => {
        clearTimeout(timer);
        resolve();
      });
      this.ws!.once("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
    });
  }
  close(): void {
    this.rejectAll(new Error("websocket closed."));
    this.ws?.close();
    this.ws = null;
  }
  lookupType(name: string | null): protobuf.Type | null {
    if (!name || !this.root) return null;
    return this.root.lookupType(
      name.replace(/^\./, "").includes(".")
        ? name.replace(/^\./, "")
        : `lq.${name}`,
    );
  }
  encodePayload(typeName: string | null, payload: JsonObject = {}): Buffer {
    if (!typeName) return Buffer.alloc(0);
    const type = this.lookupType(typeName);
    if (!type) throw new Error(`protobuf type not found: ${typeName}`);
    const error = type.verify(payload);
    if (error) throw new Error(`${typeName} payload is invalid: ${error}`);
    return Buffer.from(type.encode(type.create(payload)).finish());
  }
  decodePayload<T = JsonObject>(
    typeName: string | null,
    payload: Uint8Array,
  ): T | null {
    if (!typeName || !payload.length) return null;
    const type = this.lookupType(typeName);
    if (!type) throw new Error(`protobuf type not found: ${typeName}`);
    return type.toObject(type.decode(payload), {
      longs: Number,
      enums: String,
      bytes: Buffer,
      defaults: true,
      arrays: true,
      objects: true,
    }) as T;
  }

  private encodeRpcRequest(apiName: string, payload: Uint8Array): Buffer {
    return Buffer.from(
      protobuf.Writer.create()
        .uint32(0x0a)
        .string(frameApiName(apiName))
        .uint32(0x12)
        .bytes(payload)
        .finish(),
    );
  }

  private decodeRpcResponse(payload: Uint8Array): JsonObject {
    const reader = protobuf.Reader.create(payload);
    const response: JsonObject = {};

    while (reader.pos < reader.len) {
      const tag = reader.uint32();
      const fieldNumber = tag >>> 3;
      const wireType = tag & 7;

      if (fieldNumber === 1 && wireType === 2) {
        response.error = this.decodePayload("Error", reader.bytes());
      } else if (fieldNumber === 2 && wireType === 2) {
        response.data = Buffer.from(reader.bytes());
      } else {
        reader.skipType(wireType);
      }
    }

    return response;
  }

  private resolveMethod(apiName: string): protobuf.Method | null {
    const normalized = normalizeApiName(apiName);
    if (this.methods.has(normalized)) return this.methods.get(normalized)!;
    const parts = normalized.split("."),
      methodName = parts.pop()!;
    let method: protobuf.Method | null = null;
    try {
      method =
        this.root?.lookupService(parts.join(".")).methods[methodName] ?? null;
    } catch {
      /* unknown API is allowed for raw payloads */
    }
    this.methods.set(normalized, method);
    return method;
  }
  sendNotify(
    apiName: string,
    payload: JsonObject = {},
    options: RequestOptions = {},
  ): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN)
      throw new Error("websocket is not open.");
    const method = this.resolveMethod(apiName);
    const bytes = options.payloadBytes
      ? Buffer.from(options.payloadBytes)
      : this.encodePayload(
          options.requestType ?? method?.requestType ?? null,
          payload,
        );
    this.ws.send(encodeApiMessage(MSG_NOTIFY, 0, apiName, bytes));
  }
  sendRequest(
    apiName: string,
    payload: JsonObject = {},
    options: RequestOptions = {},
  ): Promise<DecodedResponse> {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN)
      throw new Error("websocket is not open.");
    const method = this.resolveMethod(apiName);
    const requestType = options.requestType ?? method?.requestType ?? null,
      responseType = options.responseType ?? method?.responseType ?? null;
    const id = (this.sequenceId = (this.sequenceId + 1) & 0xffff || 1);
    const raw = options.payloadBytes
      ? Buffer.from(options.payloadBytes)
      : this.encodePayload(requestType, payload);
    const body =
      options.wrapRpcRequest === false
        ? raw
        : this.encodeRpcRequest(apiName, raw);
    const message = encodeApiMessage(MSG_REQUEST, id, apiName, body);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`${apiName} timed out.`));
      }, options.timeoutMs ?? this.timeoutMs);
      this.pending.set(id, {
        apiName: normalizeApiName(apiName),
        responseType,
        resolve,
        reject,
        timer,
      });
      this.ws!.send(message, (error) => {
        if (error) {
          clearTimeout(timer);
          this.pending.delete(id);
          reject(error);
        }
      });
    });
  }
  private handleMessage(data: WebSocket.RawData): void {
    try {
      const decoded = decodeApiMessage(data as Buffer);
      if (decoded.messageType !== MSG_RESPONSE)
        return this.onUnhandledMessage?.(decoded);
      const item = this.pending.get(decoded.sequenceId);
      if (!item) return this.onUnhandledMessage?.(decoded);
      clearTimeout(item.timer);
      this.pending.delete(decoded.sequenceId);
      const rpc = this.decodeRpcResponse(decoded.payload);
      const responseBytes = Buffer.from(
        (rpc?.data as Uint8Array | undefined) ?? [],
      );
      item.resolve({
        apiName: decoded.apiName ?? item.apiName,
        sequenceId: decoded.sequenceId,
        error: (rpc?.error as JsonObject) ?? null,
        payload: this.decodePayload(item.responseType, responseBytes),
        payloadBytes: responseBytes,
        rpcResponse: rpc,
        rpcResponseBytes: decoded.payload,
        raw: decoded.raw,
      });
    } catch (error) {
      this.onUnhandledMessage?.({
        error,
        raw: Buffer.from(data as Buffer),
      });
    }
  }
  private rejectAll(error: Error): void {
    for (const [id, item] of this.pending) {
      clearTimeout(item.timer);
      item.reject(error);
      this.pending.delete(id);
    }
  }
}
