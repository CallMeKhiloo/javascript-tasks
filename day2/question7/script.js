function func() {
  var args = [];
  for (var i = 0; i < arguments.length; i++) {
    args.push(arguments[i]); // use unshift instead
  }
  alert(args.reverse());
}

func(2, "fsdf", 4, 0, true, false);
func(true, 3);
func();
