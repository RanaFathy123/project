function test(add) {
  add();
}

test(function add() {
  console.log("add");
});

let arr = [1, 2, 3];

const arrResult = arr.map(function (ele) {
  return ele * 5;
});
console.log(arrResult);
