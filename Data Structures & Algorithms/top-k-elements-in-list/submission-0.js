class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();

        for(let i=0;i<nums.length;i++){
            map.set(nums[i], map.get(nums[i]) == null ? 1 : map.get(nums[i]) + 1);
        }
        
        return [...map].sort((a,b) => b[1] - a[1]).map(pair => pair[0]).slice(0,k);
    }
}
