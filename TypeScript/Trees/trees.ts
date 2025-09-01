/**
 * TREES - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Hierarchical data structure with nodes connected by edges
 * - Root node at top, leaf nodes at bottom
 * - Binary Tree: each node has at most 2 children
 * - BST: left < root < right property
 * - AVL: self-balancing BST with height difference ≤ 1
 * 
 * TIME COMPLEXITIES:
 * Binary Tree: Search O(n), Insert O(n), Delete O(n)
 * BST: Search O(log n) avg / O(n) worst, Insert O(log n) avg / O(n) worst
 * AVL: Search O(log n), Insert O(log n), Delete O(log n)
 * 
 * SPACE COMPLEXITY: O(n)
 */

// Binary Tree Node
export class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = val === undefined ? 0 : val;
        this.left = left === undefined ? null : left;
        this.right = right === undefined ? null : right;
    }
}

// Binary Search Tree Implementation
export class BST {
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
    
    delete(val: number): void {
        this.root = this.deleteNode(this.root, val);
    }
    
    private deleteNode(node: TreeNode | null, val: number): TreeNode | null {
        if (!node) return null;
        
        if (val < node.val) {
            node.left = this.deleteNode(node.left, val);
        } else if (val > node.val) {
            node.right = this.deleteNode(node.right, val);
        } else {
            if (!node.left) return node.right;
            if (!node.right) return node.left;
            
            const minRight = this.findMin(node.right);
            node.val = minRight.val;
            node.right = this.deleteNode(node.right, minRight.val);
        }
        return node;
    }
    
    private findMin(node: TreeNode): TreeNode {
        while (node.left) node = node.left;
        return node;
    }
}

// AVL Tree Node
class AVLNode {
    val: number;
    left: AVLNode | null = null;
    right: AVLNode | null = null;
    height: number = 1;
    
    constructor(val: number) {
        this.val = val;
    }
}

// AVL Tree Implementation
export class AVLTree {
    root: AVLNode | null = null;
    
    insert(val: number): void {
        this.root = this.insertNode(this.root, val);
    }
    
    private insertNode(node: AVLNode | null, val: number): AVLNode {
        if (!node) return new AVLNode(val);
        
        if (val < node.val) node.left = this.insertNode(node.left, val);
        else if (val > node.val) node.right = this.insertNode(node.right, val);
        else return node;
        
        node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
        
        const balance = this.getBalance(node);
        
        // Left Left Case
        if (balance > 1 && val < node.left!.val) return this.rightRotate(node);
        
        // Right Right Case
        if (balance < -1 && val > node.right!.val) return this.leftRotate(node);
        
        // Left Right Case
        if (balance > 1 && val > node.left!.val) {
            node.left = this.leftRotate(node.left!);
            return this.rightRotate(node);
        }
        
        // Right Left Case
        if (balance < -1 && val < node.right!.val) {
            node.right = this.rightRotate(node.right!);
            return this.leftRotate(node);
        }
        
        return node;
    }
    
    private leftRotate(x: AVLNode): AVLNode {
        const y = x.right!;
        const T2 = y.left;
        
        y.left = x;
        x.right = T2;
        
        x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
        y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
        
        return y;
    }
    
    private rightRotate(y: AVLNode): AVLNode {
        const x = y.left!;
        const T2 = x.right;
        
        x.right = y;
        y.left = T2;
        
        y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
        x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
        
        return x;
    }
    
    private getHeight(node: AVLNode | null): number {
        return node ? node.height : 0;
    }
    
    private getBalance(node: AVLNode): number {
        return this.getHeight(node.left) - this.getHeight(node.right);
    }
}

// Interview Problems

// Tree Traversals
export function inorderTraversal(root: TreeNode | null): number[] {
    const result: number[] = [];
    const inorder = (node: TreeNode | null) => {
        if (node) {
            inorder(node.left);
            result.push(node.val);
            inorder(node.right);
        }
    };
    inorder(root);
    return result;
}

export function preorderTraversal(root: TreeNode | null): number[] {
    const result: number[] = [];
    const preorder = (node: TreeNode | null) => {
        if (node) {
            result.push(node.val);
            preorder(node.left);
            preorder(node.right);
        }
    };
    preorder(root);
    return result;
}

export function postorderTraversal(root: TreeNode | null): number[] {
    const result: number[] = [];
    const postorder = (node: TreeNode | null) => {
        if (node) {
            postorder(node.left);
            postorder(node.right);
            result.push(node.val);
        }
    };
    postorder(root);
    return result;
}

// Level Order Traversal - O(n) time, O(w) space where w is max width
export function levelOrder(root: TreeNode | null): number[][] {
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

// Maximum Depth - O(n) time, O(h) space
export function maxDepth(root: TreeNode | null): number {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Validate BST - O(n) time, O(h) space
export function isValidBST(root: TreeNode | null): boolean {
    const validate = (node: TreeNode | null, min: number, max: number): boolean => {
        if (!node) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    };
    return validate(root, -Infinity, Infinity);
}

// Lowest Common Ancestor - O(n) time, O(h) space
export function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
    if (!root || root === p || root === q) return root;
    
    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);
    
    if (left && right) return root;
    return left || right;
}

// Diameter of Binary Tree - O(n) time, O(h) space
export function diameterOfBinaryTree(root: TreeNode | null): number {
    let diameter = 0;
    
    const height = (node: TreeNode | null): number => {
        if (!node) return 0;
        const left = height(node.left);
        const right = height(node.right);
        diameter = Math.max(diameter, left + right);
        return 1 + Math.max(left, right);
    };
    
    height(root);
    return diameter;
}

// Path Sum - O(n) time, O(h) space
export function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
    if (!root) return false;
    if (!root.left && !root.right) return root.val === targetSum;
    return hasPathSum(root.left, targetSum - root.val) || 
           hasPathSum(root.right, targetSum - root.val);
}

// Serialize and Deserialize Binary Tree
export function serialize(root: TreeNode | null): string {
    const result: string[] = [];
    const preorder = (node: TreeNode | null) => {
        if (!node) {
            result.push('null');
            return;
        }
        result.push(node.val.toString());
        preorder(node.left);
        preorder(node.right);
    };
    preorder(root);
    return result.join(',');
}

export function deserialize(data: string): TreeNode | null {
    const values = data.split(',');
    let index = 0;
    
    const buildTree = (): TreeNode | null => {
        if (values[index] === 'null') {
            index++;
            return null;
        }
        const node = new TreeNode(parseInt(values[index++]));
        node.left = buildTree();
        node.right = buildTree();
        return node;
    };
    
    return buildTree();
}