/**
 * Returns a letter grade for a score from 0 to 100.
 * 90 and above → 'A', 80 to 89 → 'B', 70 to 79 → 'C', 60 to 69 → 'D', below 60 → 'F'
 * getGrade(95) → 'A'
 * getGrade(80) → 'B'
 */
export function getGrade(score) {
  // TODO
}

/**
 * Returns true if the person is old enough to vote (18 or older).
 * canVote(18) → true
 * canVote(17) → false
 */
export function canVote(age) {
  // TODO
}

/**
 * Returns the largest of three numbers. Use if/else, NOT Math.max (that's too easy 😉).
 * maxOfThree(3, 9, 5) → 9
 */
export function maxOfThree(a, b, c) {
  // TODO
}

/**
 * The classic FizzBuzz rule for a single number:
 * - divisible by 3 AND 5 → 'FizzBuzz'
 * - divisible by 3 only  → 'Fizz'
 * - divisible by 5 only  → 'Buzz'
 * - otherwise            → the number as a STRING
 * fizzBuzzOne(15) → 'FizzBuzz', fizzBuzzOne(9) → 'Fizz', fizzBuzzOne(10) → 'Buzz', fizzBuzzOne(7) → '7'
 */
export function fizzBuzzOne(n) {
  // TODO
}

/**
 * Uses a SWITCH statement to describe a day.
 * 'Saturday' or 'Sunday' → 'weekend'
 * 'Monday' through 'Friday' → 'weekday'
 * anything else → 'invalid'
 */
export function dayType(day) {
  // TODO
}

/**
 * Returns the ticket price in dollars:
 * - under 5 years old: free (0)
 * - 65 or older: 8
 * - students (any other age): 10
 * - everyone else: 15
 * ticketPrice(3, false) → 0
 * ticketPrice(70, true) → 8
 * ticketPrice(20, true) → 10
 * ticketPrice(30, false) → 15
 */
export function ticketPrice(age, isStudent) {
  // TODO
}

/**
 * Returns true if the year is a leap year.
 * A year is a leap year if it is divisible by 4, EXCEPT years divisible by 100,
 * UNLESS they are also divisible by 400.
 * isLeapYear(2024) → true, isLeapYear(2023) → false, isLeapYear(1900) → false, isLeapYear(2000) → true
 */
export function isLeapYear(year) {
  // TODO
}

/**
 * Describes a temperature in Fahrenheit:
 * below 32 → 'freezing', below 60 → 'cold', below 80 → 'nice', 80 or more → 'hot'
 */
export function describeTemperature(fahrenheit) {
  // TODO
}

/**
 * Uses the TERNARY operator (condition ? a : b) to return 'even' or 'odd'.
 * evenOrOdd(4) → 'even'
 */
export function evenOrOdd(n) {
  // TODO
}
