"use strict";
// Question 8: Valid Anagram 
// Determine whether two strings contain exactly the same characters with the same frequencies.
// Input: s = "listen", t = "silent"
// Expected output: true
function check_validity_anagram(f_s, s_s) {
    let isValid_p = false;
    if (f_s.length !== s_s.length) {
        return isValid_p;
    }
    const f_s_char_count = {};
    const s_s_char_count = {};
    for (let i = 0; i < f_s.length; i++) {
        f_s_char_count[f_s[i]] = (f_s_char_count[f_s[i]] ?? 0) + 1;
    }
    for (let i = 0; i < s_s.length; i++) {
        s_s_char_count[s_s[i]] = (s_s_char_count[s_s[i]] ?? 0) + 1;
    }
    for (const L in f_s_char_count) {
        if (f_s_char_count[L] === s_s_char_count[L]) {
            isValid_p = true;
        }
        else {
            isValid_p = false;
            break;
        }
    }
    for (const L in s_s_char_count) {
        if (s_s_char_count[L] === f_s_char_count[L]) {
            isValid_p = true;
        }
        else {
            isValid_p = false;
            break;
        }
    }
    return isValid_p;
}
console.log(check_validity_anagram("listen", "silent"));
