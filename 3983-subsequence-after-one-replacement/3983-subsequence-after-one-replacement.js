/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const m = s.length, n = t.length;
    let i0 = 0, i1 = 0, j = 0;
    while (i1 < m && j < n) {
        const c = t[j];
        if (s[i1] === c) {
            i1++;
        }
        // spend the replacement on s[i0]
        i1 = Math.max(i1, i0 + 1);
        if (s[i0] === c) {
            i0++;
        }
        j++;
    }
    return i1 === m;
};