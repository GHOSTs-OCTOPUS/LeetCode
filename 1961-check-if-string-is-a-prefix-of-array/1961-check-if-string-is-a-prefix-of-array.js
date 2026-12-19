/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    const n = s.length, m = words.length;
    let i = 0, j = 0;

    while (i < n && j < m) {
        for (let k = 0; k < words[j].length; k++) {
            if (i >= n || s[i] !== words[j][k]) return false;
            i++;
        }
        j++;
    }
    return i === n;
};