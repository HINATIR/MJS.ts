import type { MajsoulWssClient } from "../client.js";
import type {
  GameAction,
  GameDetailRecords,
  ResGameRecord,
  Wrapper,
} from "../types.js";

/**
 * Resolve a Mahjong Soul paipu URL or identifier to the actual match UUID.
 *
 * Shared anonymous URLs use the form:
 *   <encoded-match-id>_a<account-id>_2
 */
export function resolveMatchUUID(value: string): string {
  const input = value.trim();
  if (!input) {
    throw new Error("牌譜URLまたは牌譜UUIDが空です。");
  }

  const paipu = input.match(/[?&]paipu=([^&#\s]+)/i)?.[1];
  const identifier = paipu ? decodeURIComponent(paipu) : input;
  const parts = identifier.split("_");

  let matchUUID = parts[0];

  if (parts.length >= 3 && parts[2] === "2") {
    matchUUID = decodeAnonymousMatchUUID(matchUUID);
  }

  if (!matchUUID) {
    throw new Error("牌譜UUIDを取得できませんでした。");
  }

  return matchUUID;
}

function decodeAnonymousMatchUUID(value: string): string {
  const zero = "0".charCodeAt(0);
  const alpha = "a".charCodeAt(0);

  let result = "";
  for (let index = 0; index < value.length; index += 1) {
    const character = value.charCodeAt(index);
    let digit: number;

    if (character >= zero && character < zero + 10) {
      digit = character - zero;
    } else if (character >= alpha && character < alpha + 26) {
      digit = character - alpha + 10;
    } else {
      result += value[index];
      continue;
    }

    digit = (digit + 55 - index) % 36;
    result += digit < 10
      ? String.fromCharCode(digit + zero)
      : String.fromCharCode(digit + alpha - 10);
  }

  return result;
}

interface LegacyDecodedGameRecordEvent {
  index: number;
  name: string | null;
  data: unknown;
}

interface LegacyDecodedGameRecordData {
  name: string | null;
  data: DecodedGameDetailRecords;
  records: LegacyDecodedGameRecordEvent[];
  actions: LegacyDecodedGameAction[];
}

interface LegacyDecodedGameDetailRecords
  extends Omit<GameDetailRecords, "actions"> {
  actions: LegacyDecodedGameAction[];
}

export type LegacyDecodedResGameRecord = Omit<ResGameRecord, "data"> & {
  data?: LegacyDecodedGameRecordData;
};

interface LegacyDecodedGameAction extends Omit<GameAction, "result"> {
  result_name: string | null;
  result: unknown;
}

export interface DecodedRecordEvent {
  name: string | null;
  data: unknown;
}

export interface DecodedGameAction extends Omit<GameAction, "result"> {
  result: DecodedRecordEvent | null;
}

export interface DecodedGameDetailRecords
  extends Omit<GameDetailRecords, "records" | "actions"> {
  records: DecodedRecordEvent[];
  actions: DecodedGameAction[];
}

export interface DecodedGameRecordData {
  name: string | null;
  data: DecodedGameDetailRecords;
}

function decodeAction(
  client: MajsoulWssClient,
  action: GameAction,
): LegacyDecodedGameAction {
  let resultName: string | null = null;
  let result: unknown = null;

  if (action.result?.length) {
    try {
      const wrapper = client.decodePayload<Wrapper>("Wrapper", action.result);
      resultName = wrapper?.name ?? null;

      if (wrapper?.data?.length && resultName) {
        result = client.decodePayload(resultName, wrapper.data);
      }
    } catch {
      // 未知のresult型はBufferとして保存しない。
    }
  }

  const { result: _rawResult, ...actionFields } = action;
  return {
    ...actionFields,
    result_name: resultName,
    result,
  };
}

/*
export function decodeGameRecordData(
  client: MajsoulWssClient,
  payload: Uint8Array,
): DecodedGameRecordData {
  const wrapper = client.decodePayload<Wrapper>("Wrapper", payload);

  if (!wrapper?.data?.length) {
    throw new Error("牌譜データの Wrapper が空です。");
  }

  const details = client.decodePayload<GameDetailRecords>(
    "GameDetailRecords",
    wrapper.data,
  );

  if (!details) {
    throw new Error("GameDetailRecords を復号できませんでした。");
  }

  const records = (details.records ?? []).map((record, index) => {
    const recordWrapper = client.decodePayload<Wrapper>("Wrapper", record);
    const name = recordWrapper?.name ?? null;
    let data: unknown = null;

    if (recordWrapper?.data?.length && name) {
      try {
        data = client.decodePayload(name, recordWrapper.data);
      } catch {
        data = null;
      }
    }

    return {
      index,
      name,
      data,
    };
  });

  const actions = (details.actions ?? []).map((action) =>
    decodeAction(client, action),
  );

  const {
    records: _rawRecords,
    bar: _rawBar,
    ...detailFields
  } = details;

  const decodedDetails: DecodedGameDetailRecords = {
    ...detailFields,
    actions,
  };

  return {
    name: wrapper.name ?? null,
    data: decodedDetails,
    records,
    actions,
  };
}
*/

export function decodeGameRecordData(
  client: MajsoulWssClient,
  payload: Uint8Array,
): DecodedGameRecordData {
  const wrapper = client.decodePayload<Wrapper>("Wrapper", payload);

  if (!wrapper?.data?.length) {
    throw new Error("ゲーム記録データの Wrapper が空です。");
  }

  const details = client.decodePayload<GameDetailRecords>(
    "GameDetailRecords",
    wrapper.data,
  );

  if (!details) {
    throw new Error("GameDetailRecords を復号できませんでした。");
  }

  const records = (details.records ?? []).map((record) => {
    const recordWrapper = client.decodePayload<Wrapper>("Wrapper", record);
    const name = recordWrapper?.name ?? null;
    let data: unknown = null;

    if (recordWrapper?.data?.length && name) {
      try {
        data = client.decodePayload(name, recordWrapper.data);
      } catch {
        data = null;
      }
    }

    return { name, data };
  });

  const actions = (details.actions ?? []).map((action) => {
    let decodedResult: DecodedRecordEvent | null = null;

    if (action.result?.length) {
      try {
        const resultWrapper = client.decodePayload<Wrapper>(
          "Wrapper",
          action.result,
        );
        const name = resultWrapper?.name ?? null;
        let data: unknown = null;

        if (resultWrapper?.data?.length && name) {
          data = client.decodePayload(name, resultWrapper.data);
        }

        decodedResult = { name, data };
      } catch {
        decodedResult = null;
      }
    }

    const { result: _rawResult, ...actionFields } = action;
    return {
      ...actionFields,
      result: decodedResult,
    };
  });

  const decodedDetails = {
    ...details,
    records,
    actions,
  } as DecodedGameDetailRecords;

  return {
    name: wrapper.name ?? null,
    data: decodedDetails,
  };
}
