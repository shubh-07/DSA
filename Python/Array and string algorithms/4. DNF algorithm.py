# The Dutch National Flag (DNF) algorithm is a sorting algorithm specifically designed to sort an array containing only three distinct values. It was named after the Dutch national flag, which consists of three colors.
# The DNF algorithm efficiently sorts an array containing only 0s, 1s, and 2s in a single pass using a three-pointer approach. This algorithm has a time complexity of O(n) and space complexity of O(1), making it more efficient than traditional sorting algorithms for this specific case.
# How it Works
# The algorithm uses three pointers:
    # low: Tracks the boundary of 0s (everything before this index is 0)
    # mid: Current element being examined
    # high: Tracks the boundary of 2s (everything after this index is 2)

# The algorithm processes the array as follows:
    # If the current element is 0, swap it with the element at the low pointer and increment both low and mid
    # If the current element is 1, just increment mid
    # If the current element is 2, swap it with the element at the high pointer and decrement high


def dutch_national_flag(arr):
    # Initialize three pointers
    low = 0
    mid = 0 
    high = len(arr) - 1

    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]         # swapping in python
            low += 1
            mid += 1
        elif arr[mid] == 1:
            mid += 1
        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
    
    return arr



givenNums = [0,1,2,0,1,2,1,2,0,0,0,1]
print(dutch_national_flag(givenNums))