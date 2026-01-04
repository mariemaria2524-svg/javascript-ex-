let values = [3, 11, 7, 2, 9, 10];

let sum = 0;

for (let i = 0; i < values.length; i++) {
    sum = sum + values[i];
}

let average = sum / values.length;

let min = values[0];
let max = values[0];

for (let i = 0; i < values.length; i++) {
    if (values[i] < min) {
        min = values[i];
    }

    if (values[i] > max) {
        max = values[i];
    }
}

console.log("Values", values);
console.log("Sum", sum);
console.log("Average", average);
console.log("Min", min);
console.log("Max", max);
