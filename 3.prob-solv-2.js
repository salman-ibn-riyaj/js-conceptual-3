let input ='hello hello Hello';
let splitedInput = input.split(' '); /**lowercase can be use here also */



function wordFrequency(str){
    console.log(str);
    let wordCount = {};
    for(const word of str){
        let lower = word.toLowerCase();
        console.log(lower);
        if(wordCount[lower]){
            wordCount[lower] = wordCount[lower] + 1;
        }
        else{
            wordCount[lower] = 1;
        }
    }
    return wordCount;
}


const how = wordFrequency(splitedInput);
console.log(how);



let string = 'I love Bangladesh';

for(let i = 0; i < string.length; i++){
    console.log(string[i]);
}
