class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     * 48 - 57
     * 65 - 90
     * 97-122
     */
    isPalindrome(s) {
        for(let i=0,j=s.length-1;i < j;i++,j--){
            console.log(s[i])
            while(i < j && !(((s[i].charCodeAt(0) >= 48 && s[i].charCodeAt(0) <= 57) || (s[i].charCodeAt(0) >= 65 && s[i].charCodeAt(0) <= 90) || (s[i].charCodeAt(0) >= 97 && s[i].charCodeAt(0) <= 122)))){
                i++;
            } 

            while(i < j && (!((s[j].charCodeAt(0) >= 48 && s[j].charCodeAt(0) <= 57) || (s[j].charCodeAt(0) >= 65 && s[j].charCodeAt(0) <= 90) || (s[j].charCodeAt(0) >= 97 && s[j].charCodeAt(0) <= 122)))){
                j--;
            } 

            let x = s[i].charCodeAt(0);
            let y = s[j].charCodeAt(0);
 
            if(x != y){
                if(!(x > 64 && y > 64)) return false;
                if(x == y+32){
                    continue;
                }else if(x == y-32){
                    continue;
                }else{
                    return false
                }
            }
        }
        return true;
    }
}
