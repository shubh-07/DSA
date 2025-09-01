# Data Structures and Algorithms - Interview Preparation

## Overview
This repository contains comprehensive TypeScript implementations of fundamental data structures and algorithms, specifically designed for interview preparation for experienced professionals (7+ years).

## Structure

### 📁 Arrays
- **File**: `Arrays/arrays.ts`
- **Content**: Array-based problems and implementations
- **Key Topics**: Two Pointers, Sliding Window, Binary Search, Kadane's Algorithm
- **Interview Problems**: Two Sum, Maximum Subarray, Product of Array Except Self, Rotate Array

### 📁 LinkedLists
- **File**: `LinkedLists/linkedLists.ts`
- **Content**: Singly, doubly, and circular linked lists
- **Key Topics**: Node manipulation, cycle detection, merging
- **Interview Problems**: Reverse List, Detect Cycle, Merge Two Lists, Remove Nth Node

### 📁 Stacks
- **File**: `Stacks/stacks.ts`
- **Content**: Stack implementations and related problems
- **Key Topics**: LIFO operations, expression evaluation, monotonic stacks
- **Interview Problems**: Valid Parentheses, Min Stack, Daily Temperatures, Largest Rectangle

### 📁 Queues
- **File**: `Queues/queues.ts`
- **Content**: Queue, deque, and priority queue implementations
- **Key Topics**: FIFO operations, circular queues, priority handling
- **Interview Problems**: Implement Stack using Queues, Sliding Window Maximum

### 📁 Trees
- **File**: `Trees/trees.ts`
- **Content**: Binary trees, BST, AVL tree structures
- **Key Topics**: Tree traversals, balancing, serialization
- **Interview Problems**: Level Order Traversal, Validate BST, Lowest Common Ancestor

### 📁 Graphs
- **File**: `Graphs/graphs.ts`
- **Content**: Graph algorithms and representations
- **Key Topics**: DFS, BFS, Dijkstra, Topological Sort, Union-Find
- **Interview Problems**: Number of Islands, Course Schedule, Clone Graph, Word Ladder

### 📁 HashTables
- **File**: `HashTables/hashTables.ts`
- **Content**: Hash map and hash set implementations
- **Key Topics**: Collision handling, load factor, LRU cache
- **Interview Problems**: Two Sum, Group Anagrams, LRU Cache, First Missing Positive

### 📁 Heaps
- **File**: `Heaps/heaps.ts`
- **Content**: Min/max heaps and heap-based algorithms
- **Key Topics**: Heapify operations, priority queues, heap sort
- **Interview Problems**: Kth Largest Element, Merge K Lists, Find Median, Task Scheduler

### 📁 Tries
- **File**: `Tries/tries.ts`
- **Content**: Prefix trees and string-based data structures
- **Key Topics**: Prefix operations, autocomplete, compressed tries
- **Interview Problems**: Word Search II, Replace Words, Add and Search Words

### 📁 Sorting
- **File**: `Sorting/sorting.ts`
- **Content**: Various sorting algorithms
- **Key Topics**: Comparison vs non-comparison sorts, stability, in-place sorting
- **Algorithms**: Bubble, Selection, Insertion, Merge, Quick, Heap, Counting, Radix, Bucket

### 📁 Searching
- **File**: `Searching/searching.ts`
- **Content**: Search algorithms and techniques
- **Key Topics**: Linear vs binary search, interpolation, exponential search
- **Interview Problems**: Search in Rotated Array, Find Peak Element, Search 2D Matrix

## Key Features

### 🎯 Interview-Focused
- Real interview problems from top tech companies
- Optimal solutions with detailed complexity analysis
- Edge cases and follow-up questions covered

### 📚 Comprehensive Theory
- Time and space complexity analysis for each algorithm
- When to use each data structure
- Trade-offs and optimization techniques

### 💡 Best Practices
- Clean, readable TypeScript code
- Proper error handling and edge cases
- Industry-standard implementations

### 🔍 Problem Categories
- **Easy**: Fundamental operations and basic problems
- **Medium**: Complex algorithms and optimization problems
- **Hard**: Advanced techniques and system design problems

## Usage

```typescript
// Example: Using the implementations
import { binarySearch } from './Searching/searching';
import { MinHeap } from './Heaps/heaps';
import { Graph } from './Graphs/graphs';

// Binary search example
const sortedArray = [1, 3, 5, 7, 9, 11];
const index = binarySearch(sortedArray, 7); // Returns 3

// Min heap example
const heap = new MinHeap();
heap.insert(5);
heap.insert(3);
heap.insert(8);
console.log(heap.extractMin()); // Returns 3

// Graph example
const graph = new Graph();
graph.addVertex(1);
graph.addVertex(2);
graph.addEdge(1, 2);
const traversal = graph.bfs(1); // BFS traversal
```

## Interview Preparation Tips

### 🎯 Focus Areas for 7+ Years Experience
1. **System Design**: How data structures scale in distributed systems
2. **Optimization**: Space-time trade-offs and performance tuning
3. **Advanced Algorithms**: Complex graph algorithms, dynamic programming
4. **Real-world Applications**: When to use each data structure in production

### 📝 Study Approach
1. **Understand the Theory**: Know why algorithms work, not just how
2. **Practice Implementation**: Code from scratch without looking
3. **Analyze Complexity**: Always discuss time and space complexity
4. **Consider Edge Cases**: Handle empty inputs, duplicates, large datasets
5. **Optimize Solutions**: Start with brute force, then optimize

### 🚀 Common Interview Patterns
- **Two Pointers**: Array problems, palindromes
- **Sliding Window**: Substring problems, arrays
- **Fast & Slow Pointers**: Cycle detection, finding middle
- **Merge Intervals**: Overlapping intervals, scheduling
- **Cyclic Sort**: Missing numbers, duplicates
- **Tree DFS**: Path problems, serialization
- **Tree BFS**: Level order, minimum depth
- **Graph DFS**: Connected components, cycles
- **Graph BFS**: Shortest path, level-based problems
- **Dynamic Programming**: Optimization problems
- **Backtracking**: Permutations, combinations

## Complexity Quick Reference

| Data Structure | Access | Search | Insert | Delete | Space |
|----------------|--------|--------|--------|--------|-------|
| Array          | O(1)   | O(n)   | O(n)   | O(n)   | O(n)  |
| Linked List    | O(n)   | O(n)   | O(1)   | O(1)   | O(n)  |
| Stack          | O(n)   | O(n)   | O(1)   | O(1)   | O(n)  |
| Queue          | O(n)   | O(n)   | O(1)   | O(1)   | O(n)  |
| Hash Table     | N/A    | O(1)   | O(1)   | O(1)   | O(n)  |
| Binary Tree    | O(n)   | O(n)   | O(n)   | O(n)   | O(n)  |
| BST            | O(log n)| O(log n)| O(log n)| O(log n)| O(n) |
| AVL Tree       | O(log n)| O(log n)| O(log n)| O(log n)| O(n) |
| Min/Max Heap   | N/A    | O(n)   | O(log n)| O(log n)| O(n) |

## Running the Code

```bash
# Install TypeScript (if not already installed)
npm install -g typescript

# Compile TypeScript files
tsc filename.ts

# Run compiled JavaScript
node filename.js
```

## Contributing
Feel free to contribute additional problems, optimizations, or improvements to the existing implementations.

## License
This project is open source and available under the MIT License.