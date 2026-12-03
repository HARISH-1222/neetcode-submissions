class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map();
        let tar = target - nums[0];
        map.set(tar,0);
        for(let i=1;i<nums.length;i++){
                // console.log(map);
            if(map.has(nums[i])){
                return [map.get(nums[i]),i]
            }
            tar = target - nums[i];
            map.set(tar,i);
        }
        return [-1,-1];
    }
}
