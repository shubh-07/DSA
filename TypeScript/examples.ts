/**
 * DSA EXAMPLES - Running examples using implementations from separate files
 */

// Import all implementations
import { twoSum, maxSubarraySum, binarySearch } from "./Arrays/arrays";
import {
  SinglyLinkedList,
  reverseList,
  hasCycle,
  ListNode,
} from "./LinkedLists/linkedLists";
import { ArrayStack, isValid, MinStack } from "./Stacks/stacks";
import { ArrayQueue, PriorityQueue, maxSlidingWindow } from "./Queues/queues";
import { BST, levelOrder, maxDepth, TreeNode } from "./Trees/trees";
import { Graph, numIslands, UnionFind } from "./Graphs/graphs";
import { HashTable, LRUCache, groupAnagrams } from "./HashTables/hashTables";
import { MinHeap, findKthLargest, MedianFinder } from "./Heaps/heaps";
import { Trie, WordDictionary } from "./Tries/tries";
import { quickSort, mergeSort, heapSort } from "./Sorting/sorting";
import {
  binarySearch as search,
  searchRotated,
  findMin,
} from "./Searching/searching";

function runAllExamples(): void {
  console.log("🚀 DSA Implementation Examples\n");

  // Arrays Examples
  console.log("📊 ARRAYS:");
  console.log("Two Sum [2,7,11,15], target 9:", twoSum([2, 7, 11, 15], 9));
  console.log(
    "Max Subarray Sum [4,2,1,7,8,1,2,8,1,0], k=3:",
    maxSubarraySum([4, 2, 1, 7, 8, 1, 2, 8, 1, 0], 3)
  );
  console.log(
    "Binary Search [1,3,5,7,9], target 5:",
    binarySearch([1, 3, 5, 7, 9], 5)
  );

  // Linked Lists Examples
  console.log("\n🔗 LINKED LISTS:");
  const ll = new SinglyLinkedList();
  ll.append(1);
  ll.append(2);
  ll.append(3);
  console.log("Created list: 1->2->3");

  const head = new ListNode(1, new ListNode(2, new ListNode(3)));
  const reversed = reverseList(head);
  console.log("Reversed list created");
  console.log("Reversed List. ", reversed);

  // Stacks Examples
  console.log("\n📚 STACKS:");
  const stack = new ArrayStack<number>();
  stack.push(1);
  stack.push(2);
  stack.push(3);
  console.log("Stack pushed 1,2,3, popped:", stack.pop());
  console.log("Valid parentheses '()[]{}': ", isValid("()[]{}"));

  const minStack = new MinStack();
  minStack.push(-2);
  minStack.push(0);
  minStack.push(-3);
  console.log("Min stack minimum:", minStack.getMin());

  // Queues Examples
  console.log("\n🎯 QUEUES:");
  const queue = new ArrayQueue<string>();
  queue.enqueue("first");
  queue.enqueue("second");
  console.log("Queue dequeued:", queue.dequeue());

  const pq = new PriorityQueue<string>();
  pq.enqueue("low", 3);
  pq.enqueue("high", 1);
  pq.enqueue("medium", 2);
  console.log("Priority queue dequeued:", pq.dequeue());

  console.log(
    "Sliding window max [1,3,-1,-3,5,3,6,7], k=3:",
    maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)
  );

  // Trees Examples
  console.log("\n🌳 TREES:");
  const bst = new BST();
  [5, 3, 7, 2, 4, 6, 8].forEach((val) => bst.insert(val));
  console.log("BST search 4:", bst.search(4));

  const root = new TreeNode(
    3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
  );
  console.log("Level order traversal:", levelOrder(root));
  console.log("Max depth:", maxDepth(root));

  // Graphs Examples
  console.log("\n🕸️ GRAPHS:");
  const graph = new Graph();
  graph.addEdge(1, 2);
  graph.addEdge(1, 3);
  graph.addEdge(2, 4);
  console.log("Graph BFS from 1:", graph.bfs(1));
  console.log("Graph DFS from 1:", graph.dfs(1));

  const grid = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"],
  ];
  console.log("Number of islands:", numIslands(grid));

  // Hash Tables Examples
  console.log("\n🗂️ HASH TABLES:");
  const hashTable = new HashTable<string, number>();
  hashTable.set("apple", 5);
  hashTable.set("banana", 3);
  console.log("Hash table get 'apple':", hashTable.get("apple"));

  const lru = new LRUCache(2);
  lru.put(1, 1);
  lru.put(2, 2);
  console.log("LRU get 1:", lru.get(1));
  lru.put(3, 3);
  console.log("LRU get 2 (evicted):", lru.get(2));

  console.log(
    "Group anagrams:",
    groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
  );

  // Heaps Examples
  console.log("\n⛰️ HEAPS:");
  const heap = new MinHeap();
  [3, 1, 6, 5, 2, 4].forEach((val) => heap.insert(val));
  console.log("Min heap extracts:", heap.extractMin(), heap.extractMin());
  console.log(
    "Kth largest in [3,2,1,5,6,4], k=2:",
    findKthLargest([3, 2, 1, 5, 6, 4], 2)
  );

  const medianFinder = new MedianFinder();
  [1, 2, 3, 4, 5].forEach((num) => medianFinder.addNum(num));
  console.log("Median of [1,2,3,4,5]:", medianFinder.findMedian());

  // Tries Examples
  console.log("\n🌲 TRIES:");
  const trie = new Trie();
  ["apple", "app", "application"].forEach((word) => trie.insert(word));
  console.log("Trie search 'app':", trie.search("app"));
  console.log("Trie startsWith 'appl':", trie.startsWith("appl"));

  const wordDict = new WordDictionary();
  wordDict.addWord("bad");
  wordDict.addWord("dad");
  wordDict.addWord("mad");
  console.log("Word dictionary search 'pad':", wordDict.search("pad"));
  console.log("Word dictionary search '.ad':", wordDict.search(".ad"));

  // Sorting Examples
  console.log("\n🔄 SORTING:");
  const unsorted = [64, 34, 25, 12, 22, 11, 90];
  console.log("Original:", unsorted);
  console.log("Quick Sort:", quickSort([...unsorted]));
  console.log("Merge Sort:", mergeSort([...unsorted]));
  console.log("Heap Sort:", heapSort([...unsorted]));

  // Searching Examples
  console.log("\n🔍 SEARCHING:");
  const sorted = [1, 3, 5, 7, 9, 11, 13, 15];
  console.log("Binary search for 7:", search(sorted, 7));
  console.log(
    "Search in rotated [4,5,6,7,0,1,2], target 0:",
    searchRotated([4, 5, 6, 7, 0, 1, 2], 0)
  );
  console.log("Find min in rotated [3,4,5,1,2]:", findMin([3, 4, 5, 1, 2]));

  // Performance Comparison
  console.log("\n⚡ PERFORMANCE COMPARISON:");
  const testData = Array.from({ length: 1000 }, () =>
    Math.floor(Math.random() * 1000)
  );

  console.time("Quick Sort 1000 elements");
  quickSort([...testData]);
  console.timeEnd("Quick Sort 1000 elements");

  console.time("Merge Sort 1000 elements");
  mergeSort([...testData]);
  console.timeEnd("Merge Sort 1000 elements");

  console.time("Heap Sort 1000 elements");
  heapSort([...testData]);
  console.timeEnd("Heap Sort 1000 elements");

  // Real Interview Scenarios
  console.log("\n🎯 INTERVIEW SCENARIOS:");

  // Scenario 1: Design a cache system
  console.log("Scenario 1 - LRU Cache:");
  const cache = new LRUCache(3);
  cache.put(1, 10);
  cache.put(2, 20);
  cache.put(3, 30);
  console.log("Cache operations completed");

  // Scenario 2: Find shortest path
  console.log("Scenario 2 - Graph traversal for shortest path:");
  const pathGraph = new Graph();
  pathGraph.addEdge(0, 1);
  pathGraph.addEdge(0, 2);
  pathGraph.addEdge(1, 3);
  pathGraph.addEdge(2, 3);
  console.log("BFS path from 0:", pathGraph.bfs(0));

  // Scenario 3: Auto-complete system
  console.log("Scenario 3 - Auto-complete with Trie:");
  const autoComplete = new Trie();
  ["hello", "help", "hero", "her", "he"].forEach((word) =>
    autoComplete.insert(word)
  );
  console.log("Words starting with 'he':", autoComplete.startsWith("he"));

  // Scenario 4: Top K elements
  console.log("Scenario 4 - Top K frequent elements:");
  const frequencies = [1, 1, 1, 2, 2, 3];
  console.log(
    "Top 2 frequent in [1,1,1,2,2,3]:",
    findKthLargest(frequencies, 2)
  );

  console.log("\n✅ All examples completed successfully!");
}

// Union-Find example for advanced graph problems
function unionFindExample(): void {
  console.log("\n🔗 UNION-FIND EXAMPLE:");
  const uf = new UnionFind(5);
  uf.union(0, 1);
  uf.union(1, 2);
  uf.union(3, 4);
  console.log("Connected components after unions:");
  console.log("0 and 2 connected:", uf.connected(0, 2));
  console.log("0 and 3 connected:", uf.connected(0, 3));
}

// Advanced examples for senior interviews
function advancedExamples(): void {
  console.log("\n🎓 ADVANCED EXAMPLES:");

  // Complex data structure usage
  const complexExample = () => {
    const priorityQueue = new PriorityQueue<{
      task: string;
      deadline: number;
    }>();
    priorityQueue.enqueue({ task: "urgent", deadline: 1 }, 1);
    priorityQueue.enqueue({ task: "normal", deadline: 5 }, 5);
    priorityQueue.enqueue({ task: "critical", deadline: 0 }, 0);

    console.log("Task scheduler - next task:", priorityQueue.dequeue());
  };

  complexExample();

  // Multi-level data structure
  const multiLevel = () => {
    const graphWithHeaps = new Map<number, MinHeap>();
    graphWithHeaps.set(1, new MinHeap());
    graphWithHeaps.get(1)!.insert(10);
    graphWithHeaps.get(1)!.insert(5);

    console.log("Graph node 1 min value:", graphWithHeaps.get(1)!.peek());
  };

  multiLevel();
}

// Run all examples
if (typeof window === "undefined") {
  runAllExamples();
  unionFindExample();
  advancedExamples();
}

export { runAllExamples, unionFindExample, advancedExamples };
