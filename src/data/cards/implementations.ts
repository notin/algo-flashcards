import type { Card } from "../types";

const d = "impl";

export const implementationCards: Card[] = [
  {
    id: "impl-dijkstra",
    deckId: d,
    front: "Dijkstra — full TypeScript (Network Delay Time style)",
    back: "Cheapest-first min-heap walk. Non-negative weights, no hop limit. Skip stale heap entries.",
    code: `function dijkstra(n: number, edges: number[][], src: number): number[]
{
    const adj: [number, number][][] = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) adj[u].push([v, w]);

    const dist = new Array(n).fill(Infinity);
    dist[src] = 0;
    const heap: [number, number][] = [[0, src]]; // [cost, node]

    while (heap.length > 0)
    {
        heap.sort((a, b) => a[0] - b[0]); // real code: use a proper min-heap
        const [cost, node] = heap.shift()!;
        if (cost > dist[node]) continue; // stale entry
        for (const [nei, w] of adj[node])
        {
            if (cost + w < dist[nei])
            {
                dist[nei] = cost + w;
                heap.push([cost + w, nei]);
            }
        }
    }
    return dist;
}`,
  },
  {
    id: "impl-bellman-ford",
    deckId: d,
    front: "Bellman-Ford — full TypeScript (Cheapest Flights Within K Stops)",
    back: "k+1 rounds; each round relaxes against a frozen snapshot of the previous round.",
    code: `function cheapestPrice(
    n: number,
    flights: number[][],
    src: number,
    dst: number,
    k: number
): number
{
    const INF = Infinity;
    let dist: number[] = new Array(n).fill(INF);
    dist[src] = 0;

    for (let round = 0; round < k + 1; round++)
    {
        const tmp: number[] = [...dist]; // snapshot — read only from LAST round
        for (const [u, v, w] of flights)
        {
            if (dist[u] === INF) continue;
            const candidate = dist[u] + w;
            if (candidate < tmp[v]) tmp[v] = candidate;
        }
        dist = tmp;
    }

    return dist[dst] === INF ? -1 : dist[dst];
}`,
  },
  {
    id: "impl-bsoa",
    deckId: d,
    front: "Binary Search on the Answer — full TypeScript (Split Array Largest Sum)",
    back: "Search the answer space with a greedy feasibility check. lo = max element, hi = total sum.",
    code: `function splitArray(nums: number[], k: number): number
{
    const canSplit = (maxAllowed: number): boolean =>
    {
        let pieces = 1, currentSum = 0;
        for (const num of nums)
        {
            if (currentSum + num > maxAllowed)
            {
                pieces++;
                currentSum = num;
                if (currentSum > maxAllowed) return false;
            }
            else currentSum += num;
        }
        return pieces <= k;
    };

    let lo = Math.max(...nums);
    let hi = nums.reduce((a, b) => a + b, 0);
    while (lo < hi)
    {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (canSplit(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
  },
  {
    id: "impl-mono-stack",
    deckId: d,
    front: "Monotonic Stack — full TypeScript (Daily Temperatures)",
    back: "Stack of INDICES (decreasing temps). Pop and record i - j when a warmer day arrives.",
    code: `function dailyTemperatures(temperatures: number[]): number[]
{
    const n = temperatures.length;
    const answer = new Array(n).fill(0);
    const stack: number[] = []; // indices, decreasing temps bottom to top

    for (let i = 0; i < n; i++)
    {
        while (
            stack.length > 0 &&
            temperatures[i] > temperatures[stack[stack.length - 1]]
        )
        {
            const j = stack.pop()!;
            answer[j] = i - j;
        }
        stack.push(i);
    }
    return answer;
}`,
  },
  {
    id: "impl-intervals",
    deckId: d,
    front: "Interval Greedy — full TypeScript (Minimum Arrows to Burst Balloons)",
    back: "Sort by start + running min end. New arrow when next interval starts past the tightest end.",
    code: `function findMinArrowShots(points: number[][]): number
{
    if (points.length === 0) return 0;
    const sorted = [...points].sort((a, b) => a[0] - b[0]);
    let arrows = 1, tightEnd = sorted[0][1];

    for (let i = 1; i < sorted.length; i++)
    {
        const [s, e] = sorted[i];
        if (s > tightEnd)
        {
            arrows++;
            tightEnd = e;
        }
        else tightEnd = Math.min(tightEnd, e);
    }
    return arrows;
}`,
  },
  {
    id: "impl-tree-dp",
    deckId: d,
    front: "Tree DP — full TypeScript (Binary Tree Maximum Path Sum)",
    back: "Score both branches into global best; hand up at most one branch.",
    code: `class TreeNode
{
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null)
    {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function maxPathSum(root: TreeNode | null): number
{
    let best = -Infinity;
    const gain = (node: TreeNode | null): number =>
    {
        if (node === null) return 0;
        const l = Math.max(0, gain(node.left));
        const r = Math.max(0, gain(node.right));
        best = Math.max(best, node.val + l + r); // finalize: both branches OK
        return node.val + Math.max(l, r);        // hand up: only one branch
    };
    gain(root);
    return best;
}`,
  },
  {
    id: "impl-backtrack-dedup",
    deckId: d,
    front: "Backtracking Dedup — full TypeScript (Subsets II)",
    back: "Sort first. Skip with i > start (not i > 0) so same-level duplicates are dropped.",
    code: `function subsetsWithDup(nums: number[]): number[][]
{
    const sorted = [...nums].sort((a, b) => a - b);
    const result: number[][] = [];
    const path: number[] = [];

    const backtrack = (start: number): void =>
    {
        result.push([...path]);
        for (let i = start; i < sorted.length; i++)
        {
            if (i > start && sorted[i] === sorted[i - 1]) continue; // start, not 0
            path.push(sorted[i]);
            backtrack(i + 1);
            path.pop();
        }
    };

    backtrack(0);
    return result;
}`,
  },
  {
    id: "impl-flood-fill",
    deckId: d,
    front: "Flood Fill — full TypeScript (Number of Islands)",
    back: "Mark visited when SCHEDULING (before recurse), not on entry — avoids redundant work.",
    code: `function numIslands(grid: string[][]): number
{
    if (grid.length === 0) return 0;
    const rows = grid.length, cols = grid[0].length;
    let count = 0;

    const dfs = (r: number, c: number): void =>
    {
        if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") return;
        grid[r][c] = "0"; // mark when scheduled / entered for this cell
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };

    for (let r = 0; r < rows; r++)
    {
        for (let c = 0; c < cols; c++)
        {
            if (grid[r][c] === "1")
            {
                count++;
                dfs(r, c);
            }
        }
    }
    return count;
}`,
  },
  {
    id: "impl-lcs",
    deckId: d,
    front: "2D Table DP — full TypeScript (Longest Common Subsequence)",
    back: "Match: diagonal + 1. Mismatch: max of both adjacent cells (don't drop a direction).",
    code: `function longestCommonSubsequence(text1: string, text2: string): number
{
    const m = text1.length, n = text2.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () =>
        new Array(n + 1).fill(0)
    );

    for (let i = 1; i <= m; i++)
    {
        for (let j = 1; j <= n; j++)
        {
            if (text1[i - 1] === text2[j - 1])
                dp[i][j] = dp[i - 1][j - 1] + 1;
            else
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[m][n];
}`,
  },
  {
    id: "impl-sliding-window",
    deckId: d,
    front: "Sliding Window — full TypeScript (Longest Substring Without Repeating)",
    back: "Expand right; jump left forward using last-seen index. Guard with lastIndex >= left (dvdf trap).",
    code: `function lengthOfLongestSubstring(s: string): number
{
    const last = new Map<string, number>();
    let left = 0, best = 0;

    for (let right = 0; right < s.length; right++)
    {
        const ch = s[right];
        const prev = last.get(ch);
        if (prev !== undefined && prev >= left) left = prev + 1;
        last.set(ch, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
  },
  {
    id: "impl-two-pointers",
    deckId: d,
    front: "Two Pointers — full TypeScript (3Sum)",
    back: "Sort, fix one, two-pointer the rest. Skip duplicates on both the fixed index and the pointers.",
    code: `function threeSum(nums: number[]): number[][]
{
    const sorted = [...nums].sort((a, b) => a - b);
    const result: number[][] = [];

    for (let i = 0; i < sorted.length; i++)
    {
        if (i > 0 && sorted[i] === sorted[i - 1]) continue;
        let lo = i + 1, hi = sorted.length - 1;
        while (lo < hi)
        {
            const sum = sorted[i] + sorted[lo] + sorted[hi];
            if (sum === 0)
            {
                result.push([sorted[i], sorted[lo], sorted[hi]]);
                lo++;
                hi--;
                while (lo < hi && sorted[lo] === sorted[lo - 1]) lo++;
                while (lo < hi && sorted[hi] === sorted[hi + 1]) hi--;
            }
            else if (sum < 0) lo++;
            else hi--;
        }
    }
    return result;
}`,
  },
  {
    id: "impl-binary-search",
    deckId: d,
    front: "Binary Search — full TypeScript (standard)",
    back: "Classic lo/hi on a sorted array. Mid bias avoids overflow: lo + floor((hi - lo) / 2).",
    code: `function binarySearch(nums: number[], target: number): number
{
    let lo = 0, hi = nums.length - 1;
    while (lo <= hi)
    {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (nums[mid] === target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
  },
  {
    id: "impl-prefix-sum",
    deckId: d,
    front: "Prefix Sum + Map — full TypeScript (Subarray Sum Equals K)",
    back: "Use this when negatives are possible — shrinking window is not valid then.",
    code: `function subarraySum(nums: number[], k: number): number
{
    const seen = new Map<number, number>();
    seen.set(0, 1);
    let prefix = 0, count = 0;

    for (const num of nums)
    {
        prefix += num;
        count += seen.get(prefix - k) ?? 0;
        seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
    }
    return count;
}`,
  },
  {
    id: "impl-union-find",
    deckId: d,
    front: "Union-Find — full TypeScript (Number of Provinces)",
    back: "Path compression + union by rank. Count roots for connected components.",
    code: `function findCircleNum(isConnected: number[][]): number
{
    const n = isConnected.length;
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);

    const find = (x: number): number =>
    {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    };

    const union = (a: number, b: number): void =>
    {
        const ra = find(a), rb = find(b);
        if (ra === rb) return;
        if (rank[ra] < rank[rb]) parent[ra] = rb;
        else if (rank[ra] > rank[rb]) parent[rb] = ra;
        else
        {
            parent[rb] = ra;
            rank[ra]++;
        }
    };

    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++)
            if (isConnected[i][j] === 1) union(i, j);

    let components = 0;
    for (let i = 0; i < n; i++) if (find(i) === i) components++;
    return components;
}`,
  },
  {
    id: "impl-topo",
    deckId: d,
    front: "Topological Sort — full TypeScript (Course Schedule / Kahn's)",
    back: "Indegree queue. If you finish fewer nodes than n, a cycle exists.",
    code: `function canFinish(numCourses: number, prerequisites: number[][]): boolean
{
    const adj: number[][] = Array.from({ length: numCourses }, () => []);
    const indegree = new Array(numCourses).fill(0);

    for (const [course, pre] of prerequisites)
    {
        adj[pre].push(course);
        indegree[course]++;
    }

    const queue: number[] = [];
    for (let i = 0; i < numCourses; i++)
        if (indegree[i] === 0) queue.push(i);

    let taken = 0;
    while (queue.length > 0)
    {
        const node = queue.shift()!;
        taken++;
        for (const nei of adj[node])
        {
            indegree[nei]--;
            if (indegree[nei] === 0) queue.push(nei);
        }
    }
    return taken === numCourses;
}`,
  },
  {
    id: "impl-heap-topk",
    deckId: d,
    front: "Heap / Top-K — full TypeScript (K Closest Points)",
    back: "Max-heap of size k — root is the worst (farthest) kept so you can evict it.",
    code: `function kClosest(points: number[][], k: number): number[][]
{
    // Max-heap by distance; keep the k closest.
    const dist = (p: number[]) => p[0] * p[0] + p[1] * p[1];
    const heap: number[][] = [];

    const siftUp = (i: number): void =>
    {
        while (i > 0)
        {
            const parent = Math.floor((i - 1) / 2);
            if (dist(heap[parent]) >= dist(heap[i])) break;
            [heap[parent], heap[i]] = [heap[i], heap[parent]];
            i = parent;
        }
    };

    const siftDown = (i: number): void =>
    {
        while (true)
        {
            let largest = i;
            const l = 2 * i + 1, r = 2 * i + 2;
            if (l < heap.length && dist(heap[l]) > dist(heap[largest])) largest = l;
            if (r < heap.length && dist(heap[r]) > dist(heap[largest])) largest = r;
            if (largest === i) break;
            [heap[i], heap[largest]] = [heap[largest], heap[i]];
            i = largest;
        }
    };

    for (const p of points)
    {
        heap.push(p);
        siftUp(heap.length - 1);
        if (heap.length > k)
        {
            heap[0] = heap.pop()!;
            siftDown(0);
        }
    }
    return heap;
}`,
  },
  {
    id: "impl-linked-list-reverse",
    deckId: d,
    front: "Linked List — full TypeScript (Reverse Linked List)",
    back: "prev / curr / next. Classic pointer walk.",
    code: `class ListNode
{
    val: number;
    next: ListNode | null;
    constructor(val = 0, next: ListNode | null = null)
    {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head: ListNode | null): ListNode | null
{
    let prev: ListNode | null = null;
    let curr = head;
    while (curr !== null)
    {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
  },
  {
    id: "impl-merge-intervals",
    deckId: d,
    front: "Merge Intervals — full TypeScript",
    back: "Sort by START. Merging absorbs wide intervals — unlike removal/piercing problems.",
    code: `function merge(intervals: number[][]): number[][]
{
    if (intervals.length === 0) return [];
    const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
    const result: number[][] = [sorted[0].slice()];

    for (let i = 1; i < sorted.length; i++)
    {
        const last = result[result.length - 1];
        const [s, e] = sorted[i];
        if (s <= last[1]) last[1] = Math.max(last[1], e);
        else result.push([s, e]);
    }
    return result;
}`,
  },
  {
    id: "impl-trie",
    deckId: d,
    front: "Trie — full TypeScript (insert / search / startsWith)",
    back: "Prefix tree. Each node holds children map + end-of-word flag.",
    code: `class TrieNode
{
    children = new Map<string, TrieNode>();
    isWord = false;
}

class Trie
{
    private root = new TrieNode();

    insert(word: string): void
    {
        let node = this.root;
        for (const ch of word)
        {
            if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
            node = node.children.get(ch)!;
        }
        node.isWord = true;
    }

    search(word: string): boolean
    {
        const node = this.walk(word);
        return node !== null && node.isWord;
    }

    startsWith(prefix: string): boolean
    {
        return this.walk(prefix) !== null;
    }

    private walk(s: string): TrieNode | null
    {
        let node = this.root;
        for (const ch of s)
        {
            const next = node.children.get(ch);
            if (!next) return null;
            node = next;
        }
        return node;
    }
}`,
  },
  {
    id: "impl-edit-distance",
    deckId: d,
    front: "Edit Distance — full TypeScript (2D DP)",
    back: "Same two-sequence skeleton as LCS, but three transitions: insert, delete, replace.",
    code: `function minDistance(word1: string, word2: string): number
{
    const m = word1.length, n = word2.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () =>
        new Array(n + 1).fill(0)
    );

    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++)
    {
        for (let j = 1; j <= n; j++)
        {
            if (word1[i - 1] === word2[j - 1])
                dp[i][j] = dp[i - 1][j - 1];
            else
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // delete
                    dp[i][j - 1],     // insert
                    dp[i - 1][j - 1]  // replace
                );
        }
    }
    return dp[m][n];
}`,
  },
];
