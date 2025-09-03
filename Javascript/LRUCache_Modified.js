// LRU Cache with TTL + Variable-sized items (JavaScript)

class Node {
  constructor(key, value, size = 1, expiry = null) {
    this.key = key;
    this.value = value;
    this.size = size;          // size in "units" (e.g., bytes)
    this.expiry = expiry;      // timestamp in ms (Date.now() + ttl) or null
    this.prev = null;
    this.next = null;
  }

  isExpired(now = Date.now()) {
    return this.expiry !== null && now >= this.expiry;
  }
}

class LRUCacheWithTTLAndSize {
  /**
   * @param {number} maxCapacity  - maximum total size units (e.g., bytes)
   */
  constructor(maxCapacity) {
    if (maxCapacity <= 0) throw new Error('Capacity must be > 0');
    this.maxCapacity = maxCapacity;
    this.usedSize = 0;
    this.map = new Map();

    // Dummy head/tail for DLL (head.next = MRU, tail.prev = LRU)
    this.head = new Node(null, null, 0, null);
    this.tail = new Node(null, null, 0, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // ---------------- DLL helpers (list only) ----------------
  _addToHead(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  _removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
    node.prev = node.next = null;
  }

  _moveToHead(node) {
    this._removeNode(node);
    this._addToHead(node);
  }

  _popTail() {
    const lru = this.tail.prev;
    if (lru === this.head) return null; // empty
    this._removeNode(lru);
    return lru;
  }

  // ---------------- Expiry helpers ----------------
  _isNodeExpired(node) {
    return node.isExpired();
  }

  // Optional eager cleanup method to remove all expired items (O(n))
  cleanExpired() {
    const now = Date.now();
    for (const [key, node] of this.map) {
      if (node.isExpired(now)) {
        this._removeNode(node);
        this.map.delete(key);
        this.usedSize -= node.size;
      }
    }
  }

  // ---------------- Public API ----------------

  /**
   * Get value for key. Returns value or -1 if not found or expired.
   */
  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;

    if (this._isNodeExpired(node)) {
      // lazy eviction of expired entry
      this._removeNode(node);
      this.map.delete(key);
      this.usedSize -= node.size;
      return -1;
    }

    // mark recently used
    this._moveToHead(node);
    return node.value;
  }

  /**
   * Put key,value into cache with optional size and ttl (ms).
   * size: number (units). ttlMs: milliseconds (optional).
   */
  put(key, value, { size = 1, ttlMs = null } = {}) {
    if (size > this.maxCapacity) {
      // Item too large to ever fit.
      // Decide policy: skip storing and return false
      return false;
    }

    const now = Date.now();
    const expiry = ttlMs != null ? now + ttlMs : null;

    if (this.map.has(key)) {
      // update existing node
      const node = this.map.get(key);

      // If it's expired, treat as new insertion
      if (this._isNodeExpired(node)) {
        this._removeNode(node);
        this.map.delete(key);
        this.usedSize -= node.size;
        // fall through to new insert
      } else {
        // adjust usedSize if size changed
        // move to head and update
        this.usedSize = this.usedSize - node.size + size;
        node.value = value;
        node.size = size;
        node.expiry = expiry;
        this._moveToHead(node);

        // if usedSize now exceeds, evict LRU items
        this._evictBySizeIfNeeded();
        return true;
      }
    }

    // new insertion
    const newNode = new Node(key, value, size, expiry);
    this.map.set(key, newNode);
    this._addToHead(newNode);
    this.usedSize += size;

    // Evict if over capacity
    this._evictBySizeIfNeeded();
    return true;
  }

  // Remove key explicitly
  delete(key) {
    const node = this.map.get(key);
    if (!node) return false;
    this._removeNode(node);
    this.map.delete(key);
    this.usedSize -= node.size;
    return true;
  }

  // ---------------- Internal eviction by size ----------------
  _evictBySizeIfNeeded() {
    while (this.usedSize > this.maxCapacity) {
      const tail = this._popTail();
      if (!tail) break; // nothing to evict (shouldn't happen unless logic bug)

      // if tail was expired we still evict it; same treatment
      this.map.delete(tail.key);
      this.usedSize -= tail.size;
    }
  }

  // Utility: current used size
  currentUsedSize() {
    return this.usedSize;
  }

  // Utility: count of stored items
  itemCount() {
    return this.map.size;
  }

  // Debug: list keys from MRU -> LRU
  keysMRUtoLRU() {
    const arr = [];
    let cur = this.head.next;
    while (cur && cur !== this.tail) {
      arr.push({ key: cur.key, size: cur.size, expiry: cur.expiry });
      cur = cur.next;
    }
    return arr;
  }
}


const cache = new LRUCacheWithTTLAndSize(100); // capacity = 100 units

// insert key 'a' size=40, TTL 3s
cache.put('a', 'AAA', { size: 40, ttlMs: 3000 });

// insert key 'b' size=50, no TTL
cache.put('b', 'BBB', { size: 50 });

// usedSize = 90
console.log(cache.currentUsedSize()); // 90

// insert 'c' size=30 -> total would be 120 > 100 -> should evict least-recent (LRU)
cache.put('c', 'CCC', { size: 30 });
// LRU at this point is 'a' or 'b' depending on accesses. If no gets, 'a' was MRU (insert order: a then b then c)
// After insertion, eviction removes LRU item(s) until usedSize <= 100
console.log(cache.keysMRUtoLRU()); // inspect order & sizes

// TTL behavior:
setTimeout(() => {
  console.log('after 4s:', cache.get('a')); // -1 because 'a' had TTL 3s and is expired
  console.log('usedSize after lazy eviction on get:', cache.currentUsedSize());
}, 4000);

// update existing element with new size and ttl
cache.put('b', 'BBB-updated', { size: 60, ttlMs: 5000 });
// may trigger eviction if usedSize > 100 after update
