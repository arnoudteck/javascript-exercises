const removeFromArray = function(array, ...removeTheseElements) {

    for(let removeThisElement of removeTheseElements) {

        const amountToRemove = array
        .filter(
            element => (element === removeThisElement)
        )
        .length;

        for(let i = 0; i < amountToRemove; i++) {

            const index = array.indexOf(removeThisElement);

            array.splice(index, 1);
        }
    }
    return array;
};

//OR
//const removeFromArray = function(array, ...removeTheseElements) {
//  return array.filter(element => !removeTheseElements.includes(element));
//}

// Do not edit below this line
module.exports = removeFromArray;
