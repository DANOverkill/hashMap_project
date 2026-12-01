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

// tests for the get() method
test("get returns the value associated with a key", () => {
  expect(hashMap.get("Dan")).toBe("Nascimento");
});

test("get returns undefined when the key doesn't match", () => {
  expect(hashMap.get("dan")).toBeUndefined();
});

test("get returns undefined when the key doesn't exist", () => {
  expect(hashMap.get("Laura")).toBeUndefined();
});

// tests for the has() method
test("Returns true if the key exists in the HashMap", () => {
  expect(hashMap.has("Dan")).toBe(true);
});

test("Returns true if the key exists in the HashMap sharing multiple keys in the bucket", () => {
  expect(hashMap.has("Danielle")).toBe(true);
});

test("Returns false if the key doesn't exist in the HashMap", () => {
  expect(hashMap.has("Laura")).toBe(false);
});

test("Returns false if the key doesn't exist even though the hash exists in the HashMap", () => {
  expect(hashMap.has("dan")).toBe(false);
});

// tests for remove() method
test("Removes an existing key from a bucket containing multiple entries", () => {
  expect(hashMap.remove("Danielle")).toBe(true);
  // Danielle should no longer exist
  expect(hashMap.has("Danielle")).toBe(false);
  // Nic should still exist
  expect(hashMap.has("Nic")).toBe(true);
  //Nic should still contain the correct valeu after removal of Danielle
  expect(hashMap.get("Nic")).toBe("Nascimento");
});

test("Removes the first entry from a bucket containing multiple entries", () => {
  expect(hashMap.remove("Nic")).toBe(true);
  expect(hashMap.has("Nic")).toBe(false);
  expect(hashMap.has("Danielle")).toBe(true);
  expect(hashMap.get("Danielle")).toBe("Benisson");
});

test("Removes an existing key from a bucket containing one a single entries", () => {
  expect(hashMap.remove("Dan")).toBe(true);
  // bucket should now be empty
  expect(hashMap.has("Dan")).toBe(false);
});

test("Returns false if you attempt to remove an entry that does not exist", () => {
  expect(hashMap.remove("Laura")).toBe(false);
});

test("Returns false when attempting to remove the same key twice", () => {
  expect(hashMap.remove("Dan")).toBe(true);
  expect(hashMap.remove("Dan")).toBe(false);
});

// tests for the length() method
test("Returns the number of stored keys in the HashMap", () => {
  expect(hashMap.length()).toBe(6);
});
test("Updating an existing key does not increase the HashMap length", () => {
  hashMap.set("Dan", "New Value");
  expect(hashMap.length()).toBe(6);
});

// tests for the clear() method
test("Removes all entries currently in the HashMap", () => {
  hashMap.clear();
  expect(hashMap.length()).toBe(0);
});
test("After using clear() the hashMap still functions as intended", () => {
  hashMap.clear();
  hashMap.set("Dan", "Nascimento");
  expect(hashMap.has("Dan")).toBe(true);
  expect(hashMap.get("Dan")).toBe("Nascimento");
});
test("Can clear an already empty HashMap", () => {
  hashMap.clear();
  hashMap.clear();
  expect(hashMap.length()).toBe(0);
});

// tests for the keys() method
test("Returns an array containing all stored keys currently in the HashMap", () => {
  expect(hashMap.keys()).toEqual(
    expect.arrayContaining(["Dan", "Nic", "Wren", "Danielle", "Mike", "Steve"]),
  );
  expect(hashMap.keys()).toHaveLength(6);
});

// tests for the values() method
test("Returns an array containing all stored values currently in the HashMap", () => {
  expect(hashMap.values()).toEqual(
    expect.arrayContaining(["Nascimento", "Benisson", "Smallhorn"]),
  );
  expect(hashMap.values()).toHaveLength(6);
  expect(
    hashMap.values().filter((value) => value === "Smallhorn"),
  ).toHaveLength(2);
  expect(
    hashMap.values().filter((value) => value === "Nascimento"),
  ).toHaveLength(3);
  expect(hashMap.values().filter((value) => value === "Benisson")).toHaveLength(
    1,
  );
});

// tests for the entries() method
test("Returns an array containing individual arrays for each stored key-values pairs currently in the HashMap", () => {
  expect(hashMap.entries()).toEqual(
    expect.arrayContaining([
      ["Dan", "Nascimento"],
      ["Nic", "Nascimento"],
      ["Wren", "Nascimento"],
      ["Danielle", "Benisson"],
      ["Mike", "Smallhorn"],
      ["Steve", "Smallhorn"],
    ]),
  );
  expect(hashMap.entries()).toHaveLength(6);
});

test("Returns an empty array when the HashMap is empty", () => {
  hashMap.clear();

  expect(hashMap.keys()).toEqual([]);
  expect(hashMap.values()).toEqual([]);
  expect(hashMap.entries()).toEqual([]);
});

//testing for growing the array when we reach the max load factor
test("adding an entry after we have reached the maximum bucketArr size triggers growth", () => {
  hashMap.set("Amanda", "Smallhorn");
  hashMap.set("Rosana", "Nascimento");
  hashMap.set("Vicky", "Nascimento");
  hashMap.set("Pedro", "Bastos");
  hashMap.set("Laura", "McLean");
  hashMap.set("Raven", "Wright");
  expect(hashMap.length()).toBe(12);
  expect(hashMap.bucketArr.length).toBe(16);

  hashMap.set("Raven", "Alison");
  expect(hashMap.length()).toBe(12);
  expect(hashMap.bucketArr.length).toBe(16);

  hashMap.set("Jason", "McLean");
  expect(hashMap.length()).toBe(13);
  expect(hashMap.bucketArr.length).toBe(32);

  expect(hashMap.get("Dan")).toBe("Nascimento");
  expect(hashMap.get("Danielle")).toBe("Benisson");
  expect(hashMap.get("Raven")).toBe("Alison");
});
