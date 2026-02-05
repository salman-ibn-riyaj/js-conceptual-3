let input1 = { pen: 10, book: 50 };

let input2 = ['pen', 'pen', 'book', 'pen'];


function mixCalcu(object, array) {
    console.log(object, array);

    let total = 0;

    let itemsCount = {};

    for (const items in object) {
        console.log(items);

        const itemsPrice = object[items];
        console.log(itemsPrice);

        total += itemsPrice;

    }

    for (const itemsName of array) {
        console.log(itemsName);

        if (itemsCount[itemsName]) {
            itemsCount[itemsName] = itemsCount[itemsName] + 1;
        }

        else {
            itemsCount[itemsName] = 1;
        }
    }

    return {
        total,
        itemsCount
    }


    console.log('total:', total, itemsCount);
}


const output = mixCalcu(input1, input2);
console.log(output);