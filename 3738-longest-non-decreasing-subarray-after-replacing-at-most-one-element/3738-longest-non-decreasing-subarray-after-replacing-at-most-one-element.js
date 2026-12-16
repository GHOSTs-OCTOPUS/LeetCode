/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    let ans = 1, prevKeep = 0, keep = 1, changed = 1;

    for (let i = 1; i < nums.length; i++) {
        const ordered = nums[i] >= nums[i - 1];
        let nextChanged = ordered ? changed + 1 : 2;

        if (i >= 2 && nums[i] >= nums[i - 2]) {
            nextChanged = Math.max(nextChanged, prevKeep + 2);
        }

        ans = Math.max(ans, keep + 1, nextChanged);
        prevKeep = keep;
        keep = ordered ? keep + 1 : 1;
        changed = nextChanged;
    }

    return ans;
};