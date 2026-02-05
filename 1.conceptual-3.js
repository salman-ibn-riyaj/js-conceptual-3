function blender(fruit) {
    console.log('i make', fruit + ' juice.')
}

// blender('Mango');


const num1 = 500;
const num2 = 700;

// const total = num1 + num2;
// console.log(total);

function add(num1, num2) {
    const addition = num1 + num2;
    return addition;
}

// const result = add(200, 300);
// console.log(result);

function checkEvenSumAndDoSomething(num1, num2) {
    const add = num1 + num2;
    if (add % 2 === 0) {
        return 'Yes, this is even number.'
    }
    else {
        return 'No, it is odd number.'
    }
}

// const result = checkEvenSumAndDoSomething(157, 100);
// console.log(result);


function withoutParameter(){
    console.log('I am function wihtout parameter.')
}

// withoutParameter();


function addAndMultiply(num1, num2){
    const add = num1 + num2;
    const result = add * 5;
    return result;
}


// const result = addAndMultiply(5, 5);
// const result2 = addAndMultiply(20, 20);
// console.log(result, result2);

/**
 * return break the function here. it wont look to next.
 */

function addMultiplyIsEvenShow(num1, num2){
    const add = num1 + num2;
    const result = add * 3;

    if(result%2===0){
        return result;
    }

    else{
        return 'sorry its a odd number, please try again.'
    }

    
}

// const result = addMultiplyIsEvenShow(2, 2);
// const result2 = addMultiplyIsEvenShow(3, 4);
// const result3 = addMultiplyIsEvenShow(3, 3);
// console.log(result, result2, result3);


function addArray(array){
    let sum = 0;
    for(const num of array){
        sum+=num;
    }
    return sum;
}


// const sumOfArray = addArray([10,20,30,40]);
// console.log(sumOfArray);

// receiving object:

function objectReceiving(object){
    const property = Object.keys(object);
    const len = (property.length);
    
    return len;
}

let person = {name: 'salman', color: 'fair', age: 29, location: 'kapasia, gazipur.'}
const calling = objectReceiving(person);
console.log(calling);


