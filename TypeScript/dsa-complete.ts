/**
 * COMPLETE DSA IMPLEMENTATION - Interview Preparation
 * All data structures and algorithms in one file with examples
 */

// ============================================================================
// ARRAYS - O(1) access, O(n) search/insert/delete
// ============================================================================

// Two Sum - O(n) time, O(n) space
function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) return [map.get(complement)!, i];
        map.set(nums[i], i);
    }
    return [];
}

// Binary Search - O(log n) time, O(1) space
function binarySearch(arr: number[], target: number): number {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// ============================================================================
// LINKED LISTS - O(n) access/search, O(1) insert/delete at known position
// ============================================================================

class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
}

class LinkedList {
    head: ListNode | null = null;
    
    append(val: number): void {
        const newNode = new ListNode(val);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.next) current = current.next;
        current.next = newNode;
    }
    
    prepend(val: number): void {
        this.head = new ListNode(val, this.head);
    }
}

// Reverse Linked List - O(n) time, O(1) space
function reverseList(head: ListNode | null): ListNode | null {
    let prev = null, current = head;
    while (current) {
        const next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

// ============================================================================
// STACKS - O(1) push/pop/peek, O(n) search
// ============================================================================

class Stack<T> {
    private items: T[] = [];
    
    push(item: T): void { this.items.push(item); }
    pop(): T | undefined { return this.items.pop(); }
    peek(): T | undefined { return this.items[this.items.length - 1]; }
    isEmpty(): boolean { return this.items.length === 0; }
}

// Valid Parentheses - O(n) time, O(n) space
function isValid(s: string): boolean {
    const stack: string[] = [];
    const pairs: { [key: string]: string } = { ')': '(', '}': '{', ']': '[' };
    
    for (const char of s) {
        if (char in pairs) {
            if (stack.pop() !== pairs[char]) return false;
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}

// ============================================================================
// QUEUES - O(1) enqueue/dequeue, O(n) search
// ============================================================================

class Queue<T> {
    private items: T[] = [];
    private front = 0;
    
    enqueue(item: T): void { this.items.push(item); }
    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;
        const item = this.items[this.front++];
        if (this.front === this.items.length) {
            this.items = [];
            this.front = 0;
        }
        return item;
    }
    isEmpty(): boolean { return this.front === this.items.length; }
}

// ============================================================================
// TREES - O(log n) operations for balanced trees, O(n) worst case
// ============================================================================

class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = val === undefined ? 0 : val;
        this.left = left === undefined ? null : left;
        this.right = right === undefined ? null : right;
    }
}

class BST {
    root: TreeNode | null = null;
    
    insert(val: number): void {
        this.root = this.insertNode(this.root, val);
    }
    
    private insertNode(node: TreeNode | null, val: number): TreeNode {
        if (!node) return new TreeNode(val);
        if (val < node.val) node.left = this.insertNode(node.left, val);
        else if (val > node.val) node.right = this.insertNode(node.right, val);
        return node;
    }
    
    search(val: number): boolean {
        return this.searchNode(this.root, val);
    }
    
    private searchNode(node: TreeNode | null, val: number): boolean {
        if (!node) return false;
        if (val === node.val) return true;
        return val < node.val ? this.searchNode(node.left, val) : this.searchNode(node.right, val);
    }
}

// Level Order Traversal - O(n) time, O(w) space
function levelOrder(root: TreeNode | null): number[][] {
    if (!root) return [];
    const result: number[][] = [];
    const queue: TreeNode[] = [root];
    
    while (queue.length) {
        const levelSize = queue.length;
        const currentLevel: number[] = [];
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift()!;
            currentLevel.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        result.push(currentLevel);
    }
    return result;
}

// ============================================================================
// GRAPHS - O(V + E) for most operations
// ============================================================================

class Graph {
    private adjList: Map<number, number[]> = new Map();
    
    addVertex(vertex: number): void {
        if (!this.adjList.has(vertex)) {
            this.adjList.set(vertex, []);
        }
    }
    
    addEdge(v1: number, v2: number): void {
        this.addVertex(v1);
        this.addVertex(v2);
        this.adjList.get(v1)!.push(v2);
        this.adjList.get(v2)!.push(v1);
    }
    
    bfs(start: number): number[] {
        const visited = new Set<number>();
        const queue: number[] = [start];
        const result: number[] = [];
        
        visited.add(start);
        
        while (queue.length > 0) {
            const vertex = queue.shift()!;
            result.push(vertex);
            
            for (const neighbor of this.adjList.get(vertex) || []) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        return result;
    }
    
    dfs(start: number): number[] {
        const visited = new Set<number>();
        const result: number[] = [];
        
        const dfsHelper = (vertex: number) => {
            visited.add(vertex);
            result.push(vertex);
            
            for (const neighbor of this.adjList.get(vertex) || []) {
                if (!visited.has(neighbor)) {
                    dfsHelper(neighbor);
                }
            }
        };
        
        dfsHelper(start);
        return result;
    }
}

// ============================================================================
// HASH TABLES - O(1) average operations, O(n) worst case
// ============================================================================

class HashTable<K, V> {
    private buckets: Array<Array<{key: K, value: V}>>;
    private size = 0;
    
    constructor(private capacity = 16) {
        this.buckets = Array.from({length: capacity}, () => []);
    }
    
    private hash(key: K): number {
        const str = String(key);
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = (hash * 31 + str.charCodeAt(i)) % this.capacity;
        }
        return Math.abs(hash);
    }
    
    set(key: K, value: V): void {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (const item of bucket) {
            if (item.key === key) {
                item.value = value;
                return;
            }
        }
        
        bucket.push({key, value});
        this.size++;
    }
    
    get(key: K): V | undefined {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (const item of bucket) {
            if (item.key === key) {
                return item.value;
            }
        }
        return undefined;
    }
}

// ============================================================================
// HEAPS - O(log n) insert/extract, O(1) peek
// ============================================================================

class MinHeap {
    private heap: number[] = [];
    
    insert(value: number): void {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }
    
    extractMin(): number | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!;
        
        const min = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.heapifyDown(0);
        return min;
    }
    
    peek(): number | null {
        return this.heap.length > 0 ? this.heap[0] : null;
    }
    
    private heapifyUp(index: number): void {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[parentIndex] <= this.heap[index]) break;
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }
    
    private heapifyDown(index: number): void {
        while (2 * index + 1 < this.heap.length) {
            let minIndex = 2 * index + 1;
            const rightChild = 2 * index + 2;
            
            if (rightChild < this.heap.length && this.heap[rightChild] < this.heap[minIndex]) {
                minIndex = rightChild;
            }
            
            if (this.heap[index] <= this.heap[minIndex]) break;
            [this.heap[index], this.heap[minIndex]] = [this.heap[minIndex], this.heap[index]];
            index = minIndex;
        }
    }
}

// ============================================================================
// TRIES - O(m) operations where m is string length
// ============================================================================

class TrieNode {
    children: Map<string, TrieNode> = new Map();
    isEndOfWord = false;
}

class Trie {
    private root: TrieNode;
    
    constructor() {
        this.root = new TrieNode();
    }
    
    insert(word: string): void {
        let current = this.root;
        for (const char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char)!;
        }
        current.isEndOfWord = true;
    }
    
    search(word: string): boolean {
        let current = this.root;
        for (const char of word) {
            if (!current.children.has(char)) return false;
            current = current.children.get(char)!;
        }
        return current.isEndOfWord;
    }
    
    startsWith(prefix: string): boolean {
        let current = this.root;
        for (const char of prefix) {
            if (!current.children.has(char)) return false;
            current = current.children.get(char)!;
        }
        return true;
    }
}

// ============================================================================
// SORTING ALGORITHMS
// ============================================================================

// Quick Sort - O(n log n) average, O(n²) worst
function quickSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;
    
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    
    return [...quickSort(left), ...middle, ...quickSort(right)];
}

// Merge Sort - O(n log n) time, O(n) space
function mergeSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

function merge(left: number[], right: number[]): number[] {
    const result: number[] = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// ============================================================================
// EXAMPLES AND USAGE
// ============================================================================

function runExamples(): void {
    console.log("=== DSA Examples ===\n");
    
    // Array Examples
    console.log("1. Arrays:");
    console.log("Two Sum [2,7,11,15], target 9:", twoSum([2, 7, 11, 15], 9));
    console.log("Binary Search [1,3,5,7,9], target 5:", binarySearch([1, 3, 5, 7, 9], 5));
    
    // Linked List Examples
    console.log("\n2. Linked Lists:");
    const ll = new LinkedList();
    ll.append(1); ll.append(2); ll.append(3);
    console.log("Created linked list: 1 -> 2 -> 3");
    
    // Stack Examples
    console.log("\n3. Stacks:");
    const stack = new Stack<number>();
    stack.push(1); stack.push(2); stack.push(3);
    console.log("Stack operations - pushed 1,2,3, popped:", stack.pop());
    console.log("Valid parentheses '()[]{}':", isValid("()[]{}"));
    
    // Queue Examples
    console.log("\n4. Queues:");
    const queue = new Queue<string>();
    queue.enqueue("first"); queue.enqueue("second");
    console.log("Queue operations - enqueued 'first','second', dequeued:", queue.dequeue());
    
    // Tree Examples
    console.log("\n5. Trees:");
    const bst = new BST();
    [5, 3, 7, 2, 4, 6, 8].forEach(val => bst.insert(val));
    console.log("BST search for 4:", bst.search(4));
    console.log("BST search for 9:", bst.search(9));
    
    // Graph Examples
    console.log("\n6. Graphs:");
    const graph = new Graph();
    graph.addEdge(1, 2); graph.addEdge(1, 3); graph.addEdge(2, 4);
    console.log("Graph BFS from 1:", graph.bfs(1));
    console.log("Graph DFS from 1:", graph.dfs(1));
    
    // Hash Table Examples
    console.log("\n7. Hash Tables:");
    const hashTable = new HashTable<string, number>();
    hashTable.set("apple", 5); hashTable.set("banana", 3);
    console.log("Hash table get 'apple':", hashTable.get("apple"));
    
    // Heap Examples
    console.log("\n8. Heaps:");
    const heap = new MinHeap();
    [3, 1, 6, 5, 2, 4].forEach(val => heap.insert(val));
    console.log("Min heap extracts:", heap.extractMin(), heap.extractMin());
    
    // Trie Examples
    console.log("\n9. Tries:");
    const trie = new Trie();
    ["apple", "app", "application"].forEach(word => trie.insert(word));
    console.log("Trie search 'app':", trie.search("app"));
    console.log("Trie startsWith 'appl':", trie.startsWith("appl"));
    
    // Sorting Examples
    console.log("\n10. Sorting:");
    const unsorted = [64, 34, 25, 12, 22, 11, 90];
    console.log("Original:", unsorted);
    console.log("Quick Sort:", quickSort([...unsorted]));
    console.log("Merge Sort:", mergeSort([...unsorted]));
    
    console.log("\n=== Performance Comparison ===");
    const testArray = Array.from({length: 1000}, () => Math.floor(Math.random() * 1000));
    
    console.time("Quick Sort");
    quickSort([...testArray]);
    console.timeEnd("Quick Sort");
    
    console.time("Merge Sort");
    mergeSort([...testArray]);
    console.timeEnd("Merge Sort");
    
    console.time("Binary Search");
    const sortedArray = [...testArray].sort((a, b) => a - b);
    binarySearch(sortedArray, 500);
    console.timeEnd("Binary Search");
}

// ============================================================================
// INTERVIEW PROBLEMS SHOWCASE
// ============================================================================

// Problem 1: Find Kth Largest Element
function findKthLargest(nums: number[], k: number): number {
    const heap = new MinHeap();
    for (const num of nums) {
        heap.insert(num);
        if (heap['heap'].length > k) heap.extractMin();
    }
    return heap.peek()!;
}

// Problem 2: Number of Islands
function numIslands(grid: string[][]): number {
    if (!grid.length) return 0;
    
    const rows = grid.length, cols = grid[0].length;
    let islands = 0;
    
    const dfs = (r: number, c: number) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') return;
        grid[r][c] = '0';
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
    };
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                islands++;
                dfs(r, c);
            }
        }
    }
    return islands;
}

// Problem 3: LRU Cache
class LRUCache {
    private capacity: number;
    private cache = new Map<number, number>();
    
    constructor(capacity: number) {
        this.capacity = capacity;
    }
    
    get(key: number): number {
        if (this.cache.has(key)) {
            const value = this.cache.get(key)!;
            this.cache.delete(key);
            this.cache.set(key, value);
            return value;
        }
        return -1;
    }
    
    put(key: number, value: number): void {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
        this.cache.set(key, value);
    }
}

// Run examples
if (typeof window === 'undefined') {
    runExamples();
}

export {
    // Data Structures
    LinkedList, Stack, Queue, BST, Graph, HashTable, MinHeap, Trie,
    // Algorithms
    twoSum, binarySearch, reverseList, isValid, levelOrder, quickSort, mergeSort,
    // Interview Problems
    findKthLargest, numIslands, LRUCache
};