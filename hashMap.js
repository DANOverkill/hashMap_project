import LinkedList from "./linkedList.js";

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

  growBucketArr() {
    let oldBucketArr = this.entries();
    let newArr = [];
    this.capacity = this.capacity * 2;
    for (let i = 0; i < this.capacity; i++) {
      newArr.push(new LinkedList());
    }
    this.bucketArr = newArr;

    oldBucketArr.forEach((element) => {
      this.set(element[0], element[1]);
    });
  }

  set(key, value) {
    let growthTrigger = this.capacity * this.loadFactor;

    if (this.length() < growthTrigger) {
      let hash = this.hash(key);
      let linkedList = this.bucketArr[hash];

      if (linkedList.head() === undefined) {
        linkedList.append(key, value);
      } else if (linkedList.findIndex(key) === -1) {
        linkedList.append(key, value);
      } else {
        let currentItemIndex = linkedList.findIndex(key);
        linkedList.removeAt(currentItemIndex);
        linkedList.append(key, value);
      }
    } else if (this.length() === growthTrigger) {
      if (this.has(key)) {
        let hash = this.hash(key);
        let linkedList = this.bucketArr[hash];
        let currentItemIndex = linkedList.findIndex(key);
        linkedList.removeAt(currentItemIndex);
        linkedList.append(key, value);
      } else {
        this.growBucketArr();
        let hash = this.hash(key);
        let linkedList = this.bucketArr[hash];
        if (linkedList.head() === undefined) {
          linkedList.append(key, value);
        } else if (linkedList.findIndex(key) === -1) {
          linkedList.append(key, value);
        } else {
          let currentItemIndex = linkedList.findIndex(key);
          linkedList.removeAt(currentItemIndex);
          linkedList.append(key, value);
        }
      }
    }
  }

  get(key) {
    let hash = this.hash(key);
    let linkedList = this.bucketArr[hash];
    if (linkedList.head() === undefined) return undefined;
    else {
      let index = linkedList.findIndex(key);
      if (linkedList.contains(key)) return linkedList.at(index);
      else return undefined;
    }
  }

  has(key) {
    let hash = this.hash(key);
    let linkedList = this.bucketArr[hash];
    if (linkedList.head() === undefined) return false;
    else if (linkedList.contains(key)) return true;
    else return false;
  }

  remove(key) {
    if (!this.has(key)) return false;
    else {
      let linkedList = this.bucketArr[this.hash(key)];
      let index = linkedList.findIndex(key);
      linkedList.removeAt(index);
      return true;
    }
  }

  length() {
    let lentgh = 0;
    for (let i = 0; i < this.bucketArr.length; i++) {
      let currentItem = this.bucketArr[i];
      if (currentItem.size() > 0) {
        lentgh += currentItem.size();
      }
    }
    return lentgh;
  }

  clear() {
    for (let i = 0; i < this.bucketArr.length; i++) {
      let currentItem = this.bucketArr[i];
      if (currentItem.size() > 0) {
        for (let f = currentItem.size() - 1; f >= 0; f--) {
          currentItem.removeAt(f);
        }
      }
    }
  }

  keys() {
    let array = [];
    for (let i = 0; i < this.bucketArr.length; i++) {
      let currentItem = this.bucketArr[i];
      if (currentItem.size() > 0) {
        for (let f = 0; f < currentItem.size(); f++) {
          array.push(currentItem.getNode(f).key);
        }
      }
    }
    return array;
  }

  values() {
    let array = [];
    for (let i = 0; i < this.bucketArr.length; i++) {
      let currentItem = this.bucketArr[i];
      if (currentItem.size() > 0) {
        for (let f = 0; f < currentItem.size(); f++) {
          array.push(currentItem.getNode(f).value);
        }
      }
    }
    return array;
  }

  entries() {
    let array = [];
    for (let i = 0; i < this.bucketArr.length; i++) {
      let currentItem = this.bucketArr[i];
      if (currentItem.size() > 0) {
        for (let f = 0; f < currentItem.size(); f++) {
          let itemArr = [];
          itemArr.push(
            currentItem.getNode(f).key,
            currentItem.getNode(f).value,
          );
          array.push(itemArr);
        }
      }
    }
    return array;
  }

  printArrayVisualizer() {
    this.bucketArr.forEach((bucket, index) => {
      console.log(`Bucket ${index}: ${bucket.toString()}`);
    });
  }
}

export default HashMap;
