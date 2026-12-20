function subArrayRanges(nums) {
    let ans = 0;
    for (let l = 0; l < nums.length; l++) {
        let lo = nums[l], hi = nums[l];
        for (let r = l + 1; r < nums.length; r++) {
            lo = Math.min(lo, nums[r]);
            hi = Math.max(hi, nums[r]);
            ans += hi - lo;
        }
    }
    return ans;
}