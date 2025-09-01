/**
 * HASH TABLES - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Key-value pairs with O(1) average access time
 * - Hash function maps keys to array indices
 * - Collision handling: Chaining (linked lists) or Open Addressing (probing)
 * - Load factor = n/m (items/buckets), keep < 0.75 for good performance
 * 
 * TIME COMPLEXITIES:
 * - Search: O(1) average, O(n) worst case
 * - Insert: O(1) average, O(n) worst case
 * - Delete: O(1) average, O(n) worst case
 * 
 * SPACE COMPLEXITY: O(n)
 */

// Hash Table with Chaining Implementation
class HashNode<K, V> {
    key: K;
    value: V;
    next: HashNode<K, V> | null = null;
    
    constructor(key: K, value: V) {
        this.key = key;
        this.value = value;
    }
}

export class HashTable<K, V> {
    private buckets: Array<HashNode<K, V> | null>;
    private size = 0;
    private capacity: number;
    
    constructor(capacity = 16) {
        this.capacity = capacity;
        this.buckets = new Array(capacity).fill(null);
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
        
        if (!this.buckets[index]) {
            this.buckets[index] = new HashNode(key, value);
            this.size++;
        } else {
            let current = this.buckets[index];
            while (current) {
                if (current.key === key) {
                    current.value = value;
                    return;
                }
                if (!current.next) break;
                current = current.next;
            }
            current!.next = new HashNode(key, value);
            this.size++;
        }
        
        // Resize if load factor > 0.75
        if (this.size > this.capacity * 0.75) {
            this.resize();
        }
    }
    
    get(key: K): V | undefined {
        const index = this.hash(key);
        let current = this.buckets[index];
        
        while (current) {
            if (current.key === key) {
                return current.value;
            }
            current = current.next;
        }
        return undefined;
    }
    
    delete(key: K): boolean {
        const index = this.hash(key);
        
        if (!this.buckets[index]) return false;
        
        if (this.buckets[index]!.key === key) {
            this.buckets[index] = this.buckets[index]!.next;
            this.size--;
            return true;
        }
        
        let current = this.buckets[index];
        while (current!.next) {
            if (current!.next.key === key) {
                current!.next = current!.next.next;
                this.size--;
                return true;
            }
            current = current!.next;
        }
        return false;
    }
    
    has(key: K): boolean {
        return this.get(key) !== undefined;
    }
    
    private resize(): void {
        const oldBuckets = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0;
        
        for (const head of oldBuckets) {
            let current = head;
            while (current) {
                this.set(current.key, current.value);
                current = current.next;
            }
        }
    }
    
    keys(): K[] {
        const keys: K[] = [];
        for (const head of this.buckets) {
            let current = head;
            while (current) {
                keys.push(current.key);
                current = current.next;
            }
        }
        return keys;
    }
    
    values(): V[] {
        const values: V[] = [];
        for (const head of this.buckets) {
            let current = head;
            while (current) {
                values.push(current.value);
                current = current.next;
            }
        }
        return values;
    }
}

// Hash Set Implementation
export class HashSet<T> {
    private table: HashTable<T, boolean>;
    
    constructor(capacity?: number) {
        this.table = new HashTable<T, boolean>(capacity);
    }
    
    add(value: T): void {
        this.table.set(value, true);
    }
    
    has(value: T): boolean {
        return this.table.has(value);
    }
    
    delete(value: T): boolean {
        return this.table.delete(value);
    }
    
    values(): T[] {
        return this.table.keys();
    }
}

// LRU Cache Implementation using Hash Table + Doubly Linked List
class LRUNode {
    key: number;
    value: number;
    prev: LRUNode | null = null;
    next: LRUNode | null = null;
    
    constructor(key: number, value: number) {
        this.key = key;
        this.value = value;
    }
}

export class LRUCache {
    private capacity: number;
    private cache = new Map<number, LRUNode>();
    private head = new LRUNode(0, 0);
    private tail = new LRUNode(0, 0);
    
    constructor(capacity: number) {
        this.capacity = capacity;
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    
    get(key: number): number {
        if (this.cache.has(key)) {
            const node = this.cache.get(key)!;
            this.moveToHead(node);
            return node.value;
        }
        return -1;
    }
    
    put(key: number, value: number): void {
        if (this.cache.has(key)) {
            const node = this.cache.get(key)!;
            node.value = value;
            this.moveToHead(node);
        } else {
            const newNode = new LRUNode(key, value);
            
            if (this.cache.size >= this.capacity) {
                const tail = this.removeTail();
                this.cache.delete(tail.key);
            }
            
            this.cache.set(key, newNode);
            this.addToHead(newNode);
        }
    }
    
    private addToHead(node: LRUNode): void {
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next!.prev = node;
        this.head.next = node;
    }
    
    private removeNode(node: LRUNode): void {
        node.prev!.next = node.next;
        node.next!.prev = node.prev;
    }
    
    private moveToHead(node: LRUNode): void {
        this.removeNode(node);
        this.addToHead(node);
    }
    
    private removeTail(): LRUNode {
        const lastNode = this.tail.prev!;
        this.removeNode(lastNode);
        return lastNode;
    }
}

// Interview Problems

// Two Sum - O(n) time, O(n) space
export function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement)!, i];
        }
        map.set(nums[i], i);
    }
    return [];
}

// Group Anagrams - O(n*k*log(k)) time where k is max string length
export function groupAnagrams(strs: string[]): string[][] {
    const map = new Map<string, string[]>();
    
    for (const str of strs) {
        const key = str.split('').sort().join('');
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key)!.push(str);
    }
    
    return Array.from(map.values());
}

// Longest Substring Without Repeating Characters - O(n) time, O(min(m,n)) space
export function lengthOfLongestSubstring(s: string): number {
    const charMap = new Map<string, number>();
    let left = 0, maxLength = 0;
    
    for (let right = 0; right < s.length; right++) {
        if (charMap.has(s[right])) {
            left = Math.max(left, charMap.get(s[right])! + 1);
        }
        charMap.set(s[right], right);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}

// First Missing Positive - O(n) time, O(1) space
export function firstMissingPositive(nums: number[]): number {
    const n = nums.length;
    
    // Place each positive number i at index i-1
    for (let i = 0; i < n; i++) {
        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
            [nums[nums[i] - 1], nums[i]] = [nums[i], nums[nums[i] - 1]];
        }
    }
    
    // Find first missing positive
    for (let i = 0; i < n; i++) {
        if (nums[i] !== i + 1) {
            return i + 1;
        }
    }
    
    return n + 1;
}

// Subarray Sum Equals K - O(n) time, O(n) space
export function subarraySum(nums: number[], k: number): number {
    const prefixSumMap = new Map<number, number>();
    prefixSumMap.set(0, 1);
    
    let count = 0, prefixSum = 0;
    
    for (const num of nums) {
        prefixSum += num;
        
        if (prefixSumMap.has(prefixSum - k)) {
            count += prefixSumMap.get(prefixSum - k)!;
        }
        
        prefixSumMap.set(prefixSum, (prefixSumMap.get(prefixSum) || 0) + 1);
    }
    
    return count;
}

// Top K Frequent Elements - O(n log k) time, O(n) space
export function topKFrequent(nums: number[], k: number): number[] {
    const frequencyMap = new Map<number, number>();
    
    // Count frequencies
    for (const num of nums) {
        frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
    }
    
    // Use bucket sort for O(n) solution
    const buckets: number[][] = Array.from({length: nums.length + 1}, () => []);
    
    for (const [num, freq] of frequencyMap) {
        buckets[freq].push(num);
    }
    
    const result: number[] = [];
    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
        result.push(...buckets[i]);
    }
    
    return result.slice(0, k);
}

// Design Twitter - Hash table with timeline management
export class Twitter {
    private tweets = new Map<number, Array<{tweetId: number, timestamp: number}>>();
    private following = new Map<number, Set<number>>();
    private timestamp = 0;
    
    postTweet(userId: number, tweetId: number): void {
        if (!this.tweets.has(userId)) {
            this.tweets.set(userId, []);
        }
        this.tweets.get(userId)!.push({tweetId, timestamp: this.timestamp++});
    }
    
    getNewsFeed(userId: number): number[] {
        const allTweets: Array<{tweetId: number, timestamp: number}> = [];
        
        // Add user's own tweets
        if (this.tweets.has(userId)) {
            allTweets.push(...this.tweets.get(userId)!);
        }
        
        // Add followed users' tweets
        const followedUsers = this.following.get(userId) || new Set();
        for (const followeeId of followedUsers) {
            if (this.tweets.has(followeeId)) {
                allTweets.push(...this.tweets.get(followeeId)!);
            }
        }
        
        // Sort by timestamp and return top 10
        allTweets.sort((a, b) => b.timestamp - a.timestamp);
        return allTweets.slice(0, 10).map(tweet => tweet.tweetId);
    }
    
    follow(followerId: number, followeeId: number): void {
        if (!this.following.has(followerId)) {
            this.following.set(followerId, new Set());
        }
        this.following.get(followerId)!.add(followeeId);
    }
    
    unfollow(followerId: number, followeeId: number): void {
        if (this.following.has(followerId)) {
            this.following.get(followerId)!.delete(followeeId);
        }
    }
}