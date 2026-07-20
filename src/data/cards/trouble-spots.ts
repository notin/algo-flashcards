import type { Card } from "../types";

const d = "trouble";

export const troubleSpotCards: Card[] = [
  // --- Dijkstra ---
  {
    id: "ts-dijkstra-what",
    deckId: d,
    front: "Dijkstra's algorithm — what is it, in one image?",
    back: "A cheapest-first greedy walk. Pour water from the source; it always fills the closest reachable point next.\n\nMin-heap of (cost, node): pop the cheapest, finalize it forever, relax its neighbors.",
  },
  {
    id: "ts-dijkstra-when",
    deckId: d,
    front: "When is Dijkstra the right tool?",
    back: "Shortest/cheapest path with:\n- non-negative edge weights\n- NO constraint on the number of edges/stops used\n\nClassic example: Network Delay Time (how long until a signal from the source reaches every node).",
  },
  {
    id: "ts-dijkstra-trap",
    deckId: d,
    front: "The Dijkstra trap: what happens when the problem adds \"within K stops\"?",
    back: "The finalize-on-pop guarantee (first pop = true cheapest cost) only holds with no hop limit.\n\nWith a stop limit, Dijkstra can finalize a node via a cheap-but-long path and permanently lock out a pricier-but-shorter path that was the only legal one left. It returns a wrong, too-cheap answer with no error — it has no way to represent the constraint.",
  },
  {
    id: "ts-dijkstra-stale",
    deckId: d,
    front: "Heap-based Dijkstra: you pop (cost, node) and find cost > dist[node]. What do you do, and why?",
    back: "Skip it (continue). It's a stale entry — a cheaper path to that node was already found and pushed later. The check is:\n\n```\nif (cost > dist[node]) continue; // stale entry\n```",
  },

  // --- Bellman-Ford ---
  {
    id: "ts-bf-what",
    deckId: d,
    front: "Bellman-Ford — what is it, in one image?",
    back: "Ripples outward, one hop per round. Round 1 reaches everything 1 edge away; round 2 everything within 2 edges.\n\nEach full pass relaxes every edge once. After i rounds, dist[v] = cheapest cost to reach v using AT MOST i edges.",
  },
  {
    id: "ts-bf-when",
    deckId: d,
    front: "When do you reach for Bellman-Ford instead of Dijkstra?",
    back: "Any of:\n- a hop/stop/edge-count limit (\"within K stops\", \"at most K edges\")\n- negative edge weights\n- negative cycle detection (run one extra round; if anything still improves, a cycle exists)\n\nFlagship: Cheapest Flights Within K Stops.",
  },
  {
    id: "ts-bf-trap",
    deckId: d,
    front: "The Bellman-Ford trap: what single implementation detail is the entire correctness argument?",
    back: "The snapshot. Each round must relax against a FROZEN copy of the previous round's distances, never the live array being written.\n\nRelaxing against the live array lets one round chain two or three edges together, silently blowing past the stop budget.",
    code: "const tmp = [...dist]; // snapshot — read only from LAST round\nfor (const [u, v, w] of flights)\n{\n    if (dist[u] === Infinity) continue;\n    if (dist[u] + w < tmp[v]) tmp[v] = dist[u] + w;\n}\ndist = tmp;",
  },
  {
    id: "ts-bf-bfs-costume",
    deckId: d,
    front: "You wrote a BFS with a global visited set for a weighted \"shortest path\" problem. What's wrong, and what is the fix actually called?",
    back: "Naive BFS with a global visited set finds the fewest-HOPS path, not the cheapest. It confidently returns wrong answers on weighted graphs (e.g. a 1-hop $500 flight over a 2-hop $200 one).\n\nThe fix — drop the global visited set, track best[node] per node, only enqueue on strict improvement, cap at k+1 layers — IS Bellman-Ford wearing a BFS costume.",
  },
  {
    id: "ts-bf-rounds",
    deckId: d,
    front: "Cheapest Flights Within K Stops: how many Bellman-Ford rounds do you run, and what enforces the stop limit?",
    back: "Run k+1 rounds (k stops = k+1 edges).\n\nAfter round i, dist[v] is the cheapest cost using at most i edges — so the constraint is enforced STRUCTURALLY by the round count. No extra bookkeeping needed.",
  },

  // --- Binary Search on the Answer ---
  {
    id: "ts-bsoa-what",
    deckId: d,
    front: "Binary Search on the Answer — what's the core move?",
    back: "Turn \"what's the optimal value?\" into a cheap yes/no question — \"is value X achievable?\" — that's monotonic across the range.\n\nThen binary search over the ANSWER SPACE instead of the input.",
  },
  {
    id: "ts-bsoa-when",
    deckId: d,
    front: "When do you reach for binary search on the answer?",
    back: "\"Minimize the maximum\" / \"maximize the minimum\" over a partition or allocation, where a greedy feasibility check exists.\n\nFlagship: Split Array Largest Sum. Also: Koko Eating Bananas, Capacity to Ship Packages, Magnetic Force Between Balls.",
  },
  {
    id: "ts-bsoa-trap",
    deckId: d,
    front: "Binary search on the answer: what are the two false-equivalence temptations that both feel right?",
    back: "1. DP also solves it correctly but is asymptotically heavier — recognizing the monotonic structure and skipping straight to binary search is the differentiator.\n\n2. Sort-and-greedy-bucket-fill (LPT scheduling) looks like the same idea but silently solves a DIFFERENT problem when the real one requires CONTIGUOUS grouping — sorting destroys the order the problem depends on.",
  },
  {
    id: "ts-bsoa-bounds",
    deckId: d,
    front: "Split Array Largest Sum: what are lo and hi in the binary search, and why those values?",
    back: "lo = max single element (no piece can be smaller than the biggest item — the floor).\nhi = total sum (one piece containing everything — the ceiling).\n\nThe bounds encode real logic, not arbitrary limits. Feasibility check: greedily pack until overflow, count pieces, compare to k.",
  },

  // --- Monotonic Stack ---
  {
    id: "ts-mono-what",
    deckId: d,
    front: "Monotonic stack — what is it, and why is it O(n) despite the nested while loop?",
    back: "A stack maintained in increasing or decreasing order, popped when the current element breaks the invariant.\n\nAmortized O(n): each element is pushed once and popped at most once, so the total budget is 2n no matter how nested the while loop looks.",
  },
  {
    id: "ts-mono-trap",
    deckId: d,
    front: "The monotonic stack trap: when must the stack hold indices instead of values?",
    back: "Whenever the question needs a DISTANCE or INDEX GAP (not just presence or a value), the stack must hold INDICES — even when the values feel like the thing that matters.\n\nA stack of values has no notion of WHERE something happened; it literally cannot compute i - j.",
    code: "// Daily Temperatures: stack of indices, decreasing temps\nwhile (stack.length > 0 &&\n       temperatures[i] > temperatures[stack[stack.length - 1]])\n{\n    const j = stack.pop()!;\n    answer[j] = i - j; // needs the index, not the value\n}\nstack.push(i);",
  },
  {
    id: "ts-mono-scalar",
    deckId: d,
    front: "Tempting shortcut for \"next greater element\": scan from the right tracking one running max. Why is it broken?",
    back: "A single scalar tells you WHETHER a qualifying element exists ahead, not WHICH nearest one.\n\nA far-away extreme value hides a nearer qualifying element from a single running max/min.",
  },

  // --- Interval Greedy ---
  {
    id: "ts-int-what",
    deckId: d,
    front: "Interval greedy — what's the shape of the algorithm, and which problems use it?",
    back: "Sort the intervals, then walk left to right comparing a running boundary against each new interval.\n\nUsed for overlap/removal/piercing problems: Non-overlapping Intervals, Minimum Arrows to Burst Balloons.",
  },
  {
    id: "ts-int-trap",
    deckId: d,
    front: "The interval greedy trap: why is \"sort by start\" not a safe default?",
    back: "It's a decision, not a default. Ask: does the objective reward the interval that ENDS soonest (reach) or merely the one that STARTS soonest (order of appearance)?\n\n- Sort by END by default for removal/piercing: a wide interval sorts last and can never become the anchor that wrongly blocks good intervals.\n- Sort by START is only safe if you also track a running MIN END across the current overlapping cluster — manually rebuilding what sort-by-end gives for free.",
  },
  {
    id: "ts-int-adversarial",
    deckId: d,
    front: "Why does naive sort-by-start fail on [[1,100],[10,11],[12,13],[14,15]] for minimum removals?",
    back: "The early wide interval [1,100] becomes the anchor and wrongly discards the three good intervals after it (naive answer: drop 3).\n\nOptimal: drop just the 1 wide interval. The fix is sort-by-end, or start-sort plus a running min end.",
    code: "// Minimum Arrows: sort by start + running min end\nif (s > tightEnd) { arrows++; tightEnd = e; }\nelse tightEnd = Math.min(tightEnd, e);",
  },

  // --- Tree DP ---
  {
    id: "ts-tree-what",
    deckId: d,
    front: "Tree DP (return-vs-score split) — what two different quantities does each node compute?",
    back: "Post-order recursion where each node computes:\n\n1. The best answer that could finalize AT this node (may fork through BOTH children) — used to update a global best.\n2. The value it's allowed to HAND UP to its parent (at most ONE child), because a mid-path node only has two path-neighbors and the parent edge claims one slot.",
  },
  {
    id: "ts-tree-trap",
    deckId: d,
    front: "The Tree DP trap: what happens if you return the same value you used to update the global best?",
    back: "You hand the parent an invalid Y-shaped path — it over-counts.\n\nIt passes simple test cases and only breaks when a fork sits below a node that then extends upward through positive values — exactly the shape a strong interviewer will test.",
  },
  {
    id: "ts-tree-formulas",
    deckId: d,
    front: "Binary Tree Maximum Path Sum: at each node, what formula do you SCORE with, and what do you RETURN?",
    back: "Score (finalize at node, both branches OK):\nnode.val + max(0, left) + max(0, right)\n\nReturn (hand up, only one branch):\nnode.val + max(0, max(left, right))",
    code: "const gain = (node) => {\n    if (node === null) return 0;\n    const l = Math.max(0, gain(node.left));\n    const r = Math.max(0, gain(node.right));\n    best = Math.max(best, node.val + l + r); // score: fork OK\n    return node.val + Math.max(l, r);        // hand up: one branch\n};",
  },
  {
    id: "ts-tree-lca",
    deckId: d,
    front: "LCA of a Binary Tree: what condition declares the answer, and why does post-order guarantee the deepest such node wins?",
    back: "The merge condition left != null && right != null is what declares the answer.\n\nPost-order guarantees the deepest qualifying node keeps the \"found\" signal: any qualifying node below it would already have resolved to a single return value before its parent ever sees two live signals.",
  },

  // --- Multi-Agent / Joint-State Grid DP ---
  {
    id: "ts-multi-what",
    deckId: d,
    front: "Multi-agent grid DP (e.g. Cherry Pickup II) — what must the DP state include?",
    back: "Every coordinate whose future reachability differs between the agents.\n\nFor Cherry Pickup II that means (row, c1, c2) jointly — never a compressed version.",
  },
  {
    id: "ts-multi-trap",
    deckId: d,
    front: "The multi-agent DP trap: why is pruning by score alone (\"keep only the best cumulative value per partial coordinate\") wrong?",
    back: "It's only safe if the discarded state is dominated in EVERY future dimension, not just current score.\n\nIt silently breaks when a lower-scoring state's exact position unlocks a future reward the higher-scoring position can't reach (e.g. 110 vs 10 with a reward two rows out, reachable only from the \"worse\" branch). Full state, honestly kept, is the only safe move when in doubt.",
  },

  // --- Backtracking Dedup ---
  {
    id: "ts-back-what",
    deckId: d,
    front: "Backtracking same-level dedup — what's the recipe, and when do you need it?",
    back: "Sort first, then skip a duplicate candidate at each recursion LEVEL to avoid generating the same subset/combination twice.\n\nNeeded for Subsets II, Combination Sum II, Permutations II — duplicate input values plus a \"no duplicate results\" requirement.",
  },
  {
    id: "ts-back-trap",
    deckId: d,
    front: "The dedup trap: what's the difference between `i > start` and `i > 0` in the duplicate-skip condition?",
    back: "i > start && nums[i] === nums[i-1] correctly means \"already branched on this value AT THIS LEVEL.\"\n\ni > 0 can't distinguish a same-level duplicate from a legitimate next-element one level deeper — it silently drops valid branches. The bug is invisible at the first recursion level and only surfaces several levels deep.",
    code: "for (let i = start; i < sorted.length; i++)\n{\n    if (i > start && sorted[i] === sorted[i - 1]) continue; // start, not 0\n    path.push(sorted[i]);\n    backtrack(i + 1);\n    path.pop();\n}",
  },

  // --- Flood Fill ---
  {
    id: "ts-flood-what",
    deckId: d,
    front: "Flood fill — what is it, and which problem family uses it?",
    back: "DFS/BFS over a grid, marking cells visited to avoid reprocessing.\n\nNumber of Islands and the entire connected-components-on-a-grid family.",
  },
  {
    id: "ts-flood-trap",
    deckId: d,
    front: "The flood fill trap: WHEN do you mark a cell visited, and what does getting it wrong cost?",
    back: "Mark when a cell is SCHEDULED (recursive call made / enqueued), not when it's PROCESSED (function entry / dequeue).\n\nBoth are technically correct, but marking-on-process reintroduces redundant work: on a 20x20 solid grid, 1,601 recursive calls vs exactly 400. At interview constraints (300x300) that multiplier is the gap between comfortable and too slow.",
  },

  // --- 2D Table DP ---
  {
    id: "ts-2d-what",
    deckId: d,
    front: "Two-sequence 2D table DP — what's the skeleton, and which problems share it?",
    back: "A table indexed by prefixes of two sequences, filled bottom-up. Diagonal-plus-one on a match, max of the two adjacent cells on a mismatch.\n\nLongest Common Subsequence, Edit Distance, Distinct Subsequences — any \"two strings, order-preserving comparison\".",
    code: "if (text1[i-1] === text2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;\nelse dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);",
  },
  {
    id: "ts-2d-trap",
    deckId: d,
    front: "The 2D DP trap: what breaks if you drop one of the two mismatch directions as an \"optimization\"?",
    back: "Only ever taking dp[i][j-1] (never dp[i-1][j]) silently assumes the LCS can always be extended by consuming from only one string.\n\nThat breaks the moment the optimal alignment needs to skip a character from the OTHER string.",
  },
  {
    id: "ts-2d-substring",
    deckId: d,
    front: "Longest Common Substring (contiguous) vs Longest Common Subsequence: what's the one tweak?",
    back: "Same 2D skeleton, one change: on a mismatch, RESET to 0 instead of taking the max of the two neighbors.\n\n(And the answer is the max cell seen anywhere, not the corner.)",
  },

  // --- The Common Thread ---
  {
    id: "ts-thread",
    deckId: d,
    front: "The common thread across almost all of these traps — what single question should you ask whenever a solution passes a value up, forward, or across a round?",
    back: "The traps share one shape: a value that's correct in ONE role gets reused in a role it doesn't fit.\n\n- Bellman-Ford: live array leaks into its own round (needs the frozen snapshot)\n- Tree DP: the two-branch score returned as the one-branch hand-up\n- Intervals: \"first by start\" treated as \"tightest by end\"\n- Multi-agent DP: current score used as a proxy for future potential\n- Backtracking: \"previous array index\" used as a proxy for \"previous sibling at this level\"\n\nAsk: does the thing I'm returning/reusing equal the thing I scored it as — and should it play that second role?",
  },
];
