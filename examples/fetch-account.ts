import "dotenv/config";
import { MahjongSoulSession } from "../src/index.js";

const token = process.env.MAHJONG_SOUL_TOKEN;
const uid = process.env.MAHJONG_SOUL_OAUTH_UID;
const clientVersion = process.env.MAHJONG_SOUL_CLIENT_VERSION;

if (!token || !uid || !clientVersion) {
  throw new Error(
    ".env に MAHJONG_SOUL_TOKEN、MAHJONG_SOUL_OAUTH_UID、MAHJONG_SOUL_CLIENT_VERSION を設定してください。",
  );
}

const session = new MahjongSoulSession({
  token,
  uid,
  clientVersion,
});

try {
  const startup = await session.start();
  const selfAccount = startup.oauth2Login.account;
  const selfAccountId = selfAccount?.account_id;

  if (selfAccountId === undefined) {
    throw new Error("ログインしたアカウントのIDを取得できませんでした。");
  }

  console.log(
    `ログインしました: ${selfAccount?.nickname ?? "不明"} (${selfAccountId})`,
  );

  const accountInfo = await session.lq.Lobby.fetchAccountInfo(selfAccountId);

  console.log(`アカウントID: ${selfAccountId}`);
  console.dir(accountInfo, { depth: null });
} finally {
  session.close();
}
