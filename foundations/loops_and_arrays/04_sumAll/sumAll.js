const sumAll = function(a, b) {
    if(!(typeof a === "number") || !(a % 1 === 0) || a < 0 || !(typeof b === "number") || !(b % 1 === 0) || b < 0) {
        return "ERROR";
    } else {
        const min = Math.min(a, b);
        const max = Math.max(a, b);
        let result = 0;

        for (let i = min; i <= max; i ++) {
            result += i;
        }
        return result;
    }
};

// Do not edit below this line
module.exports = sumAll;
