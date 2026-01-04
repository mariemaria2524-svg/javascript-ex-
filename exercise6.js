function countVowels(text) {

    let vowels = "a,e,i,o,u";
    let count = 0;

    for (let i = 0; i < text.length; i++) {
        if (vowels.includes(text[i])) {
            count = count + 1;
        }
    }

    return count;
}

let word = "javascript-exercise";
let result = countVowels(word);

console.log("Word", word);
console.log("Number of vowels", result);
