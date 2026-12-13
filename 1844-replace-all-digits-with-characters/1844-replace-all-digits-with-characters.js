/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    const a = [...s];
    for (let i = 1; i < a.length; i += 2) {
        a[i] = String.fromCharCode(a[i - 1].charCodeAt(0) + Number(a[i]));
    }
    return a.join('');
};