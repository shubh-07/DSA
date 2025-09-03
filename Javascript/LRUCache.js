class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = {};
    this.head = new Node(null, null);
    this.tail = new Node(null, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  addNode(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  removeNode(node) {
    if (node?.prev?.next) node.prev.next = node.next;
    if (node?.next?.prev) node.next.prev = node.prev;
  }

  moveToHead(node) {
    this.removeNode(node);
    this.addNode(node);
  }

  popTail() {
    const lru = this.tail.prev;
    this.removeNode(lru);
    return lru;
  }

  get(key) {
    if (!this.map[key]) return -1;
    const node = this.map[key];
    this.moveToHead(node);
    return node.value;
  }

  put(key, value) {
    if (this.map[key]) {
      const node = this.map[key];
      node.value = value;
      this.moveToHead(node);
    } else {
      let newNode = new Node(key, value);
      this.addNode(newNode);
      this.map[key] = newNode;

      if (Object.keys(this.map).length > this.capacity) {
        const lru = this.popTail();
        delete this.map[lru.key];
      }
    }
  }

  keysMRUtoLRU() {
    const arr = [];
    let cur = this.head.next;
    while (cur && cur !== this.tail) {
      arr.push(cur.key);
      cur = cur.next;
    }
    return arr;
  }
}

const cache = new LRUCache(2); // capacity = 2

cache.put(1, "A"); // cache = {1:A}
cache.put(2, "B"); // cache = {1:A, 2:B}
console.log(cache.keysMRUtoLRU()); 
console.log(cache.get(1)); // returns "A", moves key=1 to MRU
console.log(cache.keysMRUtoLRU()); 

cache.put(3, "C"); // capacity exceeded → evicts key=2
console.log(cache.keysMRUtoLRU()); 
console.log(cache.get(2)); // returns -1 (not found)

cache.put(4, "D"); // evicts key=1
console.log(cache.get(1)); // returns -1
console.log(cache.get(3)); // returns "C"
console.log(cache.get(4)); // returns "D"
console.log(cache.keysMRUtoLRU()); 
