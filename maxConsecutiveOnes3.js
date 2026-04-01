const longestOnes = (nums, k) => {
    if (nums.length === 1 && k > 0) return 1
    let i = 0
    let j = 0
    let current = 0
    let maxLen = 0
    let temp = k
    while (i <= j && j < nums.length) {
        if (nums[j] !== 1 && temp > 0) {
            current = j - i + 1
            temp -= 1
            j += 1
        } else if (nums[j] === 1) {
            current = j - i + 1
            j += 1
        } else if (nums[j] !== 1 && temp <= 0) {
            if (k === 0 && i === j) {
                i += 1
                j += 1
            } else if (k === 0 && i < j) {
                i = j
                i += 1
                j += 1
            } else {
                maxLen = Math.max(maxLen, current)
                if (nums[i] === 0) {
                    temp += 1
                    i += 1
                } else i += 1
            }
        }
    }
    return Math.max(maxLen, current)
}

let n = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1]
let k = 3
console.log(longestOnes(n, k))