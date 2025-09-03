def solve2SUM(givenNums, target):
    givenNums.sort()
    start = 0
    end = len(givenNums)-1
    
    while start < end:
        currSum = givenNums[start] + givenNums[end]
        if(currSum == target) :
            return [ givenNums[start] , givenNums[end]]
        
        if(currSum > target):
            end -= 1
        
        if(currSum < target):
            start += 1
    return -1


print(solve2SUM([1,5,2,7,10],17))

# def solve3SUM(givenNums, target):