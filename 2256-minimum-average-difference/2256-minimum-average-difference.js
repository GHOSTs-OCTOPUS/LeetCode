var minimumAverageDifference = function(nums) {
    const n = nums.length, total = nums.reduce((a, b) => a + b, 0);
    let left = 0, best = Infinity, ans = 0;
    for (let i = 0; i < n; i++) {
        left += nums[i];
        const diff = Math.abs(Math.floor(left / (i + 1)) - Math.floor((total - left) / Math.max(n - i - 1, 1)));  // nothing on the right: 0 / 1 = 0
        if (diff < best)
            [best, ans] = [diff, i];
    }
    return ans;
};