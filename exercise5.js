function reverseString(text) {
    let result = "";

    for (let i = text.length - 1; i >= 0; i--) {
        result = result + text[i];
    }

    return result;
}

let word = "hello";
let reversedWord = reverseString(word);

console.log("Original word", word);
console.log("Reversed word", reversedWord);
