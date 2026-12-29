/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function (grid) {
    let maxArea = 0;
    function dfs(row, col) {
        if ((row < 0 || row >= grid.length) ||
            (col < 0 || col >= grid[row].length) ||
            grid[row][col] === 0) {
            return 0
        }

        grid[row][col] = 0
        let countIsland = 1;

        countIsland += dfs(row - 1, col);
        countIsland += dfs(row + 1, col);
        countIsland += dfs(row, col - 1);
        countIsland += dfs(row, col + 1);

        return countIsland;
    }

    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[row].length; col++) {
            if (grid[row][col] === 1) {
                maxArea = Math.max(maxArea, dfs(row, col))
            }
        }
    }
    return maxArea
};