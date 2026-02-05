function wordFrequency(sentence){
    let countObject = {};
    // console.log(sentence);
    for (const word of sentence){
        // console.log(word);
        if(countObject[word]){
            countObject[word] = countObject[word] + 1;
        }
        else{
            countObject[word] = 1;
        }

    }
    return countObject;


}

let sentence = 'I love Js and Js is coding and Js is fun';
let splitedSentence = sentence.split(' ');

const totalWord = wordFrequency(splitedSentence);
console.log(totalWord);