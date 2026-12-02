export interface GameMetaMode {
    id: number;
    type?: string;
    room?: string;
    players?: number;
    length?: string;
    text: string;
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
const KANJI_NUMBERS = ["", "一", "二", "三"];

export function titleName(id: number): string {
    return TITLE_NAMES[id] ?? `未知の称号 (${id})`;
}

export function gameMetaMode(id: number): GameMetaMode {
    const mode = GAME_META_MODES[id];

    if (mode === null) {
        return { id, text: "N/A" };
    }

    if (!mode) {
        return { id, text: `未知のゲームモード (${id})` };
    }

    return {
        id,
        ...mode,
        text: `${mode.type} ${mode.room} ${mode.players}人 ${mode.length}`,
    };
}

export function rankName(id: number): string {
    const value = Number(id);
    const category = Math.floor(value / 10000);
    const tier = Math.floor((value % 10000) / 100);
    const step = value % 100;
    const prefix = category === 1 ? "四麻" : category === 2 ? "三麻" : "";

    if ((category === 1 || category === 2) && tier >= 1 && tier <= 5) {
        return `${prefix}${RANK_BASE_NAMES[tier]}${KANJI_NUMBERS[step] ?? step}`;
    }

    if ((category === 1 || category === 2) && tier === 6 && step === 1) {
        return `${prefix}魂天`;
    }

    if ((category === 1 || category === 2) && tier === 7) {
        return `${prefix}魂天${String(step).padStart(2, "0")}`;
    }

    return `未知の段位 (${id})`;
}
