/**
 * QUEUES - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - FIFO (First In, First Out) data structure
 * - Operations at both ends: enqueue at rear, dequeue at front
 * - Used in BFS, scheduling, buffering
 * 
 * TIME COMPLEXITIES:
 * - Enqueue: O(1)
 * - Dequeue: O(1)
 * - Front/Rear: O(1)
 * - Search: O(n)
 * 
 * SPACE COMPLEXITY: O(n)
 */

// Array-based Queue Implementation
export class ArrayQueue<T> {
    private items: T[] = [];
    private front = 0;
    
    enqueue(item: T): void {
        this.items.push(item);
    }
    
    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;
        const item = this.items[this.front];
        this.front++;
        
        // Reset when queue becomes empty
        if (this.front === this.items.length) {
            this.items = [];
            this.front = 0;
        }
        return item;
    }
    
    peek(): T | undefined {
        return this.isEmpty() ? undefined : this.items[this.front];
    }
    
    isEmpty(): boolean {
        return this.front === this.items.length;
    }
    
    size(): number {
        return this.items.length - this.front;
    }
}

// Linked List-based Queue Implementation
class QueueNode<T> {
    data: T;
    next: QueueNode<T> | null;
    constructor(data: T) {
        this.data = data;
        this.next = null;
    }
}

export class LinkedQueue<T> {
    private front: QueueNode<T> | null = null;
    private rear: QueueNode<T> | null = null;
    
    enqueue(data: T): void {
        const newNode = new QueueNode(data);
        if (!this.rear) {
            this.front = this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
    }
    
    dequeue(): T | undefined {
        if (!this.front) return undefined;
        const data = this.front.data;
        this.front = this.front.next;
        if (!this.front) this.rear = null;
        return data;
    }
    
    peek(): T | undefined {
        return this.front?.data;
    }
    
    isEmpty(): boolean {
        return this.front === null;
    }
}

// Circular Queue Implementation
export class CircularQueue {
    private queue: number[];
    private front = 0;
    private rear = -1;
    private count = 0;
    
    constructor(private capacity: number) {
        this.queue = new Array(capacity);
    }
    
    enQueue(value: number): boolean {
        if (this.isFull()) return false;
        this.rear = (this.rear + 1) % this.capacity;
        this.queue[this.rear] = value;
        this.count++;
        return true;
    }
    
    deQueue(): boolean {
        if (this.isEmpty()) return false;
        this.front = (this.front + 1) % this.capacity;
        this.count--;
        return true;
    }
    
    Front(): number {
        return this.isEmpty() ? -1 : this.queue[this.front];
    }
    
    Rear(): number {
        return this.isEmpty() ? -1 : this.queue[this.rear];
    }
    
    isEmpty(): boolean {
        return this.count === 0;
    }
    
    isFull(): boolean {
        return this.count === this.capacity;
    }
}

// Deque (Double-ended Queue) Implementation
export class Deque<T> {
    private items: T[] = [];
    
    addFront(item: T): void {
        this.items.unshift(item);
    }
    
    addRear(item: T): void {
        this.items.push(item);
    }
    
    removeFront(): T | undefined {
        return this.items.shift();
    }
    
    removeRear(): T | undefined {
        return this.items.pop();
    }
    
    peekFront(): T | undefined {
        return this.items[0];
    }
    
    peekRear(): T | undefined {
        return this.items[this.items.length - 1];
    }
    
    isEmpty(): boolean {
        return this.items.length === 0;
    }
    
    size(): number {
        return this.items.length;
    }
}

// Priority Queue Implementation (Min Heap)
export class PriorityQueue<T> {
    private heap: { item: T; priority: number }[] = [];
    
    enqueue(item: T, priority: number): void {
        this.heap.push({ item, priority });
        this.heapifyUp(this.heap.length - 1);
    }
    
    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;
        if (this.heap.length === 1) return this.heap.pop()!.item;
        
        const min = this.heap[0].item;
        this.heap[0] = this.heap.pop()!;
        this.heapifyDown(0);
        return min;
    }
    
    peek(): T | undefined {
        return this.isEmpty() ? undefined : this.heap[0].item;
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
        while (true) {
            let minIndex = index;
            const leftChild = 2 * index + 1;
            const rightChild = 2 * index + 2;
            
            if (leftChild < this.heap.length && 
                this.heap[leftChild].priority < this.heap[minIndex].priority) {
                minIndex = leftChild;
            }
            
            if (rightChild < this.heap.length && 
                this.heap[rightChild].priority < this.heap[minIndex].priority) {
                minIndex = rightChild;
            }
            
            if (minIndex === index) break;
            [this.heap[index], this.heap[minIndex]] = [this.heap[minIndex], this.heap[index]];
            index = minIndex;
        }
    }
}

// Interview Problems

// Implement Stack using Queues - O(n) for push, O(1) for pop
export class MyStack {
    private q1: number[] = [];
    private q2: number[] = [];
    
    push(x: number): void {
        this.q2.push(x);
        while (this.q1.length > 0) {
            this.q2.push(this.q1.shift()!);
        }
        [this.q1, this.q2] = [this.q2, this.q1];
    }
    
    pop(): number {
        return this.q1.shift()!;
    }
    
    top(): number {
        return this.q1[0];
    }
    
    empty(): boolean {
        return this.q1.length === 0;
    }
}

// Sliding Window Maximum - O(n) time, O(k) space
export function maxSlidingWindow(nums: number[], k: number): number[] {
    const result: number[] = [];
    const deque: number[] = [];
    
    for (let i = 0; i < nums.length; i++) {
        // Remove indices outside window
        while (deque.length && deque[0] <= i - k) {
            deque.shift();
        }
        
        // Remove smaller elements
        while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
            deque.pop();
        }
        
        deque.push(i);
        
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }
    return result;
}