//your JS code here. If required.
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

const num = parseInt(prompt("Enter a number"));
alert("The factorial of " + num + " is " + factorial(num));