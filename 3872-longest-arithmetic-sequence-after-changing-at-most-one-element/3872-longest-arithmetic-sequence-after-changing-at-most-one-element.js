/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;
    const left = new Array(n).fill(2);
    const right = new Array(n).fill(2);
    left[0] = 1;
    right[n - 1] = 1;

    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2])
            left[i] = left[i - 1] + 1;
    }
    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1])
            right[i] = right[i + 1] + 1;
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (i > 0) ans = Math.max(ans, left[i - 1] + 1);
        if (i < n - 1) ans = Math.max(ans, right[i + 1] + 1);
        if (i === 0 || i === n - 1) continue;

        const gap = nums[i + 1] - nums[i - 1];
        if (gap % 2 !== 0) continue;

        const d = gap / 2;
        let len = 3;
        if (i > 1 && nums[i - 1] - nums[i - 2] === d) len += left[i - 1] - 1;
        if (i < n - 2 && nums[i + 2] - nums[i + 1] === d) len += right[i + 1] - 1;
        ans = Math.max(ans, len);
    }
    return ans;
};