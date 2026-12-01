import HashMap from "./hashMap.js";

let hashMap;

beforeEach(() => {
  hashMap = new HashMap();

  hashMap.set("Dan", "Nascimento");
  hashMap.set("Nic", "Nascimento");
  hashMap.set("Wren", "Nascimento");
  hashMap.set("Danielle", "Benisson");
  hashMap.set("Mike", "Smallhorn");
  hashMap.set("Steve", "Smallhorn");
});

// tests for the get() Method
test("get returns the value associated with a key", () => {
  expect(hashMap.get("Dan")).toBe("Nascimento");
});

test("get returns undefined when the key doesn't match", () => {
  expect(hashMap.get("dan")).toBeUndefined();
});

test("get returns undefined when the key doesn't exist", () => {
  expect(hashMap.get("Laura")).toBeUndefined();
});
