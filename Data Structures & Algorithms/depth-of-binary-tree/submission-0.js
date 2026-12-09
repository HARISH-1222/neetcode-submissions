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
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
        const stack = [{ node: root, depth: 1 }];
        let max=0;
        while(stack.length != 0){
            const obj = stack.pop();
            const node = obj.node;
            const depth = obj.depth;
            if (node == null) continue;

            if(node.left != null){
                stack.push({ node: node.left, depth: depth+1 });
            }
            if(node.right != null){
                stack.push({ node: node.right, depth: depth+1});
            }
            max = Math.max(max, depth)
        }
        return max;
    }
}

