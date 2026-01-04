var number;

do {
  number = prompt("Enter the number !!");
} while (!number || isNaN(number));

var square_root = Math.sqrt(number);
alert("The square root = " + square_root);
