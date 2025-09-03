# Moore's Voting Algorithm (Boyer-Moore Majority Vote Algorithm)
# This algorithm finds the majority element in an array (element appearing more than n/2 times)
# Time Complexity: O(n), Space Complexity: O(1)

def find_majority_element(nums):
    # Phase 1: Find a candidate for the majority element
    count = 0
    candidate = None
    
    for num in nums:
        if count == 0:
            candidate = num
            count = 1
        elif num == candidate:
            count += 1
        else:
            count -= 1
    
    # Phase 2: Verify if the candidate is actually the majority element
    count = 0
    for num in nums:
        if num == candidate:
            count += 1
    
    if count > len(nums) // 2:
        return candidate
    else:
        return None  # No majority element exists

# Example usage
if __name__ == "__main__":
    # Example 1: [3,3,4,2,4,4,2,4,4] - 4 appears 5 times (majority)
    arr1 = [3, 3, 4, 2, 4, 4, 2, 4, 4]
    print(f"Majority element in {arr1}: {find_majority_element(arr1)}")
    
    # Example 2: [3,3,4,2,4,4,2,4] - 4 appears 4 times (majority)
    arr2 = [3, 3, 4, 2, 4, 4, 2, 4]
    print(f"Majority element in {arr2}: {find_majority_element(arr2)}")
    
    # Example 3: [1,2,3,4,5] - No majority element
    arr3 = [1, 2, 3, 4, 5]
    print(f"Majority element in {arr3}: {find_majority_element(arr3)}")