/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    const limit = Math.floor((s.length + 1) / 2);
    for (let i = 0; i < limit; ++i) {
        if (s[i] === s[s.length - 1 - i]) {
            return i;
        }
    }
    return -1;
};