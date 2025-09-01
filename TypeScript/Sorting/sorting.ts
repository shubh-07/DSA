/**
 * SORTING ALGORITHMS - Interview Preparation for 7+ Years Experience
 * 
 * THEORY:
 * - Comparison-based sorts: limited by O(n log n) lower bound
 * - Non-comparison sorts: can achieve O(n) under specific conditions
 * - Stability: maintains relative order of equal elements
 * - In-place: uses O(1) extra space
 * 
 * ALGORITHM COMPLEXITIES:
 * - Bubble Sort: O(n²) time, O(1) space, Stable
 * - Selection Sort: O(n²) time, O(1) space, Unstable
 * - Insertion Sort: O(n²) time, O(1) space, Stable
 * - Merge Sort: O(n log n) time, O(n) space, Stable
 * - Quick Sort: O(n log n) avg, O(n²) worst, O(log n) space, Unstable
 * - Heap Sort: O(n log n) time, O(1) space, Unstable
 * - Counting Sort: O(n + k) time, O(k) space, Stable
 * - Radix Sort: O(d(n + k)) time, O(n + k) space, Stable
 */

// Bubble Sort - O(n²) time, O(1) space, Stable
export function bubbleSort(arr: number[]): number[] {
    const result = [...arr];
    const n = result.length;
    
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (result[j] > result[j + 1]) {
                [result[j], result[j + 1]] = [result[j + 1], result[j]];
                swapped = true;
            }
        }
        if (!swapped) break; // Optimization: early termination
    }
    
    return result;
}

// Selection Sort - O(n²) time, O(1) space, Unstable
export function selectionSort(arr: number[]): number[] {
    const result = [...arr];
    const n = result.length;
    
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (result[j] < result[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            [result[i], result[minIndex]] = [result[minIndex], result[i]];
        }
    }
    
    return result;
}

// Insertion Sort - O(n²) time, O(1) space, Stable
export function insertionSort(arr: number[]): number[] {
    const result = [...arr];
    
    for (let i = 1; i < result.length; i++) {
        const key = result[i];
        let j = i - 1;
        
        while (j >= 0 && result[j] > key) {
            result[j + 1] = result[j];
            j--;
        }
        result[j + 1] = key;
    }
    
    return result;
}

// Merge Sort - O(n log n) time, O(n) space, Stable
export function mergeSort(arr: number[]): number[] {
    if (arr.length <= 1) return [...arr];
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

function merge(left: number[], right: number[]): number[] {
    const result: number[] = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Quick Sort - O(n log n) avg, O(n²) worst, O(log n) space, Unstable
export function quickSort(arr: number[]): number[] {
    const result = [...arr];
    quickSortHelper(result, 0, result.length - 1);
    return result;
}

function quickSortHelper(arr: number[], low: number, high: number): void {
    if (low < high) {
        const pivotIndex = partition(arr, low, high);
        quickSortHelper(arr, low, pivotIndex - 1);
        quickSortHelper(arr, pivotIndex + 1, high);
    }
}

function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

// Quick Sort with Random Pivot (better average case)
export function quickSortRandom(arr: number[]): number[] {
    const result = [...arr];
    quickSortRandomHelper(result, 0, result.length - 1);
    return result;
}

function quickSortRandomHelper(arr: number[], low: number, high: number): void {
    if (low < high) {
        // Random pivot selection
        const randomIndex = low + Math.floor(Math.random() * (high - low + 1));
        [arr[randomIndex], arr[high]] = [arr[high], arr[randomIndex]];
        
        const pivotIndex = partition(arr, low, high);
        quickSortRandomHelper(arr, low, pivotIndex - 1);
        quickSortRandomHelper(arr, pivotIndex + 1, high);
    }
}

// Heap Sort - O(n log n) time, O(1) space, Unstable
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

// Counting Sort - O(n + k) time, O(k) space, Stable
export function countingSort(arr: number[]): number[] {
    if (arr.length === 0) return [];
    
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const range = max - min + 1;
    
    const count = new Array(range).fill(0);
    const result = new Array(arr.length);
    
    // Count occurrences
    for (const num of arr) {
        count[num - min]++;
    }
    
    // Calculate cumulative count
    for (let i = 1; i < count.length; i++) {
        count[i] += count[i - 1];
    }
    
    // Build result array (from right to maintain stability)
    for (let i = arr.length - 1; i >= 0; i--) {
        result[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    return result;
}

// Radix Sort - O(d(n + k)) time, O(n + k) space, Stable
export function radixSort(arr: number[]): number[] {
    if (arr.length === 0) return [];
    
    const max = Math.max(...arr);
    let result = [...arr];
    
    // Sort by each digit
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        result = countingSortByDigit(result, exp);
    }
    
    return result;
}

function countingSortByDigit(arr: number[], exp: number): number[] {
    const count = new Array(10).fill(0);
    const result = new Array(arr.length);
    
    // Count occurrences of each digit
    for (const num of arr) {
        count[Math.floor(num / exp) % 10]++;
    }
    
    // Calculate cumulative count
    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // Build result array
    for (let i = arr.length - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10;
        result[count[digit] - 1] = arr[i];
        count[digit]--;
    }
    
    return result;
}

// Bucket Sort - O(n + k) avg, O(n²) worst, O(n + k) space, Stable
export function bucketSort(arr: number[], bucketCount = 10): number[] {
    if (arr.length === 0) return [];
    
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const bucketSize = Math.ceil((max - min + 1) / bucketCount);
    
    // Create buckets
    const buckets: number[][] = Array.from({length: bucketCount}, () => []);
    
    // Distribute elements into buckets
    for (const num of arr) {
        const bucketIndex = Math.floor((num - min) / bucketSize);
        buckets[Math.min(bucketIndex, bucketCount - 1)].push(num);
    }
    
    // Sort each bucket and concatenate
    const result: number[] = [];
    for (const bucket of buckets) {
        if (bucket.length > 0) {
            result.push(...insertionSort(bucket));
        }
    }
    
    return result;
}

// Shell Sort - O(n log n) to O(n²) depending on gap sequence, O(1) space, Unstable
export function shellSort(arr: number[]): number[] {
    const result = [...arr];
    const n = result.length;
    
    // Start with a big gap, then reduce
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        // Perform insertion sort for elements at gap distance
        for (let i = gap; i < n; i++) {
            const temp = result[i];
            let j = i;
            
            while (j >= gap && result[j - gap] > temp) {
                result[j] = result[j - gap];
                j -= gap;
            }
            
            result[j] = temp;
        }
    }
    
    return result;
}

// Tim Sort (Hybrid of Merge Sort and Insertion Sort) - Simplified version
export function timSort(arr: number[]): number[] {
    const MIN_MERGE = 32;
    const result = [...arr];
    const n = result.length;
    
    // Sort individual subarrays of size MIN_MERGE using insertion sort
    for (let i = 0; i < n; i += MIN_MERGE) {
        const end = Math.min(i + MIN_MERGE - 1, n - 1);
        insertionSortRange(result, i, end);
    }
    
    // Start merging from size MIN_MERGE
    for (let size = MIN_MERGE; size < n; size *= 2) {
        for (let start = 0; start < n; start += size * 2) {
            const mid = start + size - 1;
            const end = Math.min(start + size * 2 - 1, n - 1);
            
            if (mid < end) {
                mergeRange(result, start, mid, end);
            }
        }
    }
    
    return result;
}

function insertionSortRange(arr: number[], left: number, right: number): void {
    for (let i = left + 1; i <= right; i++) {
        const key = arr[i];
        let j = i - 1;
        
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

function mergeRange(arr: number[], left: number, mid: number, right: number): void {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k++] = leftArr[i++];
        } else {
            arr[k++] = rightArr[j++];
        }
    }
    
    while (i < leftArr.length) arr[k++] = leftArr[i++];
    while (j < rightArr.length) arr[k++] = rightArr[j++];
}

// Interview Problems

// Sort Colors (Dutch National Flag) - O(n) time, O(1) space
export function sortColors(nums: number[]): void {
    let low = 0, mid = 0, high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}

// Merge Intervals - O(n log n) time, O(1) space
export function mergeIntervals(intervals: number[][]): number[][] {
    if (intervals.length <= 1) return intervals;
    
    intervals.sort((a, b) => a[0] - b[0]);
    const result: number[][] = [intervals[0]];
    
    for (let i = 1; i < intervals.length; i++) {
        const current = intervals[i];
        const last = result[result.length - 1];
        
        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1]);
        } else {
            result.push(current);
        }
    }
    
    return result;
}

// Largest Number - O(n log n) time, O(n) space
export function largestNumber(nums: number[]): string {
    const strs = nums.map(String);
    
    strs.sort((a, b) => (b + a).localeCompare(a + b));
    
    if (strs[0] === '0') return '0';
    return strs.join('');
}

// Meeting Rooms II - O(n log n) time, O(n) space
export function minMeetingRooms(intervals: number[][]): number {
    const starts = intervals.map(interval => interval[0]).sort((a, b) => a - b);
    const ends = intervals.map(interval => interval[1]).sort((a, b) => a - b);
    
    let rooms = 0, endPointer = 0;
    
    for (let i = 0; i < starts.length; i++) {
        if (starts[i] >= ends[endPointer]) {
            endPointer++;
        } else {
            rooms++;
        }
    }
    
    return rooms;
}

// Kth Largest Element using Quick Select - O(n) avg, O(n²) worst
export function findKthLargest(nums: number[], k: number): number {
    const targetIndex = nums.length - k;
    
    const quickSelect = (left: number, right: number): number => {
        const pivotIndex = partition(nums, left, right);
        
        if (pivotIndex === targetIndex) {
            return nums[pivotIndex];
        } else if (pivotIndex < targetIndex) {
            return quickSelect(pivotIndex + 1, right);
        } else {
            return quickSelect(left, pivotIndex - 1);
        }
    };
    
    return quickSelect(0, nums.length - 1);
}

// Custom Comparator Sorting
export function sortByCustomCriteria<T>(
    arr: T[], 
    compareFn: (a: T, b: T) => number
): T[] {
    return [...arr].sort(compareFn);
}

// Example: Sort strings by length, then alphabetically
export function sortStringsByLengthThenAlpha(strs: string[]): string[] {
    return sortByCustomCriteria(strs, (a, b) => {
        if (a.length !== b.length) {
            return a.length - b.length;
        }
        return a.localeCompare(b);
    });
}

// Sorting Algorithm Performance Comparison
export function compareAlgorithms(arr: number[]): void {
    const algorithms = [
        { name: 'Bubble Sort', fn: bubbleSort },
        { name: 'Selection Sort', fn: selectionSort },
        { name: 'Insertion Sort', fn: insertionSort },
        { name: 'Merge Sort', fn: mergeSort },
        { name: 'Quick Sort', fn: quickSort },
        { name: 'Heap Sort', fn: heapSort },
        { name: 'Counting Sort', fn: countingSort },
        { name: 'Radix Sort', fn: radixSort },
        { name: 'Bucket Sort', fn: bucketSort },
        { name: 'Shell Sort', fn: shellSort },
        { name: 'Tim Sort', fn: timSort }
    ];
    
    console.log(`Comparing sorting algorithms on array of size ${arr.length}`);
    console.log('='.repeat(50));
    
    for (const { name, fn } of algorithms) {
        const start = performance.now();
        const sorted = fn(arr);
        const end = performance.now();
        
        const isCorrect = JSON.stringify(sorted) === JSON.stringify([...arr].sort((a, b) => a - b));
        console.log(`${name}: ${(end - start).toFixed(2)}ms - ${isCorrect ? '✓' : '✗'}`);
    }
}