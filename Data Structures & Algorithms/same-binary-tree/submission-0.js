/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     * what iam trying to do here
using the same stack again
this time storing the both tree in one stack so taht i can find if any mismatch
inside the loop first iam poping the node
then checking that node org and cpy value are same if yes storing it. if not return false
want to check wether from the org and cpy i can go left

     */
    isSameTree(p, q) {
        let stack = new Array();
        stack.push({org:p,cpy:q});
        console.log("1 ->",stack)
        while(stack.length != 0){
            let node = stack.pop();
            console.log("2 ",node.org != null," && ",node.cpy != null);
            if(node.org == null && node.cpy == null) {
                console.log("2.1",node.org == null && node.cpy == null);
                continue;}
            if(node.org == null || node.cpy == null) return false
            console.log("3 ",node.org.val," && ",node.cpy.val);
            if(node.org.val != node.cpy.val) return false;

            let orgLft = node.org.left;
            let cpyLft = node.cpy.left;

            let orgRht = node.org.right;
            let cpyRht = node.cpy.right;
            
            // if(!(orgLft == null && cpyLft == null)){
                // console.log(orgLft == null," != ",cpyLft == null);
                // if(orgLft == null != cpyLft == null) return false
                stack.push({org:orgRht,cpy:cpyRht});
            // }
            // if(!(orgRht == null && cpyRht == null)){
                // if(orgRht == null != cpyRht == null) return false
                stack.push({org:orgLft,cpy:cpyLft});
            // }

            console.log("4 alive");
            
            console.log("5 ",stack)
        }
        return true;
    }
}

