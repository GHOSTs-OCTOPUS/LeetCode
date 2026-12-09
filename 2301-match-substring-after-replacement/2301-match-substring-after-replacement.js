/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    const place = {};  // place[c]: where c stands in sub, as bits
    [...sub].forEach((c, j) => place[c] = (place[c] ?? 0n) | 1n << BigInt(j));
    const fits = {...place};  // fits[ch]: the places of sub where ch is accepted
    for (const [old, to] of mappings)
        fits[to] = (fits[to] ?? 0n) | (place[old] ?? 0n);

    let state = 0n;
    const last = 1n << BigInt(sub.length - 1);
    for (const ch of s) {
        state = (state << 1n | 1n) & (fits[ch] ?? 0n);  // bit j: the last j + 1 characters of s fit the first j + 1 of sub
        if (state & last)
            return true;
    }
    return false;
};