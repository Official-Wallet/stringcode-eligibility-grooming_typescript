// Question 11: Container With Most Water 

// Given an array representing the heights of vertical lines,
// find the maximum area of water that can be contained between any two lines.
// - Input: [1, 8, 6, 2, 5, 4, 8, 3, 7]
// - Expected output: 49


function most_water(arr: number[]){

    if(arr.length <= 1){

        return 0;

    }

    const max = Math.max(...arr);

    let s_m = 0;

    for(let i: number = 0; i < arr.length; i++){

        // if()

    }

    // console.log(arr.indexOf(max));

}

console.log(most_water([1, 8, 6, 2, 5, 4, 8, 3, 7]));



//NOT COMPLETED