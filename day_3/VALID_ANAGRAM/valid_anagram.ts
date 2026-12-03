// Question 8: Valid Anagram 
// Determine whether two strings contain exactly the same characters with the same frequencies.

// Input: s = "listen", t = "silent"
// Expected output: true

function check_validity_anagram(f_s: string, s_s: string): boolean{

    let isValid_a: boolean = false;

    if(f_s.length !== s_s.length){

        return isValid_a;

    }

    if(f_s === "" && s_s === ""){

        isValid_a = true;

        return isValid_a;

    }

    const char_count: Record<string, number> = {}

    for(let i: number = 0; i < f_s.length; i++){

        char_count[f_s[i]!] = (char_count[f_s[i]!] ?? 0) + 1;

    }

    for(let i: number = 0; i < s_s.length; i++){

        if(isNaN(char_count[s_s[i]]) || char_count[s_s[i]] === 0){

            return isValid_a;

        }

        char_count[s_s[i]]--;

    }

    return isValid_a;

}

console.log(check_validity_anagram("listen", "silent"));