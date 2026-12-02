class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    rotate(matrix) {
        let n=matrix[0].length;
        let nFloor = Math.floor(n/2);

        for(let i=0,k=n-1;i<nFloor;i++,k--){
            for(let j=i,p=0;j<k;j++,p++){
                let p1 = matrix[k-p][i];
                let p2 = matrix[i][j];
                let p3 = matrix[j][k];
                let p4 = matrix[k][k-p];
                
                matrix[i][j] = p1;
                matrix[j][k] = p2;
                matrix[k][k-p] = p3;
                matrix[k-p][i] = p4;
            }
        }
        return matrix;
    }
}
