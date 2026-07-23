function isPalindrome(x) {
    const arr = x.toString().split(""); const reversedNumber = Number(arr.reverse().join(""))
    let result;

    x === reversedNumber ? result = true : result = false

    return result
};

// Raisonnement :
// - Conversion nombre en array de string
// - Si x === reversedNumber, true sinon false, et on retourne result.