# HashMap

A JavaScript implementation of a HashMap data structure, built as part of [The Odin Project](https://www.theodinproject.com/lessons/javascript-hashmap).

## Project Requirements

Create a `HashMap` class or factory function. The implementation should have at least two properties:

- **Load factor:** `0.75`
- **Initial capacity:** `16`

The HashMap should provide the following methods:

| Method            | Description                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `hash(key)`       | Takes a string key and produces a hash code, then returns an index that fits within the current bucket capacity.                                                   |
| `set(key, value)` | Adds a key-value pair. If the key already exists, overwrites its value. If the load factor is exceeded, doubles the bucket capacity and redistributes the entries. |
| `get(key)`        | Returns the value associated with a key, or `undefined` if the key is not found.                                                                                   |
| `has(key)`        | Returns `true` if the key exists in the HashMap; otherwise, returns `false`.                                                                                       |
| `remove(key)`     | Removes the entry for the given key and returns `true`; returns `false` if the key is not found.                                                                   |
| `length()`        | Returns the number of stored keys.                                                                                                                                 |
| `clear()`         | Removes all entries from the HashMap.                                                                                                                              |
| `keys()`          | Returns an array containing all stored keys.                                                                                                                       |
| `values()`        | Returns an array containing all stored values.                                                                                                                     |
| `entries()`       | Returns an array of key-value pairs, with each pair in its own array: `[[key1, value1], [key2, value2]]`.                                                          |

### Hashing

The `hash(key)` method takes a string key and produces a hash code. The hash code must be converted into a valid bucket index using the current capacity.

A suggested hash function from the lesson:

```javascript
function hash(key) {
  let hashCode = 0;
  const primeNumber = 31;

  for (let i = 0; i < key.length; i++) {
    hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
  }

  return hashCode;
}
```

The modulo operation is performed during each iteration to help prevent the hash code from exceeding JavaScript's maximum safe integer when processing very long keys.

Keep the distinction between:

- **Key:** The original string supplied by the user.
- **Hash code / bucket index:** The calculated number used to locate the appropriate bucket.

### Collisions

A collision occurs when two different keys map to the same bucket. This is not an update: both entries must be stored in that bucket.

For example, if `Rama` and `Sita` map to the same bucket, they must coexist. When setting a key that already exists, only that key's value should be overwritten.

See the [TOP lesson on collisions](https://www.theodinproject.com/lessons/javascript-hashmap-data-structure#collisions).

### Capacity and Load Factor

The initial capacity is `16`, and the load factor is `0.75`.

When the number of stored entries exceeds the load factor threshold, the bucket capacity must double. Entries must then be redistributed because their bucket indexes depend on the current capacity.

The HashMap does **not** preserve insertion order when retrieving keys, values, or entries. The returned arrays may therefore be in a different order from the insertion order.

## Test Your HashMap

Create a separate JavaScript file, instantiate your HashMap, and set its load factor to `0.75`.

```javascript
const test = new HashMap();
```

### 1. Populate the HashMap

Add the following key-value pairs:

```javascript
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
```

At this point, the HashMap should be at its load factor threshold: 12 entries in 16 buckets (`0.75`).

### 2. Test overwriting existing entries

With the HashMap at its threshold, use `set(key, value)` to overwrite a few existing values.

Overwriting entries should not increase `length()` or change the capacity.

### 3. Trigger growth

Add one more entry:

```javascript
test.set("moon", "silver");
```

This should exceed the load factor threshold and trigger the growth functionality, doubling the capacity.

After expansion, the load level should be below the load factor threshold, and entries should be redistributed among the expanded buckets.

### 4. Test after expansion

Overwrite a few existing entries again. Confirm that doing so does not increase the number of entries.

Then test the remaining methods:

- `get(key)`
- `has(key)`
- `remove(key)`
- `length()`
- `clear()`
- `keys()`
- `values()`
- `entries()`

Confirm that they continue to work correctly after the HashMap has expanded.

See the [TOP HashMap project test instructions](https://www.theodinproject.com/lessons/javascript-hashmap#test-your-hash-map).

## Extra Credit: HashSet

Create a `HashSet` class or factory function that behaves like the HashMap but stores only keys, without associated values.

See the [TOP HashMap project extra credit](https://www.theodinproject.com/lessons/javascript-hashmap#extra-credit).

---

## Development Environment

- **Operating system:** Ubuntu 26.04
- **Node.js:** v24.18.0
- **npm:** v12.2.3
- **Editor:** Visual Studio Code

## NPM Packages and Scripts

### Install dependencies

From the project directory, run:

```bash
npm install
```

### Available npm scripts

Run Jest tests:

```bash
npm run test
```

Run Jest in watch mode:

```bash
npm run watch
```

Run ESLint:

```bash
npm run lint
```

Format files with Prettier:

```bash
npm run format
```

## Running Functions with the Node.js REPL

1. Navigate to the folder containing the `.js` file you are currently working with.
2. Start the Node.js REPL:

   ```bash
   node
   ```

3. In the Node.js console, import your functions.

   **If using a default export:**

   ```javascript
   > let funcName = (await import(`./fileName.js?t=${Date.now()}`)).default;

   // If you update the .js file, run this again to load the latest version:
   > funcName = (await import(`./fileName.js?t=${Date.now()}`)).default;
   ```

   **If using named exports:**

   ```javascript
   > let { funcName1, funcName2 } = await import(`./fileName.js?t=${Date.now()}`);

   // If you update the .js file, run this to reload the functions:
   > ({ funcName1, funcName2 } = await import(`./fileName.js?t=${Date.now()}`));
   ```

4. Call the imported functions normally:

   ```javascript
   > funcName("parameters"); // Prints the function's return value
   ```

5. Exit the REPL:

   ```javascript
   > .exit
   ```

---

## References

- [The Odin Project: HashMap Data Structure lesson](https://www.theodinproject.com/lessons/javascript-hashmap-data-structure)
- [The Odin Project: HashMap project](https://www.theodinproject.com/lessons/javascript-hashmap)
- [MDN: Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)
