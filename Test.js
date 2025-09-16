// DSA - Javascript

// Write a function that takes an array of integers and returns a new array containing only the elements that appear more than once

function duplicateValues(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = i; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    if (count > 1) {
      result.push(arr[i]);
    }
  }
  console.log(result);
  return result;
}

let crr = [12, 12, 13, 14, 15, 16, 16];

duplicateValues(crr); // output = [12, 16]

// Implement binary search to find the index of a given number in a sorted array. If not found, return -1

function BinarySearch(a, arr) {
  let start = arr[0];
  let end = arr[arr.length - 1];

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (a === arr[mid]) {
      console.log(mid);
      return mid;
    } else if (a < arr[mid]) {
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }
  return -1;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(BinarySearch(5, arr)); // output = 4
console.log(BinarySearch(15, arr)); // output = -1

//Write a function to find the maximum sum of any contiguous subarray of size k.

function maximumSumSubarray(arr, k) {
  let max = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    let sum = 0;
    for (let j = i; j < i + k; j++) {
      sum += arr[j];
    }
    if (sum > max) {
      max = sum;
    }
  }
  return max;
}

let drr = [2, 1, 5, 1, 3, 2];
console.log(maximumSumSubarray(drr, 3)); // output = 9

// Write a function to find the longest substring without repeating characters.

function longestSubString(st) {
  let maxCount = 0;
  for (let i = 0; i < st.length; i++) {
    let count = 0;
    for (j = i + 1; j < st.length; j++) {
      if (st[i] == st[j]) {
        count = count + 1;
      }
    }

    if (count > maxCount) {
      maxCount = count;
    }
  }
  return maxCount;
}

let str = "abcabcbb";
console.log(longestSubString(str)); // output = 3

// Write a function to rotate a 2D matrix (n x n) by 90 degrees clockwise

function rotate90(arr) {
  let brr = [];
  for (let i = 0; i < arr.length; i++) {
    let crr = [];
    for (let j = arr.length - 1; j >= 0; j--) {
      crr.push(arr[j][i]);
    }
    brr.push(crr);
  }
  return brr;
}
// 00 -> 02 --> 0 + 0 + 2 = 0 + 2
// 01 -> 12 --> 0 + 1 + 2 = 1 + 2
// 02 -> 22 --> 0 + 2 + 2 = 2 + 2

// 10 -> 01 --> 1, 0 = 0, 1
// 11 -> 11 --> 1, 1 = 1, 1
// 12 -> 21 --> 1, 2 = 2, 1

// 20 -> 00 --> 2 + 0 - 2 = 0 + 0
// 21 -> 10 --> 2 + 1 - 2 = 1 + 0
// 22 -> 20 --> 2 + 2 - 2 = 2 + 0

let err = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(rotate90(err));

// var const let example

let a = 10;
console.log(a); // output = 10
const b = 20;
console.log(b); // output = 20

{
  let c = 30;
  console.log(c); // output = 30
}

