/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function(n, m, group, beforeItems) {
    const topoSort = (graph, inDegree) => {
        const count = graph.length;
        const queue = [];
        const order = [];
        let head = 0;

        for (let i = 0; i < count; i++) {
            if (inDegree[i] === 0) {
                queue.push(i);
            }
        }

        while (head < queue.length) {
            const curr = queue[head++];
            order.push(curr);
            for (const neighbor of graph[curr]) {
                if (--inDegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }

        return order.length === count ? order : [];
    };

    let groupCount = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = groupCount++;
        }
    }

    const itemGraph = Array.from({ length: n }, () => []);
    const groupGraph = Array.from({ length: groupCount }, () => []);
    const itemInDegree = new Array(n).fill(0);
    const groupInDegree = new Array(groupCount).fill(0);

    for (let i = 0; i < n; i++) {
        const toGroup = group[i];
        for (const prev of beforeItems[i]) {
            itemGraph[prev].push(i);
            itemInDegree[i]++;

            const fromGroup = group[prev];
            if (fromGroup !== toGroup) {
                groupGraph[fromGroup].push(toGroup);
                groupInDegree[toGroup]++;
            }
        }
    }

    const groupOrder = topoSort(groupGraph, groupInDegree);
    const itemOrder = topoSort(itemGraph, itemInDegree);

    if (groupOrder.length === 0 || itemOrder.length === 0) {
        return [];
    }

    const groupedItems = Array.from({ length: groupCount }, () => []);
    for (const item of itemOrder) {
        groupedItems[group[item]].push(item);
    }

    const ans = [];
    for (const g of groupOrder) {
        for (const item of groupedItems[g]) {
            ans.push(item);
        }
    }

    return ans;
};