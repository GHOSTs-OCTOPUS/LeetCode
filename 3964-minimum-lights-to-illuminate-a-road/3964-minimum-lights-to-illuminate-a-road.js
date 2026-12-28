/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    let reach = -1;

    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            reach = Math.max(reach, i + lights[i]);
        } else if (i <= reach) {
            lights[i] = -1;
        }
    }

    let left = n, gap = 0, ans = 0;

    for (let i = n - 1; i >= 0; i--) {
        if (lights[i] > 0) {
            left = Math.min(left, i - lights[i]);
        }

        if (lights[i] === 0 && i < left) {
            gap++;
        } else {
            ans += Math.floor((gap + 2) / 3);
            gap = 0;
        }
    }

    return ans + Math.floor((gap + 2) / 3);
};