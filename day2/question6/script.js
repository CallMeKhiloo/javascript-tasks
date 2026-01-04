function func() {
  if (arguments.length != 2) {
    throw "function must have only 2 parameters!!";
  } else {
    console.log("correct!!");
  }
}

func(2, "fsdf");
func(true, 3);
func(); // will throw
