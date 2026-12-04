export interface GameMetaMode {
    id: number;
    type?: string;
    room?: string;
    players?: number;
    length?: string;
}

export const TITLE_NAMES: Record<number, string> = {
    0: "称号なし",
    600002: "初心者の証",
    600003: "新人雀士",
    600004: "最初の一歩",
    600005: "東風の戦士",
    600006: "半荘の戦士",
    600007: "三麻の戦士",
    600008: "対局者",
    600009: "熟練の対局者",
    600010: "百戦錬磨",
    600011: "勝負師",
    600012: "歴戦の勝負師",
    600013: "伝説の勝負師",
    600014: "雀士の誇り",
    600015: "キャットフード配達人",
    600016: "最初の頂点",
    600017: "公式プレイヤー",
    600026: "公式プレイヤーG",
    600028: "1st Season 参加者",
    600029: "インターハイ覇者",
    600031: "伝説の一日",
    600032: "連勝の達人",
    600033: "輝く星",
    600034: "天衣無縫",
    600035: "百戦錬磨",
    600036: "雀聖降臨",
    600037: "一騎当千",
    600038: "超絶技巧",
    600039: "栄光の証",
    600040: "雀卓の王者",
    600041: "最強無双",
    600044: "花より団子",
    600045: "一騎打ち",
    600048: "伝説のコンビ",
    600049: "伝説の迷コンビ",
    600051: "右に出る者なし",
    600053: "雀聖降臨・其之二",
    600054: "天下一品",
    600055: "魂のスコアラー",
};

export const GAME_META_MODES: Record<
    number,
    Omit<GameMetaMode, "id" | "text"> | null
> = {
    1: null,
    2: { type: "段位戦", room: "銅の間", players: 4, length: "東風戦" },
    3: { type: "段位戦", room: "銅の間", players: 4, length: "半荘戦" },
    5: { type: "段位戦", room: "銀の間", players: 4, length: "東風戦" },
    6: { type: "段位戦", room: "銀の間", players: 4, length: "半荘戦" },
    8: { type: "段位戦", room: "金の間", players: 4, length: "東風戦" },
    9: { type: "段位戦", room: "金の間", players: 4, length: "半荘戦" },
    11: { type: "段位戦", room: "玉の間", players: 4, length: "東風戦" },
    12: { type: "段位戦", room: "玉の間", players: 4, length: "半荘戦" },
    13: { type: "大会戦", room: "大会の間", players: 4, length: "東風戦" },
    14: { type: "大会戦", room: "大会の間", players: 4, length: "半荘戦" },
    15: { type: "段位戦", room: "王座の間", players: 4, length: "東風戦" },
    16: { type: "段位戦", room: "王座の間", players: 4, length: "半荘戦" },
    17: { type: "段位戦", room: "銅の間", players: 3, length: "東風戦" },
    18: { type: "段位戦", room: "銅の間", players: 3, length: "半荘戦" },
    19: { type: "段位戦", room: "銀の間", players: 3, length: "東風戦" },
    20: { type: "段位戦", room: "銀の間", players: 3, length: "半荘戦" },
    21: { type: "段位戦", room: "金の間", players: 3, length: "東風戦" },
    22: { type: "段位戦", room: "金の間", players: 3, length: "半荘戦" },
    23: { type: "段位戦", room: "玉の間", players: 3, length: "東風戦" },
    24: { type: "段位戦", room: "玉の間", players: 3, length: "半荘戦" },
    25: { type: "段位戦", room: "王座の間", players: 3, length: "東風戦" },
    26: { type: "段位戦", room: "王座の間", players: 3, length: "半荘戦" },
    29: { type: "大会戦", room: "交流の間", players: 4, length: "東風戦" },
    30: { type: "大会戦", room: "交流の間", players: 4, length: "半荘戦" },
    31: { type: "大会戦", room: "交流の間", players: 3, length: "東風戦" },
    32: { type: "大会戦", room: "交流の間", players: 3, length: "半荘戦" },
};

const RANK_BASE_NAMES = ["", "初心", "雀士", "雀傑", "雀豪", "雀聖"];

const RANK_POINT_LIMITS: Record<number, number[]> = {
    1: [20, 80, 200],
    2: [600, 800, 1000],
    3: [1200, 1400, 2000],
    4: [2800, 3200, 3600],
    5: [4000, 6000, 9000],
};

const RANK_POINT_STARTS: Record<number, number[]> = {
    1: [0, 0, 0],
    2: [300, 400, 500],
    3: [600, 700, 1000],
    4: [1400, 1600, 1800],
    5: [2000, 3000, 4500],
};

export interface RankProgressInfo {
    id: number;
    category: number;
    categoryName?: string;
    tier: number;
    step: number;
    rankName?: string;
    rankStep?: number;
    initialPoint: number | null;
    promotionPoint: number | null;
    pointUnit: "段位pt" | "魂珠";
    maxPoint: number | null;
}

export function titleName(id: number): string {
    return TITLE_NAMES[id] ?? `未知の称号 (${id})`;
}

export function gameMetaMode(id: number): GameMetaMode {
    const mode = GAME_META_MODES[id];

    if (mode === null) {
        return { id };
    }

    if (!mode) {
        return { id };
    }

    return {
        id,
        ...mode,
    };
}

export function gameModeType(id: number): string | undefined {
    return gameMetaMode(id).type;
}

export function gameModeRoom(id: number): string | undefined {
    return gameMetaMode(id).room;
}

export function gameModePlayers(id: number): number | undefined {
    return gameMetaMode(id).players;
}

export function gameModeLength(id: number): string | undefined {
    return gameMetaMode(id).length;
}

export function rankName(id: number): string {
    const value = Number(id);
    const category = Math.floor(value / 10000);
    const tier = Math.floor((value % 10000) / 100);
    const step = value % 100;
    if ((category === 1 || category === 2) && tier >= 1 && tier <= 5) {
        return RANK_BASE_NAMES[tier];
    }

    if ((category === 1 || category === 2) && tier === 6 && step === 1) {
        return "魂天";
    }

    if ((category === 1 || category === 2) && tier === 7) {
        return "魂天";
    }

    return "未知の段位";
}

export function rankCategoryName(id: number): string | undefined {
    const category = Math.floor(Number(id) / 10000);
    return category === 1 ? "四麻" : category === 2 ? "三麻" : undefined;
}

export function rankStep(id: number): number | undefined {
    const value = Number(id);
    const tier = Math.floor((value % 10000) / 100);
    const step = value % 100;

    if (tier >= 1 && tier <= 5 && step >= 1 && step <= 3) {
        return step;
    }

    if (tier === 6 && step === 1) {
        return 1;
    }

    if (tier === 7 && step >= 1) {
        return step;
    }

    return undefined;
}

/** Return the rank's initial and promotion points. */
export function rankInfo(id: number): RankProgressInfo {
    const value = Number(id);
    const category = Math.floor(value / 10000);
    const tier = Math.floor((value % 10000) / 100);
    const step = value % 100;
    const categoryName = rankCategoryName(value);
    const rankLabel = rankName(value);
    const rankLevel = rankStep(value);

    if (tier >= 1 && tier <= 5 && step >= 1 && step <= 3) {
        const limits = RANK_POINT_LIMITS[tier];
        const initialPoint = RANK_POINT_STARTS[tier]?.[step - 1] ?? null;

        return {
            id: value,
            category,
            categoryName,
            tier,
            step,
            rankName: rankLabel,
            rankStep: rankLevel,
            initialPoint,
            promotionPoint: limits?.[step - 1] ?? null,
            pointUnit: "段位pt",
            maxPoint: limits?.[step - 1] ?? null,
        };
    }

    // 魂天の段位値は通常の段位ptを100で割った魂珠で管理される。
    // 現在のprotoでは魂天Lv1がtier 6/step 1、以降がtier 7/stepで表現される。
    const soulLevel = tier === 6 && step === 1
        ? 1
        : tier === 7 && step >= 1
          ? step
          : null;

    if (soulLevel !== null) {
        return {
            id: value,
            category,
            categoryName,
            tier,
            step,
            rankName: rankLabel,
            rankStep: rankLevel,
            initialPoint: soulLevel === 1 ? 0 : null,
            promotionPoint: soulLevel < 20 ? 20 : null,
            pointUnit: "魂珠",
            maxPoint: soulLevel < 20 ? 20 : null,
        };
    }

    return {
        id: value,
        category,
        categoryName,
        tier,
        step,
        rankName: rankLabel,
        rankStep: rankLevel,
        initialPoint: null,
        promotionPoint: null,
        pointUnit: "段位pt",
        maxPoint: null,
    };
}

/** Convert regular rank points to the soul-point display value. */
export function rankPointToSoulPoint(point: number): number {
    return point / 100;
}

/** Format a rank value for display, including one decimal for 魂珠. */
export function formatRankPoint(
    point: number,
    unit: "段位pt" | "魂珠",
): string {
    return unit === "魂珠" ? (point / 100).toFixed(1) : String(point);
}
