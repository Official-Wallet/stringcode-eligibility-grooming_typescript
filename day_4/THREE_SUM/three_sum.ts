// Question 12: Three Sum 

// Find all unique triplets in an integer array whose sum equals zero. The order of triplets does not matter.
// - Input: [-1, 0, 1, 2, -1, -4]
// - Expected output: [[-1, -1, 2], [-1, 0, 1]]

function unique_triplets(arr: number[]){

    const R_A: number[][] = [];

    for(let outr: number = 0; outr < arr.length; outr++){

        for(let mid: number = 0; mid < arr.length; mid++){

            if(mid === outr){

                continue;

            }

            for(let inr: number = 0; inr < arr.length; inr++){

                if(inr === mid){

                    continue;

                }

                if((arr[outr] + arr[mid] + arr[inr]) === 0){

                    const U_T: number[] = [];

                    U_T.push(arr[outr]);

                    U_T.push(arr[mid]);

                    U_T.push(arr[inr]);

                    const is_added_A: boolean = R_A.some((e) => {

                        if(
                            e.includes(U_T[0]) &&
                            e.includes(U_T[1]) &&
                            e.includes(U_T[2])
                        ){

                            return true;

                        } else{

                            return false;

                        }

                    });

                    if(is_added_A){

                        continue;

                    } else {

                        R_A.push(U_T);

                    }

                }

            }

        }

    }

    return R_A;

}

console.log(unique_triplets([-1, 0, 1, 2, -1, -4]));