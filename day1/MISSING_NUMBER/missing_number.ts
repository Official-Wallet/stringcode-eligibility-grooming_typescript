// Question 3: Find the Missing Number 🟢

// Given an array containing distinct numbers from 0 to n, identify the single missing number.
// - Input: [3, 0, 1, 4, 5]
// - Expected output: 2

function locate_missing_num(arr: number[]){

    const max = Math.max(...arr);

    for(let i: number = 0; i < max; i++){

        if(!arr.includes(i)){

            return `The missing number is ${i}`;
            
        }

    }

}

console.log(locate_missing_num([3, 0, 1, 4, 5]));