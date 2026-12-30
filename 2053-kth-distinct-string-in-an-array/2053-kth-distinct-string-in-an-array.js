/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const counter = new Map();
    for (const v of arr) {
        counter.set(v, (counter.get(v) || 0) + 1);
    }
    for (const v of arr) {
        if (counter.get(v) === 1) {
            --k;
            if (k === 0) {
                return v;
            }
        }
    }
    return "";
};