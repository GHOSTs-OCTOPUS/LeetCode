/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    const last = new Array(26).fill(-1);
    let curr = 0, ans = 0;

    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        curr += i - last[c];
        ans += curr;
        last[c] = i;
    }
    return ans;
};