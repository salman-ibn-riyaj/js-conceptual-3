let input = [5, 3, 5, 2, 3, 9, 2, 7];

function removeDuplicates(arr) {
    console.log(arr);

    let newArray = [];

    for (const num of arr) {
        console.log(num);

        if (newArray.includes(num) === false) {
            newArray.push(num);
        }
    }

    return newArray;
}


const output = removeDuplicates(input);
console.log(output);



let input2 = [5, 3, 5, 2, 3, 9, 2, 7];


function removeDuplicates2(arr2) {
    console.log(arr2);

    let newArray2 = [];

    for (const num of arr2) {
        console.log(num);


        if (newArray2.includes(num) === false) {
            newArray2.push(num);
        }
    }

    return newArray2;

}


const output2 = removeDuplicates2(input2);
console.log(output2);



let input3 = [1, 1, 1];

function removeDuplicates3(arr3){
    // console.log(arr3);

    let newArray3 = [];

    for(const num of arr3){
        // console.log(arr3);

        if(!newArray3.includes(num)){
            newArray3.push(num);
        }
    }

    return newArray3;
}


const output3 = removeDuplicates3(input3);
console.log(output3);


