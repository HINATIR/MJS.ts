const OFFSET = 10_000_000n,
    XOR_CODE = 6_139_246n,
    ALPHABET = 67_108_863n,
    EXCEEDED = ALPHABET + 1n;
const OFFSET_2 = [1_117_113n, 1_358_437n],
    XOR_CODE_2 = 86_216_345n;
const id = (value: string | number | bigint, name: string) => {
    const n =
        typeof value === "bigint"
            ? value
            : typeof value === "number" && Number.isSafeInteger(value)
              ? BigInt(value)
              : typeof value === "string" && /^\d+$/.test(value)
                ? BigInt(value)
                : null;
    if (n === null)
        throw new TypeError(
            `${name} must be an integer, bigint, or digit string`,
        );
    return n;
};
const safe = (n: bigint, name: string) => {
    if (n > BigInt(Number.MAX_SAFE_INTEGER))
        throw new RangeError(`${name} is too large`);
    return Number(n);
};
export function accountIdToFriendCode(v: string | number | bigint) {
    const data = id(v, "accountId") ^ XOR_CODE;
    let t = data & ALPHABET;
    t = ((t & 524287n) << 7n) | (t >> 19n);
    return safe(t + (data & EXCEEDED) + OFFSET, "friendCode");
}
export function friendCodeToAccountId(v: string | number | bigint) {
    const data = id(v, "friendCode") - OFFSET;
    let t = data & ALPHABET;
    t = ((t & 127n) << 19n) | (t >> 7n);
    return safe(((data & EXCEEDED) + t) ^ XOR_CODE, "accountId");
}
export const userIdToFriendCode = accountIdToFriendCode,
    friendCodeToUserId = friendCodeToAccountId;
export function accountIdToMatchId(v: string | number | bigint) {
    const n = id(v, "accountId");
    return safe(((7n * n + OFFSET_2[0]) ^ XOR_CODE_2) + OFFSET_2[1], "matchId");
}
export function matchIdToAccountId(v: string | number | bigint) {
    const n = id(v, "matchId");
    return safe(
        (((n - OFFSET_2[1]) ^ XOR_CODE_2) - OFFSET_2[0]) / 7n,
        "accountId",
    );
}
export const matchIdToFriendCode = (v: string | number | bigint) =>
    accountIdToFriendCode(matchIdToAccountId(v));
export const friendCodeToMatchId = (v: string | number | bigint) =>
    accountIdToMatchId(friendCodeToAccountId(v));
