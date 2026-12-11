/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let temp = head;
        let count = 0;
        while(temp){
            temp = temp.next;
            count++;
        }
        n = count - n;
        if(n == 0){
            return head.next;
        }
        count = 1;
        temp = head;
        while(temp){
            if(n == count){
                temp.next = temp.next.next;
            }
            temp = temp.next;
            count++;
        }
        return head;
    }
}
