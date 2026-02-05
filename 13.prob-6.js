
let phonebook = { rahim: "0181", karim: "0172", rafi: "0193" };

let prefix = "ra";


function searchByPrefix(phonebook, prefix) {
    console.log(phonebook, prefix);

    let arrayWithPrefix = [];

    for (const name in phonebook) {
        console.log(name);

        if (name.startsWith('ra')) {
            arrayWithPrefix.push(name);
        }
    }

    return arrayWithPrefix;
}


const output = searchByPrefix(phonebook, prefix);
console.log(output);




// Task Same Type :

let phonebook2 = { mina: "013", mim: "014", rina: "015" };
let prefix2 = "mi";


function searchByPrefix2(phonebook2, prefix2){
    console.log(phonebook2, prefix2);


    let arrayWithPrefix2 = [];


    for (const name in phonebook2){
        console.log(name);

        if(name.startsWith('mi')){
            arrayWithPrefix2.push(name);
        }
    }

    return arrayWithPrefix2;

}


const output2 = searchByPrefix2(phonebook2, prefix2);
console.log(output2);
