function dateToDay() {
  var mydate = new Date(arguments[0]);
  alert(mydate.toLocaleDateString("en-US", { weekday: "long" }));
}

dateToDay("01/25/2026");
