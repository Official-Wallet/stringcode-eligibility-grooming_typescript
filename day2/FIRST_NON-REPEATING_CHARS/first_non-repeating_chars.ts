// Question 6: First Non-Repeating Character 🟢
// Return the index of the first character that occurs exactly once in a string. Return -1 if none exists.
// Input: "swiss"
// Expected output: 1
// Explanation: w is the first non-repeating character

function first_non_repeating_char(strng: string){

    let str: string = strng.trim();

    const chars: Record<string, number> = {};

    for(let i: number = 0; i < str.length; i++){

        chars[str[i]] = (chars[str[i]] ?? 0) + 1;

    }

    for(const key in chars){

        if(chars[key] === 1){

            return `1 \n${key} is the first non-repeating character
            `;

        }

    }

    return "-1";

}

console.log(first_non_repeating_char("swiss"));