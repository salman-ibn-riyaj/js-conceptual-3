// function analyzeMarks(object){
//     console.log(object);
//     let total = 0;

//     let highestMark = -Infinity;
//     let lowestMark = Infinity;

//     let highestSubject = null;
//     let lowestSubject = null;
    
//     for(let markpair in object){
//         console.log(markpair);
//         const value = object[markpair];
//         console.log(value);

//         total = total + value;
        
//         if(value > highestMark){
//             highestMark = value;
//             highestSubject = markpair;
//         }
//         if(value < lowestMark){
//             lowestMark = value;
//             lowestSubject = markpair;
//         }
//     }

//     const valuesLen = Object.values(object).length;
//     console.log(valuesLen);

//     const average = total / valuesLen;


//     return {
//         total,
//         average,
//         highestSubject,
//         lowestSubject,
//     }
    
// }


// let markDetails = {bangla: 55, english: 65, math: 78, physics: 88};
// const markAnalyze = analyzeMarks(markDetails);
// console.log(markAnalyze);



// another prac:

function analyzeMarks(object){
    console.log(object);
    let totalMark = 0;

    let highestMark = -Infinity;
    let lowestMark = Infinity;

    let highestSubject = null;
    let lowestSubject = null;

    for(let subject in object){
        console.log(subject);
        const mark = object[subject];
        console.log(mark);
        totalMark = totalMark + mark;

        if(mark > highestMark){
            highestMark = mark;
            highestSubject = subject;
        }
        else if(mark < lowestMark){
            lowestMark = mark;
            lowestSubject = subject;
        }
    }

    const average = totalMark / Object.values(object).length;
    console.log(average);

    return {totalMark, average, highestSubject, lowestSubject}
}


let markDetails = {math: 78, bangla: 55, english: 65, physics: 88};
const markSheet = analyzeMarks(markDetails);
console.log(markSheet);