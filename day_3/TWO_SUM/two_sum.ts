// Question 7: Two Sum 

// Given an integer array and a target value, return
// the indices of two distinct elements whose sum equals the target.
// Input: nums = [2, 7, 11, 15], target = 9
// Expected output: [0, 1]

function sum(arr: number[], target: number): number[] | string{

    const indcs_nmbs: number[] = [];

    let isFound = false;

    for(let f_n: number = 0; f_n < arr.length; f_n++){

        for(let s_n: number = (f_n + 1); s_n < arr.length; s_n++){

            if(s_n === f_n){

                continue;

            }

            if((arr[f_n] + arr[s_n]) === target){

                indcs_nmbs.push(f_n);

                indcs_nmbs.push(s_n);

                isFound = true;

                break;

            }

        }

        if(isFound){

            break

        }

    }

    if(indcs_nmbs.length){

        return indcs_nmbs;

    } else{

        return "No 2 elements in the given array, can sum up to the target. Please try a different array";

    }

}

console.log(sum([2, 7, 11, 15], 9));