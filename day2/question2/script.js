var respect_case;

do {
  respect_case = prompt("Do you want me to be case sensitive ? (y or n)");
  // respect_case = confirm("Do you want me to be case sensitive ? (y or n)");
} while (respect_case != "y" && respect_case != "n");

var curr;

do {
  curr = prompt("Enter your string plz!!");
} while (!curr);

var reversed_str = curr.split("").reverse().join(""); // respects case

if (respect_case == "y") {
  if (reversed_str === curr) alert("the string is palindrome!!");
  else alert("the string is not a plaindrome!!");
} else {
  reversed_str = curr.toLowerCase().split("").reverse().join("");
  if (reversed_str === curr.toLowerCase()) alert("the string is palindrome!!");
  else alert("the string is not a plaindrome!!");
}
