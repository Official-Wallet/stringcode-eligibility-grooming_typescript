// Day 4 — Two-pointer technique
// Question 10: Remove Duplicates from a Sorted Array 

// Remove duplicate values from a sorted array in place and return the number of unique elements.
// - Input: [1, 1, 2, 2, 3, 4, 4, 5]
// - Expected output: 5
// - First five elements of the modified array: [1, 2, 3, 4, 5]

function distinctify(arr: number[]): number{

    const seen: number[] = [];

    for(let i: number = 0; i < arr.length; i++){

        seen.includes(arr[i]) ? (arr.splice(i, 1), i = (i - 1) ): seen.push(arr[i]);

    }

    return arr.length;

}

console.log(distinctify([1, 1, 2, 3, 3, 4, 4, 5]));