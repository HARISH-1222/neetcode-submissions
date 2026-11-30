class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums) {
        let map = new Set();
        for(let i=0;i<nums.length;i++){
            map.add(nums[i]);
        }
        for(let i=0;i<nums.length;i++){
            if(!map.has(i)) return i;
        }
        return nums.length;
    }
}
