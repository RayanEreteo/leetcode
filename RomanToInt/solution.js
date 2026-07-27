function romanToInt(s) {
    const romanTable = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    let output = 0;

    for (let i = 0; i < s.length; i++) {
        const currentVal = romanTable[s[i]];
        const nextVal = romanTable[s[i + 1]];

        if (nextVal > currentVal) {
            output -= currentVal;
        } else {
            output += currentVal;
        }
    }

    return output;
}

console.log(romanToInt("VI"));