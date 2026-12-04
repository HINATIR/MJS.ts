import type { MajsoulWssClient } from "../client.js";
import type {
  GameAction,
  GameDetailRecords,
  ResGameRecord,
  Wrapper,
} from "../types.js";

export interface DecodedGameRecordEvent {
  index: number;
  name: string | null;
  data: unknown;
}

export interface DecodedGameRecordData {
  name: string | null;
  data: DecodedGameDetailRecords;
  records: DecodedGameRecordEvent[];
  actions: DecodedGameAction[];
}

export interface DecodedGameDetailRecords
  extends Omit<GameDetailRecords, "actions"> {
  actions: DecodedGameAction[];
}

export type DecodedResGameRecord = Omit<ResGameRecord, "data"> & {
  data?: DecodedGameRecordData;
};

export interface DecodedGameAction extends Omit<GameAction, "result"> {
  result_name: string | null;
  result: unknown;
}

export interface JsCompatibleGameRecordEvent {
  name: string | null;
  data: unknown;
}

export interface JsCompatibleGameAction extends Omit<GameAction, "result"> {
  result: JsCompatibleGameRecordEvent | null;
}

export interface JsCompatibleGameDetailRecords
  extends Omit<GameDetailRecords, "records" | "actions"> {
  records: JsCompatibleGameRecordEvent[];
  actions: JsCompatibleGameAction[];
}

export interface JsCompatibleGameRecordData {
  name: string | null;
  data: JsCompatibleGameDetailRecords;
}

function decodeAction(
  client: MajsoulWssClient,
  action: GameAction,
): DecodedGameAction {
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
): JsCompatibleGameRecordData {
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
    let decodedResult: JsCompatibleGameRecordEvent | null = null;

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
  } as JsCompatibleGameDetailRecords;

  return {
    name: wrapper.name ?? null,
    data: decodedDetails,
  };
}
