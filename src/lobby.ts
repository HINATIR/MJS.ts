import type { JsonObject } from "./types.js";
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
  addCollectedGameRecord(
    payload: Types.ReqAddCollectedGameRecord = {},
  ): Promise<Types.ResAddCollectedGameRecord> {
    return this.session.request(
      "lq.Lobby.addCollectedGameRecord",
      payload as JsonObject,
    ) as Promise<Types.ResAddCollectedGameRecord>;
  }

  addFinishedEnding(
    payload: Types.ReqFinishedEnding = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.addFinishedEnding",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  addRoomRobot(payload: Types.ReqAddRoomRobot = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.addRoomRobot",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  amuletActivityFetchBrief(
    payload: Types.ReqAmuletActivityFetchBrief = {},
  ): Promise<Types.ResAmuletActivityFetchBrief> {
    return this.session.request(
      "lq.Lobby.amuletActivityFetchBrief",
      payload as JsonObject,
    ) as Promise<Types.ResAmuletActivityFetchBrief>;
  }

  amuletActivityGameOperate(
    payload: Types.ReqAmuletActivityGameOperate = {},
  ): Promise<Types.ResAmuletEventResponse> {
    return this.session.request(
      "lq.Lobby.amuletActivityGameOperate",
      payload as JsonObject,
    ) as Promise<Types.ResAmuletEventResponse>;
  }

  amuletActivityGiveup(
    payload: Types.ReqAmuletActivityGiveup = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.amuletActivityGiveup",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  amuletActivityMaintainInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResAmuletActivityMaintainInfo> {
    return this.session.request(
      "lq.Lobby.amuletActivityMaintainInfo",
      payload as JsonObject,
    ) as Promise<Types.ResAmuletActivityMaintainInfo>;
  }

  amuletActivityOperate(
    payload: Types.ReqAmuletActivityOperate = {},
  ): Promise<Types.ResAmuletEventResponse> {
    return this.session.request(
      "lq.Lobby.amuletActivityOperate",
      payload as JsonObject,
    ) as Promise<Types.ResAmuletEventResponse>;
  }

  amuletActivitySelectBookEffect(
    payload: Types.ReqAmuletActivitySelectBookEffect = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.amuletActivitySelectBookEffect",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  amuletActivitySetSkillLevel(
    payload: Types.ReqAmuletActivitySetSkillLevel = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.amuletActivitySetSkillLevel",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  amuletActivityStartGame(
    payload: Types.ReqAmuletActivityStartGame = {},
  ): Promise<Types.ResAmuletEventResponse> {
    return this.session.request(
      "lq.Lobby.amuletActivityStartGame",
      payload as JsonObject,
    ) as Promise<Types.ResAmuletEventResponse>;
  }

  applyFriend(payload: Types.ReqApplyFriend = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.applyFriend",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  bindAccount(payload: Types.ReqBindAccount = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.bindAccount",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  bindEmail(payload: Types.ReqBindEmail = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.bindEmail",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  bindOauth2(payload: Types.ReqBindOauth2 = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.bindOauth2",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  bindPhoneNumber(
    payload: Types.ReqBindPhoneNumber = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.bindPhoneNumber",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  bingoActivityReceiveReward(
    payload: Types.ReqBingoActivityReceiveReward = {},
  ): Promise<Types.ResBingoActivityReceiveReward> {
    return this.session.request(
      "lq.Lobby.bingoActivityReceiveReward",
      payload as JsonObject,
    ) as Promise<Types.ResBingoActivityReceiveReward>;
  }

  buyArenaTicket(
    payload: Types.ReqBuyArenaTicket = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.buyArenaTicket",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  buyFestivalProposal(
    payload: Types.ReqBuyFestivalProposal = {},
  ): Promise<Types.ResBuyFestivalProposal> {
    return this.session.request(
      "lq.Lobby.buyFestivalProposal",
      payload as JsonObject,
    ) as Promise<Types.ResBuyFestivalProposal>;
  }

  buyFromChestShop(
    payload: Types.ReqBuyFromChestShop = {},
  ): Promise<Types.ResBuyFromChestShop> {
    return this.session.request(
      "lq.Lobby.buyFromChestShop",
      payload as JsonObject,
    ) as Promise<Types.ResBuyFromChestShop>;
  }

  buyFromShop(
    payload: Types.ReqBuyFromShop = {},
  ): Promise<Types.ResBuyFromShop> {
    return this.session.request(
      "lq.Lobby.buyFromShop",
      payload as JsonObject,
    ) as Promise<Types.ResBuyFromShop>;
  }

  buyFromZHP(payload: Types.ReqBuyFromZHP = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.buyFromZHP",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  buyInABMatch(payload: Types.ReqBuyInABMatch = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.buyInABMatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  buyShiLian(payload: Types.ReqBuyShiLian = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.buyShiLian",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  cancelDeleteAccount(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.cancelDeleteAccount",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  cancelGooglePlayOrder(
    payload: Types.ReqCancelGooglePlayOrder = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.cancelGooglePlayOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  cancelMatch(
    payload: Types.ReqCancelMatchQueue = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.cancelMatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  cancelQueue(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.cancelQueue",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  cancelUnifiedMatch(
    payload: Types.ReqCancelUnifiedMatch = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.cancelUnifiedMatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  changeAvatar(payload: Types.ReqChangeAvatar = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.changeAvatar",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  changeCharacterSkin(
    payload: Types.ReqChangeCharacterSkin = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.changeCharacterSkin",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  changeCharacterView(
    payload: Types.ReqChangeCharacterView = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.changeCharacterView",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  changeCollectedGameRecordRemarks(
    payload: Types.ReqChangeCollectedGameRecordRemarks = {},
  ): Promise<Types.ResChangeCollectedGameRecordRemarks> {
    return this.session.request(
      "lq.Lobby.changeCollectedGameRecordRemarks",
      payload as JsonObject,
    ) as Promise<Types.ResChangeCollectedGameRecordRemarks>;
  }

  changeCommonView(
    payload: Types.ReqChangeCommonView = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.changeCommonView",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  changeMainCharacter(
    payload: Types.ReqChangeMainCharacter = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.changeMainCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  checkPrivacy(payload: Types.ReqCheckPrivacy = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.checkPrivacy",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  clientMessage(
    payload: Types.ReqClientMessage = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.clientMessage",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  combiningRecycleCraft(
    payload: Types.ReqCombiningRecycleCraft = {},
  ): Promise<Types.ResCombiningRecycleCraft> {
    return this.session.request(
      "lq.Lobby.combiningRecycleCraft",
      payload as JsonObject,
    ) as Promise<Types.ResCombiningRecycleCraft>;
  }

  completeActivityFlipTask(
    payload: Types.ReqCompleteActivityTask = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completeActivityFlipTask",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completeActivityFlipTaskBatch(
    payload: Types.ReqCompleteActivityFlipTaskBatch = {},
  ): Promise<Types.ResCompleteActivityFlipTaskBatch> {
    return this.session.request(
      "lq.Lobby.completeActivityFlipTaskBatch",
      payload as JsonObject,
    ) as Promise<Types.ResCompleteActivityFlipTaskBatch>;
  }

  completeActivityTask(
    payload: Types.ReqCompleteActivityTask = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completeActivityTask",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completeActivityTaskBatch(
    payload: Types.ReqCompleteActivityTaskBatch = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completeActivityTaskBatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completePeriodActivityTask(
    payload: Types.ReqCompleteActivityTask = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completePeriodActivityTask",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completePeriodActivityTaskBatch(
    payload: Types.ReqCompletePeriodActivityTaskBatch = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completePeriodActivityTaskBatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completeRandomActivityTask(
    payload: Types.ReqCompleteActivityTask = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completeRandomActivityTask",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completeRandomActivityTaskBatch(
    payload: Types.ReqCompleteActivityTaskBatch = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.completeRandomActivityTaskBatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  completeSegmentTaskReward(
    payload: Types.ReqCompleteSegmentTaskReward = {},
  ): Promise<Types.ResCompleteSegmentTaskReward> {
    return this.session.request(
      "lq.Lobby.completeSegmentTaskReward",
      payload as JsonObject,
    ) as Promise<Types.ResCompleteSegmentTaskReward>;
  }

  completeVillageTask(
    payload: Types.ReqCompleteVillageTask = {},
  ): Promise<Types.ResCompleteVillageTask> {
    return this.session.request(
      "lq.Lobby.completeVillageTask",
      payload as JsonObject,
    ) as Promise<Types.ResCompleteVillageTask>;
  }

  composeShard(payload: Types.ReqComposeShard = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.composeShard",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  createAlipayAppOrder(
    payload: Types.ReqCreateAlipayAppOrder = {},
  ): Promise<Types.ResCreateAlipayAppOrder> {
    return this.session.request(
      "lq.Lobby.createAlipayAppOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateAlipayAppOrder>;
  }

  createAlipayOrder(
    payload: Types.ReqCreateAlipayOrder = {},
  ): Promise<Types.ResCreateAlipayOrder> {
    return this.session.request(
      "lq.Lobby.createAlipayOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateAlipayOrder>;
  }

  createAlipayScanOrder(
    payload: Types.ReqCreateAlipayScanOrder = {},
  ): Promise<Types.ResCreateAlipayScanOrder> {
    return this.session.request(
      "lq.Lobby.createAlipayScanOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateAlipayScanOrder>;
  }

  createBillingOrder(
    payload: Types.ReqCreateBillingOrder = {},
  ): Promise<Types.ResCreateBillingOrder> {
    return this.session.request(
      "lq.Lobby.createBillingOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateBillingOrder>;
  }

  createCustomizedContest(
    payload: Types.ReqCreateCustomizedContest = {},
  ): Promise<Types.ResCreateCustomizedContest> {
    return this.session.request(
      "lq.Lobby.createCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCreateCustomizedContest>;
  }

  createDMMOrder(
    payload: Types.ReqCreateDMMOrder = {},
  ): Promise<Types.ResCreateDmmOrder> {
    return this.session.request(
      "lq.Lobby.createDMMOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateDmmOrder>;
  }

  createENAlipayOrder(
    payload: Types.ReqCreateENAlipayOrder = {},
  ): Promise<Types.ResCreateENAlipayOrder> {
    return this.session.request(
      "lq.Lobby.createENAlipayOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateENAlipayOrder>;
  }

  createENJCBOrder(
    payload: Types.ReqCreateENJCBOrder = {},
  ): Promise<Types.ResCreateENJCBOrder> {
    return this.session.request(
      "lq.Lobby.createENJCBOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateENJCBOrder>;
  }

  createENMasterCardOrder(
    payload: Types.ReqCreateENMasterCardOrder = {},
  ): Promise<Types.ResCreateENMasterCardOrder> {
    return this.session.request(
      "lq.Lobby.createENMasterCardOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateENMasterCardOrder>;
  }

  createENPaypalOrder(
    payload: Types.ReqCreateENPaypalOrder = {},
  ): Promise<Types.ResCreateENPaypalOrder> {
    return this.session.request(
      "lq.Lobby.createENPaypalOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateENPaypalOrder>;
  }

  createENVisaOrder(
    payload: Types.ReqCreateENVisaOrder = {},
  ): Promise<Types.ResCreateENVisaOrder> {
    return this.session.request(
      "lq.Lobby.createENVisaOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateENVisaOrder>;
  }

  createEmailVerifyCode(
    payload: Types.ReqCreateEmailVerifyCode = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.createEmailVerifyCode",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  createGameObserveAuth(
    payload: Types.ReqCreateGameObserveAuth = {},
  ): Promise<Types.ResCreateGameObserveAuth> {
    return this.session.request(
      "lq.Lobby.createGameObserveAuth",
      payload as JsonObject,
    ) as Promise<Types.ResCreateGameObserveAuth>;
  }

  createGamePlan(
    payload: Types.ReqCreateGamePlan = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.createGamePlan",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  createIAPOrder(
    payload: Types.ReqCreateIAPOrder = {},
  ): Promise<Types.ResCreateIAPOrder> {
    return this.session.request(
      "lq.Lobby.createIAPOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateIAPOrder>;
  }

  createJPAuOrder(
    payload: Types.ReqCreateJPAuOrder = {},
  ): Promise<Types.ResCreateJPAuOrder> {
    return this.session.request(
      "lq.Lobby.createJPAuOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPAuOrder>;
  }

  createJPCreditCardOrder(
    payload: Types.ReqCreateJPCreditCardOrder = {},
  ): Promise<Types.ResCreateJPCreditCardOrder> {
    return this.session.request(
      "lq.Lobby.createJPCreditCardOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPCreditCardOrder>;
  }

  createJPDocomoOrder(
    payload: Types.ReqCreateJPDocomoOrder = {},
  ): Promise<Types.ResCreateJPDocomoOrder> {
    return this.session.request(
      "lq.Lobby.createJPDocomoOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPDocomoOrder>;
  }

  createJPGMOOrder(
    payload: Types.ReqCreateJPGMOOrder = {},
  ): Promise<Types.ResCreateJPGMOOrder> {
    return this.session.request(
      "lq.Lobby.createJPGMOOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPGMOOrder>;
  }

  createJPPayPayOrder(
    payload: Types.ReqCreateJPPayPayOrder = {},
  ): Promise<Types.ResCreateJPPayPayOrder> {
    return this.session.request(
      "lq.Lobby.createJPPayPayOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPPayPayOrder>;
  }

  createJPPaypalOrder(
    payload: Types.ReqCreateJPPaypalOrder = {},
  ): Promise<Types.ResCreateJPPaypalOrder> {
    return this.session.request(
      "lq.Lobby.createJPPaypalOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPPaypalOrder>;
  }

  createJPSoftbankOrder(
    payload: Types.ReqCreateJPSoftbankOrder = {},
  ): Promise<Types.ResCreateJPSoftbankOrder> {
    return this.session.request(
      "lq.Lobby.createJPSoftbankOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPSoftbankOrder>;
  }

  createJPWebMoneyOrder(
    payload: Types.ReqCreateJPWebMoneyOrder = {},
  ): Promise<Types.ResCreateJPWebMoneyOrder> {
    return this.session.request(
      "lq.Lobby.createJPWebMoneyOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateJPWebMoneyOrder>;
  }

  createKRAlipayOrder(
    payload: Types.ReqCreateKRAlipayOrder = {},
  ): Promise<Types.ResCreateKRAlipayOrder> {
    return this.session.request(
      "lq.Lobby.createKRAlipayOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateKRAlipayOrder>;
  }

  createKRJCBOrder(
    payload: Types.ReqCreateKRJCBOrder = {},
  ): Promise<Types.ResCreateKRJCBOrder> {
    return this.session.request(
      "lq.Lobby.createKRJCBOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateKRJCBOrder>;
  }

  createKRMasterCardOrder(
    payload: Types.ReqCreateKRMasterCardOrder = {},
  ): Promise<Types.ResCreateKRMasterCardOrder> {
    return this.session.request(
      "lq.Lobby.createKRMasterCardOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateKRMasterCardOrder>;
  }

  createKRPaypalOrder(
    payload: Types.ReqCreateKRPaypalOrder = {},
  ): Promise<Types.ResCreateKRPaypalOrder> {
    return this.session.request(
      "lq.Lobby.createKRPaypalOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateKRPaypalOrder>;
  }

  createKRVisaOrder(
    payload: Types.ReqCreateKRVisaOrder = {},
  ): Promise<Types.ResCreateKRVisaOrder> {
    return this.session.request(
      "lq.Lobby.createKRVisaOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateKRVisaOrder>;
  }

  createMyCardAndroidOrder(
    payload: Types.ReqCreateMyCardOrder = {},
  ): Promise<Types.ResCreateMyCardOrder> {
    return this.session.request(
      "lq.Lobby.createMyCardAndroidOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateMyCardOrder>;
  }

  createMyCardWebOrder(
    payload: Types.ReqCreateMyCardOrder = {},
  ): Promise<Types.ResCreateMyCardOrder> {
    return this.session.request(
      "lq.Lobby.createMyCardWebOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateMyCardOrder>;
  }

  createNickname(
    payload: Types.ReqCreateNickname = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.createNickname",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  createPaypalOrder(
    payload: Types.ReqCreatePaypalOrder = {},
  ): Promise<Types.ResCreatePaypalOrder> {
    return this.session.request(
      "lq.Lobby.createPaypalOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreatePaypalOrder>;
  }

  createPhoneLoginBind(
    payload: Types.ReqCreatePhoneLoginBind = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.createPhoneLoginBind",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  createPhoneVerifyCode(
    payload: Types.ReqCreatePhoneVerifyCode = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.createPhoneVerifyCode",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  createRoom(payload: Types.ReqCreateRoom = {}): Promise<Types.ResCreateRoom> {
    return this.session.request(
      "lq.Lobby.createRoom",
      payload as JsonObject,
    ) as Promise<Types.ResCreateRoom>;
  }

  createSeerReport(
    payload: Types.ReqCreateSeerReport = {},
  ): Promise<Types.ResCreateSeerReport> {
    return this.session.request(
      "lq.Lobby.createSeerReport",
      payload as JsonObject,
    ) as Promise<Types.ResCreateSeerReport>;
  }

  createSteamOrder(
    payload: Types.ReqCreateSteamOrder = {},
  ): Promise<Types.ResCreateSteamOrder> {
    return this.session.request(
      "lq.Lobby.createSteamOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateSteamOrder>;
  }

  createWechatAppOrder(
    payload: Types.ReqCreateWechatAppOrder = {},
  ): Promise<Types.ResCreateWechatAppOrder> {
    return this.session.request(
      "lq.Lobby.createWechatAppOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateWechatAppOrder>;
  }

  createWechatNativeOrder(
    payload: Types.ReqCreateWechatNativeOrder = {},
  ): Promise<Types.ResCreateWechatNativeOrder> {
    return this.session.request(
      "lq.Lobby.createWechatNativeOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateWechatNativeOrder>;
  }

  createXsollaOrder(
    payload: Types.ReqCreateXsollaOrder = {},
  ): Promise<Types.ResCreateXsollaOrder> {
    return this.session.request(
      "lq.Lobby.createXsollaOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateXsollaOrder>;
  }

  createXsollaV4Order(
    payload: Types.ReqCreateXsollaOrder = {},
  ): Promise<Types.ResCreateXsollaOrder> {
    return this.session.request(
      "lq.Lobby.createXsollaV4Order",
      payload as JsonObject,
    ) as Promise<Types.ResCreateXsollaOrder>;
  }

  createYostarSDKOrder(
    payload: Types.ReqCreateYostarOrder = {},
  ): Promise<Types.ResCreateYostarOrder> {
    return this.session.request(
      "lq.Lobby.createYostarSDKOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateYostarOrder>;
  }

  createYostarV4SDKOrder(
    payload: Types.ReqCreateYostarV4SDKOrder = {},
  ): Promise<Types.ResCreateYostarV4SDKOrder> {
    return this.session.request(
      "lq.Lobby.createYostarV4SDKOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCreateYostarV4SDKOrder>;
  }

  deleteAccount(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResDeleteAccount> {
    return this.session.request(
      "lq.Lobby.deleteAccount",
      payload as JsonObject,
    ) as Promise<Types.ResDeleteAccount>;
  }

  deleteComment(
    payload: Types.ReqDeleteComment = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.deleteComment",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  deleteMail(payload: Types.ReqDeleteMail = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.deleteMail",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  deliverAA32Order(
    payload: Types.ReqDeliverAA32Order = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.deliverAA32Order",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  digMine(payload: Types.ReqDigMine = {}): Promise<Types.ResDigMine> {
    return this.session.request(
      "lq.Lobby.digMine",
      payload as JsonObject,
    ) as Promise<Types.ResDigMine>;
  }

  dmmPreLogin(
    payload: Types.ReqDMMPreLogin = {},
  ): Promise<Types.ResDMMPreLogin> {
    return this.session.request(
      "lq.Lobby.dmmPreLogin",
      payload as JsonObject,
    ) as Promise<Types.ResDMMPreLogin>;
  }

  doActivitySignIn(
    payload: Types.ReqDoActivitySignIn = {},
  ): Promise<Types.ResDoActivitySignIn> {
    return this.session.request(
      "lq.Lobby.doActivitySignIn",
      payload as JsonObject,
    ) as Promise<Types.ResDoActivitySignIn>;
  }

  doDailySignIn(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.doDailySignIn",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  dressingStatus(
    payload: Types.ReqRoomDressing = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.dressingStatus",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  emailLogin(payload: Types.ReqEmailLogin = {}): Promise<Types.ResLogin> {
    return this.session.request(
      "lq.Lobby.emailLogin",
      payload as JsonObject,
    ) as Promise<Types.ResLogin>;
  }

  enterArena(payload: Types.ReqEnterArena = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.enterArena",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  enterCustomizedContest(
    payload: Types.ReqEnterCustomizedContest = {},
  ): Promise<Types.ResEnterCustomizedContest> {
    return this.session.request(
      "lq.Lobby.enterCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResEnterCustomizedContest>;
  }

  exchangeActivityItem(
    payload: Types.ReqExchangeActivityItem = {},
  ): Promise<Types.ResExchangeActivityItem> {
    return this.session.request(
      "lq.Lobby.exchangeActivityItem",
      payload as JsonObject,
    ) as Promise<Types.ResExchangeActivityItem>;
  }

  exchangeChestStone(
    payload: Types.ReqExchangeCurrency = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.exchangeChestStone",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  exchangeCurrency(
    payload: Types.ReqExchangeCurrency = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.exchangeCurrency",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  exchangeDiamond(
    payload: Types.ReqExchangeCurrency = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.exchangeDiamond",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  fastLogin(payload: Types.ReqFastLogin = {}): Promise<Types.ResFastLogin> {
    return this.session.request(
      "lq.Lobby.fastLogin",
      payload as JsonObject,
    ) as Promise<Types.ResFastLogin>;
  }

  feedActivityFeed(
    payload: Types.ReqFeedActivityFeed = {},
  ): Promise<Types.ResFeedActivityFeed> {
    return this.session.request(
      "lq.Lobby.feedActivityFeed",
      payload as JsonObject,
    ) as Promise<Types.ResFeedActivityFeed>;
  }

  fetchABMatchInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchABMatch> {
    return this.session.request(
      "lq.Lobby.fetchABMatchInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchABMatch>;
  }

  fetchAccountActivityData(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResAccountActivityData> {
    return this.session.request(
      "lq.Lobby.fetchAccountActivityData",
      payload as JsonObject,
    ) as Promise<Types.ResAccountActivityData>;
  }

  fetchAccountChallengeRankInfo(
    payload: Types.ReqAccountInfo = {},
  ): Promise<Types.ResAccountChallengeRankInfo> {
    return this.session.request(
      "lq.Lobby.fetchAccountChallengeRankInfo",
      payload as JsonObject,
    ) as Promise<Types.ResAccountChallengeRankInfo>;
  }

  fetchAccountCharacterInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResAccountCharacterInfo> {
    return this.session.request(
      "lq.Lobby.fetchAccountCharacterInfo",
      payload as JsonObject,
    ) as Promise<Types.ResAccountCharacterInfo>;
  }

  fetchAccountGameHuRecords(
    payload: Types.ReqFetchAccountGameHuRecords = {},
  ): Promise<Types.ResFetchAccountGameHuRecords> {
    return this.session.request(
      "lq.Lobby.fetchAccountGameHuRecords",
      payload as JsonObject,
    ) as Promise<Types.ResFetchAccountGameHuRecords>;
  }

  fetchAccountSettings(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResAccountSettings> {
    return this.session.request(
      "lq.Lobby.fetchAccountSettings",
      payload as JsonObject,
    ) as Promise<Types.ResAccountSettings>;
  }

  fetchAccountState(
    payload: Types.ReqAccountList = {},
  ): Promise<Types.ResAccountStates> {
    return this.session.request(
      "lq.Lobby.fetchAccountState",
      payload as JsonObject,
    ) as Promise<Types.ResAccountStates>;
  }

  fetchAccountStatisticInfo(
    payload: Types.ReqAccountStatisticInfo = {},
  ): Promise<Types.ResAccountStatisticInfo> {
    return this.session.request(
      "lq.Lobby.fetchAccountStatisticInfo",
      payload as JsonObject,
    ) as Promise<Types.ResAccountStatisticInfo>;
  }

  fetchAchievement(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResAchievement> {
    return this.session.request(
      "lq.Lobby.fetchAchievement",
      payload as JsonObject,
    ) as Promise<Types.ResAchievement>;
  }

  fetchAchievementRate(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchAchievementRate> {
    return this.session.request(
      "lq.Lobby.fetchAchievementRate",
      payload as JsonObject,
    ) as Promise<Types.ResFetchAchievementRate>;
  }

  fetchActivityBuff(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResActivityBuff> {
    return this.session.request(
      "lq.Lobby.fetchActivityBuff",
      payload as JsonObject,
    ) as Promise<Types.ResActivityBuff>;
  }

  fetchActivityFlipInfo(
    payload: Types.ReqFetchActivityFlipInfo = {},
  ): Promise<Types.ResFetchActivityFlipInfo> {
    return this.session.request(
      "lq.Lobby.fetchActivityFlipInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchActivityFlipInfo>;
  }

  fetchActivityInterval(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchActivityInterval> {
    return this.session.request(
      "lq.Lobby.fetchActivityInterval",
      payload as JsonObject,
    ) as Promise<Types.ResFetchActivityInterval>;
  }

  fetchActivityList(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResActivityList> {
    return this.session.request(
      "lq.Lobby.fetchActivityList",
      payload as JsonObject,
    ) as Promise<Types.ResActivityList>;
  }

  fetchActivityRank(
    payload: Types.ReqFetchActivityRank = {},
  ): Promise<Types.ResFetchActivityRank> {
    return this.session.request(
      "lq.Lobby.fetchActivityRank",
      payload as JsonObject,
    ) as Promise<Types.ResFetchActivityRank>;
  }

  fetchAllCommonViews(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResAllcommonViews> {
    return this.session.request(
      "lq.Lobby.fetchAllCommonViews",
      payload as JsonObject,
    ) as Promise<Types.ResAllcommonViews>;
  }

  fetchAmuletActivityData(
    payload: Types.ReqFetchAmuletActivityData = {},
  ): Promise<Types.ResFetchAmuletActivityData> {
    return this.session.request(
      "lq.Lobby.fetchAmuletActivityData",
      payload as JsonObject,
    ) as Promise<Types.ResFetchAmuletActivityData>;
  }

  fetchAnnouncement(
    payload: Types.ReqFetchAnnouncement = {},
  ): Promise<Types.ResAnnouncement> {
    return this.session.request(
      "lq.Lobby.fetchAnnouncement",
      payload as JsonObject,
    ) as Promise<Types.ResAnnouncement>;
  }

  fetchAnnualReportInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchAnnualReportInfo> {
    return this.session.request(
      "lq.Lobby.fetchAnnualReportInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchAnnualReportInfo>;
  }

  fetchBagInfo(payload: Types.ReqCommon = {}): Promise<Types.ResBagInfo> {
    return this.session.request(
      "lq.Lobby.fetchBagInfo",
      payload as JsonObject,
    ) as Promise<Types.ResBagInfo>;
  }

  fetchBannerActivityData(
    payload: Types.ReqFetchBannerActivityData = {},
  ): Promise<Types.ResFetchBannerActivityData> {
    return this.session.request(
      "lq.Lobby.fetchBannerActivityData",
      payload as JsonObject,
    ) as Promise<Types.ResFetchBannerActivityData>;
  }

  fetchBingoActivityData(
    payload: Types.ReqFetchBingoActivityData = {},
  ): Promise<Types.ResFetchBingoActivityData> {
    return this.session.request(
      "lq.Lobby.fetchBingoActivityData",
      payload as JsonObject,
    ) as Promise<Types.ResFetchBingoActivityData>;
  }

  fetchChallengeInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchChallengeInfo> {
    return this.session.request(
      "lq.Lobby.fetchChallengeInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchChallengeInfo>;
  }

  fetchChallengeLeaderboard(
    payload: Types.ReqChallangeLeaderboard = {},
  ): Promise<Types.ResChallengeLeaderboard> {
    return this.session.request(
      "lq.Lobby.fetchChallengeLeaderboard",
      payload as JsonObject,
    ) as Promise<Types.ResChallengeLeaderboard>;
  }

  fetchChallengeSeason(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResChallengeSeasonInfo> {
    return this.session.request(
      "lq.Lobby.fetchChallengeSeason",
      payload as JsonObject,
    ) as Promise<Types.ResChallengeSeasonInfo>;
  }

  fetchCharacterInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCharacterInfo> {
    return this.session.request(
      "lq.Lobby.fetchCharacterInfo",
      payload as JsonObject,
    ) as Promise<Types.ResCharacterInfo>;
  }

  fetchClientValue(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResClientValue> {
    return this.session.request(
      "lq.Lobby.fetchClientValue",
      payload as JsonObject,
    ) as Promise<Types.ResClientValue>;
  }

  fetchCollectedGameRecordList(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCollectedGameRecordList> {
    return this.session.request(
      "lq.Lobby.fetchCollectedGameRecordList",
      payload as JsonObject,
    ) as Promise<Types.ResCollectedGameRecordList>;
  }

  fetchCommentContent(
    payload: Types.ReqFetchCommentContent = {},
  ): Promise<Types.ResFetchCommentContent> {
    return this.session.request(
      "lq.Lobby.fetchCommentContent",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCommentContent>;
  }

  fetchCommentList(
    payload: Types.ReqFetchCommentList = {},
  ): Promise<Types.ResFetchCommentList> {
    return this.session.request(
      "lq.Lobby.fetchCommentList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCommentList>;
  }

  fetchCommentSetting(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCommentSetting> {
    return this.session.request(
      "lq.Lobby.fetchCommentSetting",
      payload as JsonObject,
    ) as Promise<Types.ResCommentSetting>;
  }

  fetchCommonView(payload: Types.ReqCommon = {}): Promise<Types.ResCommonView> {
    return this.session.request(
      "lq.Lobby.fetchCommonView",
      payload as JsonObject,
    ) as Promise<Types.ResCommonView>;
  }

  fetchCommonViews(
    payload: Types.ReqCommonViews = {},
  ): Promise<Types.ResCommonViews> {
    return this.session.request(
      "lq.Lobby.fetchCommonViews",
      payload as JsonObject,
    ) as Promise<Types.ResCommonViews>;
  }

  fetchConnectionInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResConnectionInfo> {
    return this.session.request(
      "lq.Lobby.fetchConnectionInfo",
      payload as JsonObject,
    ) as Promise<Types.ResConnectionInfo>;
  }

  fetchContestPlayerRank(
    payload: Types.ReqFetchContestPlayerRank = {},
  ): Promise<Types.ResFetchContestPlayerRank> {
    return this.session.request(
      "lq.Lobby.fetchContestPlayerRank",
      payload as JsonObject,
    ) as Promise<Types.ResFetchContestPlayerRank>;
  }

  fetchContestTeamMember(
    payload: Types.ReqFetchContestTeamMember = {},
  ): Promise<Types.ResFetchContestTeamMember> {
    return this.session.request(
      "lq.Lobby.fetchContestTeamMember",
      payload as JsonObject,
    ) as Promise<Types.ResFetchContestTeamMember>;
  }

  fetchContestTeamPlayerRank(
    payload: Types.ReqFetchContestTeamPlayerRank = {},
  ): Promise<Types.ResFetchContestPlayerRank> {
    return this.session.request(
      "lq.Lobby.fetchContestTeamPlayerRank",
      payload as JsonObject,
    ) as Promise<Types.ResFetchContestPlayerRank>;
  }

  fetchContestTeamRank(
    payload: Types.ReqFetchContestTeamRank = {},
  ): Promise<Types.ResFetchContestTeamRank> {
    return this.session.request(
      "lq.Lobby.fetchContestTeamRank",
      payload as JsonObject,
    ) as Promise<Types.ResFetchContestTeamRank>;
  }

  fetchCurrentMatchInfo(
    payload: Types.ReqCurrentMatchInfo = {},
  ): Promise<Types.ResCurrentMatchInfo> {
    return this.session.request(
      "lq.Lobby.fetchCurrentMatchInfo",
      payload as JsonObject,
    ) as Promise<Types.ResCurrentMatchInfo>;
  }

  fetchCustomizedContestAuthInfo(
    payload: Types.ReqFetchCustomizedContestAuthInfo = {},
  ): Promise<Types.ResFetchCustomizedContestAuthInfo> {
    return this.session.request(
      "lq.Lobby.fetchCustomizedContestAuthInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCustomizedContestAuthInfo>;
  }

  fetchCustomizedContestByContestId(
    payload: Types.ReqFetchCustomizedContestByContestId = {},
  ): Promise<Types.ResFetchCustomizedContestByContestId> {
    return this.session.request(
      "lq.Lobby.fetchCustomizedContestByContestId",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCustomizedContestByContestId>;
  }

  fetchCustomizedContestGameLiveList(
    payload: Types.ReqFetchCustomizedContestGameLiveList = {},
  ): Promise<Types.ResFetchCustomizedContestGameLiveList> {
    return this.session.request(
      "lq.Lobby.fetchCustomizedContestGameLiveList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCustomizedContestGameLiveList>;
  }

  fetchCustomizedContestGameRecords(
    payload: Types.ReqFetchCustomizedContestGameRecords = {},
  ): Promise<Types.ResFetchCustomizedContestGameRecords> {
    return this.session.request(
      "lq.Lobby.fetchCustomizedContestGameRecords",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCustomizedContestGameRecords>;
  }

  fetchCustomizedContestList(
    payload: Types.ReqFetchCustomizedContestList = {},
  ): Promise<Types.ResFetchCustomizedContestList> {
    return this.session.request(
      "lq.Lobby.fetchCustomizedContestList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCustomizedContestList>;
  }

  fetchCustomizedContestOnlineInfo(
    payload: Types.ReqFetchCustomizedContestOnlineInfo = {},
  ): Promise<Types.ResFetchCustomizedContestOnlineInfo> {
    return this.session.request(
      "lq.Lobby.fetchCustomizedContestOnlineInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchCustomizedContestOnlineInfo>;
  }

  fetchDailySignActivityData(
    payload: Types.ReqFetchDailySignActivityData = {},
  ): Promise<Types.ResFetchDailySignActivityData> {
    return this.session.request(
      "lq.Lobby.fetchDailySignActivityData",
      payload as JsonObject,
    ) as Promise<Types.ResFetchDailySignActivityData>;
  }

  fetchDailySignInInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResDailySignInInfo> {
    return this.session.request(
      "lq.Lobby.fetchDailySignInInfo",
      payload as JsonObject,
    ) as Promise<Types.ResDailySignInInfo>;
  }

  fetchDailyTask(payload: Types.ReqCommon = {}): Promise<Types.ResDailyTask> {
    return this.session.request(
      "lq.Lobby.fetchDailyTask",
      payload as JsonObject,
    ) as Promise<Types.ResDailyTask>;
  }

  fetchFriendApplyList(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFriendApplyList> {
    return this.session.request(
      "lq.Lobby.fetchFriendApplyList",
      payload as JsonObject,
    ) as Promise<Types.ResFriendApplyList>;
  }

  fetchFriendGiftActivityData(
    payload: Types.ReqFetchFriendGiftActivityData = {},
  ): Promise<Types.ResFetchFriendGiftActivityData> {
    return this.session.request(
      "lq.Lobby.fetchFriendGiftActivityData",
      payload as JsonObject,
    ) as Promise<Types.ResFetchFriendGiftActivityData>;
  }

  fetchFriendList(payload: Types.ReqCommon = {}): Promise<Types.ResFriendList> {
    return this.session.request(
      "lq.Lobby.fetchFriendList",
      payload as JsonObject,
    ) as Promise<Types.ResFriendList>;
  }

  fetchGameLiveInfo(
    payload: Types.ReqGameLiveInfo = {},
  ): Promise<Types.ResGameLiveInfo> {
    return this.session.request(
      "lq.Lobby.fetchGameLiveInfo",
      payload as JsonObject,
    ) as Promise<Types.ResGameLiveInfo>;
  }

  fetchGameLiveLeftSegment(
    payload: Types.ReqGameLiveLeftSegment = {},
  ): Promise<Types.ResGameLiveLeftSegment> {
    return this.session.request(
      "lq.Lobby.fetchGameLiveLeftSegment",
      payload as JsonObject,
    ) as Promise<Types.ResGameLiveLeftSegment>;
  }

  fetchGameLiveList(
    payload: Types.ReqGameLiveList = {},
  ): Promise<Types.ResGameLiveList> {
    return this.session.request(
      "lq.Lobby.fetchGameLiveList",
      payload as JsonObject,
    ) as Promise<Types.ResGameLiveList>;
  }

  fetchGamePointRank(
    payload: Types.ReqGamePointRank = {},
  ): Promise<Types.ResGamePointRank> {
    return this.session.request(
      "lq.Lobby.fetchGamePointRank",
      payload as JsonObject,
    ) as Promise<Types.ResGamePointRank>;
  }

  fetchGameRecordList(
    payload: Types.ReqGameRecordList = {},
  ): Promise<Types.ResGameRecordList> {
    return this.session.request(
      "lq.Lobby.fetchGameRecordList",
      payload as JsonObject,
    ) as Promise<Types.ResGameRecordList>;
  }

  fetchGameRecordListV2(
    payload: Types.ReqGameRecordListV2 = {},
  ): Promise<Types.ResGameRecordListV2> {
    return this.session.request(
      "lq.Lobby.fetchGameRecordListV2",
      payload as JsonObject,
    ) as Promise<Types.ResGameRecordListV2>;
  }

  fetchGameRecordsDetailV2(
    payload: Types.ReqGameRecordsDetailV2 = {},
  ): Promise<Types.ResGameRecordsDetailV2> {
    return this.session.request(
      "lq.Lobby.fetchGameRecordsDetailV2",
      payload as JsonObject,
    ) as Promise<Types.ResGameRecordsDetailV2>;
  }

  fetchGamingInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchGamingInfo> {
    return this.session.request(
      "lq.Lobby.fetchGamingInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchGamingInfo>;
  }

  fetchIDCardInfo(payload: Types.ReqCommon = {}): Promise<Types.ResIDCardInfo> {
    return this.session.request(
      "lq.Lobby.fetchIDCardInfo",
      payload as JsonObject,
    ) as Promise<Types.ResIDCardInfo>;
  }

  fetchInfo(payload: Types.ReqCommon = {}): Promise<Types.ResFetchInfo> {
    return this.session.request(
      "lq.Lobby.fetchInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchInfo>;
  }

  fetchJPCommonCreditCardOrder(
    payload: Types.ReqFetchJPCommonCreditCardOrder = {},
  ): Promise<Types.ResFetchJPCommonCreditCardOrder> {
    return this.session.request(
      "lq.Lobby.fetchJPCommonCreditCardOrder",
      payload as JsonObject,
    ) as Promise<Types.ResFetchJPCommonCreditCardOrder>;
  }

  fetchLastPrivacy(
    payload: Types.ReqFetchLastPrivacy = {},
  ): Promise<Types.ResFetchLastPrivacy> {
    return this.session.request(
      "lq.Lobby.fetchLastPrivacy",
      payload as JsonObject,
    ) as Promise<Types.ResFetchLastPrivacy>;
  }

  fetchLevelLeaderboard(
    payload: Types.ReqLevelLeaderboard = {},
  ): Promise<Types.ResLevelLeaderboard> {
    return this.session.request(
      "lq.Lobby.fetchLevelLeaderboard",
      payload as JsonObject,
    ) as Promise<Types.ResLevelLeaderboard>;
  }

  fetchMailInfo(payload: Types.ReqCommon = {}): Promise<Types.ResMailInfo> {
    return this.session.request(
      "lq.Lobby.fetchMailInfo",
      payload as JsonObject,
    ) as Promise<Types.ResMailInfo>;
  }

  fetchMaintainNotice(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchMaintainNotice> {
    return this.session.request(
      "lq.Lobby.fetchMaintainNotice",
      payload as JsonObject,
    ) as Promise<Types.ResFetchMaintainNotice>;
  }

  fetchManagerCustomizedContest(
    payload: Types.ReqFetchManagerCustomizedContest = {},
  ): Promise<Types.ResFetchManagerCustomizedContest> {
    return this.session.request(
      "lq.Lobby.fetchManagerCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResFetchManagerCustomizedContest>;
  }

  fetchManagerCustomizedContestList(
    payload: Types.ReqFetchmanagerCustomizedContestList = {},
  ): Promise<Types.ResFetchManagerCustomizedContestList> {
    return this.session.request(
      "lq.Lobby.fetchManagerCustomizedContestList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchManagerCustomizedContestList>;
  }

  fetchMisc(payload: Types.ReqCommon = {}): Promise<Types.ResMisc> {
    return this.session.request(
      "lq.Lobby.fetchMisc",
      payload as JsonObject,
    ) as Promise<Types.ResMisc>;
  }

  fetchModNicknameTime(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResModNicknameTime> {
    return this.session.request(
      "lq.Lobby.fetchModNicknameTime",
      payload as JsonObject,
    ) as Promise<Types.ResModNicknameTime>;
  }

  fetchMonthTicketInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResMonthTicketInfo> {
    return this.session.request(
      "lq.Lobby.fetchMonthTicketInfo",
      payload as JsonObject,
    ) as Promise<Types.ResMonthTicketInfo>;
  }

  fetchMultiAccountBrief(
    payload: Types.ReqMultiAccountId = {},
  ): Promise<Types.ResMultiAccountBrief> {
    return this.session.request(
      "lq.Lobby.fetchMultiAccountBrief",
      payload as JsonObject,
    ) as Promise<Types.ResMultiAccountBrief>;
  }

  fetchMutiChallengeLevel(
    payload: Types.ReqMutiChallengeLevel = {},
  ): Promise<Types.ResMutiChallengeLevel> {
    return this.session.request(
      "lq.Lobby.fetchMutiChallengeLevel",
      payload as JsonObject,
    ) as Promise<Types.ResMutiChallengeLevel>;
  }

  fetchNextGameRecordList(
    payload: Types.ReqNextGameRecordList = {},
  ): Promise<Types.ResNextGameRecordList> {
    return this.session.request(
      "lq.Lobby.fetchNextGameRecordList",
      payload as JsonObject,
    ) as Promise<Types.ResNextGameRecordList>;
  }

  fetchOBToken(
    payload: Types.ReqFetchOBToken = {},
  ): Promise<Types.ResFetchOBToken> {
    return this.session.request(
      "lq.Lobby.fetchOBToken",
      payload as JsonObject,
    ) as Promise<Types.ResFetchOBToken>;
  }

  fetchOauth2Info(
    payload: Types.ReqFetchOauth2 = {},
  ): Promise<Types.ResFetchOauth2> {
    return this.session.request(
      "lq.Lobby.fetchOauth2Info",
      payload as JsonObject,
    ) as Promise<Types.ResFetchOauth2>;
  }

  fetchPhoneLoginBind(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchPhoneLoginBind> {
    return this.session.request(
      "lq.Lobby.fetchPhoneLoginBind",
      payload as JsonObject,
    ) as Promise<Types.ResFetchPhoneLoginBind>;
  }

  fetchPlatformProducts(
    payload: Types.ReqPlatformBillingProducts = {},
  ): Promise<Types.ResPlatformBillingProducts> {
    return this.session.request(
      "lq.Lobby.fetchPlatformProducts",
      payload as JsonObject,
    ) as Promise<Types.ResPlatformBillingProducts>;
  }

  fetchProgressRewardActivityInfo(
    payload: Types.ReqFetchProgressRewardActivityInfo = {},
  ): Promise<Types.ResFetchProgressRewardActivityInfo> {
    return this.session.request(
      "lq.Lobby.fetchProgressRewardActivityInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchProgressRewardActivityInfo>;
  }

  fetchQuestionnaireDetail(
    payload: Types.ReqFetchQuestionnaireDetail = {},
  ): Promise<Types.ResFetchQuestionnaireDetail> {
    return this.session.request(
      "lq.Lobby.fetchQuestionnaireDetail",
      payload as JsonObject,
    ) as Promise<Types.ResFetchQuestionnaireDetail>;
  }

  fetchQuestionnaireList(
    payload: Types.ReqFetchQuestionnaireList = {},
  ): Promise<Types.ResFetchQuestionnaireList> {
    return this.session.request(
      "lq.Lobby.fetchQuestionnaireList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchQuestionnaireList>;
  }

  fetchQueueInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchQueueInfo> {
    return this.session.request(
      "lq.Lobby.fetchQueueInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchQueueInfo>;
  }

  fetchRPGBattleHistory(
    payload: Types.ReqFetchRPGBattleHistory = {},
  ): Promise<Types.ResFetchRPGBattleHistory> {
    return this.session.request(
      "lq.Lobby.fetchRPGBattleHistory",
      payload as JsonObject,
    ) as Promise<Types.ResFetchRPGBattleHistory>;
  }

  fetchRPGBattleHistoryV2(
    payload: Types.ReqFetchRPGBattleHistory = {},
  ): Promise<Types.ResFetchRPGBattleHistoryV2> {
    return this.session.request(
      "lq.Lobby.fetchRPGBattleHistoryV2",
      payload as JsonObject,
    ) as Promise<Types.ResFetchRPGBattleHistoryV2>;
  }

  fetchRandomCharacter(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResRandomCharacter> {
    return this.session.request(
      "lq.Lobby.fetchRandomCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResRandomCharacter>;
  }

  fetchRankPointLeaderboard(
    payload: Types.ReqFetchRankPointLeaderboard = {},
  ): Promise<Types.ResFetchRankPointLeaderboard> {
    return this.session.request(
      "lq.Lobby.fetchRankPointLeaderboard",
      payload as JsonObject,
    ) as Promise<Types.ResFetchRankPointLeaderboard>;
  }

  fetchReadyPlayerList(
    payload: Types.ReqFetchReadyPlayerList = {},
  ): Promise<Types.ResFetchReadyPlayerList> {
    return this.session.request(
      "lq.Lobby.fetchReadyPlayerList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchReadyPlayerList>;
  }

  fetchRecentFriend(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchrecentFriend> {
    return this.session.request(
      "lq.Lobby.fetchRecentFriend",
      payload as JsonObject,
    ) as Promise<Types.ResFetchrecentFriend>;
  }

  fetchRechargeInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchRechargeInfo> {
    return this.session.request(
      "lq.Lobby.fetchRechargeInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchRechargeInfo>;
  }

  fetchRefundOrder(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchRefundOrder> {
    return this.session.request(
      "lq.Lobby.fetchRefundOrder",
      payload as JsonObject,
    ) as Promise<Types.ResFetchRefundOrder>;
  }

  fetchReviveCoinInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResReviveCoinInfo> {
    return this.session.request(
      "lq.Lobby.fetchReviveCoinInfo",
      payload as JsonObject,
    ) as Promise<Types.ResReviveCoinInfo>;
  }

  fetchRollingNotice(
    payload: Types.ReqFetchRollingNotice = {},
  ): Promise<Types.ResFetchRollingNotice> {
    return this.session.request(
      "lq.Lobby.fetchRollingNotice",
      payload as JsonObject,
    ) as Promise<Types.ResFetchRollingNotice>;
  }

  fetchRoom(payload: Types.ReqCommon = {}): Promise<Types.ResSelfRoom> {
    return this.session.request(
      "lq.Lobby.fetchRoom",
      payload as JsonObject,
    ) as Promise<Types.ResSelfRoom>;
  }

  fetchSeerInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchSeerInfo> {
    return this.session.request(
      "lq.Lobby.fetchSeerInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchSeerInfo>;
  }

  fetchSeerReport(
    payload: Types.ReqFetchSeerReport = {},
  ): Promise<Types.ResFetchSeerReport> {
    return this.session.request(
      "lq.Lobby.fetchSeerReport",
      payload as JsonObject,
    ) as Promise<Types.ResFetchSeerReport>;
  }

  fetchSeerReportList(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchSeerReportList> {
    return this.session.request(
      "lq.Lobby.fetchSeerReportList",
      payload as JsonObject,
    ) as Promise<Types.ResFetchSeerReportList>;
  }

  fetchSelfGamePointRank(
    payload: Types.ReqGamePointRank = {},
  ): Promise<Types.ResFetchSelfGamePointRank> {
    return this.session.request(
      "lq.Lobby.fetchSelfGamePointRank",
      payload as JsonObject,
    ) as Promise<Types.ResFetchSelfGamePointRank>;
  }

  fetchServerMaintenanceInfo(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchServerMaintenanceInfo> {
    return this.session.request(
      "lq.Lobby.fetchServerMaintenanceInfo",
      payload as JsonObject,
    ) as Promise<Types.ResFetchServerMaintenanceInfo>;
  }

  fetchServerSettings(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResServerSettings> {
    return this.session.request(
      "lq.Lobby.fetchServerSettings",
      payload as JsonObject,
    ) as Promise<Types.ResServerSettings>;
  }

  fetchServerTime(payload: Types.ReqCommon = {}): Promise<Types.ResServerTime> {
    return this.session.request(
      "lq.Lobby.fetchServerTime",
      payload as JsonObject,
    ) as Promise<Types.ResServerTime>;
  }

  fetchShopInfo(payload: Types.ReqCommon = {}): Promise<Types.ResShopInfo> {
    return this.session.request(
      "lq.Lobby.fetchShopInfo",
      payload as JsonObject,
    ) as Promise<Types.ResShopInfo>;
  }

  fetchShopInterval(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResFetchShopInterval> {
    return this.session.request(
      "lq.Lobby.fetchShopInterval",
      payload as JsonObject,
    ) as Promise<Types.ResFetchShopInterval>;
  }

  fetchSimulationGameRank(
    payload: Types.ReqFetchSimulationGameRank = {},
  ): Promise<Types.ResFetchSimulationGameRank> {
    return this.session.request(
      "lq.Lobby.fetchSimulationGameRank",
      payload as JsonObject,
    ) as Promise<Types.ResFetchSimulationGameRank>;
  }

  fetchSimulationGameRecord(
    payload: Types.ReqFetchSimulationGameRecord = {},
  ): Promise<Types.ResFetchSimulationGameRecord> {
    return this.session.request(
      "lq.Lobby.fetchSimulationGameRecord",
      payload as JsonObject,
    ) as Promise<Types.ResFetchSimulationGameRecord>;
  }

  fetchTitleList(payload: Types.ReqCommon = {}): Promise<Types.ResTitleList> {
    return this.session.request(
      "lq.Lobby.fetchTitleList",
      payload as JsonObject,
    ) as Promise<Types.ResTitleList>;
  }

  fetchVipReward(payload: Types.ReqCommon = {}): Promise<Types.ResVipReward> {
    return this.session.request(
      "lq.Lobby.fetchVipReward",
      payload as JsonObject,
    ) as Promise<Types.ResVipReward>;
  }

  fetchVoteActivity(
    payload: Types.ReqFetchVoteActivity = {},
  ): Promise<Types.ResFetchVoteActivity> {
    return this.session.request(
      "lq.Lobby.fetchVoteActivity",
      payload as JsonObject,
    ) as Promise<Types.ResFetchVoteActivity>;
  }

  finishCombiningOrder(
    payload: Types.ReqFinishCombiningOrder = {},
  ): Promise<Types.ResFinishCombiningOrder> {
    return this.session.request(
      "lq.Lobby.finishCombiningOrder",
      payload as JsonObject,
    ) as Promise<Types.ResFinishCombiningOrder>;
  }

  followCustomizedContest(
    payload: Types.ReqTargetCustomizedContest = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.followCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  forceCompleteChallengeTask(
    payload: Types.ReqForceCompleteChallengeTask = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.forceCompleteChallengeTask",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  gainAccumulatedPointActivityReward(
    payload: Types.ReqGainAccumulatedPointActivityReward = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.gainAccumulatedPointActivityReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  gainMultiPointActivityReward(
    payload: Types.ReqGainMultiPointActivityReward = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.gainMultiPointActivityReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  gainRankPointReward(
    payload: Types.ReqGainRankPointReward = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.gainRankPointReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  gainReviveCoin(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.gainReviveCoin",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  gainVipReward(
    payload: Types.ReqGainVipReward = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.gainVipReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  gameMasterCommand(
    payload: Types.ReqGMCommand = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.gameMasterCommand",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  generateAnnualReportToken(
    payload: Types.ReqGenerateAnnualReportToken = {},
  ): Promise<Types.ResGenerateAnnualReportToken> {
    return this.session.request(
      "lq.Lobby.generateAnnualReportToken",
      payload as JsonObject,
    ) as Promise<Types.ResGenerateAnnualReportToken>;
  }

  generateCombiningCraft(
    payload: Types.ReqGenerateCombiningCraft = {},
  ): Promise<Types.ResGenerateCombiningCraft> {
    return this.session.request(
      "lq.Lobby.generateCombiningCraft",
      payload as JsonObject,
    ) as Promise<Types.ResGenerateCombiningCraft>;
  }

  generateContestManagerLoginCode(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResGenerateContestManagerLoginCode> {
    return this.session.request(
      "lq.Lobby.generateContestManagerLoginCode",
      payload as JsonObject,
    ) as Promise<Types.ResGenerateContestManagerLoginCode>;
  }

  getFriendVillageData(
    payload: Types.ReqGetFriendVillageData = {},
  ): Promise<Types.ResGetFriendVillageData> {
    return this.session.request(
      "lq.Lobby.getFriendVillageData",
      payload as JsonObject,
    ) as Promise<Types.ResGetFriendVillageData>;
  }

  goNextShiLian(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.goNextShiLian",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  handleFriendApply(
    payload: Types.ReqHandleFriendApply = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.handleFriendApply",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  heatbeat(payload: Types.ReqHeatBeat = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.heatbeat",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  islandActivityBuy(
    payload: Types.ReqIslandActivityBuy = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.islandActivityBuy",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  islandActivityMove(
    payload: Types.ReqIslandActivityMove = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.islandActivityMove",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  islandActivitySell(
    payload: Types.ReqIslandActivitySell = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.islandActivitySell",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  islandActivityTidyBag(
    payload: Types.ReqIslandActivityTidyBag = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.islandActivityTidyBag",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  islandActivityUnlockBagGrid(
    payload: Types.ReqIslandActivityUnlockBagGrid = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.islandActivityUnlockBagGrid",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  joinCustomizedContestChatRoom(
    payload: Types.ReqJoinCustomizedContestChatRoom = {},
  ): Promise<Types.ResJoinCustomizedContestChatRoom> {
    return this.session.request(
      "lq.Lobby.joinCustomizedContestChatRoom",
      payload as JsonObject,
    ) as Promise<Types.ResJoinCustomizedContestChatRoom>;
  }

  joinRoom(payload: Types.ReqJoinRoom = {}): Promise<Types.ResJoinRoom> {
    return this.session.request(
      "lq.Lobby.joinRoom",
      payload as JsonObject,
    ) as Promise<Types.ResJoinRoom>;
  }

  leaveComment(payload: Types.ReqLeaveComment = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.leaveComment",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  leaveCustomizedContest(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.leaveCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  leaveCustomizedContestChatRoom(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.leaveCustomizedContestChatRoom",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  leaveRoom(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.leaveRoom",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  likeSNS(payload: Types.ReqLikeSNS = {}): Promise<Types.ResLikeSNS> {
    return this.session.request(
      "lq.Lobby.likeSNS",
      payload as JsonObject,
    ) as Promise<Types.ResLikeSNS>;
  }

  logReport(payload: Types.ReqLogReport = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.logReport",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  login(payload: Types.ReqLogin = {}): Promise<Types.ResLogin> {
    return this.session.request(
      "lq.Lobby.login",
      payload as JsonObject,
    ) as Promise<Types.ResLogin>;
  }

  loginSuccess(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.loginSuccess",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  logout(payload: Types.ReqLogout = {}): Promise<Types.ResLogout> {
    return this.session.request(
      "lq.Lobby.logout",
      payload as JsonObject,
    ) as Promise<Types.ResLogout>;
  }

  majClubActivityFetchData(
    payload: Types.ReqMajClubActivityFetchData = {},
  ): Promise<Types.ResMajClubActivityFetchData> {
    return this.session.request(
      "lq.Lobby.majClubActivityFetchData",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityFetchData>;
  }

  majClubActivityFinishDay(
    payload: Types.ReqMajClubActivityFinishDay = {},
  ): Promise<Types.ResMajClubActivityFinishDay> {
    return this.session.request(
      "lq.Lobby.majClubActivityFinishDay",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityFinishDay>;
  }

  majClubActivitySaveRoomData(
    payload: Types.ReqMajClubActivitySaveRoomData = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivitySaveRoomData",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majClubActivityStartDay(
    payload: Types.ReqMajClubActivityStartDay = {},
  ): Promise<Types.ResMajClubActivityStartDay> {
    return this.session.request(
      "lq.Lobby.majClubActivityStartDay",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityStartDay>;
  }

  majClubActivityUnlockDesktop(
    payload: Types.ReqMajClubActivityUnlockDesktop = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivityUnlockDesktop",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majClubActivityUnlockRoom(
    payload: Types.ReqMajClubActivityUnlockRoom = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivityUnlockRoom",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majClubActivityUpgradeCharacterPower(
    payload: Types.ReqMajClubActivityUpgradeCharacterPower = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivityUpgradeCharacterPower",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majClubActivityUpgradeCharacterTag(
    payload: Types.ReqMajClubActivityUpgradeCharacterTag = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivityUpgradeCharacterTag",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majClubActivityUpgradeRoomFee(
    payload: Types.ReqMajClubActivityUpgradeRoomFee = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivityUpgradeRoomFee",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majClubActivityUpgradeWaiting(
    payload: Types.ReqMajClubActivityUpgradeWaiting = {},
  ): Promise<Types.ResMajClubActivityCommon> {
    return this.session.request(
      "lq.Lobby.majClubActivityUpgradeWaiting",
      payload as JsonObject,
    ) as Promise<Types.ResMajClubActivityCommon>;
  }

  majWorkshopActivityCollect(
    payload: Types.ReqMajWorkshopActivityCollect = {},
  ): Promise<Types.ResMajWorkshopActivityCollect> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityCollect",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityCollect>;
  }

  majWorkshopActivityCraft(
    payload: Types.ReqMajWorkshopActivityCraft = {},
  ): Promise<Types.ResMajWorkshopActivityCraft> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityCraft",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityCraft>;
  }

  majWorkshopActivityFetchData(
    payload: Types.ReqMajWorkshopActivityFetchData = {},
  ): Promise<Types.ResMajWorkshopActivityFetchData> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityFetchData",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityFetchData>;
  }

  majWorkshopActivityGardenRestore(
    payload: Types.ReqMajWorkshopActivityGardenRestore = {},
  ): Promise<Types.ResMajWorkshopActivityGardenRestore> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityGardenRestore",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityGardenRestore>;
  }

  majWorkshopActivityGardenRestoreAndCollect(
    payload: Types.ReqMajWorkshopActivityGardenRestoreAndCollect = {},
  ): Promise<Types.ResMajWorkshopActivityGardenRestoreAndCollect> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityGardenRestoreAndCollect",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityGardenRestoreAndCollect>;
  }

  majWorkshopActivityQuickCraft(
    payload: Types.ReqMajWorkshopActivityQuickCraft = {},
  ): Promise<Types.ResMajWorkshopActivityQuickCraft> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityQuickCraft",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityQuickCraft>;
  }

  majWorkshopActivityRead(
    payload: Types.ReqMajWorkshopActivityRead = {},
  ): Promise<Types.ResMajWorkshopActivityRead> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityRead",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityRead>;
  }

  majWorkshopActivityRecovery(
    payload: Types.ReqMajWorkshopActivityRecovery = {},
  ): Promise<Types.ResMajWorkshopActivityRecovery> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityRecovery",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityRecovery>;
  }

  majWorkshopActivitySetSelectedOrder(
    payload: Types.ReqMajWorkshopActivitySetSelectedOrder = {},
  ): Promise<Types.ResMajWorkshopActivitySetSelectedOrder> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivitySetSelectedOrder",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivitySetSelectedOrder>;
  }

  majWorkshopActivitySubmitOrder(
    payload: Types.ReqMajWorkshopActivitySubmitOrder = {},
  ): Promise<Types.ResMajWorkshopActivitySubmitOrder> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivitySubmitOrder",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivitySubmitOrder>;
  }

  majWorkshopActivityUnderstandOrder(
    payload: Types.ReqMajWorkshopActivityUnderstandOrder = {},
  ): Promise<Types.ResMajWorkshopActivityUnderstandOrder> {
    return this.session.request(
      "lq.Lobby.majWorkshopActivityUnderstandOrder",
      payload as JsonObject,
    ) as Promise<Types.ResMajWorkshopActivityUnderstandOrder>;
  }

  marathonActivityFinishRace(
    payload: Types.ReqMarathonActivityFinishRace = {},
  ): Promise<Types.ResMarathonActivityFinishRace> {
    return this.session.request(
      "lq.Lobby.marathonActivityFinishRace",
      payload as JsonObject,
    ) as Promise<Types.ResMarathonActivityFinishRace>;
  }

  marathonActivityStartRace(
    payload: Types.ReqMarathonActivityStartRace = {},
  ): Promise<Types.ResMarathonActivityStartRace> {
    return this.session.request(
      "lq.Lobby.marathonActivityStartRace",
      payload as JsonObject,
    ) as Promise<Types.ResMarathonActivityStartRace>;
  }

  matchGame(payload: Types.ReqJoinMatchQueue = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.matchGame",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  matchShiLian(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.matchShiLian",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  mmoActivityDebugSetTeamCandidate(
    payload: Types.ReqMMOActivityDebugSetTeamCandidate = {},
  ): Promise<Types.ResMMOActivityDebugSetTeamCandidate> {
    return this.session.request(
      "lq.Lobby.mmoActivityDebugSetTeamCandidate",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityDebugSetTeamCandidate>;
  }

  mmoActivityEquipFusion(
    payload: Types.ReqMMOActivityEquipFusion = {},
  ): Promise<Types.ResMMOActivityEquipFusion> {
    return this.session.request(
      "lq.Lobby.mmoActivityEquipFusion",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityEquipFusion>;
  }

  mmoActivityFetchData(
    payload: Types.ReqMMOActivityFetchData = {},
  ): Promise<Types.ResMMOActivityFetchData> {
    return this.session.request(
      "lq.Lobby.mmoActivityFetchData",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityFetchData>;
  }

  mmoActivityFinishBattle(
    payload: Types.ReqMMOActivityFinishBattle = {},
  ): Promise<Types.ResMMOActivityFinishBattle> {
    return this.session.request(
      "lq.Lobby.mmoActivityFinishBattle",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityFinishBattle>;
  }

  mmoActivityReceiveSupportReward(
    payload: Types.ReqMMOActivityReceiveSupportReward = {},
  ): Promise<Types.ResMMOActivityReceiveSupportReward> {
    return this.session.request(
      "lq.Lobby.mmoActivityReceiveSupportReward",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityReceiveSupportReward>;
  }

  mmoActivitySetCharacter(
    payload: Types.ReqMMOActivitySetCharacter = {},
  ): Promise<Types.ResMMOActivitySetCharacter> {
    return this.session.request(
      "lq.Lobby.mmoActivitySetCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivitySetCharacter>;
  }

  mmoActivitySetEquip(
    payload: Types.ReqMMOActivitySetEquip = {},
  ): Promise<Types.ResMMOActivitySetEquip> {
    return this.session.request(
      "lq.Lobby.mmoActivitySetEquip",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivitySetEquip>;
  }

  mmoActivitySetTeamMember(
    payload: Types.ReqMMOActivitySetTeamMember = {},
  ): Promise<Types.ResMMOActivitySetTeamMember> {
    return this.session.request(
      "lq.Lobby.mmoActivitySetTeamMember",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivitySetTeamMember>;
  }

  mmoActivityStartBattle(
    payload: Types.ReqMMOActivityStartBattle = {},
  ): Promise<Types.ResMMOActivityStartBattle> {
    return this.session.request(
      "lq.Lobby.mmoActivityStartBattle",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityStartBattle>;
  }

  mmoActivityUpdateFriendList(
    payload: Types.ReqMMOActivityUpdatehFriendList = {},
  ): Promise<Types.ResMMOActivityUpdatehFriendList> {
    return this.session.request(
      "lq.Lobby.mmoActivityUpdateFriendList",
      payload as JsonObject,
    ) as Promise<Types.ResMMOActivityUpdatehFriendList>;
  }

  modifyBirthday(
    payload: Types.ReqModifyBirthday = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.modifyBirthday",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  modifyNickname(
    payload: Types.ReqModifyNickname = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.modifyNickname",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  modifyPassword(
    payload: Types.ReqModifyPassword = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.modifyPassword",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  modifyRoom(payload: Types.ReqModifyRoom = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.modifyRoom",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  modifySignature(
    payload: Types.ReqModifySignature = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.modifySignature",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  moveCombiningCraft(
    payload: Types.ReqMoveCombiningCraft = {},
  ): Promise<Types.ResMoveCombiningCraft> {
    return this.session.request(
      "lq.Lobby.moveCombiningCraft",
      payload as JsonObject,
    ) as Promise<Types.ResMoveCombiningCraft>;
  }

  nextRoundVillage(
    payload: Types.ReqNextRoundVillage = {},
  ): Promise<Types.ResNextRoundVillage> {
    return this.session.request(
      "lq.Lobby.nextRoundVillage",
      payload as JsonObject,
    ) as Promise<Types.ResNextRoundVillage>;
  }

  oauth2Signup(
    payload: Types.ReqOauth2Signup = {},
  ): Promise<Types.ResOauth2Signup> {
    return this.session.request(
      "lq.Lobby.oauth2Signup",
      payload as JsonObject,
    ) as Promise<Types.ResOauth2Signup>;
  }

  openAllRewardItem(
    payload: Types.ReqOpenAllRewardItem = {},
  ): Promise<Types.ResOpenAllRewardItem> {
    return this.session.request(
      "lq.Lobby.openAllRewardItem",
      payload as JsonObject,
    ) as Promise<Types.ResOpenAllRewardItem>;
  }

  openChest(payload: Types.ReqOpenChest = {}): Promise<Types.ResOpenChest> {
    return this.session.request(
      "lq.Lobby.openChest",
      payload as JsonObject,
    ) as Promise<Types.ResOpenChest>;
  }

  openGacha(payload: Types.ReqOpenGacha = {}): Promise<Types.ResOpenGacha> {
    return this.session.request(
      "lq.Lobby.openGacha",
      payload as JsonObject,
    ) as Promise<Types.ResOpenGacha>;
  }

  openManualItem(
    payload: Types.ReqOpenManualItem = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.openManualItem",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  openPreChestItem(
    payload: Types.ReqOpenPreChestItem = {},
  ): Promise<Types.ResOpenPreChestItem> {
    return this.session.request(
      "lq.Lobby.openPreChestItem",
      payload as JsonObject,
    ) as Promise<Types.ResOpenPreChestItem>;
  }

  openRandomRewardItem(
    payload: Types.ReqOpenRandomRewardItem = {},
  ): Promise<Types.ResOpenRandomRewardItem> {
    return this.session.request(
      "lq.Lobby.openRandomRewardItem",
      payload as JsonObject,
    ) as Promise<Types.ResOpenRandomRewardItem>;
  }

  openidCheck(
    payload: Types.ReqOpenidCheck = {},
  ): Promise<Types.ResOauth2Check> {
    return this.session.request(
      "lq.Lobby.openidCheck",
      payload as JsonObject,
    ) as Promise<Types.ResOauth2Check>;
  }

  payMonthTicket(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResPayMonthTicket> {
    return this.session.request(
      "lq.Lobby.payMonthTicket",
      payload as JsonObject,
    ) as Promise<Types.ResPayMonthTicket>;
  }

  prepareLogin(payload: Types.ReqPrepareLogin = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.prepareLogin",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  progressRewardActivityReceive(
    payload: Types.ReqProgressRewardActivityReceive = {},
  ): Promise<Types.ResProgressRewardActivityReceive> {
    return this.session.request(
      "lq.Lobby.progressRewardActivityReceive",
      payload as JsonObject,
    ) as Promise<Types.ResProgressRewardActivityReceive>;
  }

  questCrewActivityFeed(
    payload: Types.ReqQuestCrewActivityFeed = {},
  ): Promise<Types.ResQuestCrewActivityFeed> {
    return this.session.request(
      "lq.Lobby.questCrewActivityFeed",
      payload as JsonObject,
    ) as Promise<Types.ResQuestCrewActivityFeed>;
  }

  questCrewActivityHire(
    payload: Types.ReqQuestCrewActivityHire = {},
  ): Promise<Types.ResQuestCrewActivityHire> {
    return this.session.request(
      "lq.Lobby.questCrewActivityHire",
      payload as JsonObject,
    ) as Promise<Types.ResQuestCrewActivityHire>;
  }

  questCrewActivityRefreshMarket(
    payload: Types.ReqQuestCrewActivityRefreshMarket = {},
  ): Promise<Types.ResQuestCrewActivityRefreshMarket> {
    return this.session.request(
      "lq.Lobby.questCrewActivityRefreshMarket",
      payload as JsonObject,
    ) as Promise<Types.ResQuestCrewActivityRefreshMarket>;
  }

  questCrewActivityStartQuest(
    payload: Types.ReqQuestCrewActivityStartQuest = {},
  ): Promise<Types.ResQuestCrewActivityStartQuest> {
    return this.session.request(
      "lq.Lobby.questCrewActivityStartQuest",
      payload as JsonObject,
    ) as Promise<Types.ResQuestCrewActivityStartQuest>;
  }

  quitABMatch(payload: Types.ReqCommon = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.quitABMatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  readAnnouncement(
    payload: Types.ReqReadAnnouncement = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.readAnnouncement",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  readMail(payload: Types.ReqReadMail = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.readMail",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  readSNS(payload: Types.ReqReadSNS = {}): Promise<Types.ResReadSNS> {
    return this.session.request(
      "lq.Lobby.readSNS",
      payload as JsonObject,
    ) as Promise<Types.ResReadSNS>;
  }

  readyPlay(payload: Types.ReqRoomReady = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.readyPlay",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  receiveABMatchReward(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.receiveABMatchReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  receiveAchievementGroupReward(
    payload: Types.ReqReceiveAchievementGroupReward = {},
  ): Promise<Types.ResReceiveAchievementGroupReward> {
    return this.session.request(
      "lq.Lobby.receiveAchievementGroupReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveAchievementGroupReward>;
  }

  receiveAchievementReward(
    payload: Types.ReqReceiveAchievementReward = {},
  ): Promise<Types.ResReceiveAchievementReward> {
    return this.session.request(
      "lq.Lobby.receiveAchievementReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveAchievementReward>;
  }

  receiveActivityFlipTask(
    payload: Types.ReqReceiveActivityFlipTask = {},
  ): Promise<Types.ResReceiveActivityFlipTask> {
    return this.session.request(
      "lq.Lobby.receiveActivityFlipTask",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveActivityFlipTask>;
  }

  receiveActivityFlipTaskBatch(
    payload: Types.ReqReceiveActivityFlipTaskBatch = {},
  ): Promise<Types.ResReceiveActivityFlipTaskBatch> {
    return this.session.request(
      "lq.Lobby.receiveActivityFlipTaskBatch",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveActivityFlipTaskBatch>;
  }

  receiveActivityGift(
    payload: Types.ReqReceiveActivityGift = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.receiveActivityGift",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  receiveActivitySpotReward(
    payload: Types.ReqReceiveActivitySpotReward = {},
  ): Promise<Types.ResReceiveActivitySpotReward> {
    return this.session.request(
      "lq.Lobby.receiveActivitySpotReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveActivitySpotReward>;
  }

  receiveAllActivityGift(
    payload: Types.ReqReceiveAllActivityGift = {},
  ): Promise<Types.ResReceiveAllActivityGift> {
    return this.session.request(
      "lq.Lobby.receiveAllActivityGift",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveAllActivityGift>;
  }

  receiveArenaReward(
    payload: Types.ReqArenaReward = {},
  ): Promise<Types.ResArenaReward> {
    return this.session.request(
      "lq.Lobby.receiveArenaReward",
      payload as JsonObject,
    ) as Promise<Types.ResArenaReward>;
  }

  receiveChallengeRankReward(
    payload: Types.ReqReceiveChallengeRankReward = {},
  ): Promise<Types.ResReceiveChallengeRankReward> {
    return this.session.request(
      "lq.Lobby.receiveChallengeRankReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveChallengeRankReward>;
  }

  receiveCharacterRewards(
    payload: Types.ReqReceiveCharacterRewards = {},
  ): Promise<Types.ResReceiveCharacterRewards> {
    return this.session.request(
      "lq.Lobby.receiveCharacterRewards",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveCharacterRewards>;
  }

  receiveEndingReward(
    payload: Types.ReqFinishedEnding = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.receiveEndingReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  receiveRPGReward(
    payload: Types.ReqReceiveRPGReward = {},
  ): Promise<Types.ResReceiveRPGRewards> {
    return this.session.request(
      "lq.Lobby.receiveRPGReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveRPGRewards>;
  }

  receiveRPGRewards(
    payload: Types.ReqReceiveRPGRewards = {},
  ): Promise<Types.ResReceiveRPGRewards> {
    return this.session.request(
      "lq.Lobby.receiveRPGRewards",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveRPGRewards>;
  }

  receiveUpgradeActivityReward(
    payload: Types.ReqReceiveUpgradeActivityReward = {},
  ): Promise<Types.ResReceiveUpgradeActivityReward> {
    return this.session.request(
      "lq.Lobby.receiveUpgradeActivityReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveUpgradeActivityReward>;
  }

  receiveVersionReward(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.receiveVersionReward",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  receiveVillageBuildingReward(
    payload: Types.ReqReceiveVillageBuildingReward = {},
  ): Promise<Types.ResReceiveVillageBuildingReward> {
    return this.session.request(
      "lq.Lobby.receiveVillageBuildingReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveVillageBuildingReward>;
  }

  receiveVillageTripReward(
    payload: Types.ReqReceiveVillageTripReward = {},
  ): Promise<Types.ResReceiveVillageTripReward> {
    return this.session.request(
      "lq.Lobby.receiveVillageTripReward",
      payload as JsonObject,
    ) as Promise<Types.ResReceiveVillageTripReward>;
  }

  recoverCombiningRecycle(
    payload: Types.ReqRecoverCombiningRecycle = {},
  ): Promise<Types.ResRecoverCombiningRecycle> {
    return this.session.request(
      "lq.Lobby.recoverCombiningRecycle",
      payload as JsonObject,
    ) as Promise<Types.ResRecoverCombiningRecycle>;
  }

  refreshChallenge(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResRefreshChallenge> {
    return this.session.request(
      "lq.Lobby.refreshChallenge",
      payload as JsonObject,
    ) as Promise<Types.ResRefreshChallenge>;
  }

  refreshDailyTask(
    payload: Types.ReqRefreshDailyTask = {},
  ): Promise<Types.ResRefreshDailyTask> {
    return this.session.request(
      "lq.Lobby.refreshDailyTask",
      payload as JsonObject,
    ) as Promise<Types.ResRefreshDailyTask>;
  }

  refreshGameObserveAuth(
    payload: Types.ReqRefreshGameObserveAuth = {},
  ): Promise<Types.ResRefreshGameObserveAuth> {
    return this.session.request(
      "lq.Lobby.refreshGameObserveAuth",
      payload as JsonObject,
    ) as Promise<Types.ResRefreshGameObserveAuth>;
  }

  refreshZHPShop(
    payload: Types.ReqReshZHPShop = {},
  ): Promise<Types.ResRefreshZHPShop> {
    return this.session.request(
      "lq.Lobby.refreshZHPShop",
      payload as JsonObject,
    ) as Promise<Types.ResRefreshZHPShop>;
  }

  remarkFriend(payload: Types.ReqRemarkFriend = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.remarkFriend",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  removeCollectedGameRecord(
    payload: Types.ReqRemoveCollectedGameRecord = {},
  ): Promise<Types.ResRemoveCollectedGameRecord> {
    return this.session.request(
      "lq.Lobby.removeCollectedGameRecord",
      payload as JsonObject,
    ) as Promise<Types.ResRemoveCollectedGameRecord>;
  }

  removeFriend(payload: Types.ReqRemoveFriend = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.removeFriend",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  replySNS(payload: Types.ReqReplySNS = {}): Promise<Types.ResReplySNS> {
    return this.session.request(
      "lq.Lobby.replySNS",
      payload as JsonObject,
    ) as Promise<Types.ResReplySNS>;
  }

  resolveFestivalActivityEvent(
    payload: Types.ReqResolveFestivalActivityEvent = {},
  ): Promise<Types.ResResolveFestivalActivityEvent> {
    return this.session.request(
      "lq.Lobby.resolveFestivalActivityEvent",
      payload as JsonObject,
    ) as Promise<Types.ResResolveFestivalActivityEvent>;
  }

  resolveFestivalActivityProposal(
    payload: Types.ReqResolveFestivalActivityProposal = {},
  ): Promise<Types.ResResolveFestivalActivityProposal> {
    return this.session.request(
      "lq.Lobby.resolveFestivalActivityProposal",
      payload as JsonObject,
    ) as Promise<Types.ResResolveFestivalActivityProposal>;
  }

  richmanAcitivitySpecialMove(
    payload: Types.ReqRichmanSpecialMove = {},
  ): Promise<Types.ResRichmanNextMove> {
    return this.session.request(
      "lq.Lobby.richmanAcitivitySpecialMove",
      payload as JsonObject,
    ) as Promise<Types.ResRichmanNextMove>;
  }

  richmanActivityChestInfo(
    payload: Types.ReqRichmanChestInfo = {},
  ): Promise<Types.ResRichmanChestInfo> {
    return this.session.request(
      "lq.Lobby.richmanActivityChestInfo",
      payload as JsonObject,
    ) as Promise<Types.ResRichmanChestInfo>;
  }

  richmanActivityNextMove(
    payload: Types.ReqRichmanNextMove = {},
  ): Promise<Types.ResRichmanNextMove> {
    return this.session.request(
      "lq.Lobby.richmanActivityNextMove",
      payload as JsonObject,
    ) as Promise<Types.ResRichmanNextMove>;
  }

  roomKickPlayer(
    payload: Types.ReqRoomKickPlayer = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.roomKickPlayer",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  saveCommonViews(
    payload: Types.ReqSaveCommonViews = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.saveCommonViews",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  sayChatMessage(
    payload: Types.ReqSayChatMessage = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.sayChatMessage",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  searchAccountByEid(
    payload: Types.ReqSearchAccountByEidLobby = {},
  ): Promise<Types.ResSearchAccountbyEidLobby> {
    return this.session.request(
      "lq.Lobby.searchAccountByEid",
      payload as JsonObject,
    ) as Promise<Types.ResSearchAccountbyEidLobby>;
  }

  searchAccountById(
    payload: Types.ReqSearchAccountById = {},
  ): Promise<Types.ResSearchAccountById> {
    return this.session.request(
      "lq.Lobby.searchAccountById",
      payload as JsonObject,
    ) as Promise<Types.ResSearchAccountById>;
  }

  searchAccountByPattern(
    payload: Types.ReqSearchAccountByPattern = {},
  ): Promise<Types.ResSearchAccountByPattern> {
    return this.session.request(
      "lq.Lobby.searchAccountByPattern",
      payload as JsonObject,
    ) as Promise<Types.ResSearchAccountByPattern>;
  }

  selectChestChooseGroupActivity(
    payload: Types.ReqSelectChestChooseGroupActivity = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.selectChestChooseGroupActivity",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  selectChestChooseUpActivity(
    payload: Types.ReqSelectChestChooseUp = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.selectChestChooseUpActivity",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  sellItem(payload: Types.ReqSellItem = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.sellItem",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  sendActivityGiftToFriend(
    payload: Types.ReqSendActivityGiftToFriend = {},
  ): Promise<Types.ResSendActivityGiftToFriend> {
    return this.session.request(
      "lq.Lobby.sendActivityGiftToFriend",
      payload as JsonObject,
    ) as Promise<Types.ResSendActivityGiftToFriend>;
  }

  sendClientMessage(
    payload: Types.ReqSendClientMessage = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.sendClientMessage",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  sendGiftToCharacter(
    payload: Types.ReqSendGiftToCharacter = {},
  ): Promise<Types.ResSendGiftToCharacter> {
    return this.session.request(
      "lq.Lobby.sendGiftToCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResSendGiftToCharacter>;
  }

  setAccountFavoriteHu(
    payload: Types.ReqSetAccountFavoriteHu = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.setAccountFavoriteHu",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  setActivityBuff(
    payload: Types.ReqSetActivityBuff = {},
  ): Promise<Types.ResActivityBuff> {
    return this.session.request(
      "lq.Lobby.setActivityBuff",
      payload as JsonObject,
    ) as Promise<Types.ResActivityBuff>;
  }

  setFriendRoomRandomBotChar(
    payload: Types.ReqSetFriendRoomRandomBotChar = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.setFriendRoomRandomBotChar",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  setHiddenCharacter(
    payload: Types.ReqSetHiddenCharacter = {},
  ): Promise<Types.ResSetHiddenCharacter> {
    return this.session.request(
      "lq.Lobby.setHiddenCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResSetHiddenCharacter>;
  }

  setHiddenHandsView(
    payload: Types.ReqSetHiddenHandsView = {},
  ): Promise<Types.ResSetHiddenHandsView> {
    return this.session.request(
      "lq.Lobby.setHiddenHandsView",
      payload as JsonObject,
    ) as Promise<Types.ResSetHiddenHandsView>;
  }

  setLoadingImage(
    payload: Types.ReqSetLoadingImage = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.setLoadingImage",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  setRandomCharacter(
    payload: Types.ReqRandomCharacter = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.setRandomCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  setVerifiedHidden(
    payload: Types.ReqSetVerifiedHidden = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.setVerifiedHidden",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  setVillageWorker(
    payload: Types.ReqSetVillageWorker = {},
  ): Promise<Types.ResSetVillageWorker> {
    return this.session.request(
      "lq.Lobby.setVillageWorker",
      payload as JsonObject,
    ) as Promise<Types.ResSetVillageWorker>;
  }

  shootActivityAttackEnemies(
    payload: Types.ReqShootActivityAttackEnemies = {},
  ): Promise<Types.ResShootActivityAttackEnemies> {
    return this.session.request(
      "lq.Lobby.shootActivityAttackEnemies",
      payload as JsonObject,
    ) as Promise<Types.ResShootActivityAttackEnemies>;
  }

  shopPurchase(
    payload: Types.ReqShopPurchase = {},
  ): Promise<Types.ResShopPurchase> {
    return this.session.request(
      "lq.Lobby.shopPurchase",
      payload as JsonObject,
    ) as Promise<Types.ResShopPurchase>;
  }

  signup(
    payload: Types.ReqSignupAccount = {},
  ): Promise<Types.ResSignupAccount> {
    return this.session.request(
      "lq.Lobby.signup",
      payload as JsonObject,
    ) as Promise<Types.ResSignupAccount>;
  }

  signupCustomizedContest(
    payload: Types.ReqSignupCustomizedContest = {},
  ): Promise<Types.ResSignupCustomizedContest> {
    return this.session.request(
      "lq.Lobby.signupCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResSignupCustomizedContest>;
  }

  simV2ActivityEndMatch(
    payload: Types.ReqSimV2ActivityEndMatch = {},
  ): Promise<Types.ResSimV2ActivityEndMatch> {
    return this.session.request(
      "lq.Lobby.simV2ActivityEndMatch",
      payload as JsonObject,
    ) as Promise<Types.ResSimV2ActivityEndMatch>;
  }

  simV2ActivityFetchInfo(
    payload: Types.ReqSimV2ActivityFetchInfo = {},
  ): Promise<Types.ResSimV2ActivityFetchInfo> {
    return this.session.request(
      "lq.Lobby.simV2ActivityFetchInfo",
      payload as JsonObject,
    ) as Promise<Types.ResSimV2ActivityFetchInfo>;
  }

  simV2ActivityGiveUp(
    payload: Types.ReqSimV2ActivityGiveUp = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.simV2ActivityGiveUp",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  simV2ActivitySelectEvent(
    payload: Types.ReqSimV2ActivitySelectEvent = {},
  ): Promise<Types.ResSimV2ActivitySelectEvent> {
    return this.session.request(
      "lq.Lobby.simV2ActivitySelectEvent",
      payload as JsonObject,
    ) as Promise<Types.ResSimV2ActivitySelectEvent>;
  }

  simV2ActivitySetUpgrade(
    payload: Types.ReqSimV2ActivitySetUpgrade = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.simV2ActivitySetUpgrade",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  simV2ActivityStartMatch(
    payload: Types.ReqSimV2ActivityStartMatch = {},
  ): Promise<Types.ResSimV2ActivityStartMatch> {
    return this.session.request(
      "lq.Lobby.simV2ActivityStartMatch",
      payload as JsonObject,
    ) as Promise<Types.ResSimV2ActivityStartMatch>;
  }

  simV2ActivityStartSeason(
    payload: Types.ReqSimV2ActivityStartSeason = {},
  ): Promise<Types.ResSimV2ActivityStartSeason> {
    return this.session.request(
      "lq.Lobby.simV2ActivityStartSeason",
      payload as JsonObject,
    ) as Promise<Types.ResSimV2ActivityStartSeason>;
  }

  simV2ActivityTrain(
    payload: Types.ReqSimV2ActivityTrain = {},
  ): Promise<Types.ResSimV2ActivityTrain> {
    return this.session.request(
      "lq.Lobby.simV2ActivityTrain",
      payload as JsonObject,
    ) as Promise<Types.ResSimV2ActivityTrain>;
  }

  simulationActivityTrain(
    payload: Types.ReqSimulationActivityTrain = {},
  ): Promise<Types.ResSimulationActivityTrain> {
    return this.session.request(
      "lq.Lobby.simulationActivityTrain",
      payload as JsonObject,
    ) as Promise<Types.ResSimulationActivityTrain>;
  }

  snowballActivityFinishBattle(
    payload: Types.ReqSnowballActivityFinishBattle = {},
  ): Promise<Types.ResSnowballActivityFinishBattle> {
    return this.session.request(
      "lq.Lobby.snowballActivityFinishBattle",
      payload as JsonObject,
    ) as Promise<Types.ResSnowballActivityFinishBattle>;
  }

  snowballActivityReceiveReward(
    payload: Types.ReqSnowballActivityReceiveReward = {},
  ): Promise<Types.ResSnowballActivityReceiveReward> {
    return this.session.request(
      "lq.Lobby.snowballActivityReceiveReward",
      payload as JsonObject,
    ) as Promise<Types.ResSnowballActivityReceiveReward>;
  }

  snowballActivityStartBattle(
    payload: Types.ReqSnowballActivityStartBattle = {},
  ): Promise<Types.ResSnowballActivityStartBattle> {
    return this.session.request(
      "lq.Lobby.snowballActivityStartBattle",
      payload as JsonObject,
    ) as Promise<Types.ResSnowballActivityStartBattle>;
  }

  snowballActivityUpgrade(
    payload: Types.ReqSnowballActivityUpgrade = {},
  ): Promise<Types.ResSnowballActivityUpgrade> {
    return this.session.request(
      "lq.Lobby.snowballActivityUpgrade",
      payload as JsonObject,
    ) as Promise<Types.ResSnowballActivityUpgrade>;
  }

  solveGooglePayOrderV3(
    payload: Types.ReqSolveGooglePlayOrderV3 = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.solveGooglePayOrderV3",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  solveGooglePlayOrder(
    payload: Types.ReqSolveGooglePlayOrder = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.solveGooglePlayOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  startCustomizedContest(
    payload: Types.ReqStartCustomizedContest = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.startCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  startRoom(payload: Types.ReqRoomStart = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.startRoom",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  startSimulationActivityGame(
    payload: Types.ReqStartSimulationActivityGame = {},
  ): Promise<Types.ResStartSimulationActivityGame> {
    return this.session.request(
      "lq.Lobby.startSimulationActivityGame",
      payload as JsonObject,
    ) as Promise<Types.ResStartSimulationActivityGame>;
  }

  startUnifiedMatch(
    payload: Types.ReqStartUnifiedMatch = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.startUnifiedMatch",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  startVillageTrip(
    payload: Types.ReqStartVillageTrip = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.startVillageTrip",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  stopCustomizedContest(
    payload: Types.ReqStopCustomizedContest = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.stopCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  storyActivityReceiveAllFinishReward(
    payload: Types.ReqStoryActivityReceiveAllFinishReward = {},
  ): Promise<Types.ResStoryReward> {
    return this.session.request(
      "lq.Lobby.storyActivityReceiveAllFinishReward",
      payload as JsonObject,
    ) as Promise<Types.ResStoryReward>;
  }

  storyActivityReceiveEndingReward(
    payload: Types.ReqStoryActivityReceiveEndingReward = {},
  ): Promise<Types.ResStoryReward> {
    return this.session.request(
      "lq.Lobby.storyActivityReceiveEndingReward",
      payload as JsonObject,
    ) as Promise<Types.ResStoryReward>;
  }

  storyActivityReceiveFinishReward(
    payload: Types.ReqStoryActivityReceiveFinishReward = {},
  ): Promise<Types.ResStoryReward> {
    return this.session.request(
      "lq.Lobby.storyActivityReceiveFinishReward",
      payload as JsonObject,
    ) as Promise<Types.ResStoryReward>;
  }

  storyActivityUnlock(
    payload: Types.ReqStoryActivityUnlock = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.storyActivityUnlock",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  storyActivityUnlockEnding(
    payload: Types.ReqStoryActivityUnlockEnding = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.storyActivityUnlockEnding",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  storyActivityUnlockEndingAndReceive(
    payload: Types.ReqStoryActivityUnlockEndingAndReceive = {},
  ): Promise<Types.ResStoryActivityUnlockEndingAndReceive> {
    return this.session.request(
      "lq.Lobby.storyActivityUnlockEndingAndReceive",
      payload as JsonObject,
    ) as Promise<Types.ResStoryActivityUnlockEndingAndReceive>;
  }

  submitQuestionnaire(
    payload: Types.ReqSubmitQuestionnaire = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.submitQuestionnaire",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  takeAttachmentFromMail(
    payload: Types.ReqTakeAttachment = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.takeAttachmentFromMail",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  taskRequest(payload: Types.ReqTaskRequest = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.taskRequest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  unbindPhoneNumber(
    payload: Types.ReqUnbindPhoneNumber = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.unbindPhoneNumber",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  unfollowCustomizedContest(
    payload: Types.ReqTargetCustomizedContest = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.unfollowCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  unlockActivitySpot(
    payload: Types.ReqUnlockActivitySpot = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.unlockActivitySpot",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  unlockActivitySpotEnding(
    payload: Types.ReqUnlockActivitySpotEnding = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.unlockActivitySpotEnding",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateAccountSettings(
    payload: Types.ReqUpdateAccountSettings = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateAccountSettings",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateCharacterSort(
    payload: Types.ReqUpdateCharacterSort = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateCharacterSort",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateClientValue(
    payload: Types.ReqUpdateClientValue = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateClientValue",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateCommentSetting(
    payload: Types.ReqUpdateCommentSetting = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateCommentSetting",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateIDCardInfo(
    payload: Types.ReqUpdateIDCardInfo = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateIDCardInfo",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateManagerCustomizedContest(
    payload: Types.ReqUpdateManagerCustomizedContest = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateManagerCustomizedContest",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  updateReadComment(
    payload: Types.ReqUpdateReadComment = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.updateReadComment",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  upgradeActivityBuff(
    payload: Types.ReqUpgradeActivityBuff = {},
  ): Promise<Types.ResActivityBuff> {
    return this.session.request(
      "lq.Lobby.upgradeActivityBuff",
      payload as JsonObject,
    ) as Promise<Types.ResActivityBuff>;
  }

  upgradeActivityLevel(
    payload: Types.ReqUpgradeActivityLevel = {},
  ): Promise<Types.ResUpgradeActivityLevel> {
    return this.session.request(
      "lq.Lobby.upgradeActivityLevel",
      payload as JsonObject,
    ) as Promise<Types.ResUpgradeActivityLevel>;
  }

  upgradeChallenge(
    payload: Types.ReqCommon = {},
  ): Promise<Types.ResUpgradeChallenge> {
    return this.session.request(
      "lq.Lobby.upgradeChallenge",
      payload as JsonObject,
    ) as Promise<Types.ResUpgradeChallenge>;
  }

  upgradeCharacter(
    payload: Types.ReqUpgradeCharacter = {},
  ): Promise<Types.ResUpgradeCharacter> {
    return this.session.request(
      "lq.Lobby.upgradeCharacter",
      payload as JsonObject,
    ) as Promise<Types.ResUpgradeCharacter>;
  }

  upgradeVillageBuilding(
    payload: Types.ReqUpgradeVillageBuilding = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.upgradeVillageBuilding",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  useBagItem(payload: Types.ReqUseBagItem = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.useBagItem",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  useCommonView(
    payload: Types.ReqUseCommonView = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.useCommonView",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  useGiftCode(
    payload: Types.ReqUseGiftCode = {},
  ): Promise<Types.ResUseGiftCode> {
    return this.session.request(
      "lq.Lobby.useGiftCode",
      payload as JsonObject,
    ) as Promise<Types.ResUseGiftCode>;
  }

  useSpecialGiftCode(
    payload: Types.ReqUseGiftCode = {},
  ): Promise<Types.ResUseSpecialGiftCode> {
    return this.session.request(
      "lq.Lobby.useSpecialGiftCode",
      payload as JsonObject,
    ) as Promise<Types.ResUseSpecialGiftCode>;
  }

  useTitle(payload: Types.ReqUseTitle = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.useTitle",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  userComplain(payload: Types.ReqUserComplain = {}): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.userComplain",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  verfifyCodeForSecure(
    payload: Types.ReqVerifyCodeForSecure = {},
  ): Promise<Types.ResVerfiyCodeForSecure> {
    return this.session.request(
      "lq.Lobby.verfifyCodeForSecure",
      payload as JsonObject,
    ) as Promise<Types.ResVerfiyCodeForSecure>;
  }

  verificationIAPOrder(
    payload: Types.ReqVerificationIAPOrder = {},
  ): Promise<Types.ResVerificationIAPOrder> {
    return this.session.request(
      "lq.Lobby.verificationIAPOrder",
      payload as JsonObject,
    ) as Promise<Types.ResVerificationIAPOrder>;
  }

  verifyMyCardOrder(
    payload: Types.ReqVerifyMyCardOrder = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.verifyMyCardOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  verifySteamOrder(
    payload: Types.ReqVerifySteamOrder = {},
  ): Promise<Types.ResCommon> {
    return this.session.request(
      "lq.Lobby.verifySteamOrder",
      payload as JsonObject,
    ) as Promise<Types.ResCommon>;
  }

  voteActivity(
    payload: Types.ReqVoteActivity = {},
  ): Promise<Types.ResVoteActivity> {
    return this.session.request(
      "lq.Lobby.voteActivity",
      payload as JsonObject,
    ) as Promise<Types.ResVoteActivity>;
  }

  yostarDeleteAccount(
    payload: Types.ReqYostarDeleteAccount = {},
  ): Promise<Types.ResYostarDeleteAccount> {
    return this.session.request(
      "lq.Lobby.yostarDeleteAccount",
      payload as JsonObject,
    ) as Promise<Types.ResYostarDeleteAccount>;
  }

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
}
