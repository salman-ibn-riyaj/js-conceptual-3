


// function wordFrequency(sentence) {
//     console.log(sentence);
//     const splited = sentence.split(' ');
//     let wordCount = {};
//     for (const word of splited) {
//         console.log(word);
//         if (wordCount.hasOwnProperty(word)) {
//             wordCount[word] = wordCount[word] + 1;
//         }
//         else {
//             wordCount[word] = 1;
//         }
//     }
//     return wordCount;
// }

// let sentence = 'I love Js and I love coding and Js is fun';
// const how = wordFrequency(sentence);
// console.log(how);


let sentence = 'I love Js and I love coding and Js is fun';


function wordCount(str){
    
    let splited = str.split(' ');
    console.log(splited);
    let wordsCount = {};
    for(const word of splited){
        console.log(word);
        if(wordsCount.hasOwnProperty(word)){
            wordsCount[word]++;
        }
        else{
            wordsCount[word] = 1;
        }

    }
    return wordsCount;
}


const calling = wordCount(sentence);
console.log(calling);