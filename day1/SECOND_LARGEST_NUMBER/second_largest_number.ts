// Question 1: Find the Second Largest Element 🟢

// Given an integer array, return the second-largest distinct element without sorting the array.
// - Input: [10, 5, 20, 8, 20, 15]
// - Expected output: 15

export {}


function locate_sec_largest(arr: number[]){

    if(arr.length === 0){

        return "The array is empty";

    }

    if(arr.length === 1){

        return `Please provide more than 1 value in the array`;

    }

    const non_distinct: Set<number> = new Set();

    for(let i: number = 0; i < arr.length; i++){

        non_distinct.add(arr[i]);

    }

    // if(non_distinct.size === 1){

    //     return `Please provide more than 1 non-distinct value in the array`;

    // }

    let max: number = Math.max(...non_distinct);

    non_distinct.delete(max);

    max =  Math.max(...non_distinct);

    return `The second maximum number is ${max}`;

}

console.log(locate_sec_largest([10, 5, 20, 8, 20, 15]));
