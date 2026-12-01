import LinkedList from "./linkedList";

class HashMap {
  capacity = 16;
  loadFactor = 0.75;
  bucketArr = [];

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode = hashCode % this.capacity;
    }

    return hashCode;
  }

  constructor() {
    for (let i = 0; i < this.capacity; i++) {
      this.bucketArr.push(new LinkedList());
    }
  }

  set(key, value) {
    let hash = this.hash(key);

    let newNode = new LinkedList(key, value);
  }

  growBucketArr() {
    let newArr = [];
    for (let i = 0; i < this.capacity; i++) {
      //check each item from current bucketArr
      //run it through the hash code with updated capacity
      //push it into the newArr
      newArr.push(new LinkedList());
    }
    this.bucketArr = newArr;
  }
}

export default HashMap;
