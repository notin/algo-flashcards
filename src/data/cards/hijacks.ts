import type { Card } from "../types";

const d = "hijacks";

export const hijackCards: Card[] = [
  // --- Keyword hijack warnings ---
  {
    id: "hj-shortest-path",
    deckId: d,
    front: "You see \"shortest path\" — the most collision-prone keyword in interviews. What two questions do you ask, in order, before picking an algorithm?",
    back: "1. Are edges weighted? No: BFS. Yes: continue.\n2. Is there a hop/stop/edge-count limit, a negative weight, or a need for negative-cycle detection? No: Dijkstra. Yes: Bellman-Ford.\n\n\"Shortest path\" alone does not choose the algorithm.",
  },
  {
    id: "hj-bfs-weighted",
    deckId: d,
    front: "Hijack: \"shortest path\" fires BFS, but the graph is weighted. What does plain BFS actually compute, and what is the correct repair?",
    back: "Plain BFS with a global visited set solves shortest path by HOP COUNT, not by cost — on weighted graphs it returns the fewest-edges path, not the cheapest.\n\nThe repair (drop the global visited set, track best-cost per node, enqueue only on strict improvement, one layer per round) IS Bellman-Ford in different clothes.",
  },
  {
    id: "hj-dijkstra-hop",
    deckId: d,
    front: "Hijack: \"cheapest\" fires Dijkstra, but the problem says \"within K stops\". Why does Dijkstra break?",
    back: "Dijkstra's finalize-on-pop guarantee breaks under a hop limit: the cheapest way to reach a node may use too many edges, and Dijkstra has no notion of edges used.\n\nUse Bellman-Ford — k+1 rounds enforce the limit structurally.",
  },
  {
    id: "hj-rain-water",
    deckId: d,
    front: "Hijack: \"Trapping Rain Water\" — when does the two-pointers answer stop being correct?",
    back: "Two pointers only fits the 1D version. The 2D version (Trapping Rain Water II) is a MIN-HEAP boundary flood-fill: expand from the weakest boundary wall first.\n\nOne problem name does not always equal one pattern — check whether the dimensionality changed.",
  },
  {
    id: "hj-heap-direction",
    deckId: d,
    front: "Boundary-inward expansion problems (water, enclosure): which heap direction, and why is the wrong one a SILENT bug?",
    back: "Containment is gated by the WEAKEST boundary, so expand smallest-first with a MIN-heap.\n\nA max-heap version passes symmetric test grids and silently overestimates on asymmetric ones — wrong answers with no error.",
  },
  {
    id: "hj-partition-dp",
    deckId: d,
    front: "Hijack: \"partition into k groups, minimize the maximum\" smells like DP. When is DP the slower correct answer?",
    back: "DP is usually correct here, but if a cheap monotonic yes/no feasibility check exists (\"is max value X achievable?\"), binary search on the answer beats DP by an order of magnitude (e.g. O(n log sum) vs O(n^2 k) for Split Array Largest Sum).\n\nRecognizing the monotonic structure is what interviewers are looking for.",
  },
  {
    id: "hj-subarray-k",
    deckId: d,
    front: "Hijack: \"subarray sum equals K\" fires sliding window. When is that wrong, and why?",
    back: "With possible NEGATIVE numbers it is NOT a shrinking-window problem: growing the window can decrease the sum, so the shrink condition loses its monotonic meaning.\n\nUse prefix sum + hash map. The window shrink is only valid when adding elements moves the tracked quantity monotonically.",
  },
  {
    id: "hj-interval-sort",
    deckId: d,
    front: "Hijack: \"sort by start\" fires on every interval problem. What question decides the sort key?",
    back: "Does the objective reward the interval that ENDS soonest (reach) or merely the one that STARTS soonest (order of appearance)?\n\nRemoval/piercing (Non-overlapping Intervals, Minimum Arrows): sort by END. Merging (Merge Intervals): sort by start is fine — merging absorbs wide intervals rather than competing with them.",
  },
  {
    id: "hj-mono-indices",
    deckId: d,
    front: "Hijack: \"next greater element\" — when must the stack hold indices, and what's the tempting broken alternative?",
    back: "When the problem asks for a DISTANCE or INDEX GAP, the stack must hold INDICES — values alone lose position and can't compute i - j.\n\nThe broken shortcut: a right-to-left scan tracking a single running max. It says IF a qualifying element exists ahead, not WHICH nearest one.",
  },

  // --- Symptom -> Decision -> Algorithm map ---
  {
    id: "hj-map-minmax",
    deckId: d,
    front: "Symptom: \"minimize the max\" / \"maximize the min\" over a partition.\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: does a monotonic feasibility check exist?\n\nYes: binary search on the answer. No: DP.",
  },
  {
    id: "hj-map-interval",
    deckId: d,
    front: "Symptom: \"interval\" + \"remove / pierce / fit\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: does the objective reward ends-soonest?\n\nSort by END (or start-sort + running min-end).",
  },
  {
    id: "hj-map-subarray-k",
    deckId: d,
    front: "Symptom: \"subarray sum equals K\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: are negatives possible?\n\nYes: prefix sum + hash map. No: a shrinking window also works.",
  },
  {
    id: "hj-map-next-greater",
    deckId: d,
    front: "Symptom: \"next greater/smaller\" + a distance is asked.\n\nWhat do you reach for?",
    back: "Monotonic stack OF INDICES (pop when the invariant breaks; answer[j] = i - j).",
  },
  {
    id: "hj-map-tree-path",
    deckId: d,
    front: "Symptom: \"tree\" + \"any path, max sum/length\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: does the return value differ from the scored value?\n\nTree DP with the return-vs-score split: score with both branches, hand up at most one.",
  },
  {
    id: "hj-map-robots",
    deckId: d,
    front: "Symptom: \"two robots/agents in a grid\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: do positions jointly affect the future?\n\nJoint-state DP with the full coordinate state — no score-only pruning.",
  },
  {
    id: "hj-map-pair",
    deckId: d,
    front: "Symptom: \"sorted\" + \"pair/triplet\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: is order allowed to break?\n\nTwo pointers (sort first if needed).",
  },
  {
    id: "hj-map-contiguous",
    deckId: d,
    front: "Symptom: \"contiguous substring/subarray\" + a constraint.\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: is the tracked quantity monotonic as the window grows?\n\nYes: sliding window. No: prefix-sum tricks.",
  },
  {
    id: "hj-map-combos",
    deckId: d,
    front: "Symptom: \"all combinations / permutations / subsets\".\n\nWhat do you reach for?",
    back: "Backtracking — build a path, recurse, undo (push / recurse / pop).",
  },
  {
    id: "hj-map-topk",
    deckId: d,
    front: "Symptom: \"top k\" + \"streaming\".\n\nWhat do you reach for?",
    back: "Heap — a size-k heap whose root is the worst element kept (max-heap for k smallest, min-heap for k largest).",
  },
  {
    id: "hj-map-mergek",
    deckId: d,
    front: "Symptom: \"merge k\" + \"sorted\".\n\nWhat do you reach for?",
    back: "A min-heap of the k list heads — or divide and conquer (merge pairs).",
  },
  {
    id: "hj-map-prefix-dict",
    deckId: d,
    front: "Symptom: \"prefix\" + \"dictionary\".\n\nWhat do you reach for?",
    back: "Trie (insert / search / startsWith; combine with DFS for board problems like Word Search II).",
  },
  {
    id: "hj-map-components",
    deckId: d,
    front: "Symptom: \"connected components\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: are edges added dynamically?\n\nYes: Union-Find. No: DFS/BFS works fine.",
  },
  {
    id: "hj-map-cycle",
    deckId: d,
    front: "Symptom: \"graph\" + \"cycle detection\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: is the graph directed?\n\nDirected: DFS 3-state coloring or Kahn's algorithm. Undirected: Union-Find.",
  },
  {
    id: "hj-map-range-sum",
    deckId: d,
    front: "Symptom: \"range sum\" + \"query\".\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: are updates mixed in with the queries?\n\nYes: Fenwick tree (BIT) or segment tree — O(log n) both ways. No: plain prefix sums (updates would cost O(n) per rebuild).",
  },
  {
    id: "hj-map-duplicate",
    deckId: d,
    front: "Symptom: \"array\" + \"find the duplicate\" + \"O(1) space, no modifying\".\n\nWhat do you reach for?",
    back: "Floyd's cycle detection on index pointers — treat each index as a next-pointer and find the cycle entrance.",
  },
  {
    id: "hj-map-water-2d",
    deckId: d,
    front: "Symptom: \"water / containment\" in 2D.\n\nWhat do you ask, and what do you reach for?",
    back: "Ask: which extreme constrains the answer?\n\nContainment is gated by the weakest wall: min-heap from the boundary, expand weakest wall first.",
  },

  // --- Interview protocol ---
  {
    id: "hj-protocol",
    deckId: d,
    front: "The interview protocol: after identifying a pattern, what two things do you say OUT LOUD before coding?",
    back: "1. The pattern AND its discriminator: \"This looks like sliding window because the subarray is contiguous and the sum grows monotonically; if negatives were allowed I'd switch to prefix sums.\"\n\n2. The known failure mode of the chosen approach. Interviewers reward this more than speed.",
  },
  {
    id: "hj-final-check",
    deckId: d,
    front: "The final self-check while coding: if your solution passes state upward or forward (recursion returns, round-to-round DP arrays, heap ordering), what do you verify?",
    back: "Does the thing I return equal the thing I scored it as — and should it play that second role?\n\nThe most common failure is not ignorance of a pattern but a keyword hijack: \"cheapest\" firing Dijkstra when a stop limit demands Bellman-Ford, \"shortest path\" firing BFS on a weighted graph, \"sort by start\" firing on a removal problem that needs sort-by-end.",
  },
];
