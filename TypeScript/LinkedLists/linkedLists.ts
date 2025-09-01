/**
 * LINKED LISTS - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Dynamic data structure with nodes containing data and pointer(s)
 * - No random access, sequential traversal required
 * - Efficient insertion/deletion at any position
 * 
 * TIME COMPLEXITIES:
 * - Access: O(n)
 * - Search: O(n)
 * - Insert: O(1) if position known, O(n) to find position
 * - Delete: O(1) if position known, O(n) to find position
 * 
 * SPACE COMPLEXITY: O(n)
 */

// Singly Linked List Node
export class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
}

// Singly Linked List Implementation
export class SinglyLinkedList {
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
    
    delete(val: number): void {
        if (!this.head) return;
        if (this.head.val === val) {
            this.head = this.head.next;
            return;
        }
        let current = this.head;
        while (current.next && current.next.val !== val) {
            current = current.next;
        }
        if (current.next) current.next = current.next.next;
    }
}

// Doubly Linked List Node
export class DoublyListNode {
    val: number;
    next: DoublyListNode | null;
    prev: DoublyListNode | null;
    constructor(val?: number) {
        this.val = val === undefined ? 0 : val;
        this.next = null;
        this.prev = null;
    }
}

// Doubly Linked List Implementation
export class DoublyLinkedList {
    head: DoublyListNode | null = null;
    tail: DoublyListNode | null = null;
    
    append(val: number): void {
        const newNode = new DoublyListNode(val);
        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }
        this.tail!.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
    }
    
    prepend(val: number): void {
        const newNode = new DoublyListNode(val);
        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }
        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
    }
}

// Circular Linked List
export class CircularLinkedList {
    head: ListNode | null = null;
    
    append(val: number): void {
        const newNode = new ListNode(val);
        if (!this.head) {
            this.head = newNode;
            newNode.next = newNode;
            return;
        }
        let current = this.head;
        while (current.next !== this.head) current = current.next!;
        current.next = newNode;
        newNode.next = this.head;
    }
}

// Interview Problems

// Reverse Linked List - O(n) time, O(1) space
export function reverseList(head: ListNode | null): ListNode | null {
    let prev = null, current = head;
    while (current) {
        const next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

// Detect Cycle - Floyd's Algorithm - O(n) time, O(1) space
export function hasCycle(head: ListNode | null): boolean {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow!.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}

// Find Middle Node - O(n) time, O(1) space
export function findMiddle(head: ListNode | null): ListNode | null {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow!.next;
        fast = fast.next.next;
    }
    return slow;
}

// Merge Two Sorted Lists - O(m+n) time, O(1) space
export function mergeTwoLists(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    const dummy = new ListNode(0);
    let current = dummy;
    
    while (l1 && l2) {
        if (l1.val <= l2.val) {
            current.next = l1;
            l1 = l1.next;
        } else {
            current.next = l2;
            l2 = l2.next;
        }
        current = current.next;
    }
    current.next = l1 || l2;
    return dummy.next;
}

// Remove Nth Node From End - O(n) time, O(1) space
export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    const dummy = new ListNode(0, head);
    let first = dummy, second = dummy;
    
    for (let i = 0; i <= n; i++) first = first.next!;
    while (first) {
        first = first.next!;
        second = second.next!;
    }
    second.next = second.next!.next;
    return dummy.next;
}