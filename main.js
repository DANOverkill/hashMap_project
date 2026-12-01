import HashMap from "./hashMap.js";

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");
test.get("apple");
test.has("hat");
test.remove("kite");
test.set("kite", "pink");

console.log(
  test.length(),
  test.keys(),
  test.values(),
  test.entries(),
  test.printArrayVisualizer(),
);

test.set("moon", "silver");
console.log(
  test.length(),
  test.keys(),
  test.values(),
  test.entries(),
  test.printArrayVisualizer(),
);
