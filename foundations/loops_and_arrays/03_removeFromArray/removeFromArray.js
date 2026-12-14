const removeFromArray = function(array, removeThisElement) {
    const index = array.indexOf(removeThisElement);

        array.splice(index, 1);
    
    return array;
};

// Do not edit below this line
module.exports = removeFromArray;
