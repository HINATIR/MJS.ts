/* eslint-disable */
// このファイルは scripts/generate-protobuf-api.mjs から自動生成されます。
// 直接編集せず、npm run generate を実行してください。

export type JsonObject = Record<string, unknown>;

export interface ClientOptions {
  protoPath?: string | string[];
  timeoutMs?: number;
  headers?: Record<string, string>;
}

export interface RequestOptions {
  requestType?: string | null;
  responseType?: string | null;
  payloadBytes?: Uint8Array;
  wrapRpcRequest?: boolean;
  timeoutMs?: number;
}

export interface DecodedResponse<T = JsonObject> {
  apiName: string;
  sequenceId: number;
  error: JsonObject | null;
  payload: T | null;
  payloadBytes: Buffer;
  rpcResponse: JsonObject | null;
  rpcResponseBytes: Buffer;
  raw: Buffer;
}

export interface SessionOptions extends ClientOptions {
  token: string;
  uid: string;
  gatewayUrl?: string;
  routeId?: string;
  clientType?: string;
  clientVersionUrl?: string;
  resourceVersion?: string;
  clientVersion?: string;
  oauthType?: number;
  heartbeatIntervalMs?: number;
  contract?: string;
  randomKey?: string;
  userAgent?: string;
  client?: import("./client.js").MajsoulWssClient;
}

export enum GamePlayerState {
  NULL = 0,
  AUTH = 1,
  SYNCING = 2,
  READY = 3,
}

export interface Error {
  code?: number;
  u32_params?: number[];
  str_params?: string[];
  json_param?: string;
  level?: number;
  message?: string;
}

export interface Wrapper {
  name?: string;
  data?: Buffer;
}

export interface NetworkEndpoint {
  family?: string;
  address?: string;
  port?: number;
}

export interface ReqCommon {}

export interface ResCommon {
  error?: Error;
}

export interface StringDirty {
  dirty?: boolean;
  value?: string;
}

export interface StringArrayDirty {
  dirty?: boolean;
  value?: string[];
}

export interface UInt32ArrayDirty {
  dirty?: boolean;
  value?: number[];
}

export interface UInt32Dirty {
  dirty?: boolean;
  value?: number;
}

export interface ResAccountUpdate {
  error?: Error;
  update?: AccountUpdate;
}

export interface AntiAddiction {
  online_duration?: number;
}

export interface HighestHuRecord {
  fanshu?: number;
  doranum?: number;
  title?: string;
  hands?: string[];
  ming?: string[];
  hupai?: string;
  title_id?: number;
}

export interface AccountMahjongStatistic {
  final_position_counts?: number[];
  recent_round?: RoundSummary;
  recent_hu?: HuSummary;
  highest_hu?: HighestHuRecord;
  recent_20_hu_summary?: Liqi20Summary;
  recent_10_hu_summary?: LiQi10Summary;
  recent_10_game_result?: GameResult[];
}

export interface RoundSummary {
  total_count?: number;
  rong_count?: number;
  zimo_count?: number;
  fangchong_count?: number;
}

export interface HuSummary {
  total_count?: number;
  dora_round_count?: number;
  total_fan?: number;
}

export interface Liqi20Summary {
  total_count?: number;
  total_lidora_count?: number;
  average_hu_point?: number;
}

export interface LiQi10Summary {
  total_xuanshang?: number;
  total_fanshu?: number;
}

export interface GameResult {
  rank?: number;
  final_point?: number;
}

export interface AccountStatisticData {
  mahjong_category?: number;
  game_category?: number;
  statistic?: AccountMahjongStatistic;
  game_type?: number;
}

export interface AccountLevel {
  id?: number;
  score?: number;
}

export interface ViewSlot {
  slot?: number;
  item_id?: number;
  type?: number;
  item_id_list?: number[];
}

export interface FavoriteHu {
  category?: number;
  type?: number;
  hu?: HighestHuRecord;
  mode?: number;
}

export interface Account {
  account_id?: number;
  nickname?: string;
  login_time?: number;
  logout_time?: number;
  room_id?: number;
  anti_addiction?: AntiAddiction;
  title?: number;
  signature?: string;
  email?: string;
  email_verify?: number;
  gold?: number;
  diamond?: number;
  avatar_id?: number;
  vip?: number;
  birthday?: number;
  phone?: string;
  phone_verify?: number;
  platform_diamond?: PlatformDiamond[];
  level?: AccountLevel;
  level3?: AccountLevel;
  avatar_frame?: number;
  skin_ticket?: number;
  platform_skin_ticket?: PlatformSkinTicket[];
  verified?: number;
  challenge_levels?: ChallengeLevel[];
  achievement_count?: AchievementCount[];
  frozen_state?: number;
  loading_image?: number[];
  favorite_hu?: FavoriteHu[];
  badges?: Badge[];
}

export interface PlatformDiamond {
  id?: number;
  count?: number;
}

export interface PlatformSkinTicket {
  id?: number;
  count?: number;
}

export interface ChallengeLevel {
  season?: number;
  level?: number;
  rank?: number;
}

export interface AchievementCount {
  rare?: number;
  count?: number;
}

export interface Badge {
  id?: number;
  achieved_time?: number;
  achieved_counter?: number;
}

export interface AccountOwnerData {
  unlock_characters?: number[];
}

export interface AccountUpdate {
  numerical?: NumericalUpdate[];
  character?: CharacterUpdate;
  bag?: BagUpdate;
  achievement?: AchievementUpdate;
  shilian?: AccountShiLian;
  daily_task?: DailyTaskUpdate;
  title?: TitleUpdate;
  new_recharged_list?: number[];
  activity_task?: TaskUpdate;
  activity_flip_task?: TaskUpdate;
  activity_period_task?: TaskUpdate;
  activity_random_task?: TaskUpdate;
  challenge?: AccountChallengeUpdate;
  ab_match?: AccountABMatchUpdate;
  activity?: AccountActivityUpdate;
  activity_segment_task?: SegmentTaskUpdate;
  month_ticket?: MonthTicketUpdate;
  main_character?: MainCharacterUpdate;
  badge?: BadgeUpdate;
}

export interface NumericalUpdate {
  id?: number;
  final?: number;
}

export interface CharacterUpdate {
  characters?: Character[];
  skins?: number[];
  finished_endings?: number[];
  rewarded_endings?: number[];
}

export interface AchievementUpdate {
  progresses?: AchievementProgress[];
  rewarded_group?: number[];
}

export interface DailyTaskUpdate {
  progresses?: TaskProgress[];
  task_list?: number[];
}

export interface TitleUpdate {
  new_titles?: number[];
  remove_titles?: number[];
}

export interface TaskUpdate {
  progresses?: TaskProgress[];
  task_list?: number[];
}

export interface AccountChallengeUpdate {
  progresses?: TaskProgress[];
  level?: number;
  refresh_count?: number;
  match_count?: number;
  ticket_id?: number;
  task_list?: number[];
  rewarded_season?: number[];
}

export interface AccountABMatchUpdate {
  match_id?: number;
  match_count?: number;
  buy_in_count?: number;
  point?: number;
  rewarded?: boolean;
  match_max_point?: MatchPoint[];
  quit?: boolean;
}

export interface MatchPoint {
  match_id?: number;
  point?: number;
}

export interface SegmentTaskUpdate {
  progresses?: SegmentTaskProgress[];
  task_list?: number[];
}

export interface MonthTicketUpdate {
  end_time?: number;
  last_pay_time?: number;
}

export interface MainCharacterUpdate {
  character_id?: number;
  skin_id?: number;
}

export interface BadgeUpdate {
  progresses?: BadgeAchieveProgress[];
}

export interface ContestGameMetaData {
  type_list?: ContestTypeZoneData[];
  rank_type?: number;
}

export interface ContestTypeZoneData {
  zone?: number;
  contest_type?: number;
}

export interface GameMetaData {
  room_id?: number;
  mode_id?: number;
  contest_uid?: number;
  contest_info?: ContestGameMetaData;
}

export interface AccountPlayingGame {
  game_uuid?: string;
  category?: number;
  meta?: GameMetaData;
}

export interface RandomCharacter {
  character_id?: number;
  skin_id?: number;
}

export interface AccountCacheView {
  cache_version?: number;
  account_id?: number;
  nickname?: string;
  login_time?: number;
  logout_time?: number;
  is_online?: boolean;
  room_id?: number;
  title?: number;
  avatar_id?: number;
  vip?: number;
  level?: AccountLevel;
  playing_game?: AccountPlayingGame;
  level3?: AccountLevel;
  avatar_frame?: number;
  verified?: number;
  ban_deadline?: number;
  comment_ban?: number;
  ban_state?: number;
}

export interface PlayerBaseView {
  account_id?: number;
  avatar_id?: number;
  title?: number;
  nickname?: string;
  level?: AccountLevel;
  level3?: AccountLevel;
  avatar_frame?: number;
  verified?: number;
  is_banned?: number;
}

export interface PlayerGameView {
  account_id?: number;
  avatar_id?: number;
  title?: number;
  nickname?: string;
  level?: AccountLevel;
  character?: Character;
  level3?: AccountLevel;
  avatar_frame?: number;
  verified?: number;
  views?: ViewSlot[];
  team_id?: number;
  team_name?: string;
}

export interface GameSetting {
  emoji_switch?: number;
}

export interface GameMode {
  mode?: number;
  ai?: boolean;
  extendinfo?: string;
  detail_rule?: GameDetailRule;
  testing_environment?: GameTestingEnvironmentSet;
  game_setting?: GameSetting;
}

export interface GameTestingEnvironmentSet {
  paixing?: number;
  left_count?: number;
  field_spell_var?: number;
}

export interface GameDetailRule {
  time_fixed?: number;
  time_add?: number;
  dora_count?: number;
  shiduan?: number;
  init_point?: number;
  fandian?: number;
  can_jifei?: boolean;
  tianbian_value?: number;
  liqibang_value?: number;
  changbang_value?: number;
  noting_fafu_1?: number;
  noting_fafu_2?: number;
  noting_fafu_3?: number;
  have_liujumanguan?: boolean;
  have_qieshangmanguan?: boolean;
  have_biao_dora?: boolean;
  have_gang_biao_dora?: boolean;
  ming_dora_immediately_open?: boolean;
  have_li_dora?: boolean;
  have_gang_li_dora?: boolean;
  have_sifenglianda?: boolean;
  have_sigangsanle?: boolean;
  have_sijializhi?: boolean;
  have_jiuzhongjiupai?: boolean;
  have_sanjiahele?: boolean;
  have_toutiao?: boolean;
  have_helelianzhuang?: boolean;
  have_helezhongju?: boolean;
  have_tingpailianzhuang?: boolean;
  have_tingpaizhongju?: boolean;
  have_yifa?: boolean;
  have_nanruxiru?: boolean;
  jingsuanyuandian?: number;
  shunweima_2?: number;
  shunweima_3?: number;
  shunweima_4?: number;
  bianjietishi?: boolean;
  ai_level?: number;
  have_zimosun?: boolean;
  disable_multi_yukaman?: boolean;
  fanfu?: number;
  guyi_mode?: number;
  dora3_mode?: number;
  begin_open_mode?: number;
  jiuchao_mode?: number;
  muyu_mode?: number;
  open_hand?: number;
  xuezhandaodi?: number;
  huansanzhang?: number;
  chuanma?: number;
  reveal_discard?: number;
  field_spell_mode?: number;
  zhanxing?: number;
  tianming_mode?: number;
  disable_leijiyiman?: boolean;
  disable_double_yakuman?: number;
  disable_composite_yakuman?: number;
  enable_shiti?: number;
  enable_nontsumo_liqi?: number;
  disable_double_wind_four_fu?: number;
  disable_angang_guoshi?: number;
  enable_renhe?: number;
  enable_baopai_extend_settings?: number;
  yongchang_mode?: number;
  hunzhiyiji_mode?: number;
  wanxiangxiuluo_mode?: number;
  beishuizhizhan_mode?: number;
  amusement_switches?: number[];
}

export interface Room {
  room_id?: number;
  owner_id?: number;
  mode?: GameMode;
  max_player_count?: number;
  persons?: PlayerGameView[];
  ready_list?: number[];
  is_playing?: boolean;
  public_live?: boolean;
  robot_count?: number;
  tournament_id?: number;
  seq?: number;
  pre_rule?: string;
  robots?: PlayerGameView[];
  positions?: number[];
}

export interface GameEndResult {
  players?: PlayerItem[];
}

export interface PlayerItem {
  seat?: number;
  total_point?: number;
  part_point_1?: number;
  part_point_2?: number;
  grading_score?: number;
  gold?: number;
}

export interface GameConnectInfo {
  connect_token?: string;
  game_uuid?: string;
  location?: string;
}

export interface ItemGainRecord {
  item_id?: number;
  count?: number;
}

export interface ItemGainRecords {
  record_time?: number;
  limit_source_id?: number;
  records?: ItemGainRecord[];
}

export interface FakeRandomRecords {
  item_id?: number;
  special_item_id?: number;
  gain_count?: number;
  gain_history?: number[];
}

export interface Item {
  item_id?: number;
  stack?: number;
}

export interface Bag {
  items?: Item[];
  daily_gain_record?: ItemGainRecords[];
}

export interface BagUpdate {
  update_items?: Item[];
  update_daily_gain_record?: ItemGainRecords[];
}

export interface RewardSlot {
  id?: number;
  count?: number;
}

export interface OpenResult {
  reward?: RewardSlot;
  replace?: RewardSlot;
}

export interface RewardPlusResult {
  id?: number;
  count?: number;
  exchange?: Exchange;
}

export interface Exchange {
  id?: number;
  count?: number;
  exchange?: number;
}

export interface ExecuteReward {
  reward?: RewardSlot;
  replace?: RewardSlot;
  replace_count?: number;
}

export interface ExecuteResult {
  id?: number;
  count?: number;
}

export interface I18nContext {
  lang?: string;
  context?: string;
}

export interface Mail {
  mail_id?: number;
  state?: number;
  take_attachment?: boolean;
  title?: string;
  content?: string;
  attachments?: RewardSlot[];
  create_time?: number;
  expire_time?: number;
  reference_id?: number;
  title_i18n?: I18nContext[];
  content_i18n?: I18nContext[];
  template_id?: number;
}

export interface AchievementProgress {
  id?: number;
  counter?: number;
  achieved?: boolean;
  rewarded?: boolean;
  achieved_time?: number;
}

export interface BadgeAchieveProgress {
  id?: number;
  counter?: number;
  achieved_counter?: number;
  achieved_time?: number;
}

export interface AccountStatisticByGameMode {
  mode?: number;
  game_count_sum?: number;
  game_final_position?: number[];
  fly_count?: number;
  gold_earn_sum?: number;
  round_count_sum?: number;
  dadian_sum?: number;
  round_end?: RoundEndData[];
  ming_count_sum?: number;
  liqi_count_sum?: number;
  xun_count_sum?: number;
  highest_lianzhuang?: number;
  score_earn_sum?: number;
  rank_score?: RankScore[];
}

export interface RoundEndData {
  type?: number;
  sum?: number;
}

export interface RankScore {
  rank?: number;
  score_sum?: number;
  count?: number;
}

export interface AccountStatisticByFan {
  fan_id?: number;
  sum?: number;
}

export interface AccountFanAchieved {
  mahjong_category?: number;
  fan?: AccountStatisticByFan[];
  liujumanguan?: number;
}

export interface AccountDetailStatistic {
  game_mode?: AccountStatisticByGameMode[];
  fan?: AccountStatisticByFan[];
  liujumanguan?: number;
  fan_achieved?: AccountFanAchieved[];
}

export interface AccountDetailStatisticByCategory {
  category?: number;
  detail_statistic?: AccountDetailStatistic;
}

export interface AccountDetailStatisticV2 {
  friend_room_statistic?: AccountDetailStatistic;
  rank_statistic?: RankStatistic;
  customized_contest_statistic?: CustomizedContestStatistic;
  leisure_match_statistic?: AccountDetailStatistic;
  challenge_match_statistic?: ChallengeStatistic;
  activity_match_statistic?: AccountDetailStatistic;
  ab_match_statistic?: AccountDetailStatistic;
}

export interface RankStatistic {
  total_statistic?: RankData;
  month_statistic?: RankData;
  month_refresh_time?: number;
}

export interface RankData {
  all_level_statistic?: AccountDetailStatistic;
  level_data_list?: RankLevelData[];
}

export interface RankLevelData {
  rank_level?: number;
  statistic?: AccountDetailStatistic;
}

export interface CustomizedContestStatistic {
  total_statistic?: AccountDetailStatistic;
  month_statistic?: AccountDetailStatistic;
  month_refresh_time?: number;
}

export interface ChallengeStatistic {
  all_season?: AccountDetailStatistic;
  season_data_list?: SeasonData[];
}

export interface SeasonData {
  season_id?: number;
  statistic?: AccountDetailStatistic;
}

export interface AccountShiLian {
  step?: number;
  state?: number;
}

export interface ClientDeviceInfo {
  platform?: string;
  hardware?: string;
  os?: string;
  os_version?: string;
  is_browser?: boolean;
  software?: string;
  sale_platform?: string;
  hardware_vendor?: string;
  model_number?: string;
  screen_width?: number;
  screen_height?: number;
  user_agent?: string;
  screen_type?: number;
  device_id?: string;
}

export interface ClientVersionInfo {
  resource?: string;
  package?: string;
}

export interface Announcement {
  id?: number;
  title?: string;
  content?: string;
  header_image?: string;
}

export interface TaskProgress {
  id?: number;
  counter?: number;
  achieved?: boolean;
  rewarded?: boolean;
  failed?: boolean;
  rewarded_time?: number;
}

export interface GameConfig {
  category?: number;
  mode?: GameMode;
  meta?: GameMetaData;
}

export interface RPGState {
  player_damaged?: number;
  monster_damaged?: number;
  monster_seq?: number;
}

export interface RPGActivity {
  activity_id?: number;
  last_show_uuid?: string;
  last_played_uuid?: string;
  current_state?: RPGState;
  last_show_state?: RPGState;
  received_rewards?: number[];
  last_show_id?: number;
}

export interface ActivityArenaData {
  win_count?: number;
  lose_count?: number;
  activity_id?: number;
  enter_time?: number;
  daily_enter_count?: number;
  daily_enter_time?: number;
  max_win_count?: number;
  total_win_count?: number;
}

export interface FeedActivityData {
  activity_id?: number;
  feed_count?: number;
  friend_receive_data?: CountWithTimeData;
  friend_send_data?: CountWithTimeData;
  gift_inbox?: GiftBoxData[];
}

export interface CountWithTimeData {
  count?: number;
  last_update_time?: number;
}

export interface GiftBoxData {
  id?: number;
  item_id?: number;
  count?: number;
  from_account_id?: number;
  time?: number;
  received?: number;
}

export interface SegmentTaskProgress {
  id?: number;
  counter?: number;
  achieved?: boolean;
  rewarded?: boolean;
  failed?: boolean;
  reward_count?: number;
  achieved_count?: number;
}

export interface MineActivityData {
  dig_point?: Point[];
  map?: MineReward[];
  id?: number;
}

export interface AccountActivityUpdate {
  mine_data?: MineActivityData[];
  rpg_data?: RPGActivity[];
  feed_data?: ActivityFeedData[];
  spot_data?: ActivitySpotData[];
  friend_gift_data?: ActivityFriendGiftData[];
  upgrade_data?: ActivityUpgradeData[];
  gacha_data?: ActivityGachaUpdateData[];
  simulation_data?: ActivitySimulationData[];
  combining_data?: ActivityCombiningLQData[];
  village_data?: ActivityVillageData[];
  festival_data?: ActivityFestivalData[];
  island_data?: ActivityIslandData[];
  story_data?: ActivityStoryData[];
  choose_up_data?: ActivityChooseUpData[];
  simulation_v2_data?: SimulationV2Data[];
  quest_crew_data?: ActivityQuestCrewChanges[];
  shoot_data?: ActivityShootData[];
  bingo_data?: ActivityBingoData[];
  snowball_data?: ActivitySnowballValueChanges[];
  choose_group_up_data?: ActivityChooseGroupData[];
  mmo_data?: ActivityMMODataChanges[];
  activity_buff?: ActivityBuffDataArrayDirty;
  work_shop_data?: ActivityMajWorkshopChanges[];
}

export interface ActivityBuffDataArrayDirty {
  dirty?: boolean;
  value?: ActivityBuffData[];
}

export interface ActivityCombiningWorkbench {
  craft_id?: number;
  pos?: number;
}

export interface ActivityCombiningMenuData {
  menu_group?: number;
  generated?: MenuRequire[];
  multi_generated?: MenuRequire[];
}

export interface MenuRequire {
  level?: number;
  count?: number;
}

export interface ActivityCombiningOrderData {
  id?: number;
  pos?: number;
  unlock_day?: number;
  char_id?: number;
  finished_craft_id?: number[];
  craft_id?: number[];
}

export interface ActivityCombiningLQData {
  activity_id?: number;
  workbench?: ActivityCombiningWorkbench[];
  orders?: ActivityCombiningOrderData[];
  recycle_bin?: ActivityCombiningWorkbench;
  unlocked_craft?: number[];
  daily_bonus_count?: number;
}

export interface ActivityCombiningPoolData {
  group?: number;
  count?: number;
}

export interface ActivityCombiningData {
  activity_id?: number;
  workbench?: ActivityCombiningWorkbench[];
  orders?: ActivityCombiningOrderData[];
  recycle_bin?: ActivityCombiningWorkbench;
  menu?: ActivityCombiningMenuData;
  current_order_id?: number;
  bonus?: BonusData;
  unlocked_craft?: number[];
  craft_pool?: ActivityCombiningPoolData[];
  order_pool?: ActivityCombiningPoolData[];
}

export interface BonusData {
  count?: number;
  update_time?: number;
}

export interface VillageReward {
  id?: number;
  count?: number;
}

export interface VillageBuildingData {
  id?: number;
  reward?: VillageReward[];
  workers?: number[];
}

export interface VillageTripData {
  start_round?: number;
  dest_id?: number;
  reward?: VillageReward[];
  level?: number;
  info?: VillageTargetInfo;
}

export interface VillageTaskData {
  id?: number;
  completed_count?: number;
}

export interface VillageTargetInfo {
  nickname?: string;
  avatar?: number;
  avatar_frame?: number;
  title?: number;
  verified?: number;
}

export interface ActivityVillageData {
  activity_id?: number;
  buildings?: VillageBuildingData[];
  trip?: VillageTripData[];
  tasks?: VillageTaskData[];
  round?: number;
}

export interface TimeCounterData {
  count?: number;
  update_time?: number;
}

export interface SignedTimeCounterData {
  count?: number;
  update_time?: number;
}

export interface FestivalProposalData {
  id?: number;
  proposal_id?: number;
  pos?: number;
}

export interface ActivityFestivalData {
  activity_id?: number;
  level?: number;
  proposal_list?: FestivalProposalData[];
  event_list?: number[];
  buy_record?: SignedTimeCounterData;
}

export interface SimulationV2Data {
  activity_id?: number;
  season?: SimulationV2SeasonData;
  highest_score?: number;
  upgrade?: SimulationV2Ability;
  event_pool?: number[];
  season_count?: number;
}

export interface IslandBagItemData {
  id?: number;
  pos?: number[];
  rotate?: number;
  goods_id?: number;
  price?: number;
}

export interface IslandBagData {
  id?: number;
  matrix?: string;
  items?: IslandBagItemData[];
}

export interface IslandGoodsData {
  goods_id?: number;
  count?: number;
  update_time?: number;
}

export interface IslandZoneData {
  id?: number;
  currency_used?: SignedTimeCounterData;
  goods_records?: IslandGoodsData[];
}

export interface ActivityIslandData {
  activity_id?: number;
  zone?: number;
  bags?: IslandBagData[];
  zones?: IslandZoneData[];
}

export interface ActivityFeedData {
  activity_id?: number;
  feed_count?: number;
  friend_receive_data?: CountWithTimeData;
  friend_send_data?: CountWithTimeData;
  gift_inbox?: GiftBoxData[];
  max_inbox_id?: number;
}

export interface lq_ActivityFeedData_CountWithTimeData {
  count?: number;
  last_update_time?: number;
}

export interface lq_ActivityFeedData_GiftBoxData {
  id?: number;
  item_id?: number;
  count?: number;
  from_account_id?: number;
  time?: number;
  received?: number;
}

export interface UnlockedStoryData {
  story_id?: number;
  finished_ending?: number[];
  rewarded_ending?: number[];
  finish_rewarded?: number;
  all_finish_rewarded?: number;
}

export interface ActivityStoryData {
  activity_id?: number;
  unlocked_story?: UnlockedStoryData[];
}

export interface ActivityProgressRewardData {
  activity_id?: number;
  rewarded_progresses?: number[];
}

export interface QCMember {
  member_id?: number;
  consumed_sta?: TimeCounterData;
}

export interface ActivityQuestCrewEffectResult {
  result_change?: QCQuestResultChange;
  consumed_change?: QCQuestConsumeChange[];
  reward?: QCItemReward;
}

export interface QCQuestResultChange {
  from?: number;
  to?: number;
}

export interface QCQuestConsumeChange {
  member_id?: number;
  from?: number;
  to?: number;
}

export interface QCItemReward {
  execute_reward?: ExecuteReward[];
}

export interface QCQuest {
  quest_id?: number;
  finished?: number;
  finished_time?: number;
}

export interface ActivityQuestCrewData {
  activity_id?: number;
  members?: QCMember[];
  quest_board?: QCQuest[];
  market_board?: number[];
}

export interface ActivityQuestCrewChanges {
  activity_id?: number;
  members?: QCMemberArrayDirty;
  quest_board?: QCQuestArrayDirty;
  market_board?: UInt32ArrayDirty;
}

export interface QCMemberArrayDirty {
  dirty?: boolean;
  value?: QCMember[];
}

export interface QCQuestArrayDirty {
  dirty?: boolean;
  value?: QCQuest[];
}

export interface ActivityChooseUpData {
  activity_id?: number;
  chest_id?: number;
  selection?: number;
  is_end?: number;
}

export interface ActivityChooseGroupData {
  activity_id?: number;
  chest_id?: number;
  selection_id?: number;
}

export interface ActivityMMODataChanges {
  activity_id?: number;
  character?: ActivityMMOCharacterDataChanges;
  team?: ActivityMMOTeamDataChanges;
  bag?: ActivityMMOBagDataChanges;
  map?: ActivityMMOMapDataChanges;
  support?: ActivityMMOSupportDataChanges;
}

export interface ActivityMMOCharacterDataChanges {
  character_id?: UInt32Dirty;
  equipments?: UInt32ArrayDirty;
}

export interface ActivityMMOTeamMemberArrayDirty {
  dirty?: boolean;
  value?: ActivityMMOTeamMember[];
}

export interface ActivityMMOTeamDataChanges {
  members?: ActivityMMOTeamMemberArrayDirty;
}

export interface ActivityMMOEquipmentsArrayDirty {
  dirty?: boolean;
  value?: ActivityMMOEquipmentData[];
}

export interface ActivityMMOBagDataChanges {
  equipments?: ActivityMMOEquipmentsArrayDirty;
  total_gain_count?: UInt32Dirty;
  total_fusion_count?: UInt32Dirty;
}

export interface ActivityMMOMapDataChanges {
  level?: UInt32Dirty;
  random_seed?: UInt32Dirty;
  won?: UInt32Dirty;
  failed?: UInt32Dirty;
}

export interface ActivityMMOSupportDataChanges {
  last_receive_time?: UInt32Dirty;
  most_supporter?: ActivityMMOSupportRecordDirty;
  receive_support_count?: UInt32Dirty;
}

export interface ActivityMMOTeamMember {
  character_id?: number;
  equipments?: number[];
  id?: number;
  type?: number;
}

export interface ActivityMMOEquipmentData {
  id?: number;
  stack?: number;
}

export interface MMOActivityTeamCandidateData {
  character_id?: number;
  equipments?: number[];
  id?: number;
}

export interface ActivityMMOSupportRecord {
  id?: number;
  count?: number;
  type?: number;
  character_id?: number;
  equipments?: number[];
}

export interface ActivityMMOSupportRecordDirty {
  dirty?: boolean;
  value?: ActivityMMOSupportRecord;
}

export interface ActivityMMOData {
  activity_id?: number;
  character?: ActivityMMOCharacterData;
  team?: ActivityMMOTeamData;
  bag?: ActivityMMOBagData;
  map?: ActivityMMOMapData;
  support?: ActivityMMOSupportData;
}

export interface ActivityMMOCharacterData {
  character_id?: number;
  equipments?: number[];
}

export interface ActivityMMOTeamData {
  members?: ActivityMMOTeamMember[];
  friend_list?: MMOActivityTeamCandidateData[];
  friend_list_expire?: number;
  random_friends?: MMOActivityTeamCandidateData[];
  daily_update_time?: number;
  npc_list?: MMOActivityTeamCandidateData[];
}

export interface ActivityMMOBagData {
  equipments?: ActivityMMOEquipmentData[];
  total_gain_count?: number;
  total_fusion_count?: number;
  random_record?: ActivityMMORandomRecord[];
}

export interface ActivityMMORandomRecord {
  rarity?: number;
  count?: number;
}

export interface ActivityMMOMapData {
  level?: number;
  random_seed?: number;
  won?: number;
  failed?: number;
}

export interface ActivityMMOSupportData {
  last_receive_time?: number;
  most_supporter?: ActivityMMOSupportRecord;
  receive_support_count?: number;
  support_record?: ActivityMMOSupportRecord[];
}

export interface ActivityFriendGiftData {
  activity_id?: number;
  max_inbox_id?: number;
  receive_data?: CountWithTimeData;
  send_data?: CountWithTimeData;
  gift_inbox?: GiftBoxData[];
}

export interface lq_ActivityFriendGiftData_CountWithTimeData {
  count?: number;
  last_update_time?: number;
  send_friend_id?: number[];
}

export interface lq_ActivityFriendGiftData_GiftBoxData {
  id?: number;
  item_id?: number;
  count?: number;
  from_account_id?: number;
  time?: number;
  received?: number;
}

export interface ActivityUpgradeData {
  activity_id?: number;
  groups?: LevelGroup[];
  received_level?: number;
}

export interface LevelGroup {
  group_id?: number;
  level?: number;
}

export interface GachaRecord {
  id?: number;
  count?: number;
}

export interface ActivityGachaData {
  activity_id?: number;
  gained?: GachaRecord[];
}

export interface ActivityGachaUpdateData {
  activity_id?: number;
  gained?: GachaRecord[];
  remain_count?: number;
}

export interface ActivitySimulationGameRecordMessage {
  type?: number;
  args?: number[];
  xun?: number;
}

export interface ActivitySimulationGameRecord {
  round?: number;
  seats?: number[];
  uuid?: string;
  start_time?: number;
  scores?: number[];
  messages?: ActivitySimulationGameRecordMessage[];
}

export interface ActivitySimulationDailyContest {
  day?: number;
  characters?: number[];
  records?: ActivitySimulationGameRecord[];
  round?: number;
}

export interface ActivitySimulationTrainRecord {
  time?: number;
  modify_stats?: number[];
  final_stats?: number[];
  type?: number;
}

export interface ActivitySimulationData {
  activity_id?: number;
  stats?: number[];
  stamina_update_time?: number;
  daily_contest?: ActivitySimulationDailyContest[];
  train_records?: ActivitySimulationTrainRecord[];
}

export interface ActivitySpotData {
  activity_id?: number;
  spots?: SpotData[];
}

export interface SpotData {
  unique_id?: number;
  rewarded?: number;
  unlocked_ending?: number[];
  unlocked?: number;
}

export interface AccountActiveState {
  account_id?: number;
  login_time?: number;
  logout_time?: number;
  is_online?: boolean;
  playing?: AccountPlayingGame;
}

export interface Friend {
  base?: PlayerBaseView;
  state?: AccountActiveState;
  remark?: string;
}

export interface Point {
  x?: number;
  y?: number;
}

export interface MineReward {
  point?: Point;
  reward_id?: number;
  received?: boolean;
}

export interface GameLiveUnit {
  timestamp?: number;
  action_category?: number;
  action_data?: Buffer;
}

export interface GameLiveSegment {
  actions?: GameLiveUnit[];
}

export interface GameLiveSegmentUri {
  segment_id?: number;
  segment_uri?: string;
}

export interface GameLiveHead {
  uuid?: string;
  start_time?: number;
  game_config?: GameConfig;
  players?: PlayerGameView[];
  seat_list?: number[];
}

export interface GameNewRoundState {
  seat_states?: number[];
}

export interface GameEndAction {
  state?: number;
}

export interface GameNoopAction {}

export interface CommentItem {
  comment_id?: number;
  timestamp?: number;
  commenter?: PlayerBaseView;
  content?: string;
  is_banned?: number;
}

export interface RollingNotice {
  content?: string;
  start_time?: number;
  end_time?: number;
  repeat_interval?: number;
  repeat_time?: number[];
  repeat_type?: number;
}

export interface MaintainNotice {
  maintain_time?: number;
}

export interface BillingGoods {
  id?: string;
  name?: string;
  desc?: string;
  icon?: string;
  resource_id?: number;
  resource_count?: number;
}

export interface BillShortcut {
  id?: number;
  count?: number;
  dealPrice?: number;
}

export interface BillingProduct {
  goods?: BillingGoods;
  currency_code?: string;
  currency_price?: number;
  sort_weight?: number;
}

export interface Character {
  charid?: number;
  level?: number;
  exp?: number;
  views?: ViewSlot[];
  skin?: number;
  is_upgraded?: boolean;
  extra_emoji?: number[];
  rewarded_level?: number[];
  enabled_emoji?: number[];
}

export interface BuyRecord {
  id?: number;
  count?: number;
}

export interface ZHPShop {
  goods?: number[];
  buy_records?: BuyRecord[];
  free_refresh?: RefreshCount;
  cost_refresh?: RefreshCount;
}

export interface RefreshCount {
  count?: number;
  limit?: number;
}

export interface MonthTicketInfo {
  id?: number;
  end_time?: number;
  last_pay_time?: number;
}

export interface ShopInfo {
  zhp?: ZHPShop;
  buy_records?: BuyRecord[];
  last_refresh_time?: number;
  selected_package_records?: SelectedPackageBuyRecord[];
}

export interface SelectedPackageBuyRecord {
  package_id?: number;
  buy_records?: BuyRecord[];
}

export interface ChangeNicknameRecord {
  from?: string;
  to?: string;
  time?: number;
}

export interface ServerSettings {
  payment_setting?: PaymentSetting;
  payment_setting_v2?: PaymentSettingV2;
  nickname_setting?: NicknameSetting;
}

export interface NicknameSetting {
  enable?: number;
  nicknames?: string[];
}

export interface PaymentSettingV2 {
  open_payment?: number;
  payment_platforms?: PaymentSettingUnit[];
}

export interface PaymentMaintain {
  start_time?: number;
  end_time?: number;
  goods_click_action?: number;
  goods_click_text?: string;
  enabled_channel?: string[];
  disabled_platform?: string[];
}

export interface PaymentSettingUnit {
  platform?: string;
  is_show?: boolean;
  goods_click_action?: number;
  goods_click_text?: string;
  maintain?: PaymentMaintain;
  enable_for_frozen_account?: boolean;
  extra_data?: string;
  enabled_channel?: string[];
  disabled_platform?: string[];
}

export interface PaymentSetting {
  open_payment?: number;
  payment_info_show_type?: number;
  payment_info?: string;
  wechat?: WechatData;
  alipay?: AlipayData;
}

export interface WechatData {
  disable_create?: boolean;
  payment_source_platform?: number;
  enable_credit?: boolean;
}

export interface AlipayData {
  disable_create?: boolean;
  payment_source_platform?: number;
}

export interface AccountSetting {
  key?: number;
  value?: number;
}

export interface ChestData {
  chest_id?: number;
  total_open_count?: number;
  consume_count?: number;
  face_black_count?: number;
}

export interface ChestDataV2 {
  chest_id?: number;
  total_open_count?: number;
  face_black_count?: number;
  ticket_face_black_count?: number;
}

export interface FaithData {
  faith_id?: number;
  total_open_count?: number;
  consume_count?: number;
  modify_count?: number;
}

export interface CustomizedContestBase {
  unique_id?: number;
  contest_id?: number;
  contest_name?: string;
  state?: number;
  creator_id?: number;
  create_time?: number;
  start_time?: number;
  finish_time?: number;
  open?: boolean;
  contest_type?: number;
  public_notice?: string;
  check_state?: number;
  checking_name?: string;
  rank_type?: number;
  show_team_rank?: boolean;
}

export interface CustomizedContestExtend {
  unique_id?: number;
  public_notice?: string;
}

export interface CustomizedContestAbstract {
  unique_id?: number;
  contest_id?: number;
  contest_name?: string;
  state?: number;
  creator_id?: number;
  create_time?: number;
  start_time?: number;
  finish_time?: number;
  open?: boolean;
  public_notice?: string;
  contest_type?: number;
}

export interface CustomizedContestDetail {
  unique_id?: number;
  contest_id?: number;
  contest_name?: string;
  state?: number;
  create_time?: number;
  start_time?: number;
  finish_time?: number;
  open?: boolean;
  rank_rule?: number;
  game_mode?: GameMode;
  private_notice?: string;
  observer_switch?: number;
  emoji_switch?: number;
  contest_type?: number;
  disable_broadcast?: number;
  signup_start_time?: number;
  signup_end_time?: number;
  signup_type?: number;
  auto_match?: number;
  rank_type?: number;
  show_team_rank?: boolean;
  tied_rank?: number;
  match_start_time?: number;
  match_end_time?: number;
  open_rank_percent?: number;
}

export interface CustomizedContestGamePlan {
  unique_id?: number;
  uuid?: string;
  ready_players?: number[];
  account_ids?: number[];
  game_start_time?: number;
  expired_time?: number;
}

export interface CustomizedContestPlayerReport {
  rank_rule?: number;
  rank?: number;
  point?: number;
  game_ranks?: number[];
  total_game_count?: number;
  rank_percent?: number;
}

export interface RecordGame {
  uuid?: string;
  start_time?: number;
  end_time?: number;
  config?: GameConfig;
  accounts?: AccountInfo[];
  result?: GameEndResult;
  robots?: AccountInfo[];
  standard_rule?: number;
}

export interface AccountInfo {
  account_id?: number;
  seat?: number;
  nickname?: string;
  avatar_id?: number;
  character?: Character;
  title?: number;
  level?: AccountLevel;
  level3?: AccountLevel;
  avatar_frame?: number;
  verified?: number;
  views?: ViewSlot[];
}

export interface RecordListEntry {
  version?: number;
  uuid?: string;
  start_time?: number;
  end_time?: number;
  tag?: number;
  subtag?: number;
  players?: RecordPlayerResult[];
  standard_rule?: number;
}

export interface RecordPlayerResult {
  rank?: number;
  account_id?: number;
  nickname?: string;
  level?: AccountLevel;
  level3?: AccountLevel;
  seat?: number;
  pt?: number;
  point?: number;
  max_hu_type?: number;
  action_liqi?: number;
  action_rong?: number;
  action_zimo?: number;
  action_chong?: number;
  verified?: number;
}

export interface CustomizedContestGameStart {
  players?: Item[];
}

export interface lq_CustomizedContestGameStart_Item {
  account_id?: number;
  nickname?: string;
}

export interface CustomizedContestGameEnd {
  players?: Item[];
}

export interface lq_CustomizedContestGameEnd_Item {
  account_id?: number;
  nickname?: string;
  total_point?: number;
}

export interface Activity {
  activity_id?: number;
  start_time?: number;
  end_time?: number;
  type?: string;
}

export interface ExchangeRecord {
  exchange_id?: number;
  count?: number;
}

export interface ActivityAccumulatedPointData {
  activity_id?: number;
  point?: number;
  gained_reward_list?: number[];
}

export interface ActivityRankPointData {
  leaderboard_id?: number;
  point?: number;
  gained_reward?: boolean;
  gainable_time?: number;
}

export interface GameRoundHuData {
  hupai?: HuPai;
  fans?: Fan[];
  score?: number;
  xun?: number;
  title_id?: number;
  fan_sum?: number;
  fu_sum?: number;
  yakuman_count?: number;
  biao_dora_count?: number;
  red_dora_count?: number;
  li_dora_count?: number;
  babei_count?: number;
  xuan_shang_count?: number;
  pai_left_count?: number;
}

export interface HuPai {
  tile?: string;
  seat?: number;
  liqi?: number;
}

export interface Fan {
  id?: number;
  count?: number;
  fan?: number;
}

export interface GameRoundPlayerFangChongInfo {
  seat?: number;
  tile?: string;
  pai_left_count?: number;
}

export interface GameRoundPlayerResult {
  type?: number;
  hands?: string[];
  ming?: string[];
  liqi_type?: number;
  is_fulu?: boolean;
  is_liujumanguan?: boolean;
  lian_zhuang?: number;
  hu?: GameRoundHuData;
  fangchongs?: GameRoundPlayerFangChongInfo[];
  liqi_fangchong?: boolean;
  liqi_failed?: boolean;
}

export interface GameRoundPlayer {
  score?: number;
  rank?: number;
  result?: GameRoundPlayerResult;
}

export interface GameRoundSnapshot {
  ju?: number;
  ben?: number;
  players?: GameRoundPlayer[];
}

export interface GameFinalSnapshot {
  uuid?: string;
  state?: number;
  category?: number;
  mode?: GameMode;
  meta?: GameMetaData;
  calculate_param?: CalculateParam;
  create_time?: number;
  start_time?: number;
  finish_time?: number;
  seats?: GameSeat[];
  rounds?: GameRoundSnapshot[];
  account_views?: PlayerGameView[];
  final_players?: FinalPlayer[];
  afk_info?: AFKInfo[];
  robot_views?: PlayerGameView[];
}

export interface CalculateParam {
  init_point?: number;
  jingsuanyuandian?: number;
  rank_points?: number[];
}

export interface GameSeat {
  type?: number;
  account_id?: number;
  notify_endpoint?: NetworkEndpoint;
  client_address?: string;
  is_connected?: boolean;
}

export interface FinalPlayer {
  seat?: number;
  total_point?: number;
  part_point_1?: number;
  part_point_2?: number;
  grading_score?: number;
  gold?: number;
}

export interface AFKInfo {
  deal_tile_count?: number;
  moqie_count?: number;
  seat?: number;
}

export interface RecordCollectedData {
  uuid?: string;
  remarks?: string;
  start_time?: number;
  end_time?: number;
}

export interface ContestDetailRule {
  init_point?: number;
  fandian?: number;
  can_jifei?: boolean;
  tianbian_value?: number;
  liqibang_value?: number;
  changbang_value?: number;
  noting_fafu_1?: number;
  noting_fafu_2?: number;
  noting_fafu_3?: number;
  have_liujumanguan?: boolean;
  have_qieshangmanguan?: boolean;
  have_biao_dora?: boolean;
  have_gang_biao_dora?: boolean;
  ming_dora_immediately_open?: boolean;
  have_li_dora?: boolean;
  have_gang_li_dora?: boolean;
  have_sifenglianda?: boolean;
  have_sigangsanle?: boolean;
  have_sijializhi?: boolean;
  have_jiuzhongjiupai?: boolean;
  have_sanjiahele?: boolean;
  have_toutiao?: boolean;
  have_helelianzhuang?: boolean;
  have_helezhongju?: boolean;
  have_tingpailianzhuang?: boolean;
  have_tingpaizhongju?: boolean;
  have_yifa?: boolean;
  have_nanruxiru?: boolean;
  jingsuanyuandian?: number;
  shunweima_2?: number;
  shunweima_3?: number;
  shunweima_4?: number;
  bianjietishi?: boolean;
  ai_level?: number;
  have_zimosun?: boolean;
  disable_multi_yukaman?: boolean;
  guyi_mode?: number;
  disable_leijiyiman?: boolean;
  dora3_mode?: number;
  xuezhandaodi?: number;
  huansanzhang?: number;
  chuanma?: number;
  disable_double_yakuman?: number;
  disable_composite_yakuman?: number;
  enable_shiti?: number;
  enable_nontsumo_liqi?: number;
  disable_double_wind_four_fu?: number;
  disable_angang_guoshi?: number;
  enable_renhe?: number;
  enable_baopai_extend_settings?: number;
  fanfu?: number;
}

export interface ContestDetailRuleV2 {
  game_rule?: ContestDetailRule;
  extra_rule?: ExtraRule;
}

export interface ExtraRule {
  required_level?: number;
  max_game_count?: number;
}

export interface GameRuleSetting {
  round_type?: number;
  shiduan?: boolean;
  dora_count?: number;
  thinking_type?: number;
  use_detail_rule?: boolean;
  detail_rule_v2?: ContestDetailRuleV2;
}

export interface RecordTingPaiInfo {
  tile?: string;
  haveyi?: boolean;
  yiman?: boolean;
  count?: number;
  fu?: number;
  biao_dora_count?: number;
  yiman_zimo?: boolean;
  count_zimo?: number;
  fu_zimo?: number;
}

export interface RecordNoTilePlayerInfo {
  tingpai?: boolean;
  hand?: string[];
  tings?: RecordTingPaiInfo[];
  liuman?: boolean;
}

export interface RecordHuleInfo {
  hand?: string[];
  ming?: string[];
  hu_tile?: string;
  seat?: number;
  zimo?: boolean;
  qinjia?: boolean;
  liqi?: boolean;
  doras?: string[];
  li_doras?: string[];
  yiman?: boolean;
  count?: number;
  fans?: RecordFanInfo[];
  fu?: number;
  point_zimo_qin?: number;
  point_zimo_xian?: number;
  title_id?: number;
  point_sum?: number;
  dadian?: number;
  is_jue_zhang?: boolean;
  xun?: number;
  ting_type?: number;
  ting_mian?: number;
}

export interface RecordFanInfo {
  val?: number;
  id?: number;
}

export interface RecordHulesInfo {
  seat?: number;
  hules?: RecordHuleInfo[];
}

export interface RecordLiujuInfo {
  seat?: number;
  type?: number;
}

export interface RecordNoTileInfo {
  liujumanguan?: boolean;
  players?: RecordNoTilePlayerInfo[];
}

export interface RecordLiqiInfo {
  seat?: number;
  score?: number;
  is_w?: boolean;
  is_zhen_ting?: boolean;
  xun?: number;
  is_success?: boolean;
}

export interface RecordGangInfo {
  seat?: number;
  type?: number;
  pai?: string;
  is_dora?: boolean;
  xun?: number;
}

export interface RecordBaBeiInfo {
  seat?: number;
  is_zi_mo?: boolean;
  is_chong?: boolean;
  is_bei?: boolean;
}

export interface RecordPeiPaiInfo {
  dora_count?: number;
  r_dora_count?: number;
  bei_count?: number;
}

export interface RecordRoundInfo {
  name?: string;
  chang?: number;
  ju?: number;
  ben?: number;
  scores?: number[];
  liqi_infos?: RecordLiqiInfo[];
  gang_infos?: RecordGangInfo[];
  peipai_infos?: RecordPeiPaiInfo[];
  babai_infos?: RecordBaBeiInfo[];
  hules_info?: RecordHulesInfo;
  liuju_info?: RecordLiujuInfo;
  no_tile_info?: RecordNoTileInfo;
  xiuluo_hules_info?: RecordHulesInfo[];
}

export interface RecordAnalysisedData {
  round_infos?: RecordRoundInfo[];
}

export interface VoteData {
  activity_id?: number;
  vote?: number;
  count?: number;
}

export interface ActivityBuffData {
  buff_id?: number;
  level?: number;
  count?: number;
  update_time?: number;
}

export interface AccountResourceSnapshot {
  bag_item?: BagItemSnapshot[];
  currency?: CurrencySnapshot[];
  title?: TitleSnapshot;
  used_title?: UsedTitleSnapshot;
  currency_convert?: number;
}

export interface BagItemSnapshot {
  resource_id?: number;
  resource_count?: number;
  resource_version?: number;
}

export interface CurrencySnapshot {
  currency_id?: number;
  currency_count?: number;
}

export interface TitleSnapshot {
  title_list?: number[];
}

export interface UsedTitleSnapshot {
  title_id?: number;
}

export interface AccountCharacterSnapshot {
  created_characters?: number[];
  removed_characters?: Character[];
  modified_characters?: Character[];
  main_character?: MainCharacterSnapshot;
  skins?: SkinsSnapshot;
  hidden_characters?: HiddenCharacter;
}

export interface MainCharacterSnapshot {
  character_id?: number;
}

export interface SkinsSnapshot {
  skin_list?: number[];
}

export interface HiddenCharacter {
  hidden_list?: number[];
}

export interface AccountMailRecord {
  created_mails?: number[];
  removed_mails?: MailSnapshot[];
  modified_mails?: MailSnapshot[];
}

export interface MailSnapshot {
  mail_id?: number;
  reference_id?: number;
  create_time?: number;
  expire_time?: number;
  take_attachment?: number;
  attachments?: RewardSlot[];
}

export interface AccountAchievementSnapshot {
  achievements?: AchievementProgress[];
  rewarded_group?: RewardedGroupSnapshot;
  version?: AchievementVersion;
}

export interface RewardedGroupSnapshot {
  rewarded_id?: number;
}

export interface AchievementVersion {
  version?: number;
}

export interface AccountMiscSnapshot {
  faith_data?: FaithData;
  vip_reward_gained?: AccountVIPRewardSnapshot;
  vip?: AccountVIP;
  shop_info?: ShopInfo;
  month_ticket?: AccountMonthTicketSnapshot;
  recharged?: AccountRechargeInfo;
  month_ticket_v2?: AccountMonthTicketSnapshotV2;
}

export interface AccountVIPRewardSnapshot {
  rewarded?: number[];
}

export interface lq_AccountMiscSnapshot_MonthTicketInfo {
  id?: number;
  end_time?: number;
  last_pay_time?: number;
  record_start_time?: number;
  history?: number[];
}

export interface AccountMonthTicketSnapshot {
  tickets?: MonthTicketInfo[];
}

export interface AccountVIP {
  vip?: number;
}

export interface AccountRechargeInfo {
  records?: RechargeRecord[];
  has_data?: number;
}

export interface RechargeRecord {
  level?: number;
  recharge_time?: number;
}

export interface AccountMonthTicketSnapshotV2 {
  end_time?: number;
  last_pay_time?: number;
  record_start_time?: number;
  history?: number[];
}

export interface AccountGiftCodeRecord {
  used_gift_code?: string[];
}

export interface AccSn {
  resource?: AccountResourceSnapshot;
  character?: AccountCharacterSnapshot;
  mail?: AccountMailRecord;
  achievement?: AccountAchievementSnapshot;
  misc?: AccountMiscSnapshot;
  gift_code?: AccountGiftCodeRecord;
}

export interface AccSnDa {
  account_id?: number;
  time?: number;
  snapshot?: Buffer;
}

export interface TransparentData {
  method?: string;
  data?: Buffer;
  session?: string;
  remote?: NetworkEndpoint;
  platform?: string;
}

export interface QuestionnaireReward {
  resource_id?: number;
  count?: number;
}

export interface QuestionnaireDetail {
  id?: number;
  version_id?: number;
  effective_time_start?: number;
  effective_time_end?: number;
  rewards?: QuestionnaireReward[];
  banner_title?: string;
  title?: string;
  announcement_title?: string;
  announcement_content?: string;
  final_text?: string;
  questions?: QuestionnaireQuestion[];
  type?: number;
}

export interface QuestionnaireQuestion {
  id?: number;
  title?: string;
  describe?: string;
  type?: string;
  sub_type?: string;
  options?: QuestionOption[];
  option_random_sort?: boolean;
  require?: boolean;
  max_choice?: number;
  next_question?: NextQuestionData[];
  matrix_row?: string[];
  option_random_sort_index?: number;
}

export interface QuestionOption {
  label?: string;
  value?: string;
  allow_input?: boolean;
}

export interface NextQuestionData {
  target_question_id?: number;
  conditions?: QuestionconditionWrapper[];
}

export interface QuestionCondition {
  question_id?: number;
  op?: string;
  values?: string[];
}

export interface QuestionconditionWrapper {
  conditions?: QuestionCondition[];
}

export interface QuestionnaireBrief {
  id?: number;
  version_id?: number;
  effective_time_start?: number;
  effective_time_end?: number;
  rewards?: QuestionnaireReward[];
  banner_title?: string;
  title?: string;
  type?: number;
}

export interface SeerReport {
  uuid?: string;
  events?: SeerEvent[];
  rounds?: SeerRound[];
}

export interface SeerEvent {
  record_index?: number;
  seer_index?: number;
  recommends?: SeerRecommend[];
}

export interface SeerRecommend {
  seat?: number;
  predictions?: SeerPrediction[];
}

export interface SeerPrediction {
  action?: number;
  score?: number;
}

export interface SeerRound {
  chang?: number;
  ju?: number;
  ben?: number;
  player_scores?: SeerScore[];
}

export interface SeerScore {
  seat?: number;
  rating?: number;
}

export interface SeerBrief {
  uuid?: string;
  state?: number;
  expire_time?: number;
  player_scores?: SeerScore[];
  create_time?: number;
}

export interface SimulationV2SeasonData {
  round?: number;
  ability?: SimulationV2Ability;
  effect_list?: SimulationV2Effect[];
  match?: SimulationV2Match;
  event?: SimulationV2Event;
  event_history?: SimulationV2EventHistory[];
  record?: SimulationV2Record;
  total_score?: number;
  match_history?: SimulationV2MatchRecord[];
}

export interface SimulationV2PlayerRecord {
  id?: number;
  main?: boolean;
  score?: number;
  rank?: number;
  seat?: number;
}

export interface SimulationV2MatchRecord {
  players?: SimulationV2PlayerRecord[];
  round?: number;
}

export interface SimulationV2EventHistory {
  id?: number;
  round?: number;
}

export interface SimulationV2Event {
  id?: number;
  selections?: SimulationV2EventSelection[];
  next_round?: number;
}

export interface SimulationV2EventSelection {
  id?: number;
  results?: SimulationV2EventResult[];
}

export interface SimulationV2EventResult {
  id?: number;
  weight?: number;
}

export interface SimulationV2Ability {
  luk?: number;
  tec?: number;
  ins?: number;
  int?: number;
  res?: number;
}

export interface SimulationV2Buff {
  id?: number;
  round?: number;
  store?: number[];
}

export interface SimulationV2Effect {
  id?: number;
}

export interface SimulationV2MatchInfo {
  chang?: number;
  ju?: number;
  ben?: number;
  gong?: number;
  remain?: number;
}

export interface SimulationV2Record {
  hu_count?: number;
  chong_count?: number;
  highest_hu?: number;
  rank?: number[];
  round_count?: number;
}

export interface SimulationV2MatchHistory {
  type?: number;
  remain?: number;
  score_modify?: number[];
  round_start?: RoundStartArgs;
  riichi?: RiichiArgs;
  fulu?: FuluArgs;
  hule?: HuleArgs[];
  push_ting?: PushTingArgs;
  find_ting?: FindTingArgs;
  liuju?: LiujuArgs;
  story?: StoryArgs;
}

export interface RoundStartArgs {
  info?: SimulationV2MatchInfo;
  scores?: number[];
  ting?: number;
  effected_buff_list?: number[];
}

export interface RiichiArgs {
  seat?: number;
}

export interface FuluArgs {
  seat?: number;
  ting?: number;
  fulu?: number;
}

export interface HuleArgs {
  seat?: number;
  zimo?: boolean;
  chong_seat?: number;
  point?: number;
  fan?: number;
  score_modify?: number[];
}

export interface PushTingArgs {
  seat?: number;
  ting?: number;
}

export interface FindTingArgs {
  seat?: number;
  target?: number;
}

export interface LiujuArgs {
  ting?: number[];
}

export interface StoryArgs {
  story_id?: number;
}

export interface SimulationV2Match {
  info?: SimulationV2MatchInfo;
  players?: SimulationV2Player[];
  history?: SimulationV2MatchHistory[];
  rank?: number[];
  is_match_end?: boolean;
  actions?: SimulationActionData[];
  buff_list?: SimulationV2Buff[];
  is_first_round?: boolean;
  last_event_remain?: number;
  effected_buff_list?: number[];
  triggered_story?: number[];
}

export interface SimulationV2Player {
  id?: number;
  main?: boolean;
  ting?: number;
  score?: number;
  fulu?: number;
  riichi?: boolean;
  find_ting?: number[];
  seat?: number;
  con_push_ting?: number;
  con_keep_ting?: number;
  ippatsu?: boolean;
}

export interface SimulationActionData {
  type?: number;
  riichi?: ActionRiichiData;
  hule?: ActionHuleData;
  fulu?: ActionFuluData;
  discard_tile?: ActionDiscardData;
  deal_tile?: ActionDealTileData;
}

export interface ActionRiichiData {
  seat?: number;
}

export interface ActionHuleData {
  hule?: HuleInfo[];
}

export interface HuleInfo {
  fan?: number;
  zimo?: boolean;
  point?: number;
  oya?: boolean;
  player?: number;
  chong?: number;
  toutiao?: boolean;
}

export interface ActionFuluData {
  seat?: number;
}

export interface ActionDiscardData {
  seat?: number;
  riichi?: boolean;
}

export interface ActionDealTileData {
  seat?: number;
}

export interface ActivityShootValueChange {
  level?: Uint32ValueDirty;
  enemies?: ActivityShootEnemyInfoDirty;
  rewarded_ids?: RewardArrayDirty;
}

export interface Uint32ValueDirty {
  value?: number;
  dirty?: number;
}

export interface RewardArrayDirty {
  reward_ids?: number[];
  dirty?: number;
}

export interface ActivityShootEnemyInfoDirty {
  dirty?: number;
  enemies?: ActivityShootEnemyInfo[];
}

export interface ActivityShootData {
  activity_id?: number;
  level?: number;
  enemies?: ActivityShootEnemyInfo[];
  rewarded_ids?: number[];
  ended?: boolean;
  rewarded_records?: ActivityShootRewardRecord[];
}

export interface ActivityShootEnemyInfo {
  group_id?: number;
  enemy_id?: number;
  hp?: number;
}

export interface ActivityShootRewardRecord {
  enemy_id?: number;
  reward_id?: number;
  rewarded_time?: number;
}

export interface ActivityBingoCardData {
  card_id?: number;
  achieved_pos?: number[];
  rewarded_ids?: number[];
  state?: number;
  achieved_records?: BingoAchievedRecord[];
  reward_records?: BingoRewardRecord[];
}

export interface BingoAchievedRecord {
  pos?: number;
  time?: number;
}

export interface BingoRewardRecord {
  id?: number;
  time?: number;
}

export interface ActivityBingoData {
  activity_id?: number;
  cards?: ActivityBingoCardData[];
}

export interface ActivityIdTimeRecord {
  id?: number;
  time?: number;
}

export interface ActivitySnowballData {
  activity_id?: number;
  level?: number;
  upgrade?: ActivitySnowballUpgrade[];
  rewarded_level?: number[];
  finished_level?: number[];
  random_seed?: number;
  battle_id?: string;
  level_finished_count?: number;
  player_combo?: number;
  reward_records?: ActivityIdTimeRecord[];
  finish_records?: ActivityIdTimeRecord[];
}

export interface ActivitySnowballUpgrade {
  id?: number;
}

export interface ActivitySnowballUpgradeDirty {
  value?: ActivitySnowballUpgrade[];
  dirty?: boolean;
}

export interface ActivitySnowballValueChanges {
  level?: UInt32Dirty;
  upgrade?: ActivitySnowballUpgradeDirty;
  rewarded_level?: UInt32ArrayDirty;
  finished_level?: UInt32ArrayDirty;
  level_finished_count?: UInt32Dirty;
  player_combo?: UInt32Dirty;
}

export interface ActivitySnowballPlayerAttackedInfo {
  target?: number;
  track?: number;
  damage?: number;
  critia?: number;
}

export interface ActivitySnowballPlayerAction {
  tick?: number;
  track?: number;
}

export interface ActivitySnowballPlayerState {
  player?: number;
  hp?: number;
  mp?: number;
}

export interface SnowballActivityBossAction {
  tick?: number;
  type?: number;
  track?: number;
  attack_info?: SnowballActivityBossAttackInfo;
  mp_consume_info?: SnowballActivityBossMPConsumeInfo;
}

export interface SnowballActivityBossAttackInfo {
  damage?: number;
  is_con_attack?: number;
}

export interface SnowballActivityBossMPConsumeInfo {
  mp_consume?: number;
  before_delay?: number;
  after_delay?: number;
}

export interface ClientDeviceInfoLog {
  device_info?: ClientDeviceInfo;
  login_time?: number;
  account_id?: number;
}

export interface MarathonGameRecord {
  point?: number;
  distance?: number;
  used_tick?: number;
}

export interface ActivityMarathonData {
  activity_id?: number;
  highest_record?: MarathonGameRecord;
  race_data?: MarathonRaceData;
  history?: MarathonRaceHistory[];
}

export interface MarathonRaceData {
  id?: string;
  random_seed?: number;
  start_time?: number;
}

export interface MarathonRaceHistory {
  race_data?: MarathonRaceData;
  record?: MarathonGameRecord;
}

export interface ActivityMarathonCheckData {
  round?: number;
  item?: number[];
  tile?: string;
  tick?: number;
  point?: number;
  time_end?: number;
}

export interface BannerActivityData {
  activity_id?: number;
  tag_img_url?: string;
  banner_background_url?: string;
  banner_button_url?: string;
  tag_name?: string;
  start_time?: number;
  end_time?: number;
  url?: string;
  type?: number;
  sort?: number;
  need_popout?: number;
}

export interface ActivityMajClubCustomerData {
  id?: number;
  power?: number;
  patience?: number;
}

export interface ActivityMajClubCharacterRoomData {
  character_id?: number;
  room_id?: number;
  desktop_id?: number;
}

export interface ActivityMajClubCharacterRoomDataArrayDirty {
  dirty?: boolean;
  value?: ActivityMajClubCharacterRoomData[];
}

export interface ActivityMajClubGameData {
  level?: number;
  character_room_data?: ActivityMajClubCharacterRoomData[];
  customers?: ActivityMajClubCustomerData[];
  start_time?: number;
}

export interface ActivityMajClubGameDataChanges {
  level?: UInt32Dirty;
  character_room_data?: ActivityMajClubCharacterRoomDataArrayDirty;
}

export interface ActivityMajClubRoomData {
  id?: number;
  desktop_count_level?: number;
  desktop_fee_level?: number;
}

export interface ActivityMajClubCharacterData {
  id?: number;
  tags?: number[];
  power?: number;
}

export interface ActivityMajClubUpgradeData {
  rooms?: ActivityMajClubRoomData[];
  characters?: ActivityMajClubCharacterData[];
  wait_zone_level?: number;
}

export interface ActivityMajClubRoomDataArrayDirty {
  dirty?: boolean;
  value?: ActivityMajClubRoomData[];
}

export interface ActivityMajClubCharacterDataArrayDirty {
  dirty?: boolean;
  value?: ActivityMajClubCharacterData[];
}

export interface ActivityMajClubUpgradeDataChanges {
  rooms?: ActivityMajClubRoomDataArrayDirty;
  characters?: ActivityMajClubCharacterDataArrayDirty;
  wait_zone_level?: UInt32Dirty;
}

export interface ActivityMajClubIllustratedBookData {
  unlocked_customer_level_1?: number[];
  unlocked_customer_level_2?: number[];
  highest_income?: number;
  total_customer_count?: number;
}

export interface ActivityMajClubIllustratedBookDataChanges {
  unlocked_customer_level_1?: UInt32ArrayDirty;
  unlocked_customer_level_2?: UInt32ArrayDirty;
  highest_income?: UInt32Dirty;
  total_customer_count?: UInt32Dirty;
}

export interface ActivityMajClubChanges {
  game?: ActivityMajClubGameDataChanges;
  upgrade?: ActivityMajClubUpgradeDataChanges;
  illustrated_book?: ActivityMajClubIllustratedBookDataChanges;
}

export interface ActivityMajClubData {
  activity_id?: number;
  game?: ActivityMajClubGameData;
  upgrade?: ActivityMajClubUpgradeData;
  illustrated_book?: ActivityMajClubIllustratedBookData;
}

export interface ActivityMajWorkshopCraft {
  id?: number;
  count?: number;
}

export interface ActivityMajWorkshopGarden {
  id?: number;
  last_collected_time?: number;
}

export interface ActivityMajWorkshopOrder {
  order_id?: number;
  id?: number;
  understood?: boolean;
}

export interface ActivityMajWorkshopGameData {
  level?: number;
  sell_bouns_count?: number;
  crafts?: ActivityMajWorkshopCraft[];
  gardens?: ActivityMajWorkshopGarden[];
  orders?: ActivityMajWorkshopOrder[];
  last_sell_bouns_time?: number;
  understood_order_ids?: number[];
  selected_order_id?: number;
}

export interface ActivityMajWorkshopIllustratedBook {
  unlocked_craft_id?: number[];
  have_read_craft_id?: number[];
}

export interface ActivityMajWorkshopData {
  activity_id?: number;
  game?: ActivityMajWorkshopGameData;
  illustrated_book?: ActivityMajWorkshopIllustratedBook;
}

export interface ActivityMajWorkshopCraftArrayDirty {
  dirty?: boolean;
  value?: ActivityMajWorkshopCraft[];
}

export interface ActivityMajWorkshopGardenArrayDirty {
  dirty?: boolean;
  value?: ActivityMajWorkshopGarden[];
}

export interface ActivityMajWorkshopOrderArrayDirty {
  dirty?: boolean;
  value?: ActivityMajWorkshopOrder[];
}

export interface ActivityMajWorkshopGameDataChanges {
  level?: UInt32Dirty;
  sell_bouns_count?: UInt32Dirty;
  crafts?: ActivityMajWorkshopCraftArrayDirty;
  gardens?: ActivityMajWorkshopGardenArrayDirty;
  orders?: ActivityMajWorkshopOrderArrayDirty;
  selected_order_id?: UInt32Dirty;
}

export interface ActivityMajWorkshopIllustratedBookChanges {
  unlocked_craft_id?: UInt32ArrayDirty;
  have_read_craft_id?: UInt32ArrayDirty;
}

export interface ActivityMajWorkshopChanges {
  game?: ActivityMajWorkshopGameDataChanges;
  illustrated_book?: ActivityMajWorkshopIllustratedBookChanges;
  activity_id?: number;
}

export interface AmuletBadgeData {
  id?: number;
  uid?: number;
  store?: string[];
  random?: number;
}

export interface AmuletEffectData {
  id?: number;
  uid?: number;
  store?: string[];
  badge?: AmuletBadgeData;
  volume?: number;
  tags?: number[];
}

export interface AmuletRuneStoneData {
  id?: number;
  store?: string[];
}

export interface AmuletTile {
  id?: number;
  tile?: string;
}

export interface AmuletBuffData {
  id?: number;
  store?: string[];
}

export interface AmuletGameShopGoods {
  id?: number;
  sold?: boolean;
  goods_id?: number;
  price?: number;
}

export interface AmuletShopUpgradeGoods {
  id?: number;
  upgrade_id?: number;
  level?: number;
  price?: number;
}

export interface AmuletActivityTingInfo {
  tile?: string;
  fan?: string;
  ting_tile?: string;
}

export interface AmuletShowDesktopTileData {
  id?: number;
  pos?: number;
}

export interface AmuletMingInfo {
  type?: number;
  tile_list?: number[];
}

export interface AmuletGameOperation {
  type?: number;
  gang?: GangTiles[];
  value?: number;
}

export interface GangTiles {
  tiles?: number[];
}

export interface AmuletTileScore {
  tile?: string;
  score?: string;
}

export interface ActivityAmuletHuRecord {
  point?: string;
  pai?: string;
  fan?: string;
  base?: string;
  effect_builds?: ActivityAmuletEffectRecordData[];
}

export interface AmuletEffectCounterData {
  effect_id?: number;
  pack_candidate_count?: number;
  gain_count?: number;
}

export interface AmuletGameRecordData {
  yiman_count?: number;
  level_hu_count?: number;
  game_hu_count?: number;
  effect_gain?: number;
  coin_consume?: string;
  coin_gain?: string;
  highest_hu?: ActivityAmuletHuRecord;
  highest_level_score?: string;
  highest_fan?: string;
  pack_count?: number;
  round_count?: number;
  effect_counter?: AmuletEffectCounterData[];
  hu_tiles_id?: number[];
  effect_upgrade_count?: number;
}

export interface AmuletSkillData {
  id?: number;
  level?: number;
}

export interface ActivityAmuletUpgradeData {
  skill?: AmuletSkillData[];
}

export interface AmuletEnemyData {
  id?: number;
  max_hp?: string;
  hp?: string;
  atk?: number;
}

export interface AmuletGameRoundData {
  pool?: AmuletTile[];
  tile_replace?: AmuletTile[];
  tian_dora?: string[];
  dora?: number[];
  hands?: number[];
  used_desktop?: number[];
  ming?: AmuletMingInfo[];
  locked_tile?: number[];
  change_tile_count?: number;
  total_change_tile_count?: number;
  next_operation?: AmuletGameOperation[];
  ting_list?: AmuletActivityTingInfo[];
  locked_tile_count?: number;
  enemy?: AmuletEnemyData;
  mountain?: number[];
  used?: number[];
  desktop?: number[];
  show_desktop?: number[];
  after_gang?: number;
  berserk_tile?: number[];
  delay_round?: number;
  desktop_remain?: number;
  show_desktop_tiles?: AmuletShowDesktopTileData[];
  berserk_tile_pos?: number[];
}

export interface AmuletEffectCandidate {
  id?: number;
  badge_id?: number;
}

export interface AmuletPackQueue {
  pack_id?: number;
  sure_candidate?: number[];
  count?: number;
  disable_skip?: number;
  source?: number;
}

export interface AmuletGameEffectData {
  effect_list?: AmuletEffectData[];
  buff_list?: AmuletBuffData[];
  skill_buff_list?: AmuletBuffData[];
  shop_buff_list?: AmuletBuffData[];
  rune_stone_list?: AmuletRuneStoneData[];
  max_effect_volume?: number;
  pack_candidates?: AmuletEffectCandidate[];
  pack_goods_id?: number;
  pack_queue?: AmuletPackQueue[];
  pack_disable_skip?: number;
}

export interface AmuletMapNodeData {
  type?: number;
  sub_type?: number;
  args?: number[];
}

export interface AmuletMapData {
  level?: number;
  node?: number;
  map_nodes?: AmuletMapNodeData[];
  transport_count?: number;
}

export interface AmuletCharacterData {
  character_id?: number;
  max_hp?: number;
  hp?: number;
}

export interface AmuletShopData {
  goods?: AmuletGameShopGoods[];
  shop_refresh_count?: number;
  refresh_price?: number;
  upgrade_goods?: AmuletShopUpgradeGoods[];
}

export interface AmuletStateData {
  current?: number;
  interrupt?: number;
}

export interface AmuletAdvancedShopGoods {
  id?: number;
  type?: number;
  effect?: AmuletEffectCandidate;
  rune_stone?: number;
  sold?: number;
  price?: number;
}

export interface AmuletNodeEventData {
  advanced_shop_goods?: AmuletAdvancedShopGoods[];
  advanced_shop_refresh_count?: number;
  bonfire_selection?: number[];
  gamble_id?: number;
  gamble_count?: number;
  gamble_price?: number;
  gamble_selections?: number[];
  trade_items?: AmuletTradeItem[];
  trade_count?: number;
  trade_reward?: AmuletTradeReward;
  advanced_shop_upgrade?: AmuletAdvancedShopUpgrade[];
  advanced_shop_refresh_price?: number;
}

export interface AmuletAdvancedShopUpgrade {
  id?: number;
  upgrade_id?: number;
  sold?: number;
  price?: number;
}

export interface AmuletTradeItem {
  id?: number;
  store?: number[];
}

export interface AmuletTradeReward {
  id?: number;
  type?: number;
  rune_stone_id?: number;
  effect_id?: number;
  badge_id?: number;
}

export interface AmuletGameData {
  round?: AmuletGameRoundData;
  effect?: AmuletGameEffectData;
  game?: AmuletGameInfoData;
  shop?: AmuletShopData;
  record?: AmuletGameRecordData;
  state?: AmuletStateData;
  map?: AmuletMapData;
  character?: AmuletCharacterData;
  node_event?: AmuletNodeEventData;
}

export interface AmuletFanValue {
  id?: number;
  value?: string;
}

export interface AmuletGameInfoData {
  level?: number;
  coin?: string;
  max_effect_volume?: number;
  tile_score_map?: AmuletTileScore[];
  book_effect_id?: number;
  fan_value_map?: AmuletFanValue[];
  init_change_hand_count?: number;
}

export interface ActivityAmuletIllustratedBookData {
  effect_collection?: number[];
  badge_collection?: number[];
  rune_stone_collection?: number[];
}

export interface ActivityAmuletEffectRecordData {
  id?: number;
  badge_id?: number;
  volume?: number;
}

export interface ActivityAmuletGameRecordData {
  effect_builds?: ActivityAmuletEffectRecordData[];
  level?: number;
  highest_level_score?: string;
  highest_fan?: string;
  highest_score?: string;
  coin_consumed?: string;
  pack_count?: number;
  time?: number;
  highest_hu?: ActivityAmuletHuRecord;
  level_node?: number;
}

export interface ActivityAmuletStatisticData {
  highest_level?: number;
  highest_hu?: ActivityAmuletHuRecord;
  highest_level_score?: string;
  highest_fan?: string;
  highest_score?: string;
  pass_game_count?: number;
  round_count?: number;
  open_pack_count?: number;
  highest_coin_consumed?: string;
  character_statistic?: CharacterStatistic[];
  highest_level_node?: number;
}

export interface CharacterStatistic {
  character_id?: number;
  highest_level?: number;
  highest_score?: string;
  highest_level_node?: number;
}

export interface ActivityAmuletData {
  activity_id?: number;
  game?: AmuletGameData;
  version?: number;
  upgrade?: ActivityAmuletUpgradeData;
  illustrated_book?: ActivityAmuletIllustratedBookData;
  book_effect_id?: number;
  game_records?: ActivityAmuletGameRecordData[];
  statistic?: ActivityAmuletStatisticData;
}

export interface AmuletFan {
  id?: number;
  val?: string;
  count?: number;
  yiman?: boolean;
}

export interface AmuletHookResult {
  add_effect?: AddEffectResult[];
  remove_effect?: number[];
  add_buff?: number[];
  remove_buff?: number[];
  add_tian_dora?: string[];
  add_dora?: AddDoraResult;
  coin_modify?: BigIntValueResult;
  tile_replace?: AmuletTile[];
  add_show_tile?: number[];
  modify_tile_score?: AmuletTileScore[];
  calc_desktop_count?: number;
  modify_desktop_count?: number;
  modify_show_desktop_count?: number;
  modify_lock_tile_count?: number;
  modify_change_hands_count?: number;
  modify_change_hands_tile_count?: number;
  force_moqie?: boolean;
  replace_hu?: boolean;
  modify_target_point?: string;
  upgrade_level?: boolean;
  modify_dora?: ModifyDoraResult[];
  modify_dora_max_count?: number;
  modify_shop_goods_count?: number;
  modify_shop_rare_weight?: boolean;
  modify_shop_goods_price?: boolean;
  modify_shop_pack_effect?: number[];
  modify_effect_max_count?: number;
  modify_goods?: AmuletGameShopGoods[];
  remove_goods?: number[];
  modify_base?: BigIntValueResult;
  modify_fan?: BigIntValueResult;
  modify_fan_info?: AmuletFan[];
  transform_effect?: TransformResult[];
  add_badge?: AddBadge[];
  remove_badge?: number[];
  modify_effect_price?: string;
  copy_effect?: CopyEffect[];
  effect_growth?: boolean;
  modify_tile_score_aura?: string;
  modify_hule_count?: number;
  can_gang?: boolean;
  modify_change_hands_list?: number[];
  modify_change_desktop?: AmuletChangeDesktopResult;
  self_effect_id?: number;
  modify_change_coin?: string;
  set_tile_score?: AmuletTileScore[];
  upgrade_effect?: UpgradeEffectResult[];
  modify_tile_base_score?: AmuletTileScore[];
  heal?: UInt32ValueResult;
  damage?: UInt32ValueResult;
  modify_berserk_tile_count?: number;
  modify_enemy_max_hp?: BigIntValueResult;
  add_fan_value?: AmuletFanValue[];
  set_change_tile_count?: number;
  modify_shop_upgrade_goods_price?: boolean;
}

export interface AddEffectResult {
  uid?: number;
  id?: number;
  merge_type?: number;
  merged_list?: number[];
  merged_result?: number;
  badge?: AmuletBadgeData;
  store?: string[];
  volume?: number;
}

export interface AddDoraResult {
  count?: number;
  list?: number[];
}

export interface BigIntValueResult {
  origin?: string;
  modify?: string;
  final?: string;
}

export interface ModifyDoraResult {
  tile?: string;
  is_dora?: boolean;
  is_red_dora?: boolean;
  is_tian_dora?: boolean;
  dora_count?: number;
}

export interface TransformResult {
  uid?: number;
  effect_id?: number;
  add_result?: AddEffectResult;
}

export interface AddBadge {
  uid?: number;
  badge_id?: number;
  badge_uid?: number;
}

export interface CopyEffect {
  uid?: number;
  from_uid?: number;
}

export interface AmuletChangeDesktopResult {
  show_desktop_tiles?: AmuletShowDesktopTileData[];
  desktop?: number[];
  locked_tile_count?: number;
  desktop_remain?: number;
  locked_tile?: number[];
  berserk_tile_pos?: number[];
}

export interface UpgradeEffectResult {
  uid?: number;
  id?: number;
  badge?: AmuletBadgeData;
  store?: string[];
  volume?: number;
}

export interface UInt32ValueResult {
  origin?: number;
  modify?: number;
  final?: number;
}

export interface AmuletEffectedHookData {
  uid?: number;
  id?: number;
  result?: AmuletHookResult;
  type?: number;
}

export interface AmuletEffectCandidatesArrayDirty {
  dirty?: boolean;
  value?: AmuletEffectCandidate[];
}

export interface AmuletTileArrayDirty {
  dirty?: boolean;
  value?: AmuletTile[];
}

export interface AmuletMingInfoArrayDirty {
  dirty?: boolean;
  value?: AmuletMingInfo[];
}

export interface AmuletGameOperationArrayDirty {
  dirty?: boolean;
  value?: AmuletGameOperation[];
}

export interface AmuletTingInfoArrayDirty {
  dirty?: boolean;
  value?: AmuletActivityTingInfo[];
}

export interface AmuletShowDesktopTileDataArrayDirty {
  dirty?: boolean;
  value?: AmuletShowDesktopTileData[];
}

export interface AmuletEnemyDirty {
  dirty?: boolean;
  value?: AmuletEnemyData;
}

export interface AmuletRoundDataChanges {
  pool?: AmuletTileArrayDirty;
  tile_replace?: AmuletTileArrayDirty;
  tian_dora?: StringArrayDirty;
  dora?: UInt32ArrayDirty;
  hands?: UInt32ArrayDirty;
  used_desktop?: UInt32ArrayDirty;
  used?: UInt32ArrayDirty;
  ming?: AmuletMingInfoArrayDirty;
  locked_tile?: UInt32ArrayDirty;
  change_tile_count?: UInt32Dirty;
  total_change_tile_count?: UInt32Dirty;
  next_operation?: AmuletGameOperationArrayDirty;
  ting_list?: AmuletTingInfoArrayDirty;
  desktop_remain?: UInt32Dirty;
  show_desktop_tiles?: AmuletShowDesktopTileDataArrayDirty;
  locked_tile_count?: UInt32Dirty;
  berserk_tile_pos?: UInt32ArrayDirty;
  enemy?: AmuletEnemyDirty;
  delay_round?: UInt32Dirty;
}

export interface AmuletEffectDataArrayDirty {
  dirty?: boolean;
  value?: AmuletEffectData[];
}

export interface AmuletBuffDataArrayDirty {
  dirty?: boolean;
  value?: AmuletBuffData[];
}

export interface AmuletPackQueueArrayDirty {
  dirty?: boolean;
  value?: AmuletPackQueue[];
}

export interface AmuletRuneStoneArrayDirty {
  dirty?: boolean;
  value?: AmuletRuneStoneData[];
}

export interface AmuletEffectDataChanges {
  effect_list?: AmuletEffectDataArrayDirty;
  buff_list?: AmuletBuffDataArrayDirty;
  skill_buff_list?: AmuletBuffDataArrayDirty;
  shop_buff_list?: AmuletBuffDataArrayDirty;
  rune_stone_list?: AmuletRuneStoneArrayDirty;
  current_level_reward_pack?: UInt32Dirty;
  pack_candidates?: AmuletEffectCandidatesArrayDirty;
  pack_queue?: AmuletPackQueueArrayDirty;
  pack_goods_id?: UInt32Dirty;
}

export interface AmuletTileScoreArrayDirty {
  dirty?: boolean;
  value?: AmuletTileScore[];
}

export interface AmuletFanValueArrayDirty {
  dirty?: boolean;
  value?: AmuletFanValue[];
}

export interface AmuletGameInfoDataChanges {
  level?: UInt32Dirty;
  coin?: StringDirty;
  max_effect_volume?: UInt32Dirty;
  tile_score_map?: AmuletTileScoreArrayDirty;
  fan_value_map?: AmuletFanValueArrayDirty;
}

export interface AmuletShopGoodsArrayDirty {
  dirty?: boolean;
  value?: AmuletGameShopGoods[];
}

export interface AmuletShopUpgradeGoodsArrayDirty {
  dirty?: boolean;
  value?: AmuletShopUpgradeGoods[];
}

export interface AmuletShopDataChanges {
  goods?: AmuletShopGoodsArrayDirty;
  shop_refresh_count?: UInt32Dirty;
  refresh_price?: UInt32Dirty;
  upgrade_goods?: AmuletShopUpgradeGoodsArrayDirty;
}

export interface ActivityAmuletHuRecordDirty {
  dirty?: boolean;
  value?: ActivityAmuletHuRecord;
}

export interface AmuletEffectCounterDataArrayDirty {
  dirty?: boolean;
  value?: AmuletEffectCounterData[];
}

export interface AmuletRecordDataChanges {
  yiman_count?: UInt32Dirty;
  level_hu_count?: UInt32Dirty;
  game_hu_count?: UInt32Dirty;
  effect_gain?: UInt32Dirty;
  coin_consume?: StringDirty;
  coin_gain?: StringDirty;
  highest_hu?: ActivityAmuletHuRecordDirty;
  highest_level_score?: StringDirty;
  highest_fan?: StringDirty;
  pack_count?: UInt32Dirty;
  round_count?: UInt32Dirty;
  effect_counter?: AmuletEffectCounterDataArrayDirty;
  hu_tiles_id?: UInt32ArrayDirty;
  effect_upgrade_count?: UInt32Dirty;
}

export interface ActivityAmuletMapNodeDataArrayDirty {
  dirty?: boolean;
  value?: AmuletMapNodeData[];
}

export interface AmuletMapDataChanges {
  level?: UInt32Dirty;
  node?: UInt32Dirty;
  map_nodes?: ActivityAmuletMapNodeDataArrayDirty;
  transport_count?: UInt32Dirty;
}

export interface AmuletAdvancedShopGoodsArrayDirty {
  dirty?: boolean;
  value?: AmuletAdvancedShopGoods[];
}

export interface ActivityAmuletTradeItemArrayDirty {
  dirty?: boolean;
  value?: AmuletTradeItem[];
}

export interface ActivityAmuletTradeRewardDirty {
  dirty?: boolean;
  value?: AmuletTradeReward;
}

export interface AmuletNodeEventChanges {
  advanced_shop_goods?: AmuletAdvancedShopGoodsArrayDirty;
  advanced_shop_refresh_count?: UInt32Dirty;
  advanced_shop_refresh_price?: UInt32Dirty;
  bonfire_selection?: UInt32ArrayDirty;
  gamble_id?: UInt32Dirty;
  gamble_count?: UInt32Dirty;
  gamble_price?: UInt32Dirty;
  gamble_selections?: UInt32ArrayDirty;
  trade_items?: ActivityAmuletTradeItemArrayDirty;
  trade_count?: UInt32Dirty;
  trade_reward?: ActivityAmuletTradeRewardDirty;
  advanced_shop_upgrade?: AmuletAdvancedShopUpgradeArrayDirty;
}

export interface AmuletAdvancedShopUpgradeArrayDirty {
  dirty?: boolean;
  value?: AmuletAdvancedShopUpgrade[];
}

export interface AmuletCharacterDataChanges {
  character_id?: UInt32Dirty;
  hp?: UInt32Dirty;
  max_hp?: UInt32Dirty;
}

export interface AmuletValueChanges {
  round?: AmuletRoundDataChanges;
  effect?: AmuletEffectDataChanges;
  game?: AmuletGameInfoDataChanges;
  shop?: AmuletShopDataChanges;
  record?: AmuletRecordDataChanges;
  state?: AmuletStateData;
  map?: AmuletMapDataChanges;
  character?: AmuletCharacterDataChanges;
  node_event?: AmuletNodeEventChanges;
}

export interface AmuletEventResult {
  deal_result?: DealResult;
  hu_result?: HuResult;
  game_end_result?: GameEndResult;
  gang_result?: GangResult;
  upgrade_result?: UpgradeResult;
  new_game_result?: AmuletGameData;
  sell_effect_result?: SellEffectResult;
  select_pack_result?: SelectPackResult;
  gamble_result?: GambleResult;
  advanced_shop_upgrade_result?: AdvancedShopUpgradeResult;
}

export interface DealResult {
  tile?: number;
}

export interface HuResult {
  hu_final?: HuInfo;
  hu_base?: HuInfo;
  attack?: string;
}

export interface HuInfo {
  tile?: number;
  fan_list?: AmuletFan[];
  fan?: string;
  base?: string;
  point?: string;
}

export interface lq_AmuletEventResult_GameEndResult {
  reason?: number;
}

export interface GangResult {
  new_dora?: number[];
}

export interface UpgradeResult {
  level_coin?: string;
}

export interface SellEffectResult {
  price?: string;
}

export interface SelectPackResult {
  uid?: number;
  id?: number;
  merge_type?: number;
  merged_list?: number[];
  merged_result?: number;
  badge?: AmuletBadgeData;
}

export interface GambleResult {
  destroyed?: number;
  result_selection?: number;
  modify_tile_score?: AmuletTileScore[];
}

export interface AdvancedShopUpgradeResult {
  modify_tile_score?: AmuletTileScore[];
}

export interface AmuletEventHookData {
  remove_effect?: number[];
}

export interface AmuletEventData {
  type?: number;
  effected_hooks?: AmuletEffectedHookData[];
  value_changes?: AmuletValueChanges;
  result?: AmuletEventResult;
  event_hooks?: AmuletEventHookData[];
  state?: AmuletStateData;
}

export interface ActionMJStart {}

export interface NewRoundOpenedTiles {
  seat?: number;
  tiles?: string[];
  count?: number[];
}

export interface MuyuInfo {
  seat?: number;
  count?: number;
  count_max?: number;
  id?: number;
}

export interface ChuanmaGang {
  old_scores?: number[];
  delta_scores?: number[];
  scores?: number[];
  gameend?: GameEnd;
  hules_history?: HuleInfo[];
}

export interface YongchangInfo {
  seat?: number;
  moqie_count?: number;
  moqie_bonus?: number;
  shouqie_count?: number;
  shouqie_bonus?: number;
}

export interface XiaKeShangInfo {
  score_coefficients?: number[];
}

export interface ActionNewCard {
  field_spell?: number;
}

export interface RecordNewCard {
  field_spell?: number;
}

export interface ActionNewRound {
  chang?: number;
  ju?: number;
  ben?: number;
  tiles?: string[];
  dora?: string;
  scores?: number[];
  operation?: OptionalOperationList;
  liqibang?: number;
  tingpais0?: TingPaiDiscardInfo[];
  tingpais1?: TingPaiInfo[];
  al?: boolean;
  md5?: string;
  left_tile_count?: number;
  doras?: string[];
  opens?: NewRoundOpenedTiles[];
  muyu?: MuyuInfo;
  ju_count?: number;
  field_spell?: number;
  sha256?: string;
  yongchang?: YongchangInfo;
  saltSha256?: string;
  xia_ke_shang?: XiaKeShangInfo;
}

export interface RecordNewRound {
  chang?: number;
  ju?: number;
  ben?: number;
  dora?: string;
  scores?: number[];
  liqibang?: number;
  tiles0?: string[];
  tiles1?: string[];
  tiles2?: string[];
  tiles3?: string[];
  tingpai?: TingPai[];
  operation?: OptionalOperationList;
  md5?: string;
  paishan?: string;
  left_tile_count?: number;
  doras?: string[];
  opens?: NewRoundOpenedTiles[];
  muyu?: MuyuInfo;
  operations?: OptionalOperationList[];
  ju_count?: number;
  field_spell?: number;
  sha256?: string;
  yongchang?: YongchangInfo;
  saltSha256?: string;
  salt?: string;
  xia_ke_shang?: XiaKeShangInfo;
}

export interface TingPai {
  seat?: number;
  tingpais1?: TingPaiInfo[];
}

export interface GameSnapshot {
  chang?: number;
  ju?: number;
  ben?: number;
  index_player?: number;
  left_tile_count?: number;
  hands?: string[];
  doras?: string[];
  liqibang?: number;
  players?: PlayerSnapshot[];
  zhenting?: boolean;
}

export interface PlayerSnapshot {
  score?: number;
  liqiposition?: number;
  tilenum?: number;
  qipais?: string[];
  mings?: Fulu[];
}

export interface Fulu {
  type?: number;
  tile?: string[];
  from?: number[];
}

export interface ActionPrototype {
  step?: number;
  name?: string;
  data?: Buffer;
}

export interface GameDetailRecords {
  records?: Buffer[];
  version?: number;
  actions?: GameAction[];
  bar?: Buffer;
}

export interface GameSelfOperation {
  type?: number;
  index?: number;
  tile?: string;
  cancel_operation?: boolean;
  moqie?: boolean;
  timeuse?: number;
  tile_state?: number;
  change_tiles?: string[];
  tile_states?: number[];
  gap_type?: number;
  auto_operation?: boolean;
}

export interface GameChiPengGang {
  type?: number;
  index?: number;
  cancel_operation?: boolean;
  timeuse?: number;
}

export interface GameVoteGameEnd {
  yes?: boolean;
}

export interface GameUserInput {
  seat?: number;
  type?: number;
  emo?: number;
  emo_id?: number;
  operation?: GameSelfOperation;
  cpg?: GameChiPengGang;
  vote?: GameVoteGameEnd;
}

export interface GameUserEvent {
  seat?: number;
  type?: number;
}

export interface GameAction {
  passed?: number;
  type?: number;
  result?: Buffer;
  user_input?: GameUserInput;
  user_event?: GameUserEvent;
  game_event?: number;
}

export interface OptionalOperation {
  type?: number;
  combination?: string[];
  change_tiles?: string[];
  change_tile_states?: number[];
  gap_type?: number;
}

export interface OptionalOperationList {
  seat?: number;
  operation_list?: OptionalOperation[];
  time_add?: number;
  time_fixed?: number;
}

export interface LiQiSuccess {
  seat?: number;
  score?: number;
  liqibang?: number;
  failed?: boolean;
  liqi_type_beishuizhizhan?: number;
  xia_ke_shang?: XiaKeShangInfo;
}

export interface FanInfo {
  name?: string;
  val?: number;
  id?: number;
}

export interface lq_HuleInfo {
  hand?: string[];
  ming?: string[];
  hu_tile?: string;
  seat?: number;
  zimo?: boolean;
  qinjia?: boolean;
  liqi?: boolean;
  doras?: string[];
  li_doras?: string[];
  yiman?: boolean;
  count?: number;
  fans?: FanInfo[];
  fu?: number;
  title?: string;
  point_rong?: number;
  point_zimo_qin?: number;
  point_zimo_xian?: number;
  title_id?: number;
  point_sum?: number;
  dadian?: number;
  baopai?: number;
  baopai_seats?: number[];
  lines?: string[];
  tianming_bonus?: number;
  baida_changed?: string[];
  hu_tile_baiDa_changed?: string;
  xia_ke_shang_coefficient?: number;
}

export interface TingPaiInfo {
  tile?: string;
  haveyi?: boolean;
  yiman?: boolean;
  count?: number;
  fu?: number;
  biao_dora_count?: number;
  yiman_zimo?: boolean;
  count_zimo?: number;
  fu_zimo?: number;
  dora_count?: number;
  li_dora_count?: number;
  red_dora_count?: number;
  ying_count?: number;
}

export interface TingPaiDiscardInfo {
  tile?: string;
  zhenting?: boolean;
  infos?: TingPaiInfo[];
}

export interface HunZhiYiJiBuffInfo {
  seat?: number;
  continue_deal_count?: number;
  overload?: boolean;
}

export interface GameEnd {
  scores?: number[];
}

export interface ActionSelectGap {
  gap_types?: number[];
  tingpais0?: TingPaiDiscardInfo[];
  tingpais1?: TingPaiInfo[];
  operation?: OptionalOperationList;
}

export interface RecordSelectGap {
  gap_types?: number[];
  tingpai?: TingPai[];
  operation?: OptionalOperationList;
}

export interface lq_RecordSelectGap_TingPai {
  seat?: number;
  tingpais1?: TingPaiInfo[];
}

export interface ActionChangeTile {
  in_tiles?: string[];
  in_tile_states?: number[];
  out_tiles?: string[];
  out_tile_states?: number[];
  doras?: string[];
  tingpais0?: TingPaiDiscardInfo[];
  tingpais1?: TingPaiInfo[];
  operation?: OptionalOperationList;
  change_type?: number;
}

export interface RecordChangeTile {
  doras?: string[];
  tingpai?: TingPai[];
  change_tile_infos?: ChangeTile[];
  operation?: OptionalOperationList;
  change_type?: number;
  operations?: OptionalOperationList[];
}

export interface lq_RecordChangeTile_TingPai {
  seat?: number;
  tingpais1?: TingPaiInfo[];
}

export interface ChangeTile {
  in_tiles?: string[];
  in_tile_states?: number[];
  out_tiles?: string[];
  out_tile_states?: number[];
}

export interface ActionRevealTile {
  seat?: number;
  is_liqi?: boolean;
  is_wliqi?: boolean;
  moqie?: boolean;
  scores?: number[];
  liqibang?: number;
  operation?: OptionalOperationList;
  tingpais?: TingPaiInfo[];
  tile?: string;
  zhenting?: boolean;
}

export interface RecordRevealTile {
  seat?: number;
  is_liqi?: boolean;
  is_wliqi?: boolean;
  moqie?: boolean;
  scores?: number[];
  liqibang?: number;
  operations?: OptionalOperationList[];
  tingpais?: TingPaiInfo[];
  tile?: string;
  zhenting?: boolean[];
}

export interface ActionUnveilTile {
  seat?: number;
  scores?: number[];
  liqibang?: number;
  operation?: OptionalOperationList;
}

export interface RecordUnveilTile {
  seat?: number;
  scores?: number[];
  liqibang?: number;
  operation?: OptionalOperationList;
}

export interface ActionLockTile {
  seat?: number;
  scores?: number[];
  liqibang?: number;
  tile?: string;
  operation?: OptionalOperationList;
  zhenting?: boolean;
  tingpais?: TingPaiInfo[];
  doras?: string[];
  lock_state?: number;
}

export interface RecordLockTile {
  seat?: number;
  scores?: number[];
  liqibang?: number;
  tile?: string;
  operation?: OptionalOperationList[];
  zhentings?: boolean[];
  tingpais?: TingPaiInfo[];
  doras?: string[];
  lock_state?: number;
}

export interface ActionDiscardTile {
  seat?: number;
  tile?: string;
  is_liqi?: boolean;
  operation?: OptionalOperationList;
  moqie?: boolean;
  zhenting?: boolean;
  tingpais?: TingPaiInfo[];
  doras?: string[];
  is_wliqi?: boolean;
  tile_state?: number;
  muyu?: MuyuInfo;
  revealed?: boolean;
  scores?: number[];
  liqibang?: number;
  yongchang?: YongchangInfo;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
  liqi_type_beishuizhizhan?: number;
}

export interface RecordDiscardTile {
  seat?: number;
  tile?: string;
  is_liqi?: boolean;
  moqie?: boolean;
  zhenting?: boolean[];
  tingpais?: TingPaiInfo[];
  doras?: string[];
  is_wliqi?: boolean;
  operations?: OptionalOperationList[];
  tile_state?: number;
  muyu?: MuyuInfo;
  yongchang?: YongchangInfo;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
  liqi_type_beishuizhizhan?: number;
}

export interface ActionDealTile {
  seat?: number;
  tile?: string;
  left_tile_count?: number;
  operation?: OptionalOperationList;
  liqi?: LiQiSuccess;
  doras?: string[];
  zhenting?: boolean;
  tingpais?: TingPaiDiscardInfo[];
  tile_state?: number;
  muyu?: MuyuInfo;
  tile_index?: number;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
}

export interface RecordDealTile {
  seat?: number;
  tile?: string;
  left_tile_count?: number;
  liqi?: LiQiSuccess;
  doras?: string[];
  zhenting?: boolean[];
  operation?: OptionalOperationList;
  tile_state?: number;
  muyu?: MuyuInfo;
  tile_index?: number;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
}

export interface ActionFillAwaitingTiles {
  awaiting_tiles?: string[];
  left_tile_count?: number;
  operation?: OptionalOperationList;
  liqi?: LiQiSuccess;
}

export interface RecordFillAwaitingTiles {
  awaiting_tiles?: string[];
  left_tile_count?: number;
  operation?: OptionalOperationList;
  liqi?: LiQiSuccess;
}

export interface ActionChiPengGang {
  seat?: number;
  type?: number;
  tiles?: string[];
  froms?: number[];
  liqi?: LiQiSuccess;
  operation?: OptionalOperationList;
  zhenting?: boolean;
  tingpais?: TingPaiDiscardInfo[];
  tile_states?: number[];
  muyu?: MuyuInfo;
  scores?: number[];
  liqibang?: number;
  yongchang?: YongchangInfo;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
}

export interface RecordChiPengGang {
  seat?: number;
  type?: number;
  tiles?: string[];
  froms?: number[];
  liqi?: LiQiSuccess;
  zhenting?: boolean[];
  operation?: OptionalOperationList;
  tile_states?: number[];
  muyu?: MuyuInfo;
  scores?: number[];
  liqibang?: number;
  yongchang?: YongchangInfo;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
}

export interface ActionGangResult {
  gang_infos?: ChuanmaGang;
}

export interface RecordGangResult {
  gang_infos?: ChuanmaGang;
}

export interface ActionGangResultEnd {
  gang_infos?: ChuanmaGang;
}

export interface RecordGangResultEnd {
  gang_infos?: ChuanmaGang;
}

export interface ActionAnGangAddGang {
  seat?: number;
  type?: number;
  tiles?: string;
  operation?: OptionalOperationList;
  doras?: string[];
  zhenting?: boolean;
  tingpais?: TingPaiInfo[];
  muyu?: MuyuInfo;
}

export interface RecordAnGangAddGang {
  seat?: number;
  type?: number;
  tiles?: string;
  doras?: string[];
  operations?: OptionalOperationList[];
  muyu?: MuyuInfo;
}

export interface ActionBaBei {
  seat?: number;
  operation?: OptionalOperationList;
  doras?: string[];
  zhenting?: boolean;
  tingpais?: TingPaiInfo[];
  moqie?: boolean;
  tile_state?: number;
  muyu?: MuyuInfo;
}

export interface RecordBaBei {
  seat?: number;
  doras?: string[];
  operations?: OptionalOperationList[];
  moqie?: boolean;
  tile_state?: number;
  muyu?: MuyuInfo;
}

export interface ActionHule {
  hules?: HuleInfo[];
  old_scores?: number[];
  delta_scores?: number[];
  wait_timeout?: number;
  scores?: number[];
  gameend?: GameEnd;
  doras?: string[];
  muyu?: MuyuInfo;
  baopai?: number;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
}

export interface RecordHule {
  hules?: HuleInfo[];
  old_scores?: number[];
  delta_scores?: number[];
  wait_timeout?: number;
  scores?: number[];
  gameend?: GameEnd;
  doras?: string[];
  muyu?: MuyuInfo;
  baopai?: number;
  hun_zhi_yi_ji_info?: HunZhiYiJiBuffInfo;
}

export interface HuInfoXueZhanMid {
  seat?: number;
  hand_count?: number;
  hand?: string[];
  ming?: string[];
  hu_tile?: string;
  zimo?: boolean;
  yiman?: boolean;
  count?: number;
  fans?: FanInfo[];
  fu?: number;
  title_id?: number;
}

export interface ActionHuleXueZhanMid {
  hules?: HuInfoXueZhanMid[];
  old_scores?: number[];
  delta_scores?: number[];
  scores?: number[];
  doras?: string[];
  muyu?: MuyuInfo;
  liqi?: LiQiSuccess;
  zhenting?: boolean;
}

export interface RecordHuleXueZhanMid {
  hules?: HuInfoXueZhanMid[];
  old_scores?: number[];
  delta_scores?: number[];
  scores?: number[];
  doras?: string[];
  muyu?: MuyuInfo;
  liqi?: LiQiSuccess;
  zhenting?: boolean[];
}

export interface ActionHuleXueZhanEnd {
  hules?: HuInfoXueZhanMid[];
  old_scores?: number[];
  delta_scores?: number[];
  scores?: number[];
  wait_timeout?: number;
  gameend?: GameEnd;
  doras?: string[];
  muyu?: MuyuInfo;
  hules_history?: HuleInfo[];
}

export interface RecordHuleXueZhanEnd {
  hules?: HuInfoXueZhanMid[];
  old_scores?: number[];
  delta_scores?: number[];
  scores?: number[];
  wait_timeout?: number;
  gameend?: GameEnd;
  doras?: string[];
  muyu?: MuyuInfo;
  hules_history?: HuleInfo[];
}

export interface ActionLiuJu {
  type?: number;
  gameend?: GameEnd;
  seat?: number;
  tiles?: string[];
  liqi?: LiQiSuccess;
  allplayertiles?: string[];
  muyu?: MuyuInfo;
  hules_history?: HuleInfo[];
}

export interface RecordLiuJu {
  type?: number;
  gameend?: GameEnd;
  seat?: number;
  tiles?: string[];
  liqi?: LiQiSuccess;
  allplayertiles?: string[];
  muyu?: MuyuInfo;
  hules_history?: HuleInfo[];
}

export interface NoTilePlayerInfo {
  tingpai?: boolean;
  hand?: string[];
  tings?: TingPaiInfo[];
  already_hule?: boolean;
}

export interface NoTileScoreInfo {
  seat?: number;
  old_scores?: number[];
  delta_scores?: number[];
  hand?: string[];
  ming?: string[];
  doras?: string[];
  score?: number;
  taxes?: number[];
  lines?: string[];
}

export interface ActionNoTile {
  liujumanguan?: boolean;
  players?: NoTilePlayerInfo[];
  scores?: NoTileScoreInfo[];
  gameend?: boolean;
  muyu?: MuyuInfo;
  hules_history?: HuleInfo[];
}

export interface RecordNoTile {
  liujumanguan?: boolean;
  players?: NoTilePlayerInfo[];
  scores?: NoTileScoreInfo[];
  gameend?: boolean;
  muyu?: MuyuInfo;
  hules_history?: HuleInfo[];
}

export interface PlayerLeaving {
  seat?: number;
}

export interface SubmitGroup {
  count?: number;
  tiles?: string[];
}

export interface SubmitInfo {
  submit_seat?: number;
  groups?: SubmitGroup[];
}

export interface ActionSubmit {
  submits?: SubmitInfo[];
}

export interface RecordSubmit {
  submits?: SubmitInfo[];
}

export interface TakeInfo {
  take_seat?: number;
  from_seat?: number;
  count?: number;
  tiles?: string[];
}

export interface ActionTake {
  takes?: TakeInfo[];
  tingpais0?: TingPaiDiscardInfo[];
  tingpais1?: TingPaiInfo[];
  operation?: OptionalOperationList;
}

export interface RecordTake {
  takes?: TakeInfo[];
  tingpais0?: TingPaiDiscardInfo[];
  tingpai?: TingPai[];
  operation?: OptionalOperationList;
}

export interface lq_RecordTake_TingPai {
  seat?: number;
  tingpais1?: TingPaiInfo[];
}

export interface ReqAuthGame {
  account_id?: number;
  token?: string;
  game_uuid?: string;
  device?: ClientDeviceInfo;
}

export interface ResAuthGame {
  error?: Error;
  players?: PlayerGameView[];
  seat_list?: number[];
  is_game_start?: boolean;
  game_config?: GameConfig;
  ready_id_list?: number[];
  robots?: PlayerGameView[];
}

export interface GameRestore {
  snapshot?: GameSnapshot;
  actions?: ActionPrototype[];
  passed_waiting_time?: number;
  game_state?: number;
  start_time?: number;
  last_pause_time_ms?: number;
}

export interface ResEnterGame {
  error?: Error;
  is_end?: boolean;
  step?: number;
  game_restore?: GameRestore;
}

export interface ReqSyncGame {
  round_id?: string;
  step?: number;
}

export interface ResSyncGame {
  error?: Error;
  is_end?: boolean;
  step?: number;
  game_restore?: GameRestore;
}

export interface ReqSelfOperation {
  type?: number;
  index?: number;
  tile?: string;
  cancel_operation?: boolean;
  moqie?: boolean;
  timeuse?: number;
  tile_state?: number;
  change_tiles?: string[];
  tile_states?: number[];
  gap_type?: number;
  auto_operation?: boolean;
}

export interface ReqChiPengGang {
  type?: number;
  index?: number;
  cancel_operation?: boolean;
  timeuse?: number;
}

export interface ReqBroadcastInGame {
  content?: string;
  except_self?: boolean;
}

export interface ReqGMCommandInGaming {
  json_data?: string;
}

export interface ResGamePlayerState {
  error?: Error;
  state_list?: GamePlayerState[];
}

export interface ReqVoteGameEnd {
  yes?: boolean;
}

export interface ResGameEndVote {
  success?: boolean;
  vote_cd_end_time?: number;
  error?: Error;
}

export interface ReqAuthObserve {
  token?: string;
}

export interface ResStartObserve {
  head?: GameLiveHead;
  passed?: GameLiveSegment;
}

export interface NotifyNewGame {
  game_uuid?: string;
  player_list?: string[];
}

export interface NotifyPlayerLoadGameReady {
  ready_id_list?: number[];
}

export interface NotifyGameBroadcast {
  seat?: number;
  content?: string;
}

export interface NotifyGameEndResult {
  result?: GameEndResult;
}

export interface NotifyGameTerminate {
  reason?: string;
}

export interface NotifyPlayerConnectionState {
  seat?: number;
  state?: GamePlayerState;
}

export interface NotifyAccountLevelChange {
  origin?: AccountLevel;
  final?: AccountLevel;
  type?: number;
}

export interface NotifyGameFinishReward {
  mode_id?: number;
  level_change?: LevelChange;
  match_chest?: MatchChest;
  main_character?: MainCharacter;
  character_gift?: CharacterGift;
  badges?: BadgeAchieveProgress[];
}

export interface LevelChange {
  origin?: AccountLevel;
  final?: AccountLevel;
  type?: number;
}

export interface MatchChest {
  chest_id?: number;
  origin?: number;
  final?: number;
  is_graded?: boolean;
  rewards?: RewardSlot[];
}

export interface MainCharacter {
  level?: number;
  exp?: number;
  add?: number;
}

export interface CharacterGift {
  origin?: number;
  final?: number;
  add?: number;
  is_graded?: boolean;
}

export interface NotifyActivityReward {
  activity_reward?: ActivityReward[];
}

export interface ActivityReward {
  activity_id?: number;
  rewards?: RewardSlot[];
}

export interface NotifyActivityPoint {
  activity_points?: ActivityPoint[];
}

export interface ActivityPoint {
  activity_id?: number;
  point?: number;
}

export interface NotifyLeaderboardPoint {
  leaderboard_points?: LeaderboardPoint[];
}

export interface LeaderboardPoint {
  leaderboard_id?: number;
  point?: number;
}

export interface NotifyGamePause {
  paused?: boolean;
}

export interface NotifyEndGameVote {
  results?: VoteResult[];
  start_time?: number;
  duration_time?: number;
}

export interface VoteResult {
  account_id?: number;
  yes?: boolean;
}

export interface NotifyObserveData {
  unit?: GameLiveUnit;
}

export interface ResConnectionInfo {
  error?: Error;
  client_endpoint?: NetworkEndpoint;
}

export interface ResFetchQueueInfo {
  error?: Error;
  remain?: number;
  rank?: number;
}

export interface ReqOpenidCheck {
  type?: number;
  token?: string;
}

export interface ReqSignupAccount {
  account?: string;
  password?: string;
  code?: string;
  type?: number;
  device?: ClientDeviceInfo;
  client_version_string?: string;
  tag?: string;
}

export interface ResSignupAccount {
  error?: Error;
}

export interface ReqLogin {
  account?: string;
  password?: string;
  reconnect?: boolean;
  device?: ClientDeviceInfo;
  random_key?: string;
  client_version?: ClientVersionInfo;
  gen_access_token?: boolean;
  currency_platforms?: number[];
  type?: number;
  version?: number;
  client_version_string?: string;
  tag?: string;
}

export interface ResLogin {
  error?: Error;
  account_id?: number;
  account?: Account;
  game_info?: GameConnectInfo;
  has_unread_announcement?: boolean;
  access_token?: string;
  signup_time?: number;
  is_id_card_authed?: boolean;
  country?: string;
  logined_version?: number[];
  rewarded_version?: number[];
}

export interface ReqPrepareLogin {
  access_token?: string;
  type?: number;
}

export interface ReqFastLogin {
  client_version_string?: string;
}

export interface ResFastLogin {
  error?: Error;
  game_info?: GameConnectInfo;
  room?: Room;
}

export interface ReqEmailLogin {
  email?: string;
  password?: string;
  reconnect?: boolean;
  device?: ClientDeviceInfo;
  random_key?: string;
  client_version?: string;
  gen_access_token?: boolean;
  currency_platforms?: number[];
}

export interface ReqBindAccount {
  account?: string;
  password?: string;
}

export interface ReqCreatePhoneVerifyCode {
  phone?: string;
  usage?: number;
}

export interface ReqCreateEmailVerifyCode {
  email?: string;
  usage?: number;
}

export interface ReqVerifyCodeForSecure {
  code?: string;
  operation?: number;
}

export interface ResVerfiyCodeForSecure {
  error?: Error;
  secure_token?: string;
}

export interface ReqBindPhoneNumber {
  code?: string;
  phone?: string;
  password?: string;
  multi_bind_version?: boolean;
}

export interface ReqUnbindPhoneNumber {
  code?: string;
  phone?: string;
  password?: string;
}

export interface ResFetchPhoneLoginBind {
  error?: Error;
  phone_login?: number;
}

export interface ReqCreatePhoneLoginBind {
  password?: string;
}

export interface ReqBindEmail {
  email?: string;
  code?: string;
  password?: string;
}

export interface ReqModifyPassword {
  new_password?: string;
  old_password?: string;
  secure_token?: string;
}

export interface ReqOauth2Auth {
  type?: number;
  code?: string;
  uid?: string;
  client_version_string?: string;
}

export interface ResOauth2Auth {
  error?: Error;
  access_token?: string;
}

export interface ReqOauth2Check {
  type?: number;
  access_token?: string;
}

export interface ResOauth2Check {
  error?: Error;
  has_account?: boolean;
}

export interface ReqOauth2Signup {
  type?: number;
  access_token?: string;
  email?: string;
  advertise_str?: string;
  device?: ClientDeviceInfo;
  client_version?: ClientVersionInfo;
  client_version_string?: string;
  tag?: string;
}

export interface ResOauth2Signup {
  error?: Error;
}

export interface ReqOauth2Login {
  type?: number;
  access_token?: string;
  reconnect?: boolean;
  device?: ClientDeviceInfo;
  random_key?: string;
  client_version?: ClientVersionInfo;
  gen_access_token?: boolean;
  currency_platforms?: number[];
  version?: number;
  client_version_string?: string;
  tag?: string;
}

export interface ReqDMMPreLogin {
  finish_url?: string;
}

export interface ResDMMPreLogin {
  parameter?: string;
  error?: Error;
}

export interface ReqLogout {}

export interface ResLogout {
  error?: Error;
}

export interface ReqHeatBeat {
  no_operation_counter?: number;
}

export interface ReqSearchAccountByEidLobby {
  eid?: number;
}

export interface ResSearchAccountbyEidLobby {
  error?: Error;
  account_id?: number;
}

export interface ReqLoginBeat {
  contract?: string;
}

export interface ReqJoinMatchQueue {
  match_mode?: number;
  client_version_string?: string;
}

export interface ReqCancelMatchQueue {
  match_mode?: number;
}

export interface ReqAccountInfo {
  account_id?: number;
}

export interface ResAccountInfo {
  error?: Error;
  account?: Account;
  room?: Room;
}

export interface ReqCreateNickname {
  nickname?: string;
  advertise_str?: string;
  tag?: string;
}

export interface ReqModifyNickname {
  nickname?: string;
  use_item_id?: number;
}

export interface ReqModifyBirthday {
  birthday?: number;
}

export interface ResSelfRoom {
  error?: Error;
  room?: Room;
}

export interface ResFetchGamingInfo {
  error?: Error;
  game_info?: GameConnectInfo;
}

export interface ReqCreateRoom {
  player_count?: number;
  mode?: GameMode;
  public_live?: boolean;
  client_version_string?: string;
  pre_rule?: string;
}

export interface ResCreateRoom {
  error?: Error;
  room?: Room;
}

export interface ReqJoinRoom {
  room_id?: number;
  client_version_string?: string;
}

export interface ResJoinRoom {
  error?: Error;
  room?: Room;
}

export interface ReqRoomReady {
  ready?: boolean;
}

export interface ReqRoomDressing {
  dressing?: boolean;
}

export interface ReqRoomStart {}

export interface ReqRoomKickPlayer {
  id?: number;
}

export interface ReqModifyRoom {
  robot_count?: number;
}

export interface ReqAddRoomRobot {
  position?: number;
}

export interface ReqChangeAvatar {
  avatar_id?: number;
}

export interface ReqAccountStatisticInfo {
  account_id?: number;
}

export interface ResAccountStatisticInfo {
  error?: Error;
  statistic_data?: AccountStatisticData[];
  detail_data?: AccountDetailStatisticV2;
}

export interface ResAccountChallengeRankInfo {
  error?: Error;
  season_info?: ChallengeRank[];
}

export interface ChallengeRank {
  season?: number;
  rank?: number;
  level?: number;
}

export interface ResAccountCharacterInfo {
  unlock_list?: number[];
  error?: Error;
}

export interface ReqShopPurchase {
  type?: string;
  id?: number;
}

export interface ResShopPurchase {
  error?: Error;
  update?: AccountUpdate;
}

export interface ReqGameRecord {
  game_uuid?: string;
  client_version_string?: string;
}

export interface ResGameRecord {
  error?: Error;
  head?: RecordGame;
  data?: Buffer;
  data_url?: string;
}

export interface ReqGameRecordList {
  start?: number;
  count?: number;
  type?: number;
}

export interface ResGameRecordList {
  error?: Error;
  total_count?: number;
  record_list?: RecordGame[];
}

export interface ReqGameRecordListV2 {
  tag?: number;
  begin_time?: number;
  end_time?: number;
  ranks?: number[];
  modes?: number[];
  max_hu_type?: number;
  level_mode?: number[];
}

export interface ResGameRecordListV2 {
  error?: Error;
  iterator?: string;
  iterator_expire?: number;
  actual_begin_time?: number;
  actual_end_time?: number;
}

export interface ReqNextGameRecordList {
  iterator?: string;
  count?: number;
}

export interface ResNextGameRecordList {
  error?: Error;
  next?: boolean;
  entries?: RecordListEntry[];
  iterator_expire?: number;
  next_end_time?: number;
}

export interface ResCollectedGameRecordList {
  error?: Error;
  record_list?: RecordCollectedData[];
  record_collect_limit?: number;
}

export interface ReqGameRecordsDetail {
  uuid_list?: string[];
}

export interface ResGameRecordsDetail {
  error?: Error;
  record_list?: RecordGame[];
}

export interface ReqGameRecordsDetailV2 {
  uuid_list?: string[];
}

export interface ResGameRecordsDetailV2 {
  error?: Error;
  entries?: RecordListEntry[];
}

export interface ReqAddCollectedGameRecord {
  uuid?: string;
  remarks?: string;
  start_time?: number;
  end_time?: number;
}

export interface ResAddCollectedGameRecord {
  error?: Error;
}

export interface ReqRemoveCollectedGameRecord {
  uuid?: string;
}

export interface ResRemoveCollectedGameRecord {
  error?: Error;
}

export interface ReqChangeCollectedGameRecordRemarks {
  uuid?: string;
  remarks?: string;
}

export interface ResChangeCollectedGameRecordRemarks {
  error?: Error;
}

export interface ReqLevelLeaderboard {
  type?: number;
}

export interface ResLevelLeaderboard {
  error?: Error;
  items?: Item[];
  self_rank?: number;
}

export interface lq_ResLevelLeaderboard_Item {
  account_id?: number;
  level?: AccountLevel;
}

export interface ReqChallangeLeaderboard {
  season?: number;
}

export interface ResChallengeLeaderboard {
  error?: Error;
  items?: Item[];
  self_rank?: number;
}

export interface lq_ResChallengeLeaderboard_Item {
  account_id?: number;
  level?: number;
  nickname?: string;
}

export interface ReqMutiChallengeLevel {
  account_id_list?: number[];
  season?: number;
}

export interface ResMutiChallengeLevel {
  error?: Error;
  items?: Item[];
}

export interface lq_ResMutiChallengeLevel_Item {
  account_id?: number;
  level?: number;
}

export interface ReqMultiAccountId {
  account_id_list?: number[];
}

export interface ResMultiAccountBrief {
  error?: Error;
  players?: PlayerBaseView[];
}

export interface ResFriendList {
  error?: Error;
  friends?: Friend[];
  friend_max_count?: number;
  friend_count?: number;
}

export interface ResFriendApplyList {
  error?: Error;
  applies?: FriendApply[];
}

export interface FriendApply {
  account_id?: number;
  apply_time?: number;
}

export interface ReqApplyFriend {
  target_id?: number;
}

export interface ReqHandleFriendApply {
  target_id?: number;
  method?: number;
}

export interface ReqRemoveFriend {
  target_id?: number;
}

export interface ReqSearchAccountByPattern {
  search_next?: boolean;
  pattern?: string;
}

export interface ResSearchAccountByPattern {
  error?: Error;
  is_finished?: boolean;
  match_accounts?: number[];
  decode_id?: number;
}

export interface ReqAccountList {
  account_id_list?: number[];
}

export interface ResAccountStates {
  error?: Error;
  states?: AccountActiveState[];
}

export interface ReqSearchAccountById {
  account_id?: number;
}

export interface ResSearchAccountById {
  error?: Error;
  player?: PlayerBaseView;
}

export interface ResBagInfo {
  error?: Error;
  bag?: Bag;
}

export interface ReqUseBagItem {
  item_id?: number;
}

export interface ReqOpenManualItem {
  item_id?: number;
  count?: number;
  select_id?: number;
}

export interface ReqOpenRandomRewardItem {
  item_id?: number;
  count?: number;
}

export interface ResOpenRandomRewardItem {
  error?: Error;
  results?: OpenResult[];
}

export interface ReqOpenAllRewardItem {
  item_id?: number;
}

export interface ResOpenAllRewardItem {
  error?: Error;
  results?: OpenResult[];
}

export interface ReqComposeShard {
  item_id?: number;
}

export interface ReqFetchAnnouncement {
  lang?: string;
  platform?: string;
}

export interface ResAnnouncement {
  error?: Error;
  announcements?: Announcement[];
  sort?: number[];
  read_list?: number[];
}

export interface ResMailInfo {
  error?: Error;
  mails?: Mail[];
}

export interface ReqReadMail {
  mail_id?: number;
}

export interface ReqDeleteMail {
  mail_id?: number;
}

export interface ReqTakeAttachment {
  mail_id?: number;
}

export interface ReqReceiveAchievementGroupReward {
  group_id?: number;
}

export interface ResReceiveAchievementGroupReward {
  error?: Error;
  execute_reward?: ExecuteReward[];
}

export interface ReqReceiveAchievementReward {
  achievement_id?: number;
}

export interface ResReceiveAchievementReward {
  error?: Error;
  execute_reward?: ExecuteReward[];
}

export interface ResFetchAchievementRate {
  rate?: AchievementRate[];
  error?: Error;
}

export interface AchievementRate {
  id?: number;
  rate?: number;
}

export interface ResAchievement {
  error?: Error;
  progresses?: AchievementProgress[];
  rewarded_group?: number[];
}

export interface ResTitleList {
  error?: Error;
  title_list?: number[];
}

export interface ReqUseTitle {
  title?: number;
}

export interface ReqBuyShiLian {
  type?: number;
}

export interface ReqUpdateClientValue {
  key?: number;
  value?: number;
}

export interface ResClientValue {
  datas?: Value[];
  recharged_count?: number;
  error?: Error;
}

export interface Value {
  key?: number;
  value?: number;
}

export interface ReqClientMessage {
  timestamp?: number;
  message?: string;
}

export interface ReqCurrentMatchInfo {
  mode_list?: number[];
}

export interface ResCurrentMatchInfo {
  error?: Error;
  matches?: CurrentMatchInfo[];
}

export interface CurrentMatchInfo {
  mode_id?: number;
  playing_count?: number;
}

export interface ReqUserComplain {
  target_id?: number;
  type?: number;
  content?: string;
  game_uuid?: string;
  round_info?: GameRoundInfo;
}

export interface GameRoundInfo {
  chang?: number;
  ju?: number;
  ben?: number;
  seat?: number;
  xun?: number;
}

export interface ReqReadAnnouncement {
  announcement_id?: number;
  announcement_list?: number[];
}

export interface ResReviveCoinInfo {
  error?: Error;
  has_gained?: boolean;
}

export interface ResDailyTask {
  error?: Error;
  progresses?: TaskProgress[];
  has_refresh_count?: boolean;
  max_daily_task_count?: number;
  refresh_count?: number;
}

export interface ReqRefreshDailyTask {
  task_id?: number;
}

export interface ResRefreshDailyTask {
  error?: Error;
  progress?: TaskProgress;
  refresh_count?: number;
}

export interface ReqUseGiftCode {
  code?: string;
}

export interface ResUseGiftCode {
  error?: Error;
  rewards?: RewardSlot[];
}

export interface ResUseSpecialGiftCode {
  error?: Error;
  rewards?: ExecuteReward[];
}

export interface ReqSendClientMessage {
  target_id?: number;
  type?: number;
  content?: string;
}

export interface ReqGameLiveInfo {
  game_uuid?: string;
}

export interface ResGameLiveInfo {
  error?: Error;
  left_start_seconds?: number;
  live_head?: GameLiveHead;
  segments?: GameLiveSegmentUri[];
  now_millisecond?: number;
}

export interface ReqGameLiveLeftSegment {
  game_uuid?: string;
  last_segment_id?: number;
}

export interface ResGameLiveLeftSegment {
  error?: Error;
  live_state?: number;
  segments?: GameLiveSegmentUri[];
  now_millisecond?: number;
  segment_end_millisecond?: number;
}

export interface ReqGameLiveList {
  filter_id?: number;
}

export interface ResGameLiveList {
  error?: Error;
  live_list?: GameLiveHead[];
}

export interface ResCommentSetting {
  error?: Error;
  comment_allow?: number;
}

export interface ReqUpdateCommentSetting {
  comment_allow?: number;
}

export interface ReqFetchCommentList {
  target_id?: number;
}

export interface ResFetchCommentList {
  error?: Error;
  comment_allow?: number;
  comment_id_list?: number[];
  last_read_id?: number;
}

export interface ReqFetchCommentContent {
  target_id?: number;
  comment_id_list?: number[];
}

export interface ResFetchCommentContent {
  error?: Error;
  comments?: CommentItem[];
}

export interface ReqLeaveComment {
  target_id?: number;
  content?: string;
}

export interface ReqDeleteComment {
  target_id?: number;
  delete_list?: number[];
}

export interface ReqUpdateReadComment {
  read_id?: number;
}

export interface ResFetchRollingNotice {
  error?: Error;
  notice?: RollingNotice;
}

export interface ResFetchMaintainNotice {
  error?: Error;
  notice?: MaintainNotice;
}

export interface ReqFetchRollingNotice {
  lang?: string;
}

export interface ResServerTime {
  server_time?: number;
  error?: Error;
}

export interface ReqPlatformBillingProducts {
  shelves_id?: number;
}

export interface ResPlatformBillingProducts {
  error?: Error;
  products?: BillingProduct[];
}

export interface ReqCreateBillingOrder {
  goods_id?: number;
  payment_platform?: number;
  client_type?: number;
  account_id?: number;
  client_version_string?: string;
}

export interface ResCreateBillingOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqSolveGooglePlayOrder {
  inapp_purchase_data?: string;
  inapp_data_signature?: string;
}

export interface ReqSolveGooglePlayOrderV3 {
  order_id?: string;
  transaction_id?: string;
  token?: string;
  account_id?: number;
}

export interface ReqCancelGooglePlayOrder {
  order_id?: string;
}

export interface ReqCreateWechatNativeOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  account_ip?: string;
  client_version_string?: string;
}

export interface ResCreateWechatNativeOrder {
  error?: Error;
  qrcode_buffer?: string;
  order_id?: string;
}

export interface ReqCreateWechatAppOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  account_ip?: string;
  client_version_string?: string;
}

export interface ResCreateWechatAppOrder {
  error?: Error;
  call_wechat_app_param?: CallWechatAppParam;
}

export interface CallWechatAppParam {
  appid?: string;
  partnerid?: string;
  prepayid?: string;
  package?: string;
  noncestr?: string;
  timestamp?: string;
  sign?: string;
}

export interface ReqCreateAlipayOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  alipay_trade_type?: string;
  return_url?: string;
  client_version_string?: string;
}

export interface ResCreateAlipayOrder {
  error?: Error;
  alipay_url?: string;
}

export interface ReqCreateAlipayScanOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  client_version_string?: string;
}

export interface ResCreateAlipayScanOrder {
  error?: Error;
  qrcode_buffer?: string;
  order_id?: string;
  qr_code?: string;
}

export interface ReqCreateAlipayAppOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  client_version_string?: string;
}

export interface ResCreateAlipayAppOrder {
  error?: Error;
  alipay_url?: string;
}

export interface ReqCreateJPCreditCardOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPCreditCardOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateJPPaypalOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPPaypalOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateJPAuOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPAuOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateJPDocomoOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPDocomoOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateJPWebMoneyOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPWebMoneyOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateJPSoftbankOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPSoftbankOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateJPPayPayOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPPayPayOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqFetchJPCommonCreditCardOrder {
  order_id?: string;
  account_id?: number;
}

export interface ResFetchJPCommonCreditCardOrder {
  error?: Error;
}

export interface ReqCreateJPGMOOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateJPGMOOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateYostarOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  order_type?: number;
  client_version_string?: string;
}

export interface ResCreateYostarOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateYostarV4SDKOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  order_type?: number;
  client_version_string?: string;
}

export interface ResCreateYostarV4SDKOrder {
  error?: Error;
  order_id?: string;
  notify_url?: string;
  extra_data?: string;
}

export interface ReqCreateENPaypalOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateENPaypalOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateENJCBOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateENJCBOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateENMasterCardOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateENMasterCardOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateENVisaOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateENVisaOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateENAlipayOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateENAlipayOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateKRPaypalOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateKRPaypalOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateKRJCBOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateKRJCBOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateKRMasterCardOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateKRMasterCardOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateKRVisaOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateKRVisaOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateKRAlipayOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  return_url?: string;
  access_token?: string;
  client_version_string?: string;
}

export interface ResCreateKRAlipayOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqCreateDMMOrder {
  goods_id?: number;
  account_id?: number;
  client_type?: number;
  client_version_string?: string;
}

export interface ResCreateDmmOrder {
  error?: Error;
  order_id?: string;
  transaction_id?: string;
  dmm_user_id?: string;
  token?: string;
  callback_url?: string;
  request_time?: string;
  dmm_app_id?: string;
}

export interface ReqCreateIAPOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  access_token?: string;
  debt_order_id?: string;
  client_version_string?: string;
}

export interface ResCreateIAPOrder {
  error?: Error;
  order_id?: string;
}

export interface ReqVerificationIAPOrder {
  order_id?: string;
  transaction_id?: string;
  receipt_data?: string;
  account_id?: number;
}

export interface ResVerificationIAPOrder {
  error?: Error;
}

export interface ReqCreateSteamOrder {
  language?: string;
  account_id?: number;
  client_type?: number;
  goods_id?: number;
  steam_id?: string;
  debt_order_id?: string;
  client_version_string?: string;
}

export interface ResCreateSteamOrder {
  error?: Error;
  order_id?: string;
  platform_order_id?: string;
}

export interface ResRandomCharacter {
  error?: Error;
  enabled?: boolean;
  pool?: RandomCharacter[];
}

export interface ReqRandomCharacter {
  enabled?: boolean;
  pool?: RandomCharacter[];
}

export interface ReqVerifySteamOrder {
  order_id?: string;
  account_id?: number;
}

export interface ReqCreateMyCardOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  debt_order_id?: string;
  client_version_string?: string;
}

export interface ResCreateMyCardOrder {
  error?: Error;
  auth_code?: string;
  order_id?: string;
}

export interface ReqVerifyMyCardOrder {
  order_id?: string;
  account_id?: number;
}

export interface ReqCreatePaypalOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  debt_order_id?: string;
  client_version_string?: string;
}

export interface ResCreatePaypalOrder {
  error?: Error;
  order_id?: string;
  url?: string;
}

export interface ReqCreateXsollaOrder {
  goods_id?: number;
  client_type?: number;
  account_id?: number;
  payment_method?: number;
  debt_order_id?: string;
  client_version_string?: string;
  account_ip?: string;
}

export interface ResCreateXsollaOrder {
  error?: Error;
  order_id?: string;
  url?: string;
}

export interface ReqDeliverAA32Order {
  account_id?: number;
  nsa_id?: string;
  nsa_token?: string;
}

export interface ReqOpenChest {
  chest_id?: number;
  count?: number;
  use_ticket?: boolean;
  choose_up_activity_id?: number;
  choose_group_activity_id?: number;
}

export interface ResOpenChest {
  error?: Error;
  results?: OpenResult[];
  total_open_count?: number;
  faith_count?: number;
  chest_replace_up?: ChestReplaceCountData[];
}

export interface ChestReplaceCountData {
  id?: number;
  count?: number;
}

export interface ReqBuyFromChestShop {
  goods_id?: number;
  count?: number;
}

export interface ResBuyFromChestShop {
  error?: Error;
  chest_id?: number;
  consume_count?: number;
  faith_count?: number;
}

export interface ResDailySignInInfo {
  error?: Error;
  sign_in_days?: number;
}

export interface ReqDoActivitySignIn {
  activity_id?: number;
}

export interface ResDoActivitySignIn {
  error?: Error;
  rewards?: RewardData[];
  sign_in_count?: number;
}

export interface RewardData {
  resource_id?: number;
  count?: number;
}

export interface ResCharacterInfo {
  error?: Error;
  characters?: Character[];
  skins?: number[];
  main_character_id?: number;
  send_gift_count?: number;
  send_gift_limit?: number;
  finished_endings?: number[];
  rewarded_endings?: number[];
  character_sort?: number[];
  hidden_characters?: number[];
  other_character_sort?: number[];
  hidden_hands_view?: number[];
}

export interface ReqUpdateCharacterSort {
  sort?: number[];
  other_sort?: number[];
  hidden_characters?: number[];
}

export interface ReqChangeMainCharacter {
  character_id?: number;
}

export interface ReqChangeCharacterSkin {
  character_id?: number;
  skin?: number;
}

export interface ReqChangeCharacterView {
  character_id?: number;
  slot?: number;
  item_id?: number;
}

export interface ReqSetHiddenCharacter {
  chara_list?: number[];
}

export interface ResSetHiddenCharacter {
  error?: Error;
  hidden_characters?: number[];
}

export interface ReqSetHiddenHandsView {
  hidden_hands_view?: number[];
}

export interface ResSetHiddenHandsView {
  error?: Error;
  hidden_hands_view?: number[];
}

export interface ReqSendGiftToCharacter {
  character_id?: number;
  gifts?: Gift[];
}

export interface Gift {
  item_id?: number;
  count?: number;
}

export interface ResSendGiftToCharacter {
  error?: Error;
  level?: number;
  exp?: number;
}

export interface ReqSellItem {
  sells?: Item[];
}

export interface lq_ReqSellItem_Item {
  item_id?: number;
  count?: number;
}

export interface ResCommonView {
  error?: Error;
  slots?: Slot[];
}

export interface Slot {
  slot?: number;
  value?: number;
}

export interface ReqChangeCommonView {
  slot?: number;
  value?: number;
}

export interface ReqSaveCommonViews {
  views?: ViewSlot[];
  save_index?: number;
  is_use?: number;
  name?: string;
}

export interface ReqCommonViews {
  index?: number;
}

export interface ResCommonViews {
  views?: ViewSlot[];
  error?: Error;
  name?: string;
}

export interface ResAllcommonViews {
  views?: Views[];
  use?: number;
  error?: Error;
}

export interface Views {
  values?: ViewSlot[];
  index?: number;
  name?: string;
}

export interface ReqUseCommonView {
  index?: number;
}

export interface ReqUpgradeCharacter {
  character_id?: number;
}

export interface ResUpgradeCharacter {
  error?: Error;
  character?: Character;
}

export interface ReqFinishedEnding {
  character_id?: number;
  story_id?: number;
  ending_id?: number;
}

export interface ReqGMCommand {
  command?: string;
}

export interface ResShopInfo {
  error?: Error;
  shop_info?: ShopInfo;
}

export interface ReqBuyFromShop {
  goods_id?: number;
  count?: number;
  ver_price?: Item[];
  ver_goods?: Item[];
  package_goods?: Item[];
}

export interface lq_ReqBuyFromShop_Item {
  id?: number;
  count?: number;
}

export interface ResBuyFromShop {
  error?: Error;
  rewards?: RewardSlot[];
}

export interface ReqBuyFromZHP {
  goods_id?: number;
  count?: number;
}

export interface ReqPayMonthTicket {
  ticket_id?: number;
}

export interface ResPayMonthTicket {
  error?: Error;
  resource_id?: number;
  resource_count?: number;
}

export interface ReqReshZHPShop {
  free_refresh?: number;
  cost_refresh?: number;
}

export interface ResRefreshZHPShop {
  error?: Error;
  zhp?: ZHPShop;
}

export interface ResMonthTicketInfo {
  month_ticket_info?: MonthTicketInfo;
  error?: Error;
}

export interface ReqExchangeCurrency {
  id?: number;
  count?: number;
}

export interface ResServerSettings {
  settings?: ServerSettings;
  error?: Error;
}

export interface ResAccountSettings {
  error?: Error;
  settings?: AccountSetting[];
}

export interface ReqUpdateAccountSettings {
  setting?: AccountSetting;
}

export interface ResModNicknameTime {
  last_mod_time?: number;
  error?: Error;
}

export interface ResMisc {
  error?: Error;
  recharged_list?: number[];
  faiths?: MiscFaithData[];
  verified_hidden?: number;
  verified_value?: number;
  disable_room_random_bot_char?: number;
}

export interface MiscFaithData {
  faith_id?: number;
  count?: number;
}

export interface ReqModifySignature {
  signature?: string;
}

export interface ResIDCardInfo {
  error?: Error;
  is_authed?: boolean;
  country?: string;
}

export interface ReqUpdateIDCardInfo {
  fullname?: string;
  card_no?: string;
}

export interface ResVipReward {
  error?: Error;
  gained_vip_levels?: number[];
}

export interface ResFetchRefundOrder {
  error?: Error;
  orders?: OrderInfo[];
  clear_deadline?: number;
  message?: I18nContext[];
}

export interface OrderInfo {
  success_time?: number;
  goods_id?: number;
  cleared?: number;
  order_id?: string;
}

export interface ReqGainVipReward {
  vip_level?: number;
}

export interface ReqFetchCustomizedContestList {
  start?: number;
  count?: number;
  lang?: string;
}

export interface ResFetchCustomizedContestList {
  error?: Error;
  contests?: CustomizedContestBase[];
  follow_contests?: CustomizedContestBase[];
}

export interface ReqFetchCustomizedContestAuthInfo {
  unique_id?: number;
}

export interface ResFetchCustomizedContestAuthInfo {
  error?: Error;
  observer_level?: number;
}

export interface ReqEnterCustomizedContest {
  unique_id?: number;
  lang?: string;
}

export interface ResEnterCustomizedContest {
  error?: Error;
  detail_info?: CustomizedContestDetail;
  player_report?: CustomizedContestPlayerReport;
  is_followed?: boolean;
  state?: number;
  is_admin?: boolean;
  game_plan?: CustomizedContestGamePlan;
  disable_chat_room?: boolean;
}

export interface ReqFetchCustomizedContestOnlineInfo {
  unique_id?: number;
}

export interface ResFetchCustomizedContestOnlineInfo {
  error?: Error;
  online_player?: number;
}

export interface ReqFetchCustomizedContestByContestId {
  contest_id?: number;
  lang?: string;
}

export interface ResFetchCustomizedContestByContestId {
  error?: Error;
  contest_info?: CustomizedContestAbstract;
}

export interface ReqSignupCustomizedContest {
  unique_id?: number;
  client_version_string?: string;
}

export interface ResSignupCustomizedContest {
  error?: Error;
  state?: number;
}

export interface ReqStartCustomizedContest {
  unique_id?: number;
  client_version_string?: string;
}

export interface ReqStopCustomizedContest {
  unique_id?: number;
}

export interface ReqJoinCustomizedContestChatRoom {
  unique_id?: number;
}

export interface ResJoinCustomizedContestChatRoom {
  error?: Error;
  token?: string;
}

export interface ReqSayChatMessage {
  content?: string;
  unique_id?: number;
}

export interface ReqFetchCustomizedContestGameLiveList {
  unique_id?: number;
}

export interface ResFetchCustomizedContestGameLiveList {
  error?: Error;
  live_list?: GameLiveHead[];
}

export interface ReqFetchCustomizedContestGameRecords {
  unique_id?: number;
  last_index?: number;
  season_id?: number;
}

export interface ResFetchCustomizedContestGameRecords {
  error?: Error;
  next_index?: number;
  record_list?: RecordGame[];
}

export interface ReqTargetCustomizedContest {
  unique_id?: number;
}

export interface ResActivityList {
  error?: Error;
  activities?: Activity[];
}

export interface ResAccountActivityData {
  error?: Error;
  exchange_records?: ExchangeRecord[];
  task_progress_list?: TaskProgress[];
  accumulated_point_list?: ActivityAccumulatedPointData[];
  rank_data_list?: ActivityRankPointData[];
  flip_task_progress_list?: TaskProgress[];
  sign_in_data?: ActivitySignInData[];
  richman_data?: ActivityRichmanData[];
  period_task_progress_list?: TaskProgress[];
  random_task_progress_list?: TaskProgress[];
  chest_up_data?: ChestUpData[];
  sns_data?: ActivitySNSData;
  mine_data?: MineActivityData[];
  rpg_data?: RPGActivity[];
  arena_data?: ActivityArenaData[];
  feed_data?: FeedActivityData[];
  segment_task_progress_list?: SegmentTaskProgress[];
  vote_records?: VoteData[];
  spot_data?: ActivitySpotData[];
  friend_gift_data?: ActivityFriendGiftData[];
  upgrade_data?: ActivityUpgradeData[];
  gacha_data?: ActivityGachaUpdateData[];
  simulation_data?: ActivitySimulationData[];
  combining_data?: ActivityCombiningLQData[];
  village_data?: ActivityVillageData[];
  festival_data?: ActivityFestivalData[];
  island_data?: ActivityIslandData[];
  story_data?: ActivityStoryData[];
  choose_up_data?: ActivityChooseUpData[];
  progress_reward_data?: ActivityProgressRewardData[];
  quest_crew_data?: ActivityQuestCrewData[];
  shoot_data?: ActivityShootData[];
  bingo_data?: ActivityBingoData[];
  snowball_data?: ActivitySnowballData[];
  marathon_data?: ActivityMarathonData[];
  choose_group_up_data?: ActivityChooseGroupData[];
  mmo_data?: ActivityMMOData[];
}

export interface ActivitySignInData {
  activity_id?: number;
  sign_in_count?: number;
  last_sign_in_time?: number;
}

export interface BuffData {
  type?: number;
  remain?: number;
  effect?: number;
}

export interface ActivityRichmanData {
  activity_id?: number;
  location?: number;
  finished_count?: number;
  chest_position?: number;
  bank_save?: number;
  exp?: number;
  buff?: BuffData[];
}

export interface ChestUpData {
  id?: number;
  count?: number;
}

export interface ActivitySNSData {
  blog?: SNSBlog[];
  liked_id?: number[];
  reply?: SNSReply[];
}

export interface SNSBlog {
  id?: number;
  read_time?: number;
}

export interface SNSReply {
  id?: number;
  reply_time?: number;
}

export interface ReqExchangeActivityItem {
  exchange_id?: number;
  count?: number;
}

export interface ResExchangeActivityItem {
  error?: Error;
  execute_reward?: ExecuteReward[];
}

export interface ReqCompleteActivityTask {
  task_id?: number;
}

export interface ReqCompleteActivityTaskBatch {
  task_list?: number[];
}

export interface ReqCompletePeriodActivityTaskBatch {
  task_list?: number[];
}

export interface ReqReceiveActivityFlipTask {
  task_id?: number;
}

export interface ResReceiveActivityFlipTask {
  count?: number;
  error?: Error;
}

export interface ReqReceiveActivityFlipTaskBatch {
  task_list?: number[];
}

export interface ResReceiveActivityFlipTaskBatch {
  error?: Error;
  count?: number;
}

export interface ReqCompleteSegmentTaskReward {
  task_id?: number;
  count?: number;
}

export interface ResCompleteSegmentTaskReward {
  error?: Error;
  rewards?: ExecuteReward[];
}

export interface ReqFetchActivityFlipInfo {
  activity_id?: number;
}

export interface ResFetchActivityFlipInfo {
  rewards?: number[];
  count?: number;
  error?: Error;
}

export interface ReqCompleteActivityFlipTaskBatch {
  task_list?: number[];
}

export interface ResCompleteActivityFlipTaskBatch {
  error?: Error;
  total_rewards?: ExecuteReward[];
}

export interface ReqGainAccumulatedPointActivityReward {
  activity_id?: number;
  reward_id?: number;
}

export interface ReqGainMultiPointActivityReward {
  activity_id?: number;
  reward_id_list?: number[];
}

export interface ReqFetchRankPointLeaderboard {
  leaderboard_id?: number;
}

export interface ResFetchRankPointLeaderboard {
  error?: Error;
  items?: Item[];
  last_refresh_time?: number;
}

export interface lq_ResFetchRankPointLeaderboard_Item {
  account_id?: number;
  rank?: number;
  view?: PlayerBaseView;
  point?: number;
}

export interface ReqGainRankPointReward {
  leaderboard_id?: number;
  activity_id?: number;
}

export interface ReqRichmanNextMove {
  activity_id?: number;
}

export interface ResRichmanNextMove {
  paths?: PathData[];
  dice?: number;
  location?: number;
  finished_count?: number;
  step?: number;
  buff?: BuffData[];
  bank_save?: number;
  chest_position?: number;
  exp?: number;
  bank_save_add?: number;
  error?: Error;
}

export interface lq_ResRichmanNextMove_RewardData {
  resource_id?: number;
  count?: number;
  origin_count?: number;
  type?: number;
}

export interface PathData {
  location?: number;
  rewards?: RewardData[];
  events?: number[];
}

export interface lq_ResRichmanNextMove_BuffData {
  type?: number;
  remain?: number;
  effect?: number;
}

export interface ReqRichmanSpecialMove {
  activity_id?: number;
  step?: number;
}

export interface ReqRichmanChestInfo {
  activity_id?: number;
}

export interface ResRichmanChestInfo {
  items?: ItemData[];
  error?: Error;
}

export interface ItemData {
  id?: number;
  count?: number;
}

export interface ReqCreateGameObserveAuth {
  game_uuid?: string;
}

export interface ResCreateGameObserveAuth {
  error?: Error;
  token?: string;
  location?: string;
}

export interface ReqRefreshGameObserveAuth {
  token?: string;
}

export interface ResRefreshGameObserveAuth {
  error?: Error;
  ttl?: number;
}

export interface ResActivityBuff {
  error?: Error;
  buff_list?: ActivityBuffData[];
}

export interface ReqUpgradeActivityBuff {
  buff_id?: number;
}

export interface ReqUpgradeActivityLevel {
  activity_id?: number;
  group?: number;
  count?: number;
}

export interface ReqSetActivityBuff {
  buff_list?: BuffInfo[];
  activity_id?: number;
}

export interface BuffInfo {
  buff_id?: number;
  level?: number;
}

export interface ResUpgradeActivityLevel {
  error?: Error;
  rewards?: ExecuteReward[];
}

export interface ReqReceiveUpgradeActivityReward {
  activity_id?: number;
}

export interface ResReceiveUpgradeActivityReward {
  error?: Error;
  rewards?: ExecuteReward[];
}

export interface ReqReceiveAllActivityGift {
  activity_id?: number;
}

export interface ResReceiveAllActivityGift {
  error?: Error;
  rewards?: ExecuteReward[];
  receive_gift?: ReceiveRewards[];
}

export interface ReceiveRewards {
  id?: number;
  from_account_id?: number;
  item_id?: number;
  count?: number;
}

export interface ResUpgradeChallenge {
  error?: Error;
  task_progress?: TaskProgress[];
  refresh_count?: number;
  level?: number;
  match_count?: number;
  ticket_id?: number;
}

export interface ResRefreshChallenge {
  error?: Error;
  task_progress?: TaskProgress[];
  refresh_count?: number;
  level?: number;
  match_count?: number;
  ticket_id?: number;
}

export interface ResFetchChallengeInfo {
  error?: Error;
  task_progress?: TaskProgress[];
  refresh_count?: number;
  level?: number;
  match_count?: number;
  ticket_id?: number;
  rewarded_season?: number[];
}

export interface ReqForceCompleteChallengeTask {
  task_id?: number;
}

export interface ResFetchABMatch {
  error?: Error;
  match_id?: number;
  match_count?: number;
  buy_in_count?: number;
  point?: number;
  rewarded?: boolean;
  match_max_point?: MatchPoint[];
  quit?: boolean;
}

export interface lq_ResFetchABMatch_MatchPoint {
  match_id?: number;
  point?: number;
}

export interface ReqStartUnifiedMatch {
  match_sid?: string;
  client_version_string?: string;
}

export interface ReqCancelUnifiedMatch {
  match_sid?: string;
}

export interface ResChallengeSeasonInfo {
  challenge_season_list?: ChallengeInfo[];
  error?: Error;
}

export interface ChallengeInfo {
  season_id?: number;
  start_time?: number;
  end_time?: number;
  state?: number;
}

export interface ReqReceiveChallengeRankReward {
  season_id?: number;
}

export interface ResReceiveChallengeRankReward {
  rewards?: Reward[];
  error?: Error;
}

export interface Reward {
  resource_id?: number;
  count?: number;
}

export interface ReqBuyInABMatch {
  match_id?: number;
}

export interface ReqGamePointRank {
  activity_id?: number;
}

export interface ResGamePointRank {
  error?: Error;
  rank?: RankInfo[];
  self_rank?: number;
}

export interface RankInfo {
  account_id?: number;
  point?: number;
}

export interface ResFetchSelfGamePointRank {
  error?: Error;
  self_rate?: number;
}

export interface ReqReadSNS {
  id?: number;
}

export interface ResReadSNS {
  error?: Error;
  sns_content?: SNSBlog;
}

export interface ReqReplySNS {
  id?: number;
}

export interface ResReplySNS {
  error?: Error;
  sns_reply?: SNSReply;
}

export interface ReqLikeSNS {
  id?: number;
}

export interface ResLikeSNS {
  error?: Error;
  is_liked?: number;
}

export interface ReqDigMine {
  activity_id?: number;
  point?: Point;
}

export interface ResDigMine {
  error?: Error;
  map?: MineReward[];
  reward?: RewardSlot[];
}

export interface ReqFetchLastPrivacy {
  type?: number[];
}

export interface ResFetchLastPrivacy {
  error?: Error;
  privacy?: PrivacyInfo[];
}

export interface PrivacyInfo {
  type?: number;
  version?: string;
}

export interface ReqCheckPrivacy {
  device_type?: string;
  versions?: Versions[];
}

export interface Versions {
  version?: string;
  type?: number;
}

export interface ReqFetchRPGBattleHistory {
  activity_id?: number;
}

export interface ResFetchRPGBattleHistory {
  error?: Error;
  battle_result?: BattleResult[];
  start_state?: RPGState;
  current_state?: RPGState;
}

export interface BattleResult {
  chang?: number;
  ju?: number;
  ben?: number;
  target?: number;
  damage?: number;
  heal?: number;
  monster_seq?: number;
  chain_atk?: number;
  killed?: number;
  is_luk?: number;
  is_dex?: number;
  is_extra?: number;
  reward?: string;
  uuid?: string;
  points?: number;
  is_zimo?: number;
}

export interface ResFetchRPGBattleHistoryV2 {
  error?: Error;
  battle_result?: BattleResultV2[];
  start_state?: RPGState;
  current_state?: RPGState;
  recent_battle_result?: BattleResultV2[];
}

export interface BattleResultV2 {
  chang?: number;
  ju?: number;
  ben?: number;
  damage?: number;
  monster_seq?: number;
  killed?: number;
  buff?: ActivityBuffData[];
  points?: number;
  uuid?: string;
}

export interface ReqBuyArenaTicket {
  activity_id?: number;
}

export interface ReqArenaReward {
  activity_id?: number;
}

export interface ReqEnterArena {
  activity_id?: number;
}

export interface ResArenaReward {
  error?: Error;
  items?: RewardItem[];
}

export interface RewardItem {
  id?: number;
  count?: number;
}

export interface ReqReceiveRPGRewards {
  activity_id?: number;
}

export interface ReqReceiveRPGReward {
  activity_id?: number;
  monster_seq?: number;
}

export interface ResReceiveRPGRewards {
  error?: Error;
  items?: RewardItem[];
}

export interface lq_ResReceiveRPGRewards_RewardItem {
  id?: number;
  count?: number;
}

export interface ReqFetchOBToken {
  uuid?: string;
}

export interface ResFetchOBToken {
  error?: Error;
  token?: string;
  create_time?: number;
  delay?: number;
  start_time?: number;
}

export interface ReqReceiveCharacterRewards {
  character_id?: number;
  level?: number;
}

export interface ResReceiveCharacterRewards {
  error?: Error;
  items?: RewardItem[];
}

export interface lq_ResReceiveCharacterRewards_RewardItem {
  id?: number;
  count?: number;
}

export interface ReqFeedActivityFeed {
  activity_id?: number;
  count?: number;
}

export interface ResFeedActivityFeed {
  error?: Error;
  items?: RewardItem[];
  feed_count?: number;
}

export interface lq_ResFeedActivityFeed_RewardItem {
  id?: number;
  count?: number;
}

export interface ReqSendActivityGiftToFriend {
  activity_id?: number;
  item_id?: number;
  target_id?: number;
}

export interface ResSendActivityGiftToFriend {
  error?: Error;
  send_gift_count?: number;
}

export interface ReqReceiveActivityGift {
  activity_id?: number;
  id?: number;
}

export interface ReqFetchFriendGiftActivityData {
  activity_id?: number;
  account_list?: number[];
}

export interface ResFetchFriendGiftActivityData {
  error?: Error;
  list?: FriendData[];
}

export interface ItemCountData {
  item?: number;
  count?: number;
}

export interface FriendData {
  account_id?: number;
  items?: ItemCountData[];
  receive_count?: number;
}

export interface ReqOpenPreChestItem {
  item_id?: number;
  pool_id?: number;
}

export interface ResOpenPreChestItem {
  error?: Error;
  results?: OpenResult[];
}

export interface ReqFetchVoteActivity {
  activity_id?: number;
}

export interface ResFetchVoteActivity {
  error?: Error;
  update_time?: number;
  data?: VoteRankData[];
}

export interface VoteRankData {
  id?: number;
  share?: number;
}

export interface ReqVoteActivity {
  vote?: number;
  activity_id?: number;
  count?: number;
}

export interface ResVoteActivity {
  error?: Error;
  vote_records?: VoteData[];
}

export interface ReqUnlockActivitySpot {
  unique_id?: number;
}

export interface ReqUnlockActivitySpotEnding {
  unique_id?: number;
  ending_id?: number;
}

export interface ReqReceiveActivitySpotReward {
  unique_id?: number;
}

export interface ResReceiveActivitySpotReward {
  error?: Error;
  items?: RewardItem[];
}

export interface lq_ResReceiveActivitySpotReward_RewardItem {
  id?: number;
  count?: number;
}

export interface ReqLogReport {
  emoji?: EmojiStat[];
  m?: number;
  d?: number;
  e?: number;
  f?: number;
  t?: number;
  g?: number;
  uuid?: string;
  x?: number;
  y?: number;
  z?: number;
  a?: number;
  c?: ClientDeviceInfo;
  v?: number;
}

export interface EmojiStat {
  id?: number;
  count?: number;
}

export interface ReqBindOauth2 {
  type?: number;
  token?: string;
}

export interface ReqFetchOauth2 {
  type?: number;
}

export interface ResFetchOauth2 {
  error?: Error;
  openid?: string;
}

export interface ResDeleteAccount {
  error?: Error;
  delete_time?: number;
}

export interface ReqSetLoadingImage {
  images?: number[];
}

export interface ResFetchShopInterval {
  error?: Error;
  result?: ShopInterval[];
}

export interface ShopInterval {
  group_id?: number;
  interval?: number;
}

export interface ResFetchActivityInterval {
  error?: Error;
  result?: ActivityInterval[];
}

export interface ActivityInterval {
  activity_id?: number;
  interval?: number;
}

export interface ResFetchrecentFriend {
  error?: Error;
  account_list?: number[];
}

export interface ReqOpenGacha {
  activity_id?: number;
  count?: number;
}

export interface ResOpenGacha {
  error?: Error;
  result_list?: number[];
  reward_items?: ExecuteReward[];
  sp_reward_items?: ExecuteReward[];
  remain_count?: number;
}

export interface ReqTaskRequest {
  params?: number[];
}

export interface ReqYostarDeleteAccount {
  server?: number;
}

export interface ResYostarDeleteAccount {
  error?: Error;
  notify_url?: string;
}

export interface ReqSimulationActivityTrain {
  activity_id?: number;
  type?: number;
}

export interface ResSimulationActivityTrain {
  error?: Error;
  result_type?: number;
  final_stats?: number[];
}

export interface ReqFetchSimulationGameRecord {
  game_uuid?: string;
  activity_id?: number;
}

export interface ResFetchSimulationGameRecord {
  error?: Error;
  messages?: ActivitySimulationGameRecordMessage[];
}

export interface ReqStartSimulationActivityGame {
  activity_id?: number;
}

export interface ResStartSimulationActivityGame {
  error?: Error;
  records?: ActivitySimulationGameRecord[];
}

export interface ReqFetchSimulationGameRank {
  activity_id?: number;
  day?: number;
}

export interface ResFetchSimulationGameRank {
  error?: Error;
  rank?: RankInfo[];
}

export interface lq_ResFetchSimulationGameRank_RankInfo {
  character?: number;
  score?: number;
}

export interface ReqGenerateCombiningCraft {
  activity_id?: number;
  bin_id?: number;
}

export interface ResGenerateCombiningCraft {
  error?: Error;
  pos?: number;
  craft_id?: number;
}

export interface ReqMoveCombiningCraft {
  activity_id?: number;
  from?: number;
  to?: number;
}

export interface ResMoveCombiningCraft {
  error?: Error;
  pos?: number;
  combined?: number;
  craft_id?: number;
  bonus?: BonusData;
}

export interface lq_ResMoveCombiningCraft_BonusData {
  craft_id?: number;
  pos?: number;
}

export interface ReqCombiningRecycleCraft {
  activity_id?: number;
  pos?: number;
}

export interface ResCombiningRecycleCraft {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ReqRecoverCombiningRecycle {
  activity_id?: number;
}

export interface ResRecoverCombiningRecycle {
  error?: Error;
  craft_id?: number;
  pos?: number;
}

export interface ReqFinishCombiningOrder {
  activity_id?: number;
  craft_pos?: number;
  order_pos?: number;
}

export interface ResFinishCombiningOrder {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ResFetchInfo {
  error?: Error;
  server_time?: ResServerTime;
  server_setting?: ResServerSettings;
  client_value?: ResClientValue;
  friend_list?: ResFriendList;
  friend_apply_list?: ResFriendApplyList;
  recent_friend?: ResFetchrecentFriend;
  mail_info?: ResMailInfo;
  receive_coin_info?: ResReviveCoinInfo;
  title_list?: ResTitleList;
  bag_info?: ResBagInfo;
  shop_info?: ResShopInfo;
  shop_interval?: ResFetchShopInterval;
  activity_data?: ResAccountActivityData;
  activity_interval?: ResFetchActivityInterval;
  activity_buff?: ResActivityBuff;
  vip_reward?: ResVipReward;
  month_ticket_info?: ResMonthTicketInfo;
  achievement?: ResAchievement;
  comment_setting?: ResCommentSetting;
  account_settings?: ResAccountSettings;
  mod_nickname_time?: ResModNicknameTime;
  misc?: ResMisc;
  announcement?: ResAnnouncement;
  activity_list?: ResActivityList;
  character_info?: ResCharacterInfo;
  all_common_views?: ResAllcommonViews;
  collected_game_record_list?: ResCollectedGameRecordList;
  maintain_notice?: ResFetchMaintainNotice;
  random_character?: ResRandomCharacter;
  maintenance_info?: ResFetchServerMaintenanceInfo;
  seer_info?: ResFetchSeerInfo;
  annual_report_info?: ResFetchAnnualReportInfo;
  recharge_info?: ResFetchRechargeInfo;
}

export interface ResFetchSeerInfo {
  error?: Error;
  remain_count?: number;
  date_limit?: number;
  expire_time?: number;
}

export interface ResFetchServerMaintenanceInfo {
  function_maintenance?: ServerFunctionMaintenanceInfo[];
  activity_maintenance?: ServerActivityMaintenanceInfo[];
}

export interface ServerFunctionMaintenanceInfo {
  name?: string;
  open?: boolean;
}

export interface ServerActivityMaintenanceInfo {
  activity_type?: string;
  open?: boolean;
}

export interface ReqUpgradeVillageBuilding {
  building_id?: number;
  activity_id?: number;
}

export interface ReqReceiveVillageBuildingReward {
  activity_id?: number;
  building_id?: number;
  rewards?: RewardSlot[];
}

export interface ResReceiveVillageBuildingReward {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ReqStartVillageTrip {
  dest?: number;
  activity_id?: number;
}

export interface ReqReceiveVillageTripReward {
  activity_id?: number;
  dest_id?: number;
  rewards?: RewardSlot[];
}

export interface ResReceiveVillageTripReward {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ReqCompleteVillageTask {
  task_id?: number;
  activity_id?: number;
}

export interface ResCompleteVillageTask {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ReqGetFriendVillageData {
  account_list?: number[];
  activity_id?: number;
}

export interface ResGetFriendVillageData {
  error?: Error;
  list?: FriendVillageData[];
}

export interface FriendVillageData {
  account_id?: number;
  level?: number;
}

export interface ReqSetVillageWorker {
  building_id?: number;
  worker_pos?: number;
  activity_id?: number;
}

export interface ResSetVillageWorker {
  error?: Error;
  building?: VillageBuildingData;
  update_time?: number;
}

export interface ReqNextRoundVillage {
  activity_id?: number;
}

export interface ResNextRoundVillage {
  error?: Error;
  activity_data?: ActivityVillageData;
}

export interface ReqResolveFestivalActivityProposal {
  activity_id?: number;
  id?: number;
  select?: number;
}

export interface ResResolveFestivalActivityProposal {
  error?: Error;
  effected_buff?: number[];
  result?: number;
  reward_items?: ExecuteResult[];
  level?: number;
}

export interface ReqResolveFestivalActivityEvent {
  activity_id?: number;
  id?: number;
  select?: number;
}

export interface ResResolveFestivalActivityEvent {
  error?: Error;
  effected_buff?: number[];
  reward_items?: ExecuteResult[];
  ending_id?: number;
  level?: number;
}

export interface ReqBuyFestivalProposal {
  activity_id?: number;
}

export interface ResBuyFestivalProposal {
  error?: Error;
  new_proposal?: FestivalProposalData;
}

export interface ReqIslandActivityMove {
  activity_id?: number;
  zone_id?: number;
}

export interface ReqIslandActivityBuy {
  activity_id?: number;
  items?: BuyItems[];
}

export interface BuyItems {
  goods_id?: number;
  pos?: number[];
  rotate?: number;
  bag_id?: number;
  price?: number;
}

export interface ReqIslandActivitySell {
  activity_id?: number;
  items?: SellItem[];
}

export interface SellItem {
  bag_id?: number;
  id?: number;
  price?: number;
}

export interface ReqIslandActivityTidyBag {
  activity_id?: number;
  bag_data?: BagData[];
}

export interface BagData {
  bag_id?: number;
  items?: ITemData[];
  drops?: number[];
}

export interface ITemData {
  id?: number;
  pos?: number[];
  rotate?: number;
}

export interface ReqIslandActivityUnlockBagGrid {
  activity_id?: number;
  bag_id?: number;
  pos?: number[];
}

export interface ContestSetting {
  level_limit?: LevelLimit[];
  game_limit?: number;
  system_broadcast?: number;
}

export interface LevelLimit {
  type?: number;
  value?: number;
  operate?: number;
}

export interface ReqCreateCustomizedContest {
  name?: string;
  open_show?: number;
  game_rule_setting?: GameMode;
  start_time?: number;
  end_time?: number;
  auto_match?: number;
  rank_rule?: number;
  contest_setting?: ContestSetting;
  rank_type?: number;
}

export interface ResCreateCustomizedContest {
  error?: Error;
  unique_id?: number;
}

export interface ReqFetchmanagerCustomizedContestList {
  lang?: string;
}

export interface ResFetchManagerCustomizedContestList {
  error?: Error;
  contests?: CustomizedContestBase[];
}

export interface ReqFetchManagerCustomizedContest {
  unique_id?: number;
}

export interface ResFetchManagerCustomizedContest {
  error?: Error;
  name?: string;
  open_show?: number;
  game_rule_setting?: GameMode;
  start_time?: number;
  end_time?: number;
  auto_match?: number;
  rank_rule?: number;
  check_state?: number;
  checking_name?: string;
  contest_setting?: ContestSetting;
  rank_type?: number;
  season?: SeasonInfo;
  match_start_time?: number;
  match_end_time?: number;
  version?: number;
}

export interface SeasonInfo {
  create_time?: number;
  start_time?: number;
  end_time?: number;
}

export interface ReqUpdateManagerCustomizedContest {
  name?: string;
  open_show?: number;
  game_rule_setting?: GameMode;
  start_time?: number;
  end_time?: number;
  unique_id?: number;
  auto_match?: number;
  rank_rule?: number;
  contest_setting?: ContestSetting;
}

export interface ReqFetchContestPlayerRank {
  unique_id?: number;
  limit?: number;
  offset?: number;
}

export interface ResFetchContestPlayerRank {
  error?: Error;
  total?: number;
  rank?: SeasonRank[];
  player_data?: PlayerData;
}

export interface ContestPlayerAccountData {
  total_game_count?: number;
  recent_games?: ContestGameResult[];
  highest_series_points?: ContestSeriesGameResult[];
  accumulate_point?: number;
}

export interface ContestGameResult {
  rank?: number;
  total_point?: number;
}

export interface ContestSeriesGameResult {
  key?: number;
  results?: ContestGameResult[];
}

export interface SeasonRank {
  account_id?: number;
  nickname?: string;
  data?: ContestPlayerAccountData;
  team_name?: string;
  modify_score?: number;
  rank?: number;
  rank_percent?: number;
}

export interface PlayerData {
  rank?: number;
  data?: ContestPlayerAccountData;
  team_name?: string;
  modify_score?: number;
  rank_percent?: number;
}

export interface ReqFetchContestTeamRank {
  unique_id?: number;
  limit?: number;
  offset?: number;
}

export interface ResFetchContestTeamRank {
  error?: Error;
  total?: number;
  rank?: SeasonTeamRank[];
  self_team_rank?: SeasonTeamRank;
}

export interface ContestTeamData {
  total_point?: number;
  total_game_count?: number;
  member_count?: number;
}

export interface SeasonTeamRank {
  team_id?: number;
  name?: string;
  data?: ContestTeamData;
  rank?: number;
  rank_percent?: number;
}

export interface ReqFetchContestTeamPlayerRank {
  unique_id?: number;
  offset?: number;
  limit?: number;
}

export interface ReqFetchContestTeamMember {
  unique_id?: number;
  team_id?: number;
  offset?: number;
  limit?: number;
}

export interface ResFetchContestTeamMember {
  error?: Error;
  total?: number;
  rank?: ContestTeamMemberRank[];
}

export interface ContestTeamMemberRank {
  account_id?: number;
  total_game_count?: number;
  total_score?: number;
  nickname?: string;
}

export interface ReqFetchReadyPlayerList {
  unique_id?: number;
}

export interface ResFetchReadyPlayerList {
  error?: Error;
  list?: Player[];
}

export interface Player {
  account_id?: number;
  nickname?: string;
  team_name?: string;
}

export interface ReqCreateGamePlan {
  unique_id?: number;
  account_list?: number[];
  game_start_time?: number;
  shuffle_seats?: number;
  ai_level?: number;
}

export interface ResGenerateContestManagerLoginCode {
  error?: Error;
  code?: string;
}

export interface ReqAmuletActivityFetchInfo {
  activity_id?: number;
}

export interface ResAmuletActivityFetchInfo {
  error?: Error;
  data?: ActivityAmuletData;
}

export interface ReqAmuletActivityFetchBrief {
  activity_id?: number;
}

export interface ResAmuletActivityFetchBrief {
  error?: Error;
  upgrade?: ActivityAmuletUpgradeData;
  illustrated_book?: ActivityAmuletIllustratedBookData;
  game_records?: ActivityAmuletGameRecordData[];
  statistic?: ActivityAmuletStatisticData;
}

export interface ReqFetchAmuletActivityData {
  activity_id?: number;
}

export interface ResFetchAmuletActivityData {
  error?: Error;
  data?: ActivityAmuletData;
}

export interface ResAmuletEventResponse {
  error?: Error;
  events?: AmuletEventData[];
}

export interface ReqAmuletActivityStartGame {
  activity_id?: number;
}

export interface ReqAmuletActivityGameOperate {
  activity_id?: number;
  type?: number;
  tile_list?: number[];
}

export interface ReqAmuletActivityOperate {
  activity_id?: number;
  type?: number;
  args?: number[];
}

export interface ReqAmuletActivityUpgrade {
  activity_id?: number;
}

export interface ReqAmuletActivitySelectPack {
  activity_id?: number;
  id?: number;
}

export interface ReqAmuletActivityBuy {
  activity_id?: number;
  id?: number;
}

export interface ReqAmuletActivitySellEffect {
  activity_id?: number;
  id?: number;
}

export interface ReqAmuletActivityEffectSort {
  activity_id?: number;
  sorted_id?: number[];
}

export interface ReqAmuletActivityGiveup {
  activity_id?: number;
}

export interface ReqAmuletActivityRefreshShop {
  activity_id?: number;
}

export interface ReqAmuletActivitySelectFreeEffect {
  activity_id?: number;
  selected_id?: number;
}

export interface ReqAmuletActivityUpgradeShopBuff {
  activity_id?: number;
  id?: number;
}

export interface ReqAmuletActivityEndShopping {
  activity_id?: number;
}

export interface ReqAmuletActivitySetSkillLevel {
  activity_id?: number;
  skill?: AmuletSkillData[];
}

export interface ResAmuletActivityMaintainInfo {
  error?: Error;
  mode?: string;
}

export interface ReqAmuletActivitySelectRewardPack {
  activity_id?: number;
  id?: number;
}

export interface ReqAmuletActivitySelectBookEffect {
  activity_id?: number;
  effect_id?: number;
}

export interface ReqStoryActivityUnlock {
  activity_id?: number;
  story_id?: number;
}

export interface ReqStoryActivityUnlockEnding {
  activity_id?: number;
  story_id?: number;
  ending_id?: number;
}

export interface ReqStoryActivityReceiveEndingReward {
  activity_id?: number;
  story_id?: number;
  ending_id?: number;
}

export interface ResStoryReward {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ReqStoryActivityReceiveFinishReward {
  activity_id?: number;
  story_id?: number;
}

export interface ReqStoryActivityReceiveAllFinishReward {
  activity_id?: number;
  story_id?: number;
}

export interface ReqStoryActivityUnlockEndingAndReceive {
  activity_id?: number;
  story_id?: number;
  ending_id?: number;
}

export interface ResStoryActivityUnlockEndingAndReceive {
  error?: Error;
  ending_reward?: ExecuteReward[];
  finish_reward?: ExecuteReward[];
  all_finish_reward?: ExecuteReward[];
}

export interface ReqFetchActivityRank {
  activity_id?: number;
  account_list?: number[];
}

export interface ResFetchActivityRank {
  error?: Error;
  items?: ActivityRankItem[];
  self?: ActivityRankItem;
}

export interface ActivityRankItem {
  account_id?: number;
  score?: number;
  data?: string;
  rank?: number;
}

export interface ReqFetchQuestionnaireList {
  lang?: string;
  channel?: string;
}

export interface ResFetchQuestionnaireList {
  error?: Error;
  list?: QuestionnaireBrief[];
  finished_list?: number[];
}

export interface ReqFetchQuestionnaireDetail {
  id?: number;
  lang?: string;
  channel?: string;
}

export interface ResFetchQuestionnaireDetail {
  error?: Error;
  detail?: QuestionnaireDetail;
}

export interface ReqSetVerifiedHidden {
  verified_hidden?: number;
}

export interface ReqSubmitQuestionnaire {
  questionnaire_id?: number;
  questionnaire_version_id?: number;
  answers?: QuestionnaireAnswer[];
  open_time?: number;
  finish_time?: number;
  client?: string;
}

export interface QuestionnaireAnswer {
  question_id?: number;
  values?: QuestionnaireAnswerValue[];
}

export interface QuestionnaireAnswerValue {
  value?: string;
  custom_input?: string;
}

export interface ReqSetFriendRoomRandomBotChar {
  disable_random_char?: number;
}

export interface ReqFetchAccountGameHuRecords {
  uuid?: string;
  category?: number;
  type?: number;
}

export interface ResFetchAccountGameHuRecords {
  error?: Error;
  records?: GameHuRecords[];
}

export interface GameHuRecords {
  chang?: number;
  ju?: number;
  ben?: number;
  title_id?: number;
  hands?: string[];
  ming?: string[];
  hupai?: string;
  hu_fans?: number[];
}

export interface ReqFetchAccountInfoExtra {
  account_id?: number;
  category?: number;
  type?: number;
}

export interface ResFetchAccountInfoExtra {
  error?: Error;
  recent_games?: AccountInfoGameRecord[];
  hu_type_details?: GameHuTypeDetail[];
  game_rank_details?: AccountGameRankDetail[];
}

export interface AccountInfoGameRecord {
  uuid?: string;
  start_time?: number;
  end_time?: number;
  tag?: number;
  sub_tag?: number;
  rank?: number;
  final_point?: number;
  results?: AccountGameResult[];
}

export interface AccountGameResult {
  rank?: number;
  account_id?: number;
  nickname?: string;
  verified?: number;
  grading_score?: number;
  final_point?: number;
  seat?: number;
  level?: AccountLevel;
  level3?: AccountLevel;
}

export interface GameHuTypeDetail {
  type?: number;
  count?: number;
}

export interface AccountGameRankDetail {
  rank?: number;
  count?: number;
}

export interface ReqSetAccountFavoriteHu {
  mode?: number;
  category?: number;
  type?: number;
  uuid?: string;
  chang?: number;
  ju?: number;
  ben?: number;
}

export interface ReqFetchSeerReport {
  uuid?: string;
}

export interface ResFetchSeerReport {
  error?: Error;
  report?: SeerReport;
}

export interface ReqCreateSeerReport {
  uuid?: string;
}

export interface ResCreateSeerReport {
  error?: Error;
  seer_report?: SeerBrief;
}

export interface ResFetchSeerReportList {
  error?: Error;
  seer_report_list?: SeerBrief[];
}

export interface ReqSelectChestChooseUp {
  activity_id?: number;
  selection?: number;
  chest_id?: number;
}

export interface ReqSelectChestChooseGroupActivity {
  activity_id?: number;
  selection?: number;
  chest_id?: number;
}

export interface ReqGenerateAnnualReportToken {
  lang?: string;
}

export interface ResGenerateAnnualReportToken {
  error?: Error;
  token?: string;
  url?: string;
}

export interface ResFetchAnnualReportInfo {
  error?: Error;
  start_time?: number;
  end_time?: number;
}

export interface ReqRemarkFriend {
  account_id?: number;
  remark?: string;
}

export interface ReqSimV2ActivityFetchInfo {
  activity_id?: number;
}

export interface ResSimV2ActivityFetchInfo {
  error?: Error;
  data?: SimulationV2Data;
}

export interface ReqSimV2ActivityStartSeason {
  activity_id?: number;
}

export interface ResSimV2ActivityStartSeason {
  error?: Error;
  season?: SimulationV2SeasonData;
}

export interface ReqSimV2ActivityTrain {
  activity_id?: number;
  ability?: number;
  skip?: number;
}

export interface ResSimV2ActivityTrain {
  error?: Error;
  event?: SimulationV2Event;
  ability?: SimulationV2Ability;
  round?: number;
  effect_list?: SimulationV2Effect[];
  train_result?: number;
  is_end?: boolean;
  record?: SimulationV2Record;
}

export interface ReqSimV2ActivitySelectEvent {
  activity_id?: number;
  selection_id?: number;
}

export interface ResSimV2ActivitySelectEvent {
  error?: Error;
  event?: SimulationV2Event;
  ability?: SimulationV2Ability;
  match?: SimulationV2Match;
  effect_list?: SimulationV2Effect[];
  round?: number;
  is_end?: boolean;
  result_id?: number;
  record?: SimulationV2Record;
  effected_buff_list?: number[];
}

export interface ReqSimV2ActivityStartMatch {
  activity_id?: number;
}

export interface ResSimV2ActivityStartMatch {
  error?: Error;
  event?: SimulationV2Event;
  match?: SimulationV2Match;
  effect_list?: SimulationV2Effect[];
  is_match_end?: boolean;
}

export interface ReqSimV2ActivityEndMatch {
  activity_id?: number;
}

export interface ResSimV2ActivityEndMatch {
  error?: Error;
  round?: number;
  is_end?: boolean;
  record?: SimulationV2Record;
  total_score?: number;
  match_history?: SimulationV2MatchRecord[];
  rewards?: SimulationV2MatchReward[];
  effect_list?: SimulationV2Effect[];
  ability?: SimulationV2Ability;
}

export interface SimulationV2MatchReward {
  type?: number;
  params?: number[];
}

export interface ReqSimV2ActivityGiveUp {
  activity_id?: number;
}

export interface ReqSimV2ActivitySetUpgrade {
  activity_id?: number;
  upgrade?: SimulationV2Ability;
}

export interface ReqProgressRewardActivityReceive {
  activity_id?: number;
  progresses?: number[];
}

export interface ResProgressRewardActivityReceive {
  error?: Error;
  reward_items?: ExecuteReward[];
}

export interface ReqFetchProgressRewardActivityInfo {
  activity_id?: number;
}

export interface ResFetchProgressRewardActivityInfo {
  error?: Error;
  progress?: number;
}

export interface ReqShootActivityAttackEnemies {
  activity_id?: number;
  bullets_count?: number;
  position?: number;
}

export interface ResShootActivityAttackEnemies {
  error?: Error;
  records?: ActivityShootAttackRecord[];
  value_change?: ActivityShootValueChange;
}

export interface ActivityShootAttackRecord {
  position?: number;
  enemy?: ActivityShootEnemyInfo;
  level?: number;
  reward_ids?: number[];
  rewards?: ExecuteReward[];
}

export interface ReqQuestCrewActivityStartQuest {
  activity_id?: number;
  joined_members?: number[];
  quest_id?: number;
}

export interface ResQuestCrewActivityStartQuest {
  error?: Error;
  result?: number;
  value_changes?: ActivityQuestCrewChanges;
  effect_info?: ActivityQuestCrewEffectInfo[];
}

export interface ActivityQuestCrewEffectInfo {
  member_id?: number;
  effect_id?: number;
  result?: ActivityQuestCrewEffectResult;
}

export interface ReqQuestCrewActivityHire {
  activity_id?: number;
  member_id?: number;
}

export interface ResQuestCrewActivityHire {
  error?: Error;
  value_changes?: ActivityQuestCrewChanges;
  execute_result?: ExecuteResult[];
}

export interface ReqQuestCrewActivityFeed {
  activity_id?: number;
  member_id?: number[];
}

export interface ResQuestCrewActivityFeed {
  error?: Error;
  value_changes?: ActivityQuestCrewChanges;
  execute_result?: ExecuteResult[];
}

export interface ReqQuestCrewActivityRefreshMarket {
  activity_id?: number;
}

export interface ResQuestCrewActivityRefreshMarket {
  error?: Error;
  value_changes?: ActivityQuestCrewChanges;
  execute_result?: ExecuteResult[];
}

export interface ReqBingoActivityReceiveReward {
  activity_id?: number;
  rewards?: BingoReward[];
}

export interface BingoReward {
  reward_id?: number;
  card_id?: number;
}

export interface ResBingoActivityReceiveReward {
  error?: Error;
  execute_result?: ExecuteResult[];
  cards?: ActivityBingoCardData[];
}

export interface ReqFetchBingoActivityData {
  activity_id?: number;
}

export interface ResFetchBingoActivityData {
  error?: Error;
  data?: ActivityBingoData;
}

export interface ReqSnowballActivityStartBattle {
  activity_id?: number;
}

export interface ResSnowballActivityStartBattle {
  error?: Error;
  random_seed?: number;
  boss_action?: SnowballActivityBossAction[];
  battle_id?: string;
  player_state?: ActivitySnowballPlayerState[];
  random_seq?: number[];
}

export interface ReqSnowballActivityFinishBattle {
  activity_id?: number;
  player_action?: ActivitySnowballPlayerAction[];
  result?: number;
  battle_id?: string;
}

export interface ResSnowballActivityFinishBattle {
  error?: Error;
  changes?: ActivitySnowballValueChanges;
}

export interface ReqSnowballActivityUpgrade {
  activity_id?: number;
  upgrade?: ActivitySnowballUpgrade[];
}

export interface ResSnowballActivityUpgrade {
  error?: Error;
  changes?: ActivitySnowballValueChanges;
}

export interface ReqSnowballActivityReceiveReward {
  activity_id?: number;
  level?: number[];
}

export interface ResSnowballActivityReceiveReward {
  error?: Error;
  changes?: ActivitySnowballValueChanges;
  rewards?: ExecuteReward[];
}

export interface ReqFetchBannerActivityData {
  activity_id_list?: number[];
  lang?: string;
}

export interface ResFetchBannerActivityData {
  error?: Error;
  activity_list?: BannerActivityData[];
}

export interface ReqMarathonActivityStartRace {
  activity_id?: number;
}

export interface ResMarathonActivityStartRace {
  error?: Error;
  random_seed?: number;
  race_id?: string;
}

export interface ReqMarathonActivityFinishRace {
  activity_id?: number;
  race_data?: ActivityMarathonCheckData[];
  record?: MarathonGameRecord;
  race_id?: string;
}

export interface ResMarathonActivityFinishRace {
  error?: Error;
  highest_record?: MarathonGameRecord;
  rewards?: ExecuteReward[];
}

export interface ReqMMOActivityFetchData {
  activity_id?: number;
}

export interface ResMMOActivityFetchData {
  error?: Error;
  mmo_data?: ActivityMMOData;
}

export interface ReqMMOActivityEquipFusion {
  activity_id?: number;
  equip_list?: number[];
  target_type?: number;
}

export interface ResMMOActivityEquipFusion {
  error?: Error;
  result?: number;
  changes?: ActivityMMODataChanges;
}

export interface ReqMMOActivitySetCharacter {
  activity_id?: number;
  character_id?: number;
}

export interface ResMMOActivitySetCharacter {
  error?: Error;
  changes?: ActivityMMODataChanges;
}

export interface ReqMMOActivitySetTeamMember {
  activity_id?: number;
  members?: MMOActivityTeamMember[];
}

export interface MMOActivityTeamMember {
  character_id?: number;
  id?: number;
  type?: number;
}

export interface ResMMOActivitySetTeamMember {
  error?: Error;
  changes?: ActivityMMODataChanges;
}

export interface ReqMMOActivityStartBattle {
  activity_id?: number;
}

export interface ResMMOActivityStartBattle {
  error?: Error;
  actions?: MMOActivityBattleAction[];
  units?: MMOActivityBattleUnit[];
  changes?: ActivityMMODataChanges;
  result?: number;
}

export interface MMOActivityBattleAction {
  type?: number;
  target?: number;
  from?: number;
  value?: number;
  tick?: number;
  critical?: number;
}

export interface MMOActivityBattleUnit {
  id?: number;
  hp?: number;
  equipments?: number[];
}

export interface ReqMMOActivityFinishBattle {
  activity_id?: number;
}

export interface ResMMOActivityFinishBattle {
  error?: Error;
  changes?: ActivityMMODataChanges;
  rewards?: ExecuteReward[];
}

export interface ReqMMOActivitySetEquip {
  activity_id?: number;
  equipments?: number[];
}

export interface ResMMOActivitySetEquip {
  error?: Error;
  changes?: ActivityMMODataChanges;
}

export interface ReqMMOActivityUpdatehFriendList {
  activity_id?: number;
}

export interface ResMMOActivityUpdatehFriendList {
  error?: Error;
  friend_list?: MMOActivityTeamCandidateData[];
  random_friends?: MMOActivityTeamCandidateData[];
  npc_list?: MMOActivityTeamCandidateData[];
  expire_time?: number;
  changes?: ActivityMMODataChanges;
}

export interface ReqMMOActivityReceiveSupportReward {
  activity_id?: number;
}

export interface ResMMOActivityReceiveSupportReward {
  error?: Error;
  rewards?: ExecuteReward[];
  changes?: ActivityMMODataChanges;
  support_count?: number;
  total_support_count?: number;
}

export interface ReqMMOActivityDebugSetTeamCandidate {
  activity_id?: number;
  friend_list?: MMOActivityTeamCandidateData[];
  random_friends?: MMOActivityTeamCandidateData[];
  npc_list?: MMOActivityTeamCandidateData[];
}

export interface ResMMOActivityDebugSetTeamCandidate {
  error?: Error;
  changes?: ActivityMMODataChanges;
}

export interface ReqFetchDailySignActivityData {
  activity_id_list?: number[];
}

export interface ResFetchDailySignActivityData {
  error?: Error;
  activity_list?: DailySignActivityData[];
}

export interface DailySignActivityReward {
  id?: number;
  count?: number;
}

export interface DailySignActivityDay {
  day?: number;
  rewards?: DailySignActivityReward[];
}

export interface DailySignActivityData {
  activity_id?: number;
  days?: DailySignActivityDay[];
  type?: number;
}

export interface ReqMajClubActivityFetchData {
  activity_id?: number;
}

export interface ResMajClubActivityFetchData {
  error?: Error;
  data?: ActivityMajClubData;
}

export interface ReqMajClubActivityStartDay {
  activity_id?: number;
  character_room_data?: ActivityMajClubCharacterRoomData[];
}

export interface ResMajClubActivityStartDay {
  error?: Error;
  changes?: ActivityMajClubChanges;
  customers?: ActivityMajClubCustomerData[];
}

export interface ReqMajClubActivityFinishDay {
  activity_id?: number;
  customer_list?: CustomerData[];
  income?: number;
}

export interface CustomerData {
  id?: number;
  emo?: number;
  result?: number;
  payment_amount?: number;
}

export interface ResMajClubActivityFinishDay {
  error?: Error;
  changes?: ActivityMajClubChanges;
  result?: number;
}

export interface ReqMajClubActivityUnlockRoom {
  activity_id?: number;
  room_id?: number;
}

export interface ReqMajClubActivityUnlockDesktop {
  activity_id?: number;
  room_id?: number;
}

export interface ReqMajClubActivityUpgradeRoomFee {
  activity_id?: number;
  room_id?: number;
}

export interface ReqMajClubActivityUpgradeCharacterPower {
  activity_id?: number;
  character_id?: number;
}

export interface ReqMajClubActivityUpgradeCharacterTag {
  activity_id?: number;
  character_id?: number;
}

export interface ReqMajClubActivityUpgradeWaiting {
  activity_id?: number;
}

export interface ReqMajClubActivitySaveRoomData {
  activity_id?: number;
  character_room_data?: ActivityMajClubCharacterRoomData[];
}

export interface ResMajClubActivityCommon {
  error?: Error;
  changes?: ActivityMajClubChanges;
}

export interface ResFetchRechargeInfo {
  error?: Error;
  time_range?: number[];
  recharged_list?: number[];
  now?: number;
}

export interface ReqMajWorkshopActivityFetchData {
  activity_id?: number;
}

export interface ResMajWorkshopActivityFetchData {
  error?: Error;
  data?: ActivityMajWorkshopData;
}

export interface ReqMajWorkshopActivityCollect {
  activity_id?: number;
  garden_id?: number;
}

export interface ResMajWorkshopActivityCollect {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivityGardenRestore {
  activity_id?: number;
  garden_id?: number;
}

export interface ResMajWorkshopActivityGardenRestore {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivityCraft {
  activity_id?: number;
  crafts?: number[];
}

export interface ResMajWorkshopActivityCraft {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
  greate_craft_id?: number;
  greate_success?: boolean;
  greate_success_craft?: number[];
}

export interface ReqMajWorkshopActivityRecovery {
  activity_id?: number;
  craft_id?: number;
}

export interface ResMajWorkshopActivityRecovery {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
  extra_reward?: ExecuteReward[];
}

export interface ReqMajWorkshopActivitySubmitOrder {
  activity_id?: number;
  order_id?: number;
  craft_id?: number;
}

export interface ResMajWorkshopActivitySubmitOrder {
  error?: Error;
  success?: boolean;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivityUnderstandOrder {
  activity_id?: number;
  order_id?: number;
}

export interface ResMajWorkshopActivityUnderstandOrder {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivityRead {
  activity_id?: number;
  craft_id_list?: number[];
}

export interface ResMajWorkshopActivityRead {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivityQuickCraft {
  activity_id?: number;
  target_craft_id?: number;
  garden_collects?: ActivityMajWorkshopGardenCollect[];
  craft_steps?: ActivityMajWorkshopCraftStep[];
}

export interface ActivityMajWorkshopGardenCollect {
  garden_id?: number;
  use_free_collect?: boolean;
  cost?: number;
}

export interface CraftInput {
  craft_id?: number;
  from?: number;
}

export interface ActivityMajWorkshopCraftStep {
  input?: CraftInput[];
  output_craft_id?: number;
}

export interface ResMajWorkshopActivityQuickCraft {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivitySetSelectedOrder {
  activity_id?: number;
  id?: number;
}

export interface ResMajWorkshopActivitySetSelectedOrder {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqMajWorkshopActivityGardenRestoreAndCollect {
  activity_id?: number;
  garden_id?: number;
}

export interface ResMajWorkshopActivityGardenRestoreAndCollect {
  error?: Error;
  changes?: ActivityMajWorkshopChanges;
}

export interface ReqRequestConnection {
  type?: number;
  route_id?: string;
  timestamp?: number;
  platform?: string;
}

export interface ResRequestConnection {
  error?: Error;
  timestamp?: number;
  result?: number;
}

export interface ReqRequestRouteChange {
  before?: string;
  route_id?: string;
  type?: number;
}

export interface ResRequestRouteChange {
  error?: Error;
  result?: number;
}

export interface ReqHeartbeat {
  delay?: number;
  no_operation_counter?: number;
  platform?: number;
  network_quality?: number;
}

export interface ResHeartbeat {
  error?: Error;
}

export interface NotifyRoomGameStart {
  game_url?: string;
  connect_token?: string;
  game_uuid?: string;
  location?: string;
}

export interface NotifyMatchGameStart {
  game_url?: string;
  connect_token?: string;
  game_uuid?: string;
  match_mode_id?: number;
  location?: string;
}

export interface NotifyRoomPlayerReady {
  account_id?: number;
  ready?: boolean;
  account_list?: AccountReadyState;
  seq?: number;
}

export interface AccountReadyState {
  account_id?: number;
  ready?: boolean;
}

export interface NotifyRoomPlayerDressing {
  account_id?: number;
  dressing?: boolean;
  account_list?: AccountDressingState;
  seq?: number;
}

export interface AccountDressingState {
  account_id?: number;
  dressing?: boolean;
}

export interface NotifyRoomPlayerUpdate {
  owner_id?: number;
  robot_count?: number;
  player_list?: PlayerGameView[];
  seq?: number;
  robots?: PlayerGameView[];
  positions?: number[];
}

export interface NotifyRoomKickOut {}

export interface NotifyFriendStateChange {
  target_id?: number;
  active_state?: AccountActiveState;
}

export interface NotifyFriendViewChange {
  target_id?: number;
  base?: PlayerBaseView;
}

export interface NotifyFriendChange {
  account_id?: number;
  type?: number;
  friend?: Friend;
}

export interface NotifyNewFriendApply {
  account_id?: number;
  apply_time?: number;
  removed_id?: number;
}

export interface NotifyClientMessage {
  sender?: PlayerBaseView;
  type?: number;
  content?: string;
}

export interface NotifyAccountUpdate {
  update?: AccountUpdate;
}

export interface NotifyAnotherLogin {}

export interface NotifyAccountLogout {}

export interface NotifyAnnouncementUpdate {
  update_list?: AnnouncementUpdate[];
}

export interface AnnouncementUpdate {
  lang?: string;
  platform?: string;
}

export interface NotifyNewMail {
  mail?: Mail;
}

export interface NotifyDeleteMail {
  mail_id_list?: number[];
}

export interface NotifyReviveCoinUpdate {
  has_gained?: boolean;
}

export interface NotifyDailyTaskUpdate {
  progresses?: TaskProgress[];
  max_daily_task_count?: number;
  refresh_count?: number;
}

export interface NotifyActivityTaskUpdate {
  progresses?: TaskProgress[];
}

export interface NotifyActivityPeriodTaskUpdate {
  progresses?: TaskProgress[];
}

export interface NotifyAccountRandomTaskUpdate {
  progresses?: TaskProgress[];
}

export interface NotifyActivitySegmentTaskUpdate {
  progresses?: SegmentTaskProgress[];
}

export interface NotifyActivityUpdate {
  list?: FeedActivityData[];
}

export interface lq_NotifyActivityUpdate_FeedActivityData {
  activity_id?: number;
  feed_count?: number;
  friend_receive_data?: CountWithTimeData;
  friend_send_data?: CountWithTimeData;
  gift_inbox?: GiftBoxData[];
}

export interface lq_NotifyActivityUpdate_FeedActivityData_CountWithTimeData {
  count?: number;
  last_update_time?: number;
}

export interface lq_NotifyActivityUpdate_FeedActivityData_GiftBoxData {
  id?: number;
  item_id?: number;
  count?: number;
  from_account_id?: number;
  time?: number;
  received?: number;
}

export interface NotifyAccountChallengeTaskUpdate {
  progresses?: TaskProgress[];
  level?: number;
  refresh_count?: number;
  match_count?: number;
  ticket_id?: number;
  rewarded_season?: number[];
}

export interface NotifyNewComment {}

export interface NotifyRollingNotice {}

export interface NotifyMaintainNotice {}

export interface NotifyGiftSendRefresh {}

export interface NotifyShopUpdate {
  shop_info?: ShopInfo;
}

export interface NotifyIntervalUpdate {}

export interface NotifyVipLevelChange {
  gift_limit?: number;
  friend_max_count?: number;
  zhp_free_refresh_limit?: number;
  zhp_cost_refresh_limit?: number;
  buddy_bonus?: number;
  record_collect_limit?: number;
}

export interface NotifyServerSetting {
  settings?: ServerSettings;
}

export interface NotifyPayResult {
  pay_result?: number;
  order_id?: string;
  goods_id?: number;
  new_month_ticket?: number;
  resource_modify?: ResourceModify[];
}

export interface ResourceModify {
  id?: number;
  count?: number;
  final?: number;
}

export interface NotifyCustomContestAccountMsg {
  unique_id?: number;
  account_id?: number;
  sender?: string;
  content?: string;
  verified?: number;
}

export interface NotifyCustomContestSystemMsg {
  unique_id?: number;
  type?: number;
  uuid?: string;
  game_start?: CustomizedContestGameStart;
  game_end?: CustomizedContestGameEnd;
}

export interface NotifyMatchTimeout {
  sid?: string;
}

export interface NotifyMatchFailed {
  sid?: string;
}

export interface NotifyCustomContestState {
  unique_id?: number;
  state?: number;
}

export interface NotifyActivityChange {
  new_activities?: Activity[];
  end_activities?: number[];
}

export interface NotifyAFKResult {
  type?: number;
  ban_end_time?: number;
  game_uuid?: string;
}

export interface NotifyLoginQueueFinished {}

export interface NotifyGameFinishRewardV2 {
  mode_id?: number;
  level_change?: LevelChange;
  match_chest?: MatchChest;
  main_character?: MainCharacter;
  character_gift?: CharacterGift;
  badges?: BadgeAchieveProgress[];
}

export interface lq_NotifyGameFinishRewardV2_LevelChange {
  origin?: AccountLevel;
  final?: AccountLevel;
  type?: number;
}

export interface lq_NotifyGameFinishRewardV2_MatchChest {
  chest_id?: number;
  origin?: number;
  final?: number;
  is_graded?: boolean;
  rewards?: RewardSlot[];
}

export interface lq_NotifyGameFinishRewardV2_MainCharacter {
  level?: number;
  exp?: number;
  add?: number;
}

export interface lq_NotifyGameFinishRewardV2_CharacterGift {
  origin?: number;
  final?: number;
  add?: number;
  is_graded?: boolean;
}

export interface NotifyActivityRewardV2 {
  activity_reward?: ActivityReward[];
}

export interface lq_NotifyActivityRewardV2_ActivityReward {
  activity_id?: number;
  rewards?: RewardSlot[];
}

export interface NotifyActivityPointV2 {
  activity_points?: ActivityPoint[];
}

export interface lq_NotifyActivityPointV2_ActivityPoint {
  activity_id?: number;
  point?: number;
}

export interface NotifyLeaderboardPointV2 {
  leaderboard_points?: LeaderboardPoint[];
}

export interface lq_NotifyLeaderboardPointV2_LeaderboardPoint {
  leaderboard_id?: number;
  point?: number;
}

export interface NotifySeerReport {
  report?: SeerBrief;
}

export interface NotifyConnectionShutdown {
  reason?: number;
  close_at?: number;
}

export interface NotifyCustomizedContestReady {
  unique_id?: number;
  ready?: number;
  reason?: number;
}

export interface NotifyCustomizedContestRuleModify {
  unique_id?: number;
  auto_match?: number;
}

export interface NotifyCustomizedContestPlanReady {
  game_plan?: CustomizedContestGamePlan;
}

export interface NotifyCustomizedContestPlanCancel {
  unique_id?: number;
  uuid?: string;
}

export interface NotifyActivityChanges {
  club?: ActivityMajClubChanges;
}

export interface LoginStartup {
  requestConnection: ResRequestConnection | null;
  oauth2Auth: ResOauth2Auth;
  oauth2Check: ResOauth2Check;
  oauth2Login: ResLogin;
  heartbeat: ResCommon | null;
  loginBeat: ResCommon | null;
}
