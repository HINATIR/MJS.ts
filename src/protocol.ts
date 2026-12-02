import protobuf from "protobufjs";

export const MSG_NOTIFY = 0x01;
export const MSG_REQUEST = 0x02;
export const MSG_RESPONSE = 0x03;

export function normalizeApiName(name: string): string {
    if (typeof name !== "string" || !name)
        throw new Error("api name is required.");
    return name.startsWith(".") ? name.slice(1) : name;
}

export function frameApiName(name: string): string {
    return `.${normalizeApiName(name)}`;
}

export function encodeApiMessage(
    type: number,
    sequenceId: number,
    apiName: string,
    payload: Uint8Array,
): Buffer {
    const name = Buffer.from(frameApiName(apiName), "utf8");
    const length = protobuf.Writer.create().uint32(name.length).finish();
    const result = Buffer.alloc(
        4 + length.length + name.length + payload.length,
    );
    result[0] = type;
    result.writeUInt16LE(sequenceId, 1);
    result[3] = 0x0a;
    Buffer.from(length).copy(result, 4);
    name.copy(result, 4 + length.length);
    Buffer.from(payload).copy(result, 4 + length.length + name.length);
    return result;
}

export interface DecodedMessage {
    messageType: number;
    sequenceId: number;
    apiName: string | null;
    payload: Buffer;
    raw: Buffer;
}

export function decodeApiMessage(input: Uint8Array): DecodedMessage {
    const data = Buffer.from(input);
    if (data.length < 5) throw new Error("websocket message is too short.");
    const messageType = data[0],
        sequenceId = data.readUInt16LE(1);
    if (data[3] !== 0x0a)
        return {
            messageType,
            sequenceId,
            apiName: null,
            payload: data.subarray(3),
            raw: data,
        };
    const reader = protobuf.Reader.create(data.subarray(4));
    const length = reader.uint32();
    const start = 4 + reader.pos,
        end = start + length;
    if (data.length < end)
        throw new Error("websocket message api name is truncated.");
    return {
        messageType,
        sequenceId,
        apiName: data.subarray(start, end).toString("utf8"),
        payload: data.subarray(end),
        raw: data,
    };
}
