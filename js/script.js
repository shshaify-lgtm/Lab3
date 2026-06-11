let number = 7;

if (number > 0) {
    console.log("The number " + number, "is positive.");
} else if (number < 0) {
    console.log("The number " + number, "is negative.");
} else {
    console.log("The number is zero.");
}


// if/else statement to check if a number is negative, positive,
// or zero

switch (4) {
    case 1:
        console.log("It is Sunday");
        break;
    case 2:
        console.log("It is Monday");
        break;
    case 3:
        console.log("It is Tuesday");
        break;
    case 4:
        console.log("It is Wednesday");
        break;
    case 5:
        console.log("It is Thursday");
        break;
    case 6:
        console.log("It is Friday");
        break;
    case 7:
        console.log("It is Saturday");
        break;
}
// switch statement to print the day of the week based on
// a number inputed by end user. I am currently looking into
// if I can limit input to 1 to 7 somhow

let i = 1;
console.log("for Loop:")
for (let i = 1; i <= 5; i++) {
    console.log(i)
    if (i === 3) {
        break;
    }
} // This is for loop with break element

console.log("while Loop:")

while (i <= 5) {
    console.log(i)
    i++
    if (i === 3) {
        break;
    }
}
// this is a while loop with break element

let f = 1
console.log("do..while Loop:")
do {
    if (f === 3) {
       f++;
        continue;
    }
        console.log(f);
        f++;
    
} while (f <= 5)
// this is do..while loop with continue



