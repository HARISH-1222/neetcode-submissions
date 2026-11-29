class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = Number.MIN_SAFE_INTEGER;
        let min = Number.MAX_SAFE_INTEGER;
        let max = Number.MIN_SAFE_INTEGER;
        for(let i=prices.length;i>=0;i--){
            if(max < prices[i]){
                
                max = prices[i];
            }else if(min > prices[i]){
                min = prices[i];
            }
            if(min != Number.MAX_SAFE_INTEGER){
                    maxProfit = maxProfit < max-min ? max-min : maxProfit;
                    min = Number.MAX_SAFE_INTEGER;
                }
        }
        // maxProfit = maxProfit < max-min ? max-min : maxProfit;
        return maxProfit == Number.MIN_SAFE_INTEGER ? 0 : maxProfit;
    }
}
