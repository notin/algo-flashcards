import type { Card } from "../types";

const d = "patterns";

export const patternCards: Card[] = [
  // --- Two Pointers ---
  {
    id: "pat-two-pointers",
    deckId: d,
    front: "Problem shape: linear data structure (array, string, linked list) with pairs, triplets, or comparisons.\n\nKeywords: \"sorted array\", \"find pair/triplet\", \"sum to target\", \"palindrome\", \"container with most water\".\n\nWhat pattern, and how common?",
    back: "Two Pointers (~23% of interviews — the most common pattern).\n\nTwo pointers moving from the ends (left/right) or in the same direction (slow/fast). Often paired with sorting.",
  },
  {
    id: "pat-tp-3sum",
    deckId: d,
    front: "3Sum: what's the standard approach, and what's the equally valid alternative?",
    back: "Sort, fix one element, run two pointers on the rest.\n\nA hash-set per anchor is an equally valid O(n^2) alternative.",
  },
  {
    id: "pat-tp-variants",
    deckId: d,
    front: "Two pointers: which variant solves each?\n1. Remove Duplicates from Sorted Array\n2. Linked List Cycle II\n3. Dutch National Flag",
    back: "1. Slow pointer for write position, fast pointer for read.\n2. Fast and slow pointers (Floyd's).\n3. Three pointers partitioning 0s, 1s, 2s.",
  },
  {
    id: "pat-tp-vs-sw",
    deckId: d,
    front: "Two pointers and sliding window overlap heavily in trigger words. What's the discriminator?",
    back: "\"Contiguous subarray/substring must stay intact\" points to SLIDING WINDOW.\n\n\"Pair/triplet where sorting is allowed to destroy order\" points to TWO POINTERS.",
  },

  // --- Dynamic Programming ---
  {
    id: "pat-dp",
    deckId: d,
    front: "Problem shape: optimization, counting, or decision-making with overlapping subproblems.\n\nKeywords: \"number of ways\", \"longest\", \"knapsack\", \"edit distance\", \"coin change\", \"word break\".\n\nWhat pattern, and how common?",
    back: "Dynamic Programming (~18% of interviews).\n\nDefine dp[i] or dp[i][j] as the answer for a subproblem. Recursion + memoization (top-down) or iterative table (bottom-up).",
  },
  {
    id: "pat-dp-topdown",
    deckId: d,
    front: "DP: top-down vs bottom-up — what are the trade-offs?",
    back: "Top-down (recursion + memo): easier to write, intuitive for complex state transitions.\n\nBottom-up (iterative table): more memory-efficient and avoids recursion depth issues.",
  },
  {
    id: "pat-dp-variants",
    deckId: d,
    front: "DP: which subtype and transition for each?\n1. House Robber\n2. Unique Paths\n3. Best Time to Buy/Sell Stock III\n4. House Robber III",
    back: "1. 1D linear DP: dp[i] = max(dp[i-1], dp[i-2] + nums[i])\n2. 2D grid DP: dp[i][j] = dp[i-1][j] + dp[i][j-1]\n3. State machine DP\n4. Tree DP: DFS returning two states (rob / skip)",
  },
  {
    id: "pat-treedp",
    deckId: d,
    front: "Keywords: \"maximum path sum\", \"any path in the tree\", \"path does not need to pass through the root\", \"diameter\".\n\nWhat pattern, and how common?",
    back: "Tree DP with return-vs-score split (~3-5% of interviews; Binary Tree Maximum Path Sum is a top-20 frequency question at large tech companies).\n\nScore at the node with both children (update global best); return upward with at most one child. Related: Diameter of Binary Tree (same split, counting edges), Longest Univalue Path.",
  },
  {
    id: "pat-multi",
    deckId: d,
    front: "Keywords: \"two robots\", \"both start at\", \"collected together\", \"counted only once\", \"simultaneously move\".\n\nWhat pattern, and how common?",
    back: "Multi-agent / joint-state grid DP (~1-3% of interviews, more common in later onsite rounds and at companies with harder screens).\n\nState must include every coordinate whose future reachability differs between agents — (row, c1, c2) for Cherry Pickup II. Never prune by score alone.",
  },

  // --- BFS / DFS / Graph ---
  {
    id: "pat-graph",
    deckId: d,
    front: "Problem shape: tree or graph traversal, connected components, island counting.\n\nKeywords: \"level order\", \"islands\", \"rotten oranges\", \"course schedule\", \"clone graph\".\n\nWhat pattern, and how common?",
    back: "BFS / DFS / graph traversal (~16% of interviews).\n\nLevel order: BFS with levelSize snapshot. Islands: DFS/BFS from each unvisited cell. Rotting Oranges: multi-source BFS. Course Schedule: topological sort.",
  },
  {
    id: "pat-bfs-vs-dfs",
    deckId: d,
    front: "BFS vs DFS: compare on space, shortest path, and recursion risk.",
    back: "Space: BFS O(width) queue; DFS O(depth) recursion stack.\n\nShortest path: BFS yes (unweighted); DFS no, unless all edges weigh the same.\n\nRecursion risk: BFS none (iterative); DFS can stack-overflow on deep graphs.",
  },
  {
    id: "pat-toposort",
    deckId: d,
    front: "Course Schedule: name the two standard approaches for topological sort / cycle detection in a directed graph.",
    back: "1. Kahn's algorithm: indegree queue (BFS-style; nodes left unprocessed = cycle).\n2. DFS with 3-state coloring (white/gray/black; a gray-to-gray edge = cycle).",
  },
  {
    id: "pat-shortest-variants",
    deckId: d,
    front: "Shortest path: which algorithm for each?\n1. Rotting Oranges (unweighted)\n2. Network Delay Time (weighted, no constraint)\n3. Cheapest Flights Within K Stops (hop-limited)",
    back: "1. Multi-source BFS\n2. Dijkstra (min-heap)\n3. Bellman-Ford (k+1 rounds with a snapshot)",
  },
  {
    id: "pat-bellman",
    deckId: d,
    front: "Keywords: \"within K stops\", \"at most K edges\", \"negative weights\", \"detect negative cycle\", \"arbitrage\".\n\nWhat pattern, and how common?",
    back: "Bellman-Ford (~2-4% of interviews directly, but its flagship — Cheapest Flights Within K Stops — is a top-frequency graph question, so the recognition skill matters more than the raw percentage).\n\nAfter i rounds of relaxing every edge, dist[v] = cheapest cost using at most i edges.",
  },
  {
    id: "pat-pacific",
    deckId: d,
    front: "Pacific Atlantic Water Flow: what's the approach trick?",
    back: "BFS/DFS from the EDGES with reverse flow — start from each ocean's border and mark every cell that can reach it, then intersect the two reachable sets.",
  },

  // --- Sliding Window ---
  {
    id: "pat-sw",
    deckId: d,
    front: "Problem shape: contiguous subarray or substring with constraints.\n\nKeywords: \"consecutive\", \"window\", \"longest substring\", \"at most k\", \"without repeating\".\n\nWhat pattern, and how common?",
    back: "Sliding Window (~14% of interviews).\n\nExpand right, contract left while the window is invalid. Track a frequency map or window sum to maintain the invariant.",
  },
  {
    id: "pat-sw-amortized",
    deckId: d,
    front: "Sliding window: why is the nested-looking while loop still O(n)?",
    back: "Amortized argument: left only moves forward, at most n times across the ENTIRE run — same argument as the monotonic stack.",
  },
  {
    id: "pat-sw-dvdf",
    deckId: d,
    front: "Longest Substring Without Repeating Characters, using a Map of char to last index for a one-jump shrink. What's the \"dvdf\" trap?",
    back: "Guard the jump with lastIndex >= left.\n\nWithout the guard, a STALE map entry (from before the current window) yanks the window backward — the classic failure input is \"dvdf\".",
  },
  {
    id: "pat-sw-variants",
    deckId: d,
    front: "Sliding window: what's the shrink condition for each?\n1. Longest Repeating Character Replacement\n2. Minimum Size Subarray Sum",
    back: "1. Shrink when windowLen - maxFreq > k (more than k characters would need replacing).\n2. Shrink while sum >= target, recording the best length (expand until valid, shrink to minimal).",
  },

  // --- Binary Search ---
  {
    id: "pat-bs",
    deckId: d,
    front: "Problem shape: sorted data or monotonic search space.\n\nKeywords: \"rotated sorted array\", \"peak element\", \"search insert position\", \"logarithmic\".\n\nWhat pattern, and how common?",
    back: "Binary Search (~12% of interviews).\n\nRotated array: check which half is sorted. Duplicates / first-and-last: two binary searches. 2D matrix: treat as a flattened array. Peak: compare mid with neighbors.",
  },
  {
    id: "pat-bsoa",
    deckId: d,
    front: "Keywords: \"minimize the largest\", \"maximize the minimum distance\", \"smallest capacity such that\", \"least time to finish\", \"split into k parts\".\n\nWhat pattern, and how common?",
    back: "Binary Search on the Answer (~4-6% of interviews and rising — a favorite at companies that want the reduction insight rather than a memorized template).\n\nSearch the answer space with a cheap monotonic greedy feasibility check. Related: Koko Eating Bananas, Capacity to Ship Packages, Split Array Largest Sum, Magnetic Force Between Balls.",
  },

  // --- Heap ---
  {
    id: "pat-heap",
    deckId: d,
    front: "Problem shape: top-k, nearest/farthest, merging sorted lists, streaming data.\n\nKeywords: \"top k\", \"k smallest/largest\", \"median\", \"most frequent\".\n\nWhat pattern, and how common?",
    back: "Heap / Priority Queue (~5-10% of interviews).\n\nTop-k smallest: MAX-heap of size k. Top-k largest: MIN-heap of size k. Merge k sorted lists: min-heap of list heads. Streaming median: two heaps. Meeting Rooms II: min-heap of end times.",
  },
  {
    id: "pat-heap-direction",
    deckId: d,
    front: "Top-k problems: why is it a MAX-heap for k smallest and a MIN-heap for k largest?",
    back: "Keep a heap of size k where the root is the WORST element currently kept, so you can evict it in O(log k) when something better arrives.\n\nFor k smallest, the worst kept is the largest — max-heap. For k largest, the worst kept is the smallest — min-heap.",
  },

  // --- Backtracking ---
  {
    id: "pat-back",
    deckId: d,
    front: "Problem shape: generate ALL combinations, permutations, subsets, or schedules.\n\nKeywords: \"all combinations\", \"generate\", \"N-Queens\", \"Sudoku\", \"letter combinations\".\n\nWhat pattern, and how common?",
    back: "Backtracking (~5-10% of interviews).\n\nSubsets: backtrack(start, path) with a loop. Permutations: used array. N-Queens: place row by row, check conflicts. Word Search: DFS with in-place marking. Generate Parentheses: add ( or ) based on open/close counts.",
  },

  // --- Trie ---
  {
    id: "pat-trie",
    deckId: d,
    front: "Problem shape: prefix matching, autocomplete, dictionary of words.\n\nKeywords: \"prefix\", \"startsWith\", \"dictionary\".\n\nWhat pattern, and how common?",
    back: "Trie / Prefix Tree (~3-5% of interviews).\n\nStandard: insert / search / startsWith. Word Search II: trie of words + DFS on the board following the trie. Palindrome Pairs: trie of reversed words.",
  },

  // --- Union-Find ---
  {
    id: "pat-uf",
    deckId: d,
    front: "Problem shape: connectivity, dynamic graphs, merging components.\n\nKeywords: \"connected\", \"components\", \"redundant connection\", \"friend circles\".\n\nWhat pattern, and how common?",
    back: "Union-Find / Disjoint Set (~3-5% of interviews).\n\nNumber of Provinces: union connected nodes, count roots. Redundant Connection: return the edge that creates a cycle. Number of Islands II (dynamic land): union when adding. MST: Kruskal's with Union-Find.",
  },

  // --- Greedy ---
  {
    id: "pat-greedy",
    deckId: d,
    front: "Greedy (~3-5% of interviews): every greedy needs a known failure case. Name three.",
    back: "1. Coin Change with arbitrary denominations — greedy largest-coin fails; use DP.\n2. Greedy bucket-fill on contiguous-partition problems — destroys required order; use binary search on the answer or DP.\n3. Locally-best next-cell in multi-agent grid problems — can't see two rows ahead; use full-state DP.",
  },
  {
    id: "pat-greedy-variants",
    deckId: d,
    front: "Greedy: what's the core trick for each?\n1. Jump Game II\n2. Gas Station\n3. Task Scheduler",
    back: "1. Track the farthest reachable index (layered expansion).\n2. Track total surplus and current surplus; reset the start when current goes negative.\n3. Prioritize the highest-count tasks.",
  },

  // --- Prefix Sum ---
  {
    id: "pat-prefix",
    deckId: d,
    front: "Problem shape: range queries, subarray sums, range updates.\n\nKeywords: \"range sum\", \"difference array\", \"car pooling\".\n\nWhat pattern?",
    back: "Prefix Sum & Difference Arrays (~3-5% of interviews).\n\nRange Sum Query: precompute cumulative sums. Subarray Sum Equals K: prefix sums in a hash map. Car Pooling: difference array — mark deltas at start and end.\n\nFor MUTABLE range sums (point updates + range queries mixed): Fenwick tree (BIT) or segment tree, O(log n) for both.",
  },

  // --- Monotonic Stack ---
  {
    id: "pat-mono",
    deckId: d,
    front: "Problem shape: next greater/smaller element, spans, histogram areas.\n\nKeywords: \"daily temperatures\", \"largest rectangle\", \"stock span\", \"sum of subarray minimums\".\n\nWhat pattern?",
    back: "Monotonic Stack (~3-5% of interviews).\n\nDaily Temperatures: stack of INDICES, pop when warmer arrives. Largest Rectangle in Histogram: stack of increasing heights (indices). Sum of Subarray Minimums: two monotonic passes. Online Stock Span: stack of (price, span) pairs.",
  },

  // --- Intervals ---
  {
    id: "pat-intervals",
    deckId: d,
    front: "Intervals (~3-5% of interviews): which sort key for each?\n1. Merge Intervals\n2. Non-overlapping Intervals (min removals)\n3. Minimum Arrows to Burst Balloons",
    back: "1. Sort by START — merging absorbs wide intervals rather than competing with them.\n2. Sort by END, greedy count — earliest-ending interval is the safe anchor.\n3. Sort by END (or start-sort + running min-end).",
  },

  // --- Linked List ---
  {
    id: "pat-ll",
    deckId: d,
    front: "Linked list (~3-5% of interviews): what's the technique for each?\n1. Reverse Linked List\n2. Middle of Linked List\n3. Remove Nth From End\n4. Merge Two Sorted Lists",
    back: "1. prev / curr / next pointers.\n2. Fast and slow pointers.\n3. Fast/slow with a dummy head (fast gets an n-step head start).\n4. Dummy head and tail, weave.",
  },
  {
    id: "pat-ll-floyd",
    deckId: d,
    front: "Surprise mapping worth memorizing: \"array, find the duplicate, O(1) space, no modifying\" — what technique, and why isn't it obvious?",
    back: "Find the Duplicate Number is an ARRAY problem solved with LINKED-LIST cycle detection (Floyd's), by treating indices as next-pointers.\n\nThe keywords don't point here at all — the array-to-linked-list reframing is the whole insight.",
  },

  // --- Sorting ---
  {
    id: "pat-sorting",
    deckId: d,
    front: "Sorting (~5-10% of interviews, usually as a setup step): what does the sort set up in each?\n1. 3Sum\n2. Merge Intervals\n3. Non-overlapping Intervals",
    back: "1. Sort, then two pointers.\n2. Sort by start, then merge overlapping.\n3. Sort by END, then greedy count (end-sort is the trap-avoiding choice).",
  },
];
