let passwordFormat = 'helloWorld';
let passwordFormat2 = 'helloWorld2';


function passwordChecker(password) {
    console.log(password);

    let reason = [];

    let hasUpperCase = false;

    let hasNumber = false;

    if (password.length < 8) {
        reason.push('must be at least 8 character.')
    }

    for (const letter of password) {
        console.log(letter);

        if (letter >= 'A' && letter <= 'Z') {
            hasUpperCase = true;
        }

        if (letter >= '0' && letter <= '9') {
            hasNumber = true;
        }
    }

    if(password.includes(' ')){
        reason.push('space found!')
    }

    if (!hasUpperCase) {
        reason.push('uppercase missing.')
    }

    if (!hasNumber) {
        reason.push('number missing.')
    }

    let isValid = reason.length === 0;

    return {
        valid : isValid,
        reason,
    }


}


const output = passwordChecker(passwordFormat);
const output2 = passwordChecker(passwordFormat2);
console.log(output, output2);