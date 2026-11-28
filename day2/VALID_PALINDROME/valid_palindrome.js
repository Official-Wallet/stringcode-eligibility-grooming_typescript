"use strict";
// Question 5: Valid Palindrome 🟢
// Determine whether a string reads the same forward and backward, ignoring spaces, punctuation and letter casing.
// Input: "A man, a plan, a canal: Panama"
// Expected output: true
function palindrome(strng) {
    let p_m = ".,;:!?'\"\`()[]{}<>/\\|-–—_=+*&%$#@^~…•·‚„“”‘’«»‹›¡¿‽‡†§¶©®™°¢£€¥₹₦";
    let str = strng.trim();
    let p_s = "";
    let c_s = "";
    for (let i = 0; i < str.length; i++) {
        if (p_m.includes(str[i]) || str[i] == " ") {
            continue;
        }
        else {
            p_s += str[i];
        }
    }
    let p_s__c = p_s.toLocaleLowerCase();
    for (let i = (p_s__c.length - 1); i >= 0; i--) {
        c_s += p_s__c[i];
    }
    // console.log(p_s);
    // console.log();
    // console.log(c_s);
    return p_s__c === c_s;
}
console.log(palindrome("A man, a plan, a canal: Panama"));
