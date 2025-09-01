/**
 * TRIES (PREFIX TREES) - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Tree-like data structure for storing strings efficiently
 * - Each node represents a character, path from root to node forms prefix
 * - Excellent for prefix-based operations and autocomplete
 * - Space-efficient for large dictionaries with common prefixes
 * 
 * TIME COMPLEXITIES:
 * - Insert: O(m) where m is string length
 * - Search: O(m) where m is string length
 * - Delete: O(m) where m is string length
 * - Prefix Search: O(p) where p is prefix length
 * 
 * SPACE COMPLEXITY: O(ALPHABET_SIZE * N * M) worst case, much better with common prefixes
 */

// Trie Node
class TrieNode {
    children: Map<string, TrieNode> = new Map();
    isEndOfWord = false;
    count = 0; // For counting words with this prefix
    
    constructor() {}
}

// Basic Trie Implementation
export class Trie {
    private root: TrieNode;
    
    constructor() {
        this.root = new TrieNode();
    }
    
    // Insert word - O(m) time, O(m) space
    insert(word: string): void {
        let current = this.root;
        
        for (const char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char)!;
            current.count++;
        }
        
        current.isEndOfWord = true;
    }
    
    // Search exact word - O(m) time
    search(word: string): boolean {
        let current = this.root;
        
        for (const char of word) {
            if (!current.children.has(char)) {
                return false;
            }
            current = current.children.get(char)!;
        }
        
        return current.isEndOfWord;
    }
    
    // Check if any word starts with prefix - O(p) time
    startsWith(prefix: string): boolean {
        let current = this.root;
        
        for (const char of prefix) {
            if (!current.children.has(char)) {
                return false;
            }
            current = current.children.get(char)!;
        }
        
        return true;
    }
    
    // Delete word - O(m) time
    delete(word: string): boolean {
        const deleteHelper = (node: TrieNode, word: string, index: number): boolean => {
            if (index === word.length) {
                if (!node.isEndOfWord) return false;
                node.isEndOfWord = false;
                return node.children.size === 0;
            }
            
            const char = word[index];
            const childNode = node.children.get(char);
            
            if (!childNode) return false;
            
            const shouldDeleteChild = deleteHelper(childNode, word, index + 1);
            
            if (shouldDeleteChild) {
                node.children.delete(char);
                return !node.isEndOfWord && node.children.size === 0;
            }
            
            return false;
        };
        
        return deleteHelper(this.root, word, 0);
    }
    
    // Get all words with given prefix - O(p + n) time where n is number of words with prefix
    getWordsWithPrefix(prefix: string): string[] {
        let current = this.root;
        
        // Navigate to prefix end
        for (const char of prefix) {
            if (!current.children.has(char)) {
                return [];
            }
            current = current.children.get(char)!;
        }
        
        // DFS to collect all words
        const words: string[] = [];
        const dfs = (node: TrieNode, currentWord: string) => {
            if (node.isEndOfWord) {
                words.push(currentWord);
            }
            
            for (const [char, childNode] of node.children) {
                dfs(childNode, currentWord + char);
            }
        };
        
        dfs(current, prefix);
        return words;
    }
    
    // Count words with given prefix - O(p) time
    countWordsWithPrefix(prefix: string): number {
        let current = this.root;
        
        for (const char of prefix) {
            if (!current.children.has(char)) {
                return 0;
            }
            current = current.children.get(char)!;
        }
        
        return current.count;
    }
    
    // Get all words in trie - O(n) time where n is total characters
    getAllWords(): string[] {
        return this.getWordsWithPrefix('');
    }
}

// Trie with frequency counting for autocomplete
export class AutocompleteTrie {
    private root: TrieNode;
    
    constructor() {
        this.root = new TrieNode();
    }
    
    insert(word: string, frequency = 1): void {
        let current = this.root;
        
        for (const char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char)!;
        }
        
        current.isEndOfWord = true;
        current.count += frequency;
    }
    
    // Get top k suggestions for prefix - O(p + n log k) time
    getSuggestions(prefix: string, k: number): string[] {
        let current = this.root;
        
        // Navigate to prefix
        for (const char of prefix) {
            if (!current.children.has(char)) {
                return [];
            }
            current = current.children.get(char)!;
        }
        
        // Collect all words with their frequencies
        const words: Array<{word: string, frequency: number}> = [];
        const dfs = (node: TrieNode, currentWord: string) => {
            if (node.isEndOfWord) {
                words.push({word: currentWord, frequency: node.count});
            }
            
            for (const [char, childNode] of node.children) {
                dfs(childNode, currentWord + char);
            }
        };
        
        dfs(current, prefix);
        
        // Sort by frequency and return top k
        words.sort((a, b) => b.frequency - a.frequency);
        return words.slice(0, k).map(item => item.word);
    }
}

// Compressed Trie (Radix Tree) for space efficiency
class RadixNode {
    children: Map<string, RadixNode> = new Map();
    isEndOfWord = false;
    key = '';
    
    constructor(key = '') {
        this.key = key;
    }
}

export class RadixTree {
    private root: RadixNode;
    
    constructor() {
        this.root = new RadixNode();
    }
    
    insert(word: string): void {
        let current = this.root;
        let i = 0;
        
        while (i < word.length) {
            const char = word[i];
            
            if (current.children.has(char)) {
                const child = current.children.get(char)!;
                const commonPrefix = this.getCommonPrefix(word.slice(i), child.key);
                
                if (commonPrefix.length === child.key.length) {
                    // Full match, continue with child
                    current = child;
                    i += commonPrefix.length;
                } else {
                    // Partial match, split the node
                    const newChild = new RadixNode(child.key.slice(commonPrefix.length));
                    newChild.children = child.children;
                    newChild.isEndOfWord = child.isEndOfWord;
                    
                    child.key = commonPrefix;
                    child.children.clear();
                    child.children.set(newChild.key[0], newChild);
                    child.isEndOfWord = false;
                    
                    current = child;
                    i += commonPrefix.length;
                }
            } else {
                // No matching child, create new node
                const newNode = new RadixNode(word.slice(i));
                newNode.isEndOfWord = true;
                current.children.set(char, newNode);
                return;
            }
        }
        
        current.isEndOfWord = true;
    }
    
    search(word: string): boolean {
        let current = this.root;
        let i = 0;
        
        while (i < word.length) {
            const char = word[i];
            
            if (!current.children.has(char)) {
                return false;
            }
            
            const child = current.children.get(char)!;
            const remaining = word.slice(i);
            
            if (!remaining.startsWith(child.key)) {
                return false;
            }
            
            i += child.key.length;
            current = child;
        }
        
        return current.isEndOfWord;
    }
    
    private getCommonPrefix(str1: string, str2: string): string {
        let i = 0;
        while (i < str1.length && i < str2.length && str1[i] === str2[i]) {
            i++;
        }
        return str1.slice(0, i);
    }
}

// Interview Problems

// Word Search II - O(m*n*4^l) time where l is max word length
export function findWords(board: string[][], words: string[]): string[] {
    const trie = new Trie();
    const result: string[] = [];
    const found = new Set<string>();
    
    // Build trie with all words
    for (const word of words) {
        trie.insert(word);
    }
    
    const rows = board.length;
    const cols = board[0].length;
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    
    const dfs = (row: number, col: number, node: TrieNode, path: string) => {
        if (row < 0 || row >= rows || col < 0 || col >= cols || 
            board[row][col] === '#' || !node.children.has(board[row][col])) {
            return;
        }
        
        const char = board[row][col];
        const nextNode = node.children.get(char)!;
        const newPath = path + char;
        
        if (nextNode.isEndOfWord && !found.has(newPath)) {
            result.push(newPath);
            found.add(newPath);
        }
        
        board[row][col] = '#'; // Mark as visited
        
        for (const [dr, dc] of directions) {
            dfs(row + dr, col + dc, nextNode, newPath);
        }
        
        board[row][col] = char; // Restore
    };
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            dfs(i, j, trie['root'], '');
        }
    }
    
    return result;
}

// Replace Words - O(n*m) time where n is sentences length, m is avg word length
export function replaceWords(dictionary: string[], sentence: string): string {
    const trie = new Trie();
    
    // Build trie with dictionary
    for (const root of dictionary) {
        trie.insert(root);
    }
    
    const words = sentence.split(' ');
    const result: string[] = [];
    
    for (const word of words) {
        let current = trie['root'];
        let prefix = '';
        let found = false;
        
        for (const char of word) {
            if (!current.children.has(char)) break;
            
            current = current.children.get(char)!;
            prefix += char;
            
            if (current.isEndOfWord) {
                result.push(prefix);
                found = true;
                break;
            }
        }
        
        if (!found) {
            result.push(word);
        }
    }
    
    return result.join(' ');
}

// Design Add and Search Words Data Structure
export class WordDictionary {
    private root: TrieNode;
    
    constructor() {
        this.root = new TrieNode();
    }
    
    addWord(word: string): void {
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
        const searchHelper = (node: TrieNode, index: number): boolean => {
            if (index === word.length) {
                return node.isEndOfWord;
            }
            
            const char = word[index];
            
            if (char === '.') {
                // Wildcard: try all children
                for (const childNode of node.children.values()) {
                    if (searchHelper(childNode, index + 1)) {
                        return true;
                    }
                }
                return false;
            } else {
                // Regular character
                if (!node.children.has(char)) {
                    return false;
                }
                return searchHelper(node.children.get(char)!, index + 1);
            }
        };
        
        return searchHelper(this.root, 0);
    }
}

// Longest Word in Dictionary - O(sum of all word lengths) time
export function longestWord(words: string[]): string {
    const trie = new Trie();
    
    // Insert all words
    for (const word of words) {
        trie.insert(word);
    }
    
    let longest = '';
    
    const dfs = (node: TrieNode, path: string) => {
        if (path.length > longest.length || 
            (path.length === longest.length && path < longest)) {
            longest = path;
        }
        
        for (const [char, childNode] of node.children) {
            if (childNode.isEndOfWord) {
                dfs(childNode, path + char);
            }
        }
    };
    
    dfs(trie['root'], '');
    return longest;
}

// Map Sum Pairs - Trie with sum calculation
export class MapSum {
    private root: TrieNode;
    private keyValues: Map<string, number>;
    
    constructor() {
        this.root = new TrieNode();
        this.keyValues = new Map();
    }
    
    insert(key: string, val: number): void {
        const delta = val - (this.keyValues.get(key) || 0);
        this.keyValues.set(key, val);
        
        let current = this.root;
        for (const char of key) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char)!;
            current.count += delta;
        }
    }
    
    sum(prefix: string): number {
        let current = this.root;
        
        for (const char of prefix) {
            if (!current.children.has(char)) {
                return 0;
            }
            current = current.children.get(char)!;
        }
        
        return current.count;
    }
}