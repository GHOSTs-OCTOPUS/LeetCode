/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function (s, k) {
    const freq = new Array(26).fill(0);
    let distinct = 0;
    for (let i = 0; i < s.length; i++) {
        if (freq[s.charCodeAt(i) - 97]++ === 0) distinct++;
    }
    let remove = distinct - k;
    if (remove <= 0) return 0;

    const cnt = new Array(17).fill(0);
    for (const f of freq) if (f > 0) cnt[f]++;

    let ans = 0;
    for (let f = 1; remove > 0; f++) {
        const take = Math.min(cnt[f], remove);
        ans += take * f;
        remove -= take;
    }
    return ans;
};