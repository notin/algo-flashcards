import type { Card } from "../types";

const d = "templates";

export const templateCards: Card[] = [
  {
    id: "tpl-sliding-window",
    deckId: d,
    front: "Write the variable-size sliding window template.",
    back: "Expand right every iteration; contract left while the window is invalid; update the answer after the window is valid again.",
    code: "let left = 0;\nfor (let right = 0; right < n; right++)\n{\n    // add nums[right] to window\n    while (/* window invalid */)\n    {\n        // remove nums[left] from window\n        left++;\n    }\n    // update answer\n}",
  },
  {
    id: "tpl-backtrack",
    deckId: d,
    front: "Write the backtracking template (combinations/subsets style).",
    back: "Push, recurse with i + 1, pop. Record results at the base case (or at every node for subsets).",
    code: "function backtrack(start: number, path: number[]): void\n{\n    if (path.length === target)\n    {\n        result.push([...path]);\n        return;\n    }\n    for (let i = start; i < n; i++)\n    {\n        // prune if needed\n        path.push(nums[i]);\n        backtrack(i + 1, path);\n        path.pop();\n    }\n}",
  },
  {
    id: "tpl-backtrack-dedup",
    deckId: d,
    front: "Write the same-level dedup line for Subsets II / Combination Sum II (sorted input).",
    back: "Skip a value already branched on at THIS level — compare against start, never 0.",
    code: "for (let i = start; i < sorted.length; i++)\n{\n    if (i > start && sorted[i] === sorted[i - 1]) continue; // start, not 0\n    path.push(sorted[i]);\n    backtrack(i + 1);\n    path.pop();\n}",
  },
  {
    id: "tpl-lcs",
    deckId: d,
    front: "Write the LCS (two-sequence 2D DP) transition.",
    back: "Diagonal-plus-one on a match; max of the two adjacent cells on a mismatch. (Longest Common Substring: reset to 0 on mismatch instead.)",
    code: "if (text1[i-1] === text2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;\nelse dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);",
  },
  {
    id: "tpl-bellman-ford",
    deckId: d,
    front: "Write the Bellman-Ford loop for Cheapest Flights Within K Stops (the snapshot version).",
    back: "k+1 rounds; each round relaxes every edge against a frozen copy of last round's distances.",
    code: "let dist = new Array(n).fill(Infinity);\ndist[src] = 0;\nfor (let round = 0; round < k + 1; round++)\n{\n    const tmp = [...dist]; // snapshot — read only from LAST round\n    for (const [u, v, w] of flights)\n    {\n        if (dist[u] === Infinity) continue;\n        if (dist[u] + w < tmp[v]) tmp[v] = dist[u] + w;\n    }\n    dist = tmp;\n}\nreturn dist[dst] === Infinity ? -1 : dist[dst];",
  },
  {
    id: "tpl-dijkstra",
    deckId: d,
    front: "Write the core Dijkstra loop (min-heap of [cost, node]).",
    back: "Pop cheapest, skip stale entries, relax neighbors, push improvements.",
    code: "const dist = new Array(n).fill(Infinity);\ndist[src] = 0;\nconst heap: [number, number][] = [[0, src]]; // [cost, node]\nwhile (heap.length > 0)\n{\n    const [cost, node] = popMin(heap);\n    if (cost > dist[node]) continue; // stale entry\n    for (const [nei, w] of adj[node])\n    {\n        if (cost + w < dist[nei])\n        {\n            dist[nei] = cost + w;\n            heap.push([cost + w, nei]);\n        }\n    }\n}",
  },
  {
    id: "tpl-mono-stack",
    deckId: d,
    front: "Write the monotonic stack loop for Daily Temperatures.",
    back: "Stack of INDICES, decreasing temperatures bottom to top; pop and record the gap when a warmer day arrives.",
    code: "const stack: number[] = []; // indices\nfor (let i = 0; i < n; i++)\n{\n    while (stack.length > 0 &&\n           temperatures[i] > temperatures[stack[stack.length - 1]])\n    {\n        const j = stack.pop()!;\n        answer[j] = i - j;\n    }\n    stack.push(i);\n}",
  },
  {
    id: "tpl-bsoa",
    deckId: d,
    front: "Write the binary-search-on-the-answer skeleton for Split Array Largest Sum (bounds, loop, and greedy check).",
    back: "lo = max element, hi = total sum; feasible(mid) greedily packs and counts pieces; converge with hi = mid / lo = mid + 1.",
    code: "const canSplit = (maxAllowed: number): boolean =>\n{\n    let pieces = 1, sum = 0;\n    for (const num of nums)\n    {\n        if (sum + num > maxAllowed)\n        {\n            pieces++;\n            sum = num;\n            if (sum > maxAllowed) return false;\n        }\n        else sum += num;\n    }\n    return pieces <= k;\n};\n\nlet lo = Math.max(...nums);\nlet hi = nums.reduce((a, b) => a + b, 0);\nwhile (lo < hi)\n{\n    const mid = lo + Math.floor((hi - lo) / 2);\n    if (canSplit(mid)) hi = mid; else lo = mid + 1;\n}\nreturn lo;",
  },
  {
    id: "tpl-arrows",
    deckId: d,
    front: "Write the interval greedy for Minimum Arrows to Burst Balloons (start-sort + running min end version).",
    back: "New arrow only when the next interval starts after the tightest end; otherwise tighten the running end.",
    code: "const sorted = [...points].sort((a, b) => a[0] - b[0]);\nlet arrows = 1, tightEnd = sorted[0][1];\nfor (let i = 1; i < sorted.length; i++)\n{\n    const [s, e] = sorted[i];\n    if (s > tightEnd) { arrows++; tightEnd = e; }\n    else tightEnd = Math.min(tightEnd, e);\n}\nreturn arrows;",
  },
  {
    id: "tpl-tree-dp",
    deckId: d,
    front: "Write the gain function for Binary Tree Maximum Path Sum.",
    back: "Clamp child gains at 0, score the fork into the global best, hand up one branch only.",
    code: "let best = -Infinity;\nconst gain = (node: TreeNode | null): number =>\n{\n    if (node === null) return 0;\n    const l = Math.max(0, gain(node.left));\n    const r = Math.max(0, gain(node.right));\n    best = Math.max(best, node.val + l + r);   // finalize: both branches OK\n    return node.val + Math.max(l, r);           // hand up: only one branch\n};\ngain(root);\nreturn best;",
  },
];
