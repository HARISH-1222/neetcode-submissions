class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    rotate(matrix) {
        let n=matrix[0].length;
        let nFloor = Math.floor(n/2);
        console.log();

        for(let i=0,k=n-1;i<nFloor;i++,k--){
            let addVal = n%2;
            console.log("i", addVal);
            for(let j=i,p=0;j<k;j++,p++){
                let p1 = matrix[i][j];
                let p2 = matrix[j][k];
                let p3 = matrix[k][k-p];
                let p4 = matrix[k-p][i];
                let temp = p1;

                console.log("b -> ",i,j," ",p1," ",j,k," ",p2," ",k,k-p," ",p3," ",k-p,i," ",p4);
                p1 = p4;
                p4 = p3;
                p3 = p2;
                p2 = temp;
                console.log("a -> ",p1," ",p2," ",p3," ",p4);
                matrix[i][j] = p1;
                matrix[j][k] = p2;
                matrix[k][k-p] = p3;
                matrix[k-p][i] = p4;
                console.log(i,j,k);
            }
        }
        return matrix;
    }
}
