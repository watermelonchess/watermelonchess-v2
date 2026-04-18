/**
 * boardGraph.js — pure data, no React
 *
 * The board has 21 positions (0-indexed).
 * Each key lists the positions directly adjacent to it.
 *
 *          0
 *        1   2
 *          3
 *  4   5       6
 *  7   8   9  10  11  12  13  ← middle row
 *         14
 * 15  16      17
 *         18
 *       19  20
 *         21 (index 20)
 *
 * Actual layout from the original board image positions:
 */
export const ADJACENCY = {
  0:  [1, 2, 3],
  1:  [0, 3, 4],
  2:  [0, 3, 6],
  3:  [0, 1, 2, 5],
  4:  [1, 7, 8],
  5:  [3, 9, 10, 11],
  6:  [2, 12, 13],
  7:  [4, 8, 14],
  8:  [4, 7, 9, 14],
  9:  [5, 8, 10, 15],
  10: [5, 9, 11, 15],
  11: [5, 10, 12, 15],
  12: [6, 11, 13, 16],
  13: [6, 12, 16],
  14: [7, 8, 18],
  15: [9, 10, 11, 17],
  16: [12, 13, 19],
  17: [15, 18, 19, 20],
  18: [14, 17, 20],
  19: [16, 17, 20],
  20: [17, 18, 19],
};

/**
 * Board point visual positions (percentage-based, relative to board image).
 * Index matches position number (0-indexed).
 */
export const BOARD_POINTS = [
  { top: '3%',  left: '47%' },  // 0  → position 1 in OG (name "1")
  { top: '6%',  left: '34%' },  // 1  → position 2
  { top: '6%',  left: '60%' },  // 2  → position 3
  { top: '17%', left: '47%' },  // 3  → position 4
  { top: '32%', left: '8%'  },  // 4  → position 5
  { top: '32%', left: '47%' },  // 5  → position 6
  { top: '32%', left: '87%' },  // 6  → position 7
  { top: '46%', left: '6%'  },  // 7  → position 8
  { top: '46%', left: '20%' },  // 8  → position 9
  { top: '46%', left: '34%' },  // 9  → position 10
  { top: '46%', left: '47%' },  // 10 → position 11
  { top: '46%', left: '60%' },  // 11 → position 12
  { top: '46%', left: '76%' },  // 12 → position 13
  { top: '46%', left: '89%' },  // 13 → position 14
  { top: '59%', left: '8%'  },  // 14 → position 15
  { top: '60%', left: '47%' },  // 15 → position 16
  { top: '59%', left: '87%' },  // 16 → position 17
  { top: '75%', left: '47%' },  // 17 → position 18
  { top: '86%', left: '34%' },  // 18 → position 19
  { top: '86%', left: '60%' },  // 19 → position 20
  { top: '89%', left: '47%' },  // 20 → position 21
];
