class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = new Array();
        const map = new Map();
        map.set(')','(');
        map.set('}','{');
        map.set(']','[');

        if(s.length == 1) return false;

        for(let i=0;i<s.length;i++){
            if(map.get(s[i])){
                // console.log(stack[stack.length-1]," == ",map.get(s[i]));
                if(stack[stack.length-1] == map.get(s[i])){
                    stack.pop();
                }else{
                    return false;
                }
            }else{
                stack.push(s[i]);
            }
        }
        return stack.length != 0 ? false : true;
    }
}