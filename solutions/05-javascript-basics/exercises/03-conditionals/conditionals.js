export function getGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

export function canVote(age) {
  return age >= 18;
}

export function maxOfThree(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= c) {
    return b;
  } else {
    return c;
  }
}

export function fizzBuzzOne(n) {
  if (n % 3 === 0 && n % 5 === 0) return 'FizzBuzz'; // or: n % 15 === 0
  if (n % 3 === 0) return 'Fizz';
  if (n % 5 === 0) return 'Buzz';
  return String(n);
}

export function dayType(day) {
  switch (day) {
    case 'Saturday':
    case 'Sunday':
      return 'weekend';
    case 'Monday':
    case 'Tuesday':
    case 'Wednesday':
    case 'Thursday':
    case 'Friday':
      return 'weekday';
    default:
      return 'invalid';
  }
  // No "break" needed here because "return" exits the function immediately.
}

export function ticketPrice(age, isStudent) {
  if (age < 5) return 0;
  if (age >= 65) return 8;
  if (isStudent) return 10;
  return 15;
}

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function describeTemperature(fahrenheit) {
  if (fahrenheit < 32) return 'freezing';
  if (fahrenheit < 60) return 'cold';
  if (fahrenheit < 80) return 'nice';
  return 'hot';
}

export function evenOrOdd(n) {
  return n % 2 === 0 ? 'even' : 'odd';
}
