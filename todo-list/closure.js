function outer() {
  let count = 0;

  return function inner() {
    count++;
    count++;
    count++;
    console.log(count);
  };
}

const fn = outer();

fn();
