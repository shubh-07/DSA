/**
 * STACKS - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - LIFO (Last In, First Out) data structure
 * - Operations only at one end (top)
 * - Used in function calls, expression evaluation, backtracking
 * 
 * TIME COMPLEXITIES:
 * - Push: O(1)
 * - Pop: O(1)
 * - Peek/Top: O(1)
 * - Search: O(n)
 * 
 * SPACE COMPLEXITY: O(n)
 */

// Array-based Stack Implementation
export class ArrayStack<T> {
    private items: T[] = [];
    
    push(item: T): void {
        this.items.push(item);
    }
    
    pop(): T | undefined {
        return this.items.pop();
    }
    
    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }
    
    isEmpty(): boolean {
        return this.items.length === 0;
    }
    
    size(): number {
        return this.items.length;
    }
}

// Linked List-based Stack Implementation
class StackNode<T> {
    data: T;
    next: StackNode<T> | null;
    constructor(data: T) {
        this.data = data;
        this.next = null;
    }
}

export class LinkedStack<T> {
    private top: StackNode<T> | null = null;
    
    push(data: T): void {
        const newNode = new StackNode(data);
        newNode.next = this.top;
        this.top = newNode;
    }
    
    pop(): T | undefined {
        if (!this.top) return undefined;
        const data = this.top.data;
        this.top = this.top.next;
        return data;
    }
    
    peek(): T | undefined {
        return this.top?.data;
    }
    
    isEmpty(): boolean {
        return this.top === null;
    }
}

// Interview Problems

// Valid Parentheses - O(n) time, O(n) space
export function isValid(s: string): boolean {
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

// Min Stack - O(1) for all operations
export class MinStack {
    private stack: number[] = [];
    private minStack: number[] = [];
    
    push(val: number): void {
        this.stack.push(val);
        if (this.minStack.length === 0 || val <= this.getMin()) {
            this.minStack.push(val);
        }
    }
    
    pop(): void {
        const popped = this.stack.pop();
        if (popped === this.getMin()) {
            this.minStack.pop();
        }
    }
    
    top(): number {
        return this.stack[this.stack.length - 1];
    }
    
    getMin(): number {
        return this.minStack[this.minStack.length - 1];
    }
}

// Evaluate Reverse Polish Notation - O(n) time, O(n) space
export function evalRPN(tokens: string[]): number {
    const stack: number[] = [];
    const operators = new Set(['+', '-', '*', '/']);
    
    for (const token of tokens) {
        if (operators.has(token)) {
            const b = stack.pop()!;
            const a = stack.pop()!;
            switch (token) {
                case '+': stack.push(a + b); break;
                case '-': stack.push(a - b); break;
                case '*': stack.push(a * b); break;
                case '/': stack.push(Math.trunc(a / b)); break;
            }
        } else {
            stack.push(parseInt(token));
        }
    }
    return stack[0];
}

// Daily Temperatures - O(n) time, O(n) space
export function dailyTemperatures(temperatures: number[]): number[] {
    const result = new Array(temperatures.length).fill(0);
    const stack: number[] = [];
    
    for (let i = 0; i < temperatures.length; i++) {
        while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            const index = stack.pop()!;
            result[index] = i - index;
        }
        stack.push(i);
    }
    return result;
}

// Largest Rectangle in Histogram - O(n) time, O(n) space
export function largestRectangleArea(heights: number[]): number {
    const stack: number[] = [];
    let maxArea = 0;
    
    for (let i = 0; i <= heights.length; i++) {
        const currentHeight = i === heights.length ? 0 : heights[i];
        
        while (stack.length && currentHeight < heights[stack[stack.length - 1]]) {
            const height = heights[stack.pop()!];
            const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }
    return maxArea;
}

// Implement Queue using Stacks - O(1) amortized for dequeue
export class MyQueue {
    private inStack: number[] = [];
    private outStack: number[] = [];
    
    push(x: number): void {
        this.inStack.push(x);
    }
    
    pop(): number {
        this.peek();
        return this.outStack.pop()!;
    }
    
    peek(): number {
        if (this.outStack.length === 0) {
            while (this.inStack.length > 0) {
                this.outStack.push(this.inStack.pop()!);
            }
        }
        return this.outStack[this.outStack.length - 1];
    }
    
    empty(): boolean {
        return this.inStack.length === 0 && this.outStack.length === 0;
    }
}