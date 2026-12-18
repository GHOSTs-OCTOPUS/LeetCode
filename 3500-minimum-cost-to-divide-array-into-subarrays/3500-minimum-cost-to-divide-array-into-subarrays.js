/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    const N = new Array(n + 1).fill(0), S = new Array(n + 1).fill(0), dp = new Array(n + 1).fill(Infinity);
    for (let i = 0; i < n; i++) {
        N[i + 1] = N[i] + nums[i];  // N[i] = sum(nums[:i])
    }
    for (let i = n - 1; i >= 0; i--) {
        S[i] = S[i + 1] + cost[i];  // S[i] = sum(cost[i:])
    }

    dp[0] = 0;
    for (let j = 1; j <= n; j++) {
        for (let i = 0; i < j; i++) {
            dp[j] = Math.min(dp[j], dp[i] + (N[j] - N[i] + k) * S[i]);
        }
    }

    return dp[n];
};