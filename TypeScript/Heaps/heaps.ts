/**
 * HEAPS - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Complete binary tree with heap property
 * - Min Heap: parent ≤ children, Max Heap: parent ≥ children
 * - Array representation: parent at i, children at 2i+1 and 2i+2
 * - Used in priority queues, heap sort, finding kth largest/smallest
 * 
 * TIME COMPLEXITIES:
 * - Insert: O(log n)
 * - Extract Min/Max: O(log n)
 * - Peek: O(1)
 * - Build Heap: O(n)
 * - Heap Sort: O(n log n)
 * 
 * SPACE COMPLEXITY: O(n)
 */

// Min Heap Implementation
export class MinHeap {
    private heap: number[] = [];
    
    private getParentIndex(index: number): number {
        return Math.floor((index - 1) / 2);
    }
    
    private getLeftChildIndex(index: number): number {
        return 2 * index + 1;
    }
    
    private getRightChildIndex(index: number): number {
        return 2 * index + 2;
    }
    
    private swap(i: number, j: number): void {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    
    // Insert element - O(log n)
    insert(value: number): void {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }
    
    // Extract minimum - O(log n)
    extractMin(): number | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!;
        
        const min = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.heapifyDown(0);
        return min;
    }
    
    // Peek minimum - O(1)
    peek(): number | null {
        return this.heap.length > 0 ? this.heap[0] : null;
    }
    
    // Get size - O(1)
    size(): number {
        return this.heap.length;
    }
    
    // Check if empty - O(1)
    isEmpty(): boolean {
        return this.heap.length === 0;
    }
    
    private heapifyUp(index: number): void {
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            if (this.heap[parentIndex] <= this.heap[index]) break;
            this.swap(parentIndex, index);
            index = parentIndex;
        }
    }
    
    private heapifyDown(index: number): void {
        while (this.getLeftChildIndex(index) < this.heap.length) {
            let smallerChildIndex = this.getLeftChildIndex(index);
            const rightChildIndex = this.getRightChildIndex(index);
            
            if (rightChildIndex < this.heap.length && 
                this.heap[rightChildIndex] < this.heap[smallerChildIndex]) {
                smallerChildIndex = rightChildIndex;
            }
            
            if (this.heap[index] <= this.heap[smallerChildIndex]) break;
            this.swap(index, smallerChildIndex);
            index = smallerChildIndex;
        }
    }
    
    // Build heap from array - O(n)
    static buildHeap(arr: number[]): MinHeap {
        const heap = new MinHeap();
        heap.heap = [...arr];
        
        // Start from last non-leaf node and heapify down
        for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
            heap.heapifyDown(i);
        }
        
        return heap;
    }
    
    // Get array representation
    toArray(): number[] {
        return [...this.heap];
    }
}

// Max Heap Implementation
export class MaxHeap {
    private heap: number[] = [];
    
    private getParentIndex(index: number): number {
        return Math.floor((index - 1) / 2);
    }
    
    private getLeftChildIndex(index: number): number {
        return 2 * index + 1;
    }
    
    private getRightChildIndex(index: number): number {
        return 2 * index + 2;
    }
    
    private swap(i: number, j: number): void {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    
    insert(value: number): void {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }
    
    extractMax(): number | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!;
        
        const max = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.heapifyDown(0);
        return max;
    }
    
    peek(): number | null {
        return this.heap.length > 0 ? this.heap[0] : null;
    }
    
    size(): number {
        return this.heap.length;
    }
    
    isEmpty(): boolean {
        return this.heap.length === 0;
    }
    
    private heapifyUp(index: number): void {
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            if (this.heap[parentIndex] >= this.heap[index]) break;
            this.swap(parentIndex, index);
            index = parentIndex;
        }
    }
    
    private heapifyDown(index: number): void {
        while (this.getLeftChildIndex(index) < this.heap.length) {
            let largerChildIndex = this.getLeftChildIndex(index);
            const rightChildIndex = this.getRightChildIndex(index);
            
            if (rightChildIndex < this.heap.length && 
                this.heap[rightChildIndex] > this.heap[largerChildIndex]) {
                largerChildIndex = rightChildIndex;
            }
            
            if (this.heap[index] >= this.heap[largerChildIndex]) break;
            this.swap(index, largerChildIndex);
            index = largerChildIndex;
        }
    }
    
    toArray(): number[] {
        return [...this.heap];
    }
}

// Generic Priority Queue
export class PriorityQueue<T> {
    private heap: Array<{item: T, priority: number}> = [];
    
    enqueue(item: T, priority: number): void {
        this.heap.push({item, priority});
        this.heapifyUp(this.heap.length - 1);
    }
    
    dequeue(): T | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!.item;
        
        const min = this.heap[0].item;
        this.heap[0] = this.heap.pop()!;
        this.heapifyDown(0);
        return min;
    }
    
    peek(): T | null {
        return this.heap.length > 0 ? this.heap[0].item : null;
    }
    
    size(): number {
        return this.heap.length;
    }
    
    isEmpty(): boolean {
        return this.heap.length === 0;
    }
    
    private heapifyUp(index: number): void {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[parentIndex].priority <= this.heap[index].priority) break;
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }
    
    private heapifyDown(index: number): void {
        while (2 * index + 1 < this.heap.length) {
            let minIndex = 2 * index + 1;
            const rightChild = 2 * index + 2;
            
            if (rightChild < this.heap.length && 
                this.heap[rightChild].priority < this.heap[minIndex].priority) {
                minIndex = rightChild;
            }
            
            if (this.heap[index].priority <= this.heap[minIndex].priority) break;
            [this.heap[index], this.heap[minIndex]] = [this.heap[minIndex], this.heap[index]];
            index = minIndex;
        }
    }
}

// Interview Problems

// Kth Largest Element in Array - O(n log k) time, O(k) space
export function findKthLargest(nums: number[], k: number): number {
    const minHeap = new MinHeap();
    
    for (const num of nums) {
        minHeap.insert(num);
        if (minHeap.size() > k) {
            minHeap.extractMin();
        }
    }
    
    return minHeap.peek()!;
}

// Top K Frequent Elements - O(n log k) time, O(n) space
export function topKFrequent(nums: number[], k: number): number[] {
    const frequencyMap = new Map<number, number>();
    
    // Count frequencies
    for (const num of nums) {
        frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
    }
    
    // Use min heap to keep top k frequent elements
    const minHeap = new PriorityQueue<number>();
    
    for (const [num, freq] of frequencyMap) {
        minHeap.enqueue(num, freq);
        if (minHeap.size() > k) {
            minHeap.dequeue();
        }
    }
    
    const result: number[] = [];
    while (!minHeap.isEmpty()) {
        result.unshift(minHeap.dequeue()!);
    }
    
    return result;
}

// Merge K Sorted Lists - O(n log k) time, O(k) space
class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
}

export function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
    const minHeap = new PriorityQueue<ListNode>();
    
    // Add first node of each list to heap
    for (const list of lists) {
        if (list) {
            minHeap.enqueue(list, list.val);
        }
    }
    
    const dummy = new ListNode(0);
    let current = dummy;
    
    while (!minHeap.isEmpty()) {
        const node = minHeap.dequeue()!;
        current.next = node;
        current = current.next;
        
        if (node.next) {
            minHeap.enqueue(node.next, node.next.val);
        }
    }
    
    return dummy.next;
}

// Find Median from Data Stream - O(log n) insert, O(1) median
export class MedianFinder {
    private maxHeap = new MaxHeap(); // Lower half
    private minHeap = new MinHeap(); // Upper half
    
    addNum(num: number): void {
        // Add to max heap first
        this.maxHeap.insert(num);
        
        // Balance: move max from maxHeap to minHeap
        this.minHeap.insert(this.maxHeap.extractMax()!);
        
        // Ensure maxHeap has equal or one more element
        if (this.minHeap.size() > this.maxHeap.size()) {
            this.maxHeap.insert(this.minHeap.extractMin()!);
        }
    }
    
    findMedian(): number {
        if (this.maxHeap.size() > this.minHeap.size()) {
            return this.maxHeap.peek()!;
        }
        return (this.maxHeap.peek()! + this.minHeap.peek()!) / 2;
    }
}

// Heap Sort Implementation - O(n log n) time, O(1) space
export function heapSort(arr: number[]): number[] {
    const result = [...arr];
    const n = result.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(result, n, i);
    }
    
    // Extract elements one by one
    for (let i = n - 1; i > 0; i--) {
        [result[0], result[i]] = [result[i], result[0]];
        heapify(result, i, 0);
    }
    
    return result;
}

function heapify(arr: number[], n: number, i: number): void {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}

// Sliding Window Maximum - O(n log k) time using heap
export function maxSlidingWindow(nums: number[], k: number): number[] {
    const result: number[] = [];
    const maxHeap = new PriorityQueue<{value: number, index: number}>();
    
    for (let i = 0; i < nums.length; i++) {
        // Add current element
        maxHeap.enqueue({value: nums[i], index: i}, -nums[i]); // Negative for max heap
        
        // Remove elements outside window
        while (!maxHeap.isEmpty() && maxHeap.peek()!.index <= i - k) {
            maxHeap.dequeue();
        }
        
        // Add to result if window is complete
        if (i >= k - 1) {
            result.push(maxHeap.peek()!.value);
        }
    }
    
    return result;
}

// Task Scheduler - O(n log k) time where k is unique tasks
export function leastInterval(tasks: string[], n: number): number {
    const taskCount = new Map<string, number>();
    
    // Count task frequencies
    for (const task of tasks) {
        taskCount.set(task, (taskCount.get(task) || 0) + 1);
    }
    
    // Use max heap to always process most frequent task
    const maxHeap = new MaxHeap();
    for (const count of taskCount.values()) {
        maxHeap.insert(count);
    }
    
    let time = 0;
    const queue: Array<{count: number, availableTime: number}> = [];
    
    while (!maxHeap.isEmpty() || queue.length > 0) {
        time++;
        
        // Add back available tasks
        if (queue.length > 0 && queue[0].availableTime === time) {
            const {count} = queue.shift()!;
            maxHeap.insert(count);
        }
        
        // Process most frequent task
        if (!maxHeap.isEmpty()) {
            const count = maxHeap.extractMax()! - 1;
            if (count > 0) {
                queue.push({count, availableTime: time + n + 1});
            }
        }
    }
    
    return time;
}