"use client";
import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";


const questions = [
  {
    topic: "Arrays & Strings",
    list: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/", diff: "Easy" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", diff: "Easy" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/", diff: "Medium" },
      { name: "Rotate Array", link: "https://leetcode.com/problems/rotate-array/", diff: "Medium" },
      { name: "Set Matrix Zeroes", link: "https://leetcode.com/problems/set-matrix-zeroes/", diff: "Medium" },
      { name: "Container With Most Water", link: "https://leetcode.com/problems/container-with-most-water/", diff: "Medium" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/", diff: "Medium" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", diff: "Medium" },
      { name: "Valid Palindrome", link: "https://leetcode.com/problems/valid-palindrome/", diff: "Medium" },
      { name: "Sliding Window Maximum", link: "https://leetcode.com/problems/sliding-window-maximum/", diff: "Hard" },
    ],
  },
  {
    topic: "Hashing & Prefix Sum",
    list: [
      { name: "Subarray Sum Equals K", link: "https://leetcode.com/problems/subarray-sum-equals-k/", diff: "Medium" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/", diff: "Easy" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/", diff: "Medium" },
      { name: "Two Sum II - Input Array Is Sorted", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", diff: "Easy" },
      { name: "Find All Anagrams in a String", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/", diff: "Medium" },
      { name: "Minimum Window Substring", link: "https://leetcode.com/problems/minimum-window-substring/", diff: "Hard" },
      { name: "Range Sum Query - Immutable", link: "https://leetcode.com/problems/range-sum-query-immutable/", diff: "Easy" },
      { name: "Maximum Average Subarray I", link: "https://leetcode.com/problems/maximum-average-subarray-i/", diff: "Easy" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/", diff: "Medium" },
      { name: "4Sum", link: "https://leetcode.com/problems/4sum/", diff: "Medium" },
    ],
  },
  {
    topic: "Linked List",
    list: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/", diff: "Easy" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/", diff: "Easy" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/", diff: "Easy" },
      { name: "Intersection of Two Linked Lists", link: "https://leetcode.com/problems/intersection-of-two-linked-lists/", diff: "Easy" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", diff: "Medium" },
      { name: "Reorder List", link: "https://leetcode.com/problems/reorder-list/", diff: "Medium" },
      { name: "Add Two Numbers", link: "https://leetcode.com/problems/add-two-numbers/", diff: "Medium" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/", diff: "Medium" },
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/", diff: "Medium" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/", diff: "Hard" },
    ],
  },
  {
    topic: "Stack & Queue",
    list: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/", diff: "Easy" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/", diff: "Medium" },
      { name: "Evaluate Reverse Polish Notation", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", diff: "Medium" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/", diff: "Medium" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/", diff: "Easy" },
      { name: "Implement Stack using Queues", link: "https://leetcode.com/problems/implement-stack-using-queues/", diff: "Easy" },
      { name: "Next Greater Element I", link: "https://leetcode.com/problems/next-greater-element-i/", diff: "Easy" },
      { name: "Largest Rectangle in Histogram", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/", diff: "Hard" },
      { name: "Design Circular Queue", link: "https://leetcode.com/problems/design-circular-queue/", diff: "Medium" },
      { name: "Sliding Window Maximum", link: "https://leetcode.com/problems/sliding-window-maximum/", diff: "Hard" },
    ],
  },
  {
    topic: "Binary Trees & BST",
    list: [
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", diff: "Easy" },
      { name: "Same Tree", link: "https://leetcode.com/problems/same-tree/", diff: "Easy" },
      { name: "Invert Binary Tree", link: "https://leetcode.com/problems/invert-binary-tree/", diff: "Easy" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/", diff: "Easy" },
      { name: "Balanced Binary Tree", link: "https://leetcode.com/problems/balanced-binary-tree/", diff: "Easy" },
      { name: "Path Sum", link: "https://leetcode.com/problems/path-sum/", diff: "Easy" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/", diff: "Medium" },
      { name: "Construct Binary Tree from Preorder and Inorder Traversal", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", diff: "Medium" },
      { name: "Binary Tree Zigzag Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", diff: "Medium" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", diff: "Medium" },
      { name: "Serialize and Deserialize Binary Tree", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", diff: "Hard" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/", diff: "Medium" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", diff: "Medium" },
      { name: "Binary Search Tree Iterator", link: "https://leetcode.com/problems/binary-search-tree-iterator/", diff: "Medium" },
      { name: "Recover Binary Search Tree", link: "https://leetcode.com/problems/recover-binary-search-tree/", diff: "Hard" },
    ],
  },
  {
    topic: "Recursion & Backtracking",
    list: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/", diff: "Medium" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/", diff: "Medium" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/", diff: "Medium" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/", diff: "Medium" },
      { name: "Palindrome Partitioning", link: "https://leetcode.com/problems/palindrome-partitioning/", diff: "Medium" },
      { name: "N-Queens", link: "https://leetcode.com/problems/n-queens/", diff: "Hard" },
      { name: "Letter Combinations of a Phone Number", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", diff: "Medium" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/", diff: "Medium" },
    ],
  },
  {
    topic: "Dynamic Programming",
    list: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/", diff: "Easy" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/", diff: "Medium" },
      { name: "House Robber II", link: "https://leetcode.com/problems/house-robber-ii/", diff: "Medium" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/", diff: "Medium" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/", diff: "Medium" },
      { name: "Partition Equal Subset Sum", link: "https://leetcode.com/problems/partition-equal-subset-sum/", diff: "Medium" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/", diff: "Medium" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/", diff: "Medium" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/", diff: "Hard" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/", diff: "Medium" },
      { name: "Longest Palindromic Subsequence", link: "https://leetcode.com/problems/longest-palindromic-subsequence/", diff: "Medium" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/", diff: "Medium" },
      { name: "Maximum Product Subarray", link: "https://leetcode.com/problems/maximum-product-subarray/", diff: "Medium" },
      { name: "Burst Balloons", link: "https://leetcode.com/problems/burst-balloons/", diff: "Hard" },
      { name: "Interleaving String", link: "https://leetcode.com/problems/interleaving-string/", diff: "Hard" },
    ],
  },
  {
    topic: "Greedy",
    list: [
      { name: "Assign Cookies", link: "https://leetcode.com/problems/assign-cookies/", diff: "Easy" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/", diff: "Medium" },
      { name: "Gas Station", link: "https://leetcode.com/problems/gas-station/", diff: "Medium" },
      { name: "Jump Game", link: "https://leetcode.com/problems/jump-game/", diff: "Medium" },
      { name: "Jump Game II", link: "https://leetcode.com/problems/jump-game-ii/", diff: "Medium" },
      { name: "Candy", link: "https://leetcode.com/problems/candy/", diff: "Hard" },
    ],
  },
  {
    topic: "Graphs",
    list: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/", diff: "Medium" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/", diff: "Medium" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/", diff: "Medium" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/", diff: "Medium" },
      { name: "Pacific Atlantic Water Flow", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/", diff: "Medium" },
      { name: "Word Ladder", link: "https://leetcode.com/problems/word-ladder/", diff: "Hard" },
      { name: "Rotting Oranges", link: "https://leetcode.com/problems/rotting-oranges/", diff: "Medium" },
      { name: "Graph Valid Tree", link: "https://leetcode.com/problems/graph-valid-tree/", diff: "Medium" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", diff: "Medium" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/", diff: "Medium" },
    ],
  },
  {
    topic: "Tries / Advanced",
    list: [
      { name: "Implement Trie (Prefix Tree)", link: "https://leetcode.com/problems/implement-trie-prefix-tree/", diff: "Medium" },
      { name: "Design Add and Search Words Data Structure", link: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", diff: "Medium" },
      { name: "Word Search II", link: "https://leetcode.com/problems/word-search-ii/", diff: "Hard" },
    ],
  },
  {
    topic: "Bit Manipulation / Math / Binary Search",
    list: [
      { name: "Single Number", link: "https://leetcode.com/problems/single-number/", diff: "Easy" },
      { name: "Number of 1 Bits", link: "https://leetcode.com/problems/number-of-1-bits/", diff: "Easy" },
      { name: "Counting Bits", link: "https://leetcode.com/problems/counting-bits/", diff: "Medium" },
      { name: "Pow(x, n)", link: "https://leetcode.com/problems/powx-n/", diff: "Medium" },
      { name: "Sqrt(x)", link: "https://leetcode.com/problems/sqrtx/", diff: "Easy" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/", diff: "Medium" },
      { name: "Search a 2D Matrix", link: "https://leetcode.com/problems/search-a-2d-matrix/", diff: "Medium" },
      { name: "Counting Bits", link: "https://leetcode.com/problems/counting-bits/", diff: "Medium" },
      { name: "Divide Two Integers", link: "https://leetcode.com/problems/divide-two-integers/", diff: "Medium" },
      { name: "Power of Two", link: "https://leetcode.com/problems/power-of-two/", diff: "Easy" },
    ],
  },
];
const difficultyOrder: Record<string, number> = { Easy: 1, Medium: 2, Hard: 3 };

const Page: React.FC = () => {
  const [search, setSearch] = useState<string>("");
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [sortBy, setSortBy] = useState<"default" | "difficulty" | "alphabetical">("default");

  // Load solved state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("solvedQuestions");
    if (saved) setSolved(JSON.parse(saved));
  }, []);

  // Save solved state to localStorage
  useEffect(() => {
    localStorage.setItem("solvedQuestions", JSON.stringify(solved));
  }, [solved]);

  const toggleSolved = (topic: string, index: number) => {
    const key = `${topic}-${index}`;
    setSolved((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredQuestions = questions.map((section) => {
    const list = section.list.filter((q) =>
      q.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sortBy === "difficulty") {
      list.sort((a, b) => difficultyOrder[a.diff] - difficultyOrder[b.diff]);
    } else if (sortBy === "alphabetical") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return { ...section, list };
  });

  const totalQuestions = questions.reduce((acc, s) => acc + s.list.length, 0);
  const totalSolved = Object.values(solved).filter(Boolean).length;
  const progress = Math.round((totalSolved / totalQuestions) * 100);

  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080B16] px-4 pb-14 pt-8 text-white sm:px-7 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <a href="/practice/interview" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white">
          <span aria-hidden="true">←</span> Interview subjects
        </a>

        <header className="mb-8 mt-10 sm:mb-10 sm:mt-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Problem practice</span>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">Top 107 LeetCode Questions</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">A structured DSA practice list. Search, sort, and track your progress as you solve.</p>
        </header>

        <section className="mb-8 rounded-2xl border border-white/10 bg-[#111827] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-semibold text-slate-200">Overall progress</span>
            <span className="font-bold tabular-nums text-emerald-300">{totalSolved} / {totalQuestions} solved · {progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </section>

        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
          <div className="relative">
            <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="min-h-12 w-full rounded-xl border border-white/10 bg-[#111827] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/10"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "default" | "difficulty" | "alphabetical")}
            className="min-h-12 w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-slate-200 outline-none focus:border-sky-400/60"
          >
            <option value="default">Default order</option>
            <option value="difficulty">Sort by difficulty</option>
            <option value="alphabetical">Sort alphabetically</option>
          </select>
        </div>

        <div className="space-y-8 sm:space-y-10">
          {filteredQuestions.map((section, idx) => (
            <section key={section.topic} className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-4 sm:px-5">
                <h2 className="text-lg font-bold text-sky-200 sm:text-xl">{section.topic}</h2>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-400">{section.list.length} questions</span>
              </div>

              <div className="divide-y divide-white/[0.06] sm:hidden">
                {section.list.length === 0 ? (
                  <p className="px-4 py-6 text-sm text-slate-500">No matching questions in this topic.</p>
                ) : section.list.map((q, i) => {
                  const key = `${section.topic}-${i}`;
                  return (
                    <div key={q.name} className={`flex items-start gap-3 px-4 py-4 ${solved[key] ? "bg-emerald-500/[0.05]" : ""}`}>
                      <input type="checkbox" aria-label={`Mark ${q.name} as solved`} checked={!!solved[key]} onChange={() => toggleSolved(section.topic, i)} className="mt-1 h-4 w-4 shrink-0 accent-emerald-400" />
                      <div className="min-w-0 flex-1">
                        <a href={q.link} target="_blank" rel="noreferrer" className="break-words text-sm font-medium leading-5 text-slate-100 hover:text-sky-300 hover:underline">{q.name}</a>
                        <div className="mt-2">
                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${q.diff === "Easy" ? "bg-emerald-400/10 text-emerald-300" : q.diff === "Medium" ? "bg-amber-400/10 text-amber-300" : "bg-rose-400/10 text-rose-300"}`}>{q.diff}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full min-w-[620px] text-left">
                  <thead className="bg-white/[0.025] text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="w-16 px-5 py-3 font-semibold">#</th>
                      <th className="px-5 py-3 font-semibold">Question</th>
                      <th className="w-36 px-5 py-3 font-semibold">Difficulty</th>
                      <th className="w-24 px-5 py-3 text-center font-semibold">Solved</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.list.length === 0 ? (
                      <tr><td colSpan={4} className="px-5 py-7 text-center text-sm text-slate-500">No matching questions in this topic.</td></tr>
                    ) : section.list.map((q, i) => {
                      const key = `${section.topic}-${i}`;
                      return (
                        <tr key={q.name} className={`border-t border-white/[0.06] transition hover:bg-white/[0.025] ${solved[key] ? "bg-emerald-500/[0.04]" : ""}`}>
                          <td className="px-5 py-3 text-sm tabular-nums text-slate-500">{i + 1}</td>
                          <td className="px-5 py-3 text-sm"><a href={q.link} target="_blank" rel="noreferrer" className="text-slate-200 transition hover:text-sky-300 hover:underline">{q.name}</a></td>
                          <td className="px-5 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${q.diff === "Easy" ? "bg-emerald-400/10 text-emerald-300" : q.diff === "Medium" ? "bg-amber-400/10 text-amber-300" : "bg-rose-400/10 text-rose-300"}`}>{q.diff}</span></td>
                          <td className="px-5 py-3 text-center"><input type="checkbox" aria-label={`Mark ${q.name} as solved`} checked={!!solved[key]} onChange={() => toggleSolved(section.topic, i)} className="h-4 w-4 accent-emerald-400" /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );

};

export default Page;
