// function removeDuplicates(arr){
//     console.log(arr);

//     return [...new Set(arr)];


// }

// let input = [5, 3, 5, 2, 3, 9, 2, 7];
// const output = removeDuplicates(input);
// console.log(output);

let input = [5, 3, 5, 2, 3, 9, 2, 7];

function removeDuplicates(arr) {
    console.log(arr);

    return [...new Set(arr)];
}

const output = removeDuplicates(input);
console.log(output);


let input2 = [1, 1, 1];

function removeDuplicates2(arr2) {

    return [...new Set(arr2)];
}

const output2 = removeDuplicates2(input2);
console.log(output2);





