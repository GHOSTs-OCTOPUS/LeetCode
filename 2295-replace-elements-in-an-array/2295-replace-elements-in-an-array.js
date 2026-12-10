/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const pos = new Int32Array(1000001);
    for (let i = 0; i < nums.length; i++) {
        pos[nums[i]] = i;
    }
    for (const [oldVal, newVal] of operations) {
        const i = pos[oldVal];
        nums[i] = newVal;
        pos[newVal] = i;
    }
    return nums;
};