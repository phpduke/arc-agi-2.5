import { StatData } from "./types";

export const CHART_DATA: StatData[] = [
  { name: 'GPT-4o', score: 12, fill: '#4b5563' },
  { name: 'Claude 3.5', score: 15, fill: '#4b5563' },
  { name: 'Gemini 1.5', score: 14, fill: '#4b5563' },
  { name: 'Avg Human', score: 85, fill: '#3b82f6' },
  { name: 'ARC 2.5 Winner', score: 95, fill: '#8b5cf6' },
];

// Task: Gravity / Stacking
// Objects fall to the bottom. 
export const DEMO_INPUT_GRID = [
  [0, 0, 2, 0, 0, 0],
  [1, 0, 0, 0, 3, 0],
  [0, 0, 2, 0, 0, 0],
  [0, 0, 0, 0, 3, 0],
  [1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0],
];

export const DEMO_OUTPUT_GRID = [
  [0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0],
  [0, 0, 2, 0, 0, 0],
  [1, 0, 2, 0, 3, 0],
  [1, 0, 2, 0, 3, 0],
];