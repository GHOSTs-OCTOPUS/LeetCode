/**
- @param {number[][]} pairs
- @return {number[][]}
 */
var validArrangement = function(pairs) {
    const adj = new Map();
    const balance = new Map();

    for (const [u, v] of pairs) {
        if (!adj.has(u)) adj.set(u, []);
        adj.get(u).push(v);
        balance.set(u, (balance.get(u) || 0) + 1);
        balance.set(v, (balance.get(v) || 0) - 1);
    }

    let start = pairs[0][0];
    for (const [node, deg] of balance.entries()) {
        if (deg === 1) {
            start = node;
            break;
        }
    }

    const result = new Array(pairs.length);
    let write_idx = pairs.length - 1;
    const st = [start];

    let prev_node = -1;
    let has_prev = false;

    while (st.length > 0) {
        const curr = st[st.length - 1];
        const neighbors = adj.get(curr);
        if (neighbors && neighbors.length > 0) {
            const next = neighbors.pop();
            st.push(next);
        } else {
            st.pop();
            if (has_prev) {
                result[write_idx--] = [curr, prev_node];
            }
            prev_node = curr;
            has_prev = true;
        }
    }

    return result;
};