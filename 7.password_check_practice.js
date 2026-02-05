let passwordFormat = 'helloWorld';


function passwordChecker(password) {
    console.log(password);

    const passwordLength = password.length;
    console.log(passwordLength);


    let reason = [];

    let hasNumber = false;

    let hasUpperCase = false;

    if (password.length < 8) {
        reason.push('password must be at least 8 character.');
    }

    for (let i = 0; i < password.length; i++) {
        let letter = password[i];
        console.log(letter);


        if (letter >= '0' && letter <= '9') {
            hasNumber = true;
        }

        if (letter >= "A" && letter <= "Z") {
            hasUpperCase = true;
        }

    }

    if (password.includes(' ')) {
        reason.push('space found!')
    }


    if (hasNumber === false) {
        reason.push('number missing.')
    }

    if (!hasUpperCase) {
        reason.push('uppercase missing.')
    }

    let isValid;

    if(reason.length === 0){
        isValid = true;
    }
    else{
        isValid = false;
    }



    return {
        valid: isValid,
        reason,

    }
}


const output = passwordChecker(passwordFormat);
console.log(output);