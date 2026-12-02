import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import "dotenv/config";
import {
  decodeGameRecordData,
  gameMetaMode,
  MahjongSoulSession,
} from "../src/index.js";

const token = process.env.MAHJONG_SOUL_TOKEN;
const uid = process.env.MAHJONG_SOUL_OAUTH_UID;
const clientVersion = process.env.MAHJONG_SOUL_CLIENT_VERSION;
const outputDirectory = path.resolve("temp", "records");

function safeFileName(uuid: string): string {
  return uuid.replace(/[^A-Za-z0-9_-]/g, "_");
}

function normalizeMatchUUID(value: string): string {
  const input = value.trim();
  const paipu = input.match(/[?&]paipu=([^&#\s]+)/i)?.[1];
  const uuid = paipu ? decodeURIComponent(paipu) : input;

  return uuid.replace(/_a\d+$/i, "");
}

function formatGameRule(record: Awaited<ReturnType<MahjongSoulSession["lq"]["Lobby"]["fetchGameRecord"]>>): string {
  const config = record.head?.config;
  const modeId = config?.meta?.mode_id ?? config?.mode?.mode;
  const mode = gameMetaMode(modeId ?? -1);
  const playerLabel = mode.players
    ? mode.players === 4
      ? "ヨンマ"
      : mode.players === 3
        ? "サンマ"
        : `${mode.players}人麻雀`
    : "";

  return playerLabel ? `${playerLabel}・${mode.text}` : mode.text;
}

function printGameSummary(
  record: Awaited<ReturnType<MahjongSoulSession["lq"]["Lobby"]["fetchGameRecord"]>>,
) {
  const accounts = record.head?.accounts ?? [];
  const results = record.head?.result?.players ?? [];
  const resultBySeat = new Map(results.map((result) => [result.seat, result]));

  console.log(`ゲームルール: ${formatGameRule(record)}`);
  console.log("プレイヤー:");

  for (const account of accounts.sort(
    (a, b) => (a.seat ?? 0) - (b.seat ?? 0),
  )) {
    const result = resultBySeat.get(account.seat);
    console.log(
      `  ${account.nickname ?? "名前不明"} (${account.account_id ?? "不明"}): ` +
        `${result?.part_point_1 ?? "点数不明"}点`,
    );
  }
}

async function main() {
  if (!token || !uid || !clientVersion) {
    throw new Error(
      ".env に MAHJONG_SOUL_TOKEN、MAHJONG_SOUL_OAUTH_UID、MAHJONG_SOUL_CLIENT_VERSION を設定してください。",
    );
  }

  const input = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const inputUUID = (
    await input.question("牌譜UUIDを入力してください: ")
  ).trim();
  input.close();

  if (!inputUUID) {
    throw new Error("牌譜UUIDが空です。");
  }

  const uuid = normalizeMatchUUID(inputUUID);

  if (uuid !== inputUUID) {
    console.log(`入力から牌譜UUIDを抽出しました: ${uuid}`);
  }

  const session = new MahjongSoulSession({ token, uid, clientVersion });

  try {
    await session.start();
    const record = await session.lq.Lobby.fetchGameRecord(uuid);
    await session.lq.Lobby.readGameRecord(uuid);

    if (!record.data?.length) {
      throw new Error("牌譜データがレスポンスに含まれていません。");
    }

    const decoded = decodeGameRecordData(session.client, record.data);
    const fileName = safeFileName(uuid);
    const { data: _rawData, ...metadata } = record;
    const fullRecord = {
      ...metadata,
      data: decoded,
    };

    await mkdir(outputDirectory, { recursive: true });
    const jsonPath = path.join(outputDirectory, `${fileName}.json`);
    await writeFile(jsonPath, `${JSON.stringify(fullRecord, null, 4)}\n`);

    console.log(`牌譜JSONを保存しました: ${jsonPath}`);
    printGameSummary(record);
  } finally {
    session.close();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
