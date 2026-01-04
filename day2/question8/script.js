function sum() {
  var sum = 0;
  for (var i = 0; i < arguments.length; i++) {
    if (!arguments[i] || isNaN(arguments[i])) {
      throw "The arguments must be numbers only!!";
    } else sum = sum + arguments[i];
  }
  return sum;
}

alert(sum(20, 30, 40, 50));
alert(sum(20, "hello", 40, 50));
alert(sum(20, true, 40, 50));
