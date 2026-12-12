const repeatString = function(string, number) {
    const array = [];

    if(number >= 0) {
        for(let i = 1; i <= Math.floor(number); i++) {
            array.push(string);
        }

        return array.join("");
    } else {
        return ("ERROR");
    }
};

// Do not edit below this line
module.exports = repeatString;
