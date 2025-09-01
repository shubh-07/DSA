/**
 * SEARCHING ALGORITHMS - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Linear Search: Sequential scan, works on unsorted data
 * - Binary Search: Divide and conquer, requires sorted data
 * - Interpolation Search: Improved binary search for uniformly distributed data
 * - Exponential Search: Find range then binary search
 * - Ternary Search: Divide into three parts instead of two
 * 
 * TIME COMPLEXITIES:
 * - Linear Search: O(n) time, O(1) space
 * - Binary Search: O(log n) time, O(1) space iterative, O(log n) space recursive
 * - Interpolation Search: O(log log n) avg, O(n) worst
 * - Exponential Search: O(log n) time
 * - Ternary Search: O(log₃ n) time
 * 
 * SPACE COMPLEXITY: O(1) for iterative, O(log n) for recursive
 */

// Linear Search - O(n) time, O(1) space
export function linearSearch(arr: number[], target: number): number {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Binary Search - Iterative - O(log n) time, O(1) space
export function binarySearch(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}

// Binary Search - Recursive - O(log n) time, O(log n) space
export function binarySearchRecursive(arr: number[], target: number, left = 0, right = arr.length - 1): number {
    if (left > right) return -1;
    
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
        return mid;
    } else if (arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    } else {
        return binarySearchRecursive(arr, target, left, mid - 1);
    }
}

// Find First Occurrence - O(log n) time
export function findFirst(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            result = mid;
            right = mid - 1; // Continue searching left
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return result;
}

// Find Last Occurrence - O(log n) time
export function findLast(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            result = mid;
            left = mid + 1; // Continue searching right
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return result;
}

// Find Range of Target - O(log n) time
export function searchRange(nums: number[], target: number): number[] {
    const first = findFirst(nums, target);
    if (first === -1) return [-1, -1];
    const last = findLast(nums, target);
    return [first, last];
}

// Lower Bound (first element >= target) - O(log n) time
export function lowerBound(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}

// Upper Bound (first element > target) - O(log n) time
export function upperBound(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] <= target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}

// Interpolation Search - O(log log n) avg, O(n) worst
export function interpolationSearch(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right && target >= arr[left] && target <= arr[right]) {
        if (left === right) {
            return arr[left] === target ? left : -1;
        }
        
        // Interpolation formula
        const pos = left + Math.floor(
            ((target - arr[left]) * (right - left)) / (arr[right] - arr[left])
        );
        
        if (arr[pos] === target) {
            return pos;
        } else if (arr[pos] < target) {
            left = pos + 1;
        } else {
            right = pos - 1;
        }
    }
    
    return -1;
}

// Exponential Search - O(log n) time
export function exponentialSearch(arr: number[], target: number): number {
    if (arr[0] === target) return 0;
    
    // Find range for binary search
    let bound = 1;
    while (bound < arr.length && arr[bound] < target) {
        bound *= 2;
    }
    
    // Binary search in the found range
    return binarySearch(
        arr.slice(Math.floor(bound / 2), Math.min(bound + 1, arr.length)),
        target
    ) + Math.floor(bound / 2);
}

// Ternary Search - O(log₃ n) time
export function ternarySearch(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid1 = left + Math.floor((right - left) / 3);
        const mid2 = right - Math.floor((right - left) / 3);
        
        if (arr[mid1] === target) return mid1;
        if (arr[mid2] === target) return mid2;
        
        if (target < arr[mid1]) {
            right = mid1 - 1;
        } else if (target > arr[mid2]) {
            left = mid2 + 1;
        } else {
            left = mid1 + 1;
            right = mid2 - 1;
        }
    }
    
    return -1;
}

// Jump Search - O(√n) time, O(1) space
export function jumpSearch(arr: number[], target: number): number {
    const n = arr.length;
    const step = Math.floor(Math.sqrt(n));
    let prev = 0;
    
    // Find the block where element is present
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += Math.floor(Math.sqrt(n));
        if (prev >= n) return -1;
    }
    
    // Linear search in the identified block
    while (arr[prev] < target) {
        prev++;
        if (prev === Math.min(step, n)) return -1;
    }
    
    return arr[prev] === target ? prev : -1;
}

// Fibonacci Search - O(log n) time, O(1) space
export function fibonacciSearch(arr: number[], target: number): number {
    const n = arr.length;
    
    // Initialize fibonacci numbers
    let fibM2 = 0; // (m-2)'th Fibonacci number
    let fibM1 = 1; // (m-1)'th Fibonacci number
    let fibM = fibM2 + fibM1; // m'th Fibonacci number
    
    // Find smallest Fibonacci number >= n
    while (fibM < n) {
        fibM2 = fibM1;
        fibM1 = fibM;
        fibM = fibM2 + fibM1;
    }
    
    let offset = -1;
    
    while (fibM > 1) {
        const i = Math.min(offset + fibM2, n - 1);
        
        if (arr[i] < target) {
            fibM = fibM1;
            fibM1 = fibM2;
            fibM2 = fibM - fibM1;
            offset = i;
        } else if (arr[i] > target) {
            fibM = fibM2;
            fibM1 = fibM1 - fibM2;
            fibM2 = fibM - fibM1;
        } else {
            return i;
        }
    }
    
    // Check the last element
    if (fibM1 && offset + 1 < n && arr[offset + 1] === target) {
        return offset + 1;
    }
    
    return -1;
}

// Interview Problems

// Search in Rotated Sorted Array - O(log n) time
export function searchRotated(nums: number[], target: number): number {
    let left = 0;
    let right = nums.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] === target) return mid;
        
        // Left half is sorted
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        // Right half is sorted
        else {
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
}

// Search in Rotated Sorted Array II (with duplicates) - O(log n) avg, O(n) worst
export function searchRotatedII(nums: number[], target: number): boolean {
    let left = 0;
    let right = nums.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] === target) return true;
        
        // Handle duplicates
        if (nums[left] === nums[mid] && nums[mid] === nums[right]) {
            left++;
            right--;
        }
        // Left half is sorted
        else if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        // Right half is sorted
        else {
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return false;
}

// Find Minimum in Rotated Sorted Array - O(log n) time
export function findMin(nums: number[]): number {
    let left = 0;
    let right = nums.length - 1;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return nums[left];
}

// Find Peak Element - O(log n) time
export function findPeakElement(nums: number[]): number {
    let left = 0;
    let right = nums.length - 1;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] > nums[mid + 1]) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    
    return left;
}

// Search a 2D Matrix - O(log(m*n)) time
export function searchMatrix(matrix: number[][], target: number): boolean {
    if (!matrix.length || !matrix[0].length) return false;
    
    const m = matrix.length;
    const n = matrix[0].length;
    let left = 0;
    let right = m * n - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const midValue = matrix[Math.floor(mid / n)][mid % n];
        
        if (midValue === target) {
            return true;
        } else if (midValue < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return false;
}

// Search a 2D Matrix II - O(m + n) time
export function searchMatrixII(matrix: number[][], target: number): boolean {
    if (!matrix.length || !matrix[0].length) return false;
    
    let row = 0;
    let col = matrix[0].length - 1;
    
    while (row < matrix.length && col >= 0) {
        if (matrix[row][col] === target) {
            return true;
        } else if (matrix[row][col] > target) {
            col--;
        } else {
            row++;
        }
    }
    
    return false;
}

// Find K Closest Elements - O(log n + k) time
export function findClosestElements(arr: number[], k: number, x: number): number[] {
    let left = 0;
    let right = arr.length - k;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (x - arr[mid] > arr[mid + k] - x) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return arr.slice(left, left + k);
}

// Sqrt(x) using Binary Search - O(log n) time
export function mySqrt(x: number): number {
    if (x < 2) return x;
    
    let left = 2;
    let right = Math.floor(x / 2);
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const square = mid * mid;
        
        if (square === x) {
            return mid;
        } else if (square < x) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return right;
}

// Valid Perfect Square - O(log n) time
export function isPerfectSquare(num: number): boolean {
    if (num < 2) return true;
    
    let left = 2;
    let right = Math.floor(num / 2);
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const square = mid * mid;
        
        if (square === num) {
            return true;
        } else if (square < num) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return false;
}

// Capacity To Ship Packages Within D Days - O(n * log(sum)) time
export function shipWithinDays(weights: number[], days: number): number {
    let left = Math.max(...weights);
    let right = weights.reduce((sum, weight) => sum + weight, 0);
    
    const canShip = (capacity: number): boolean => {
        let daysNeeded = 1;
        let currentWeight = 0;
        
        for (const weight of weights) {
            if (currentWeight + weight > capacity) {
                daysNeeded++;
                currentWeight = weight;
            } else {
                currentWeight += weight;
            }
        }
        
        return daysNeeded <= days;
    };
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (canShip(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    
    return left;
}

// Median of Two Sorted Arrays - O(log(min(m,n))) time
export function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
    if (nums1.length > nums2.length) {
        [nums1, nums2] = [nums2, nums1];
    }
    
    const m = nums1.length;
    const n = nums2.length;
    let left = 0;
    let right = m;
    
    while (left <= right) {
        const partitionX = Math.floor((left + right) / 2);
        const partitionY = Math.floor((m + n + 1) / 2) - partitionX;
        
        const maxLeftX = partitionX === 0 ? -Infinity : nums1[partitionX - 1];
        const minRightX = partitionX === m ? Infinity : nums1[partitionX];
        
        const maxLeftY = partitionY === 0 ? -Infinity : nums2[partitionY - 1];
        const minRightY = partitionY === n ? Infinity : nums2[partitionY];
        
        if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
            if ((m + n) % 2 === 0) {
                return (Math.max(maxLeftX, maxLeftY) + Math.min(minRightX, minRightY)) / 2;
            } else {
                return Math.max(maxLeftX, maxLeftY);
            }
        } else if (maxLeftX > minRightY) {
            right = partitionX - 1;
        } else {
            left = partitionX + 1;
        }
    }
    
    throw new Error('Input arrays are not sorted');
}

// Search Algorithm Performance Comparison
export function compareSearchAlgorithms(arr: number[], target: number): void {
    const sortedArr = [...arr].sort((a, b) => a - b);
    
    const algorithms = [
        { name: 'Linear Search', fn: () => linearSearch(arr, target) },
        { name: 'Binary Search', fn: () => binarySearch(sortedArr, target) },
        { name: 'Interpolation Search', fn: () => interpolationSearch(sortedArr, target) },
        { name: 'Jump Search', fn: () => jumpSearch(sortedArr, target) },
        { name: 'Exponential Search', fn: () => exponentialSearch(sortedArr, target) },
        { name: 'Ternary Search', fn: () => ternarySearch(sortedArr, target) },
        { name: 'Fibonacci Search', fn: () => fibonacciSearch(sortedArr, target) }
    ];
    
    console.log(`Comparing search algorithms on array of size ${arr.length}`);
    console.log(`Target: ${target}`);
    console.log('='.repeat(50));
    
    for (const { name, fn } of algorithms) {
        const start = performance.now();
        const result = fn();
        const end = performance.now();
        
        console.log(`${name}: ${(end - start).toFixed(4)}ms - Result: ${result}`);
    }
}