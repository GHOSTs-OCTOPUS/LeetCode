/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (stack.length > 0) {
            const diff = Math.abs(stack[stack.length - 1].charCodeAt(0) - c.charCodeAt(0));
            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        stack.push(c);
    }
    return stack.join("");
};