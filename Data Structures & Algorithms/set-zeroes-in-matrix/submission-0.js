class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    
    setZeroes(matrix) {
        let blackSpot = 0;
        let spot = new Array();
        for(let i=0;i<matrix.length;i++){
            for(let j=0;j<matrix[0].length;j++){
                if(blackSpot == matrix[i][j]) spot.push([i,j]);
            }
        }

        for(let i=0;i<spot.length;i++){
            // console.log(spot[i]);
            for(let x=0;x<matrix[0].length;x++){
                matrix[spot[i][0]][x] = 0;
            }
            for(let y=0;y<matrix.length;y++){
                matrix[y][spot[i][1]] = 0;
            }
        }
    }
}
