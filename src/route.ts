import protobuf from "protobufjs";
import type { JsonObject } from "./types.js";
import type * as Types from "./types.js";
import type { MahjongSoulSession } from "./session.js";

export class RouteApi {
  constructor(private readonly session: MahjongSoulSession) {}

  requestConnection() {
    const payload = this.session.client.encodePayload("ReqRequestConnection", {
      type: 1,
      route_id: this.session.routeId,
      timestamp: Math.floor(Date.now() / 1000),
      platform: this.session.clientType,
    });
    return this.session.request(
      "lq.Route.requestConnection",
      {},
      {
        requestType: null,
        responseType: "ResRequestConnection",
        payloadBytes: payload,
        timeoutMs: 5000,
      },
    );
  }

  heartbeat() {
    const n = ++this.session.noOperationCounter;
    return this.session.request("lq.Route.heartbeat", {
      delay: 0,
      no_operation_counter: n,
      platform: 11,
    });
  }
  requestRouteChange(
    payload: Types.ReqRequestRouteChange = {},
  ): Promise<Types.ResRequestRouteChange> {
    return this.session.request(
      "lq.Route.requestRouteChange",
      payload as JsonObject,
    ) as Promise<Types.ResRequestRouteChange>;
  }
}
