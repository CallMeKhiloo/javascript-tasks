function dateToDay() {
  if (arguments.length != 1) {
    throw "There must be only one argument!!";
  }
  var mydate = new Date(arguments[0]);
  if (isNaN(mydate.getTime())) {
    alert("The date provided is invalid!!");
  } else {
    alert(mydate.toLocaleDateString("en-US", { weekday: "long" }));
  }
}

dateToDay("01/04/2026");
dateToDay("41/25/2026");
dateToDay("invalid");
