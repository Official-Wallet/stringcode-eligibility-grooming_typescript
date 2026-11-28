// Question 4: Reverse the Words in a String 🟡

// Reverse the order of words in a sentence without reversing the individual characters 
// of each word. Remove unnecessary spaces.
// Input: "  I love learning C#  "
// Expected output: "C# learning love I"

function reverse_string(strng: string){

    let word: string = "";

    let whitespace: string = "";

    let newString: string = "";

    const str = strng.trim();

    for(let i: number = (str.length - 1); i >= 0; i--){

        if(str[i] !== " " && typeof(str[i]) === "string"){

            whitespace = "";

            word+= str[i];

        } else if(str[i] === " "){

            if(whitespace === " "){

                continue;

            } else {

                for(let j: number = (word.length - 1); j >= 0; j--){

                    newString+= word[j];

                }

                newString += " ";

                word = "";

                whitespace = " ";
                
            }

        }

    }

    //This is for the last word in the string, Because I noticed it didn't add the last word, because
    //my agorithm only adds the word to "newString" when it encounters a whitespace

    for(let i: number = (word.length - 1); i >= 0; i--){

        newString += word[i];

    }

    return newString;

}

console.log(reverse_string("  I love learning C#  "));