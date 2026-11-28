// Question 2: Move Zeroes to the End 🟢

// Move all zeroes to the end of an array while maintaining 
// the relative order of the non-zero elements. Modify the array in place.
// - Input: [0, 1, 0, 3, 12, 0, 5]
// - Expected output: [1, 3, 12, 5, 0, 0, 0]

export {}

function move_zeros_to_end(arr: number[]){

    let zeros: number[] = [];

    for(let i: number = 0; i < arr.length; i++){

        if(arr[i] === 0){

            zeros.push(arr[i]);

            arr.splice(i, 1);

        }

    }

    if(zeros.length === 0){

        return "There is no zero in te array";

    }

    for(let i: number = 0; i < zeros.length; i++){

        arr.push(zeros[i]);

    }

    return arr;

}

console.log(move_zeros_to_end([0, 1, 0, 3, 12, 0, 5]));