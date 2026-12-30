/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function (node) {
    if (!node) return null;

    const clones = new Map();

    function dfs(original) {
        if (clones.has(original)) {
            return clones.get(original);
        }
        let cloned = new _Node(original.val);
        clones.set(original, cloned);

        for(let neighbour of original.neighbors) {
            const clonedNeigbour = dfs(neighbour);
            cloned.neighbors.push(clonedNeigbour)
        }
        return cloned
    }

    return dfs(node)
};