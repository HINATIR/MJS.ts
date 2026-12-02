import type { JsonObject } from "./types.js";
import type * as Types from "./types.js";
import type { MahjongSoulSession } from "./session.js";

export class FastTestApi {
  constructor(private readonly session: MahjongSoulSession) {}
  authGame(payload: Types.ReqAuthGame = {}): Promise<Types.ResAuthGame> {
    return this.session.request(
      "lq.FastTest.authGame",
      payload as JsonObject,
    ) as Promise<Types.ResAuthGame>;
  }

  authObserve(payload: Types.ReqAuthObserve = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.authObserve",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  broadcastInGame(
    payload: Types.ReqBroadcastInGame = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.broadcastInGame",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  checkNetworkDelay(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.checkNetworkDelay",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  clearLeaving(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.clearLeaving",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  confirmNewRound(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.confirmNewRound",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  enterGame(payload: Types.ReqCommon = {}): Promise<Types.ResEnterGame> {
    return this.session.request(
      "lq.FastTest.enterGame",
      payload as JsonObject,
    ) as Promise<Types.ResEnterGame>;
  }

  fetchGamePlayerState(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResGamePlayerState> {
    return this.session.request(
      "lq.FastTest.fetchGamePlayerState",
      payload as JsonObject,
    ) as Promise<Types.ResGamePlayerState>;
  }

  finishSyncGame(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.finishSyncGame",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  inputChiPengGang(
    payload: Types.ReqChiPengGang = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.inputChiPengGang",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  inputGameGMCommand(
    payload: Types.ReqGMCommandInGaming = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.inputGameGMCommand",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  inputOperation(
    payload: Types.ReqSelfOperation = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.inputOperation",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  startObserve(payload: Types.ReqCommon = {}): Promise<Types.ResStartObserve> {
    return this.session.request(
      "lq.FastTest.startObserve",
      payload as JsonObject,
    ) as Promise<Types.ResStartObserve>;
  }

  stopObserve(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.stopObserve",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  syncGame(payload: Types.ReqSyncGame = {}): Promise<Types.ResSyncGame> {
    return this.session.request(
      "lq.FastTest.syncGame",
      payload as JsonObject,
    ) as Promise<Types.ResSyncGame>;
  }

  terminateGame(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.FastTest.terminateGame",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  voteGameEnd(
    payload: Types.ReqVoteGameEnd = {},
  ): Promise<Types.ResGameEndVote> {
    return this.session.request(
      "lq.FastTest.voteGameEnd",
      payload as JsonObject,
    ) as Promise<Types.ResGameEndVote>;
  }
}
