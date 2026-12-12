const repeatString = function (string, num) {
    const array = [];

    for(let i = 1; i <= num; i++) {
        array.push(string);
    }

    return array.join("");
};

// Do not edit below this line
module.exports = repeatString;
