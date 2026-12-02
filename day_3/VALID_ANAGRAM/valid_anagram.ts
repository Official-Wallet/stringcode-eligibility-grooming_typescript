// Question 8: Valid Anagram 
// Determine whether two strings contain exactly the same characters with the same frequencies.

// Input: s = "listen", t = "silent"
// Expected output: true

function check_validity_anagram(f_s: string, s_s: string): boolean{

    let isValid_p: boolean = false;

    if(f_s.length !== s_s.length){

        return isValid_p;

    }

    const f_s_char_count: Record<string, number> = {}

    const s_s_char_count: Record<string, number> = {}

    for(let i: number = 0; i < f_s.length; i++){

        f_s_char_count[f_s[i]!] = (f_s_char_count[f_s[i]!] ?? 0) + 1;

    }

    for(let i: number = 0; i < s_s.length; i++){

        s_s_char_count[s_s[i]!] = (s_s_char_count[s_s[i]!] ?? 0) + 1;

    }

    for(const L in f_s_char_count){

        if(f_s_char_count[L] === s_s_char_count[L]){

            isValid_p = true;

        } else {

            isValid_p = false;

            break;

        }

    }

    return isValid_p;

}

console.log(check_validity_anagram("listen", "silent"));