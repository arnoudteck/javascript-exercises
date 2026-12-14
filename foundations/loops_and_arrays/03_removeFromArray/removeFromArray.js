const removeFromArray = function(array, ...removeThisElement) {
    
    for(let element of removeThisElement) {
        const index = array.indexOf(element);

            array.splice(index, 1);
    }
    return array;
};

// Do not edit below this line
module.exports = removeFromArray;
