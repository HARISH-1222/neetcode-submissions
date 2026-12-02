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
                let p1 = matrix[i][j];
                let p2 = matrix[j][k];
                let p3 = matrix[k][k-p];
                let p4 = matrix[k-p][i];
                let temp = p1;
                p1 = p4;
                p4 = p3;
                p3 = p2;
                p2 = temp;
                matrix[i][j] = p1;
                matrix[j][k] = p2;
                matrix[k][k-p] = p3;
                matrix[k-p][i] = p4;
            }
        }
        return matrix;
    }
}
