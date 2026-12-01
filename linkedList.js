import Node from "./node.js";

class LinkedList {
  #head = null;
  hash = null;

  getHash() {
    return this.hash;
  }
  updateHash(newHash) {
    this.hash = newHash;
  }

  tail() {
    if (this.#head === null) return undefined;
    let current = this.#head;
    while (current.next !== null) {
      current = current.next;
    }
    return current;
  }

  append(key, value) {
    let tail = this.tail();
    if (tail === undefined) this.#head = new Node(key, value);
    else tail.next = new Node(key, value);
  }

  prepend(key, value) {
    let oldHead = this.#head;
    this.#head = new Node(key, value);
    this.#head.next = oldHead;
  }

  size() {
    let count = 0;
    let currentLoc = this.#head;
    if (currentLoc === null) return count;
    else {
      while (currentLoc !== null) {
        count++;
        currentLoc = currentLoc.next;
      }
      return count;
    }
  }

  head() {
    if (this.#head === null) return undefined;
    return this.#head.value;
  }

  at(n) {
    if (n >= this.size()) return undefined;
    let currentNode = this.#head;
    for (let i = 0; i < n; i++) {
      currentNode = currentNode.next;
    }
    return currentNode.value;
  }

  contains(key) {
    let current = this.#head;
    while (current !== null) {
      if (current.key === key) return true;
      else {
        current = current.next;
      }
      if (current === null) return undefined;
    }
  }

  findIndex(key) {
    let count = 0;
    let current = this.#head;
    while (current !== null) {
      if (current.value === key) {
        return count;
      } else {
        count++;
        current = current.next;
      }
      if (current === null) return -1;
    }
  }

  toString() {
    let string = ``;
    if (this.#head === null) return string;
    else {
      let current = this.#head;
      while (current !== null) {
        string = `${string} (key: ${current.key}, value: ${current.value}) -> `;
        current = current.next;
      }
      return `${string} ${null}`;
    }
  }

  getNode(n) {
    if (n >= this.size()) return undefined;
    let currentNode = this.#head;
    for (let i = 0; i < n; i++) {
      currentNode = currentNode.next;
    }
    return currentNode;
  }

  insertAt(index, ...values) {
    if (index < 0 || index >= this.size())
      throw new RangeError("Index out of bounds");
    let currentNode = this.#head;
    let restOfList = this.getNode(index);
    if (index === 0) {
      restOfList = currentNode;
      let i = values.length - 1;
      for (i; i >= 0; i--) {
        this.prepend(values[i]);
      }
      return;
    } else {
      for (let i = 0; i < index - 1; i++) {
        currentNode = currentNode.next;
      }
      values.forEach((element) => {
        currentNode.next = new Node(element);
        currentNode = currentNode.next;
      });
    }

    currentNode.next = restOfList;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size())
      throw new RangeError("Index out of bounds");
    if (index === 0) this.#head = this.#head.next;
    else if (index === this.size() - 1) {
      let previousNode = this.getNode(index - 1);
      previousNode.next = null;
    } else {
      let previousNode = this.getNode(index - 1);
      let nextNode = this.getNode(index + 1);
      previousNode.next = nextNode;
    }
  }
}

export default LinkedList;
