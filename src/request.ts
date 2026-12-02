import { MahjongSoulSession } from "./session.js";
import type { JsonObject, RequestOptions, SessionOptions } from "./types.js";

export async function requestDuringSession<T = JsonObject>(
    apiName: string,
    payload: JsonObject = {},
    options: {
        session?: MahjongSoulSession;
        sessionOptions?: SessionOptions;
        requestOptions?: RequestOptions;
        close?: boolean;
    } = {},
): Promise<T> {
    const session =
        options.session ?? new MahjongSoulSession(options.sessionOptions!);
    const ownsSession = !options.session;
    if (ownsSession) await session.start();
    try {
        return await session.request<T>(
            apiName,
            payload,
            options.requestOptions,
        );
    } finally {
        if (ownsSession && options.close !== false) session.close();
    }
}
