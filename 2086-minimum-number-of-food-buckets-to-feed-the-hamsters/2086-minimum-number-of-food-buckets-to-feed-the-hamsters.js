/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    const n = hamsters.length;
    let buckets = 0;

    for (let i = 0; i < n; ++i) {
        if (hamsters[i] !== 'H') continue;

        if (i + 1 < n && hamsters[i + 1] === '.') {
            ++buckets;
            i += 2; // Bucket at i + 1 also feeds any hamster at i + 2
        } else if (i > 0 && hamsters[i - 1] === '.') {
            ++buckets;
        } else {
            return -1;
        }
    }

    return buckets;
};