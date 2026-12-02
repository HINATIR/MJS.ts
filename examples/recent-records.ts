import readline from "node:readline";
import { createInterface } from "node:readline/promises";
import "dotenv/config";
import {
  MahjongSoulSession,
  type ResFetchAccountInfoExtra,
} from "../src/index.js";

type GameModeChoice = {
  label: string;
  playerCountType: number;
  gameCategory: number;
};

type RecentGame = NonNullable<
  ResFetchAccountInfoExtra["recent_games"]
>[number];

const token = process.env.MAHJONG_SOUL_TOKEN;
const uid = process.env.MAHJONG_SOUL_OAUTH_UID;
const clientVersion = process.env.MAHJONG_SOUL_CLIENT_VERSION;

const gameModes: GameModeChoice[] = [
  { label: "ヨンマ段位戦", playerCountType: 1, gameCategory: 1 },
  { label: "サンマ段位戦", playerCountType: 2, gameCategory: 1 },
  { label: "ヨンマ友人戦", playerCountType: 1, gameCategory: 2 },
  { label: "サンマ友人戦", playerCountType: 2, gameCategory: 2 },
];

function formatDate(unixSeconds: number | undefined): string {
  return unixSeconds
    ? new Date(unixSeconds * 1000).toLocaleString("ja-JP", {
        timeZone: "Asia/Tokyo",
      })
    : "不明";
}

async function selectGameMode(): Promise<GameModeChoice> {
  let selected = 0;

  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    return gameModes[selected];
  }

  readline.emitKeypressEvents(process.stdin);
  process.stdin.setRawMode(true);
  process.stdin.resume();

  const render = () => {
    process.stdout.write("\x1b[2J\x1b[H");
    console.log(
      "ゲームモードを選択してください。上下キーで移動、Enterで決定、qで終了。\n",
    );
    gameModes.forEach((mode, index) => {
      console.log(`${index === selected ? "❯" : " "} ${mode.label}`);
    });
  };

  render();

  return new Promise((resolve, reject) => {
    const cleanup = () => {
      process.stdin.off("keypress", onKeypress);
      process.stdin.setRawMode(false);
      process.stdin.pause();
    };

    const onKeypress = (_input: string, key: readline.Key) => {
      if (key.name === "up") {
        selected = (selected - 1 + gameModes.length) % gameModes.length;
        render();
      } else if (key.name === "down") {
        selected = (selected + 1) % gameModes.length;
        render();
      } else if (key.name === "return" || key.name === "enter") {
        cleanup();
        resolve(gameModes[selected]);
      } else if (key.name === "q" || (key.ctrl && key.name === "c")) {
        cleanup();
        reject(new Error("モード選択をキャンセルしました。"));
      }
    };

    process.stdin.on("keypress", onKeypress);
  });
}

function printRecord(record: RecentGame, index: number, mode: GameModeChoice) {
  const results = [...(record.results ?? [])].sort(
    (a, b) => (a.rank ?? 0) - (b.rank ?? 0),
  );

  console.log(`\n[${index}] ${record.uuid ?? "UUIDなし"}`);
  console.log(`  ゲームモード: ${mode.label}`);
  console.log(`  開始日時: ${formatDate(record.start_time)}`);
  console.log("  対局者:");

  results.forEach((player, resultIndex) => {
    console.log(
      `    ${player.rank ?? resultIndex + 1}位 ` +
        `${player.nickname ?? `席${player.seat ?? "?"}`} / ` +
        `${player.final_point ?? 0}点 ` +
        `(${player.account_id ?? "不明"})`,
    );
  });
}

async function main() {
  if (!token || !uid || !clientVersion) {
    throw new Error(
      ".env に MAHJONG_SOUL_TOKEN、MAHJONG_SOUL_OAUTH_UID、MAHJONG_SOUL_CLIENT_VERSION を設定してください。",
    );
  }

  const session = new MahjongSoulSession({ token, uid, clientVersion });

  try {
    const startup = await session.start();
    const selfAccountId = startup.oauth2Login.account_id;

    if (!selfAccountId) {
      throw new Error("ログインしたアカウントのIDを取得できませんでした。");
    }

    const input = createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    const userIdText = await input.question(
      `ユーザーIDを入力してください [${selfAccountId}]: `,
    );
    input.close();

    const normalizedUserId = userIdText.trim() || String(selfAccountId);
    if (!/^\d+$/.test(normalizedUserId)) {
      throw new Error("ユーザーIDは数字で入力してください。");
    }

    const accountId = Number(normalizedUserId);
    let accountInfo;

    try {
      accountInfo = await session.lq.Lobby.fetchAccountInfo(accountId);
    } catch {
      console.log(`ユーザーID ${accountId} の情報を取得できません。`);
      return;
    }

    if (!accountInfo.account) {
      console.log(`ユーザーID ${accountId} のプレイヤーが見つかりません。`);
      return;
    }

    console.log(`プレイヤー: ${accountInfo.account.nickname ?? "不明"}`);
    const mode = await selectGameMode();
    console.log(`\n${mode.label}の直近50戦を取得しています...`);

    const response = await session.lq.Lobby.fetchAccountInfoExtra(
      accountId,
      mode.playerCountType,
      mode.gameCategory,
    );
    const games = (response.recent_games ?? []).slice(0, 50);

    if (games.length === 0) {
      console.log("牌譜が見つかりませんでした。");
      return;
    }

    console.log(`\n取得件数: ${games.length}`);
    games.forEach((game, index) => printRecord(game, index, mode));
  } finally {
    session.close();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
