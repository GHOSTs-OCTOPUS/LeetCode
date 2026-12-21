/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function(s1, s2) {
    const m = s1.length;
    const n = s2.length;
    const memo = new Set();

    function dfs(i, j, diff) {
        if (i === m && j === n) {
            return diff === 0;
        }

        const key = `${i},${j},${diff}`;

        if (memo.has(key)) {
            return false;
        }

        if (i < m && /\d/.test(s1[i])) {
            let num = 0;

            for (let k = i; k < Math.min(i + 3, m); k++) {
                if (!/\d/.test(s1[k])) break;

                num = num * 10 + Number(s1[k]);

                if (dfs(k + 1, j, diff + num)) {
                    return true;
                }
            }
        }

        if (j < n && /\d/.test(s2[j])) {
            let num = 0;

            for (let k = j; k < Math.min(j + 3, n); k++) {
                if (!/\d/.test(s2[k])) break;

                num = num * 10 + Number(s2[k]);

                if (dfs(i, k + 1, diff - num)) {
                    return true;
                }
            }
        }

        if (diff > 0 && j < n && /[a-z]/.test(s2[j])) {
            if (dfs(i, j + 1, diff - 1)) {
                return true;
            }
        }

        if (diff < 0 && i < m && /[a-z]/.test(s1[i])) {
            if (dfs(i + 1, j, diff + 1)) {
                return true;
            }
        }

        if (diff === 0 && i < m && j < n) {
            if (
                /[a-z]/.test(s1[i]) &&
                /[a-z]/.test(s2[j]) &&
                s1[i] === s2[j]
            ) {
                if (dfs(i + 1, j + 1, 0)) {
                    return true;
                }
            }
        }

        memo.add(key);
        return false;
    }

    return dfs(0, 0, 0);
};