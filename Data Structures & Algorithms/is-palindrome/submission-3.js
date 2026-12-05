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
                console.log(s[i].charCodeAt(0));
                i++;
            } 

            while(i < j && (!((s[j].charCodeAt(0) >= 48 && s[j].charCodeAt(0) <= 57) || (s[j].charCodeAt(0) >= 65 && s[j].charCodeAt(0) <= 90) || (s[j].charCodeAt(0) >= 97 && s[j].charCodeAt(0) <= 122)))){
                console.log("j = ",s[j].charCodeAt(0));
                j--;
            } 

            let x = s[i].charCodeAt(0);
            let y = s[j].charCodeAt(0);
            console.log(s[i]," ",s[j]);
            

            if(x != y){
                if(!(x > 64 && y > 64)) return false;
                console.log(x," ",y);
                if(x == y+32){
                    continue;
                }else if(x == y-32){
                    continue;
                }else{
                    return false
                }
            }
        }
        // for(let i=0;i<s.length;i++){
        //     let x=s[i].charCodeAt(0);
        //     if(){
        //         ss+=s[i];
        //     }
        // }
        // console.log(ss.length);
        // for(let i=0,j=ss.length-1;i<ss.length/2;i++,j--){
        //     let x=ss[i].charCodeAt(0);
        //     let y=ss[j].charCodeAt(0);
            
        //     if(x > 64){
        //         if(x != y){
        //             if(x == y+32){
        //                 break;
        //             }else if(x == y-32){
        //                 break;
        //             }else{
        //                 return false
        //             }
        //         }
        //     }else{
        //         if(x != y) return false;
        //     }
        // }
        return true;
    }
}
