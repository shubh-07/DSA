# Kadane Algorithm
# Given an array, find the largest subarray sum. Subarray is the segment of an array which is continuous.

# Maximum subarrays present -> n*(n+1)/2
# ex. [1,2,3,4,5]
# 1,2,3,4,5         5
# 12,23,34,45       4
# 123,234,345       3
# 1234,2345         2
# 12345             1
# Total             15
# n*(n+1)/2 -> 5*6/2 = 15


# If the elements are positive then subarray will be whole array. & the sum will be sum of whole array
    # Ex - 10, -1, 10 -> 19

# 1) Extend the current subarray -> subarray+current > current
# 2) Start fresh with a new subarray ->  subarray+current < current

# 4 possible scenario for each element

# Scenario 1 - subarray sum(+ve)  current(+ve)  -> Extend
# Scenario 2 - subarray sum(+ve)  current(-ve)  -> Extend
# Scenario 3 - subarray sum(-ve)  current(+ve)  -> New
# Scenario 4 - subarray sum(-ve)  current(-ve)  -> New




def kadane(arr):
    currSum = arr[0]
    maxSum = arr[0]
    
    for num in arr[1:]:
        currSum = max(num, currSum + num)
        maxSum = max(maxSum, currSum)
        if currSum < 0: currSum=0
    
    return maxSum
       
       
# Example usage
arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
print(kadane(arr))  # Output: 6

def flipBits(bits):
    arr = [int(bit) for bit in bits]
    initialOnes = sum(arr)
    print(arr)
    for idx in range(len(arr)):
        if arr[idx]==0: arr[idx]=1
        else: arr[idx]=-1
    print(arr)
    return kadane(arr) + initialOnes
    
print(flipBits("1011000101"))