const prompt = require('prompt-sync')();

function getBigger() {
    //let num1 = parseFloat(prompt("Enter the first number:"));
    var s1 = prompt("Enter the first number:");
    var num1=parseFloat(s1);
    //let num2 = parseFloat(prompt("Enter the second number:"));
    var num2 = prompt("Enter the second number:");
    num2=parseFloat(num2);
    if (num1 < num2) {
        console.log("Suurempi luku on:", num2);
    }else if (num1 > num2) {
        console.log("Suurempi luku on:", num1);
    }else{
        console.log("ovat sama luku");
    }
}
function isPalindrome() {
    var str = prompt("Enter a string:");
    var reversedStr = str.split("").reverse().join("");
    if (str === reversedStr) {
        console.log("The string is a palindrome.");
    } else {
        console.log("The string is not a palindrome.");
    }
}


getBigger();
isPalindrome();