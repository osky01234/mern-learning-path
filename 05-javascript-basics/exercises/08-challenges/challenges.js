/**
 * Returns true if the text reads the same forwards and backwards,
 * ignoring case and anything that isn't a letter.
 * isPalindrome('racecar') → true
 * isPalindrome('A man, a plan, a canal: Panama') → true
 * isPalindrome('hello') → false
 * Hint: a character is a letter if char.toLowerCase() !== char.toUpperCase()
 */
export function isPalindrome(text) {
  // TODO
}

/**
 * Capitalizes the first letter of every word (the rest of each word stays as it was).
 * capitalizeWords('the quick brown fox') → 'The Quick Brown Fox'
 */
export function capitalizeWords(sentence) {
  // TODO
}

/**
 * Returns the character that appears most often (ignore spaces). If there's a tie,
 * return the one that appears first in the text.
 * mostFrequentChar('hello world') → 'l'
 */
export function mostFrequentChar(text) {
  // TODO
}

/**
 * Returns true if a and b contain exactly the same letters (ignoring spaces and case).
 * isAnagram('listen', 'silent') → true
 * isAnagram('Dormitory', 'dirty room') → true
 * isAnagram('hello', 'world') → false
 */
export function isAnagram(a, b) {
  // TODO
}

/**
 * Splits an array into smaller arrays ("chunks") of the given size. The last chunk may be smaller.
 * chunk([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]
 */
export function chunk(arr, size) {
  // TODO
}

/**
 * Returns an array of FizzBuzz values from 1 to n. Numbers stay numbers; the words are strings.
 * fizzBuzz(5) → [1, 2, 'Fizz', 4, 'Buzz']
 */
export function fizzBuzz(n) {
  // TODO
}

/**
 * Flattens an array of arrays by ONE level.
 * flatten([[1, 2], [3], [4, 5]]) → [1, 2, 3, 4, 5]
 */
export function flatten(arrays) {
  // TODO
}

/**
 * Returns a new array with duplicates removed, keeping the first occurrence of each value.
 * unique([1, 2, 2, 3, 1]) → [1, 2, 3]
 */
export function unique(arr) {
  // TODO
}

/**
 * The array contains every number from 1 to n except ONE (in any order). Return the missing number.
 * missingNumber([3, 1, 5, 4]) → 2   (n is 5, because one number is missing from a list of 4)
 * Hint: what's the sum of 1 to n? What's the sum of the array?
 */
export function missingNumber(numbers) {
  // TODO
}

/**
 * Returns the second-largest DISTINCT number, or null if there isn't one.
 * secondLargest([4, 9, 2, 9, 7]) → 7
 * secondLargest([5, 5]) → null
 */
export function secondLargest(numbers) {
  // TODO
}

/**
 * ⭐ BONUS: Converts a whole number from 1 to 3999 into Roman numerals.
 * toRoman(4) → 'IV', toRoman(9) → 'IX', toRoman(14) → 'XIV', toRoman(2026) → 'MMXXVI'
 * Hint: use a list of values from largest to smallest, including the "subtractive" ones:
 * 1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I
 */
export function toRoman(num) {
  // TODO
}
