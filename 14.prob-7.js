let input = "I am OK"
let withoutSpace = input.replace(/ /g, '');
const withoutSpaceCharacterCount = withoutSpace.length;

let splitedInput = input.split(' ');
console.log(splitedInput);
let wordCount = splitedInput.length;


function textStats(text) {
    console.log(text);


    let vowelCountArray = [];
    let consonantCountArray = [];
    let vowels = 'aeiouAEIOU';

    for (const individualLetters of text) {
        // console.log(individualLetters);

        if (vowels.includes(individualLetters)) {
            vowelCountArray.push(individualLetters);
        }

        else if (/[a-zA-Z]/.test(individualLetters)) {
            consonantCountArray.push(individualLetters);
        }



    }
    const consonantLength = consonantCountArray.length;




    const vowelCountArrayLength = vowelCountArray.length;

    return {
        withoutSpaceCharacterCount, wordCount, vowelCountArrayLength, consonantLength,
    }
}


const output = textStats(input);
console.log(output);

