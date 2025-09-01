/**
 * GRAPHS - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Collection of vertices (nodes) connected by edges
 * - Directed vs Undirected, Weighted vs Unweighted
 * - Representations: Adjacency Matrix O(V²) space, Adjacency List O(V+E) space
 * - Common algorithms: DFS, BFS, Dijkstra, Topological Sort
 * 
 * TIME COMPLEXITIES:
 * - DFS/BFS: O(V + E)
 * - Dijkstra: O((V + E) log V) with priority queue
 * - Topological Sort: O(V + E)
 * - Floyd-Warshall: O(V³)
 * 
 * SPACE COMPLEXITY: O(V + E) for adjacency list, O(V²) for adjacency matrix
 */

// Graph representations
export class Graph {
    private adjList: Map<number, number[]> = new Map();
    private vertices: Set<number> = new Set();
    
    addVertex(vertex: number): void {
        if (!this.adjList.has(vertex)) {
            this.adjList.set(vertex, []);
            this.vertices.add(vertex);
        }
    }
    
    addEdge(v1: number, v2: number, directed = false): void {
        this.addVertex(v1);
        this.addVertex(v2);
        this.adjList.get(v1)!.push(v2);
        if (!directed) {
            this.adjList.get(v2)!.push(v1);
        }
    }
    
    getNeighbors(vertex: number): number[] {
        return this.adjList.get(vertex) || [];
    }
    
    getVertices(): number[] {
        return Array.from(this.vertices);
    }
    
    // DFS Traversal - O(V + E) time, O(V) space
    dfs(start: number): number[] {
        const visited = new Set<number>();
        const result: number[] = [];
        
        const dfsHelper = (vertex: number) => {
            visited.add(vertex);
            result.push(vertex);
            
            for (const neighbor of this.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    dfsHelper(neighbor);
                }
            }
        };
        
        dfsHelper(start);
        return result;
    }
    
    // BFS Traversal - O(V + E) time, O(V) space
    bfs(start: number): number[] {
        const visited = new Set<number>();
        const queue: number[] = [start];
        const result: number[] = [];
        
        visited.add(start);
        
        while (queue.length > 0) {
            const vertex = queue.shift()!;
            result.push(vertex);
            
            for (const neighbor of this.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        
        return result;
    }
    
    // Detect Cycle in Undirected Graph - O(V + E) time
    hasCycleUndirected(): boolean {
        const visited = new Set<number>();
        
        const dfs = (vertex: number, parent: number): boolean => {
            visited.add(vertex);
            
            for (const neighbor of this.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    if (dfs(neighbor, vertex)) return true;
                } else if (neighbor !== parent) {
                    return true;
                }
            }
            return false;
        };
        
        for (const vertex of this.vertices) {
            if (!visited.has(vertex)) {
                if (dfs(vertex, -1)) return true;
            }
        }
        return false;
    }
    
    // Detect Cycle in Directed Graph - O(V + E) time
    hasCycleDirected(): boolean {
        const visited = new Set<number>();
        const recStack = new Set<number>();
        
        const dfs = (vertex: number): boolean => {
            visited.add(vertex);
            recStack.add(vertex);
            
            for (const neighbor of this.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    if (dfs(neighbor)) return true;
                } else if (recStack.has(neighbor)) {
                    return true;
                }
            }
            
            recStack.delete(vertex);
            return false;
        };
        
        for (const vertex of this.vertices) {
            if (!visited.has(vertex)) {
                if (dfs(vertex)) return true;
            }
        }
        return false;
    }
    
    // Topological Sort - O(V + E) time
    topologicalSort(): number[] {
        const visited = new Set<number>();
        const stack: number[] = [];
        
        const dfs = (vertex: number) => {
            visited.add(vertex);
            
            for (const neighbor of this.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    dfs(neighbor);
                }
            }
            
            stack.push(vertex);
        };
        
        for (const vertex of this.vertices) {
            if (!visited.has(vertex)) {
                dfs(vertex);
            }
        }
        
        return stack.reverse();
    }
}

// Weighted Graph for Dijkstra's Algorithm
export class WeightedGraph {
    private adjList: Map<number, Array<{vertex: number, weight: number}>> = new Map();
    
    addVertex(vertex: number): void {
        if (!this.adjList.has(vertex)) {
            this.adjList.set(vertex, []);
        }
    }
    
    addEdge(v1: number, v2: number, weight: number, directed = false): void {
        this.addVertex(v1);
        this.addVertex(v2);
        this.adjList.get(v1)!.push({vertex: v2, weight});
        if (!directed) {
            this.adjList.get(v2)!.push({vertex: v1, weight});
        }
    }
    
    // Dijkstra's Algorithm - O((V + E) log V) time
    dijkstra(start: number): Map<number, number> {
        const distances = new Map<number, number>();
        const pq: Array<{vertex: number, distance: number}> = [];
        const visited = new Set<number>();
        
        // Initialize distances
        for (const vertex of this.adjList.keys()) {
            distances.set(vertex, vertex === start ? 0 : Infinity);
        }
        
        pq.push({vertex: start, distance: 0});
        
        while (pq.length > 0) {
            // Get vertex with minimum distance
            pq.sort((a, b) => a.distance - b.distance);
            const {vertex: current, distance: currentDist} = pq.shift()!;
            
            if (visited.has(current)) continue;
            visited.add(current);
            
            const neighbors = this.adjList.get(current) || [];
            for (const {vertex: neighbor, weight} of neighbors) {
                const newDist = currentDist + weight;
                if (newDist < distances.get(neighbor)!) {
                    distances.set(neighbor, newDist);
                    pq.push({vertex: neighbor, distance: newDist});
                }
            }
        }
        
        return distances;
    }
}

// Interview Problems

// Number of Islands - O(m*n) time, O(m*n) space
export function numIslands(grid: string[][]): number {
    if (!grid.length) return 0;
    
    const rows = grid.length;
    const cols = grid[0].length;
    let islands = 0;
    
    const dfs = (r: number, c: number) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') {
            return;
        }
        
        grid[r][c] = '0'; // Mark as visited
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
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

// Course Schedule (Topological Sort) - O(V + E) time
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
    const graph = new Map<number, number[]>();
    const inDegree = new Array(numCourses).fill(0);
    
    // Build graph and calculate in-degrees
    for (const [course, prereq] of prerequisites) {
        if (!graph.has(prereq)) graph.set(prereq, []);
        graph.get(prereq)!.push(course);
        inDegree[course]++;
    }
    
    // Find courses with no prerequisites
    const queue: number[] = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }
    
    let completed = 0;
    while (queue.length > 0) {
        const course = queue.shift()!;
        completed++;
        
        const dependents = graph.get(course) || [];
        for (const dependent of dependents) {
            inDegree[dependent]--;
            if (inDegree[dependent] === 0) {
                queue.push(dependent);
            }
        }
    }
    
    return completed === numCourses;
}

// Clone Graph - O(V + E) time, O(V) space
class GraphNode {
    val: number;
    neighbors: GraphNode[];
    constructor(val?: number, neighbors?: GraphNode[]) {
        this.val = val === undefined ? 0 : val;
        this.neighbors = neighbors === undefined ? [] : neighbors;
    }
}

export function cloneGraph(node: GraphNode | null): GraphNode | null {
    if (!node) return null;
    
    const visited = new Map<GraphNode, GraphNode>();
    
    const dfs = (original: GraphNode): GraphNode => {
        if (visited.has(original)) {
            return visited.get(original)!;
        }
        
        const clone = new GraphNode(original.val);
        visited.set(original, clone);
        
        for (const neighbor of original.neighbors) {
            clone.neighbors.push(dfs(neighbor));
        }
        
        return clone;
    };
    
    return dfs(node);
}

// Word Ladder - O(M²×N) time where M is word length, N is word count
export function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
    const wordSet = new Set(wordList);
    if (!wordSet.has(endWord)) return 0;
    
    const queue: [string, number][] = [[beginWord, 1]];
    const visited = new Set<string>([beginWord]);
    
    while (queue.length > 0) {
        const [word, level] = queue.shift()!;
        
        if (word === endWord) return level;
        
        for (let i = 0; i < word.length; i++) {
            for (let c = 97; c <= 122; c++) { // 'a' to 'z'
                const newWord = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
                
                if (wordSet.has(newWord) && !visited.has(newWord)) {
                    visited.add(newWord);
                    queue.push([newWord, level + 1]);
                }
            }
        }
    }
    
    return 0;
}

// Union-Find (Disjoint Set) for graph connectivity
export class UnionFind {
    private parent: number[];
    private rank: number[];
    
    constructor(n: number) {
        this.parent = Array.from({length: n}, (_, i) => i);
        this.rank = new Array(n).fill(0);
    }
    
    find(x: number): number {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]); // Path compression
        }
        return this.parent[x];
    }
    
    union(x: number, y: number): boolean {
        const rootX = this.find(x);
        const rootY = this.find(y);
        
        if (rootX === rootY) return false;
        
        // Union by rank
        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }
        
        return true;
    }
    
    connected(x: number, y: number): boolean {
        return this.find(x) === this.find(y);
    }
}