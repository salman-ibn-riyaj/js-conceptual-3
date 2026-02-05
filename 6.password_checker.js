function passwordChecker(password) {
    console.log(password);

    let length = password.length;
    console.log(length);

    let reason = [];

    // let isValid = false;

    let hasNumber = false;
    let hasUpperCase = false;

    for (const letter of password) {

        console.log(letter);

        if (letter >= '0' && letter <= '9') {
            hasNumber = true;
        }

        if (letter >= 'A' && letter <= "Z") {
            hasUpperCase = true;
        }
    }

    if (!hasNumber) {
        reason.push('number missing.')
    }

    if (!hasUpperCase) {
        reason.push('uppercase missing.')
    }

    if(password.includes(' ')){
        reason.push('space found!!!')
    }

    // if(reason.length ===0){
    //     isValid = true;
    // }

    let isValid = reason.length ===0;
    console.log(isValid);

    console.log(hasNumber, hasUpperCase);

    return {
        valid: isValid,
        reason,

    }


}

let passwordFormat = 'helloWorld';
const output = passwordChecker(passwordFormat);
console.log(output);

const output2 = passwordChecker('Hello123');
console.log(output2);