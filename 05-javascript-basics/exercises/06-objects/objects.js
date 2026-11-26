/**
 * Returns a new object with name and age properties.
 * makePerson('Sam', 20) → { name: 'Sam', age: 20 }
 */
export function makePerson(name, age) {
  // TODO
}

/**
 * Returns the full name from an object with firstName and lastName.
 * getFullName({ firstName: 'Ada', lastName: 'Lovelace' }) → 'Ada Lovelace'
 */
export function getFullName(person) {
  // TODO
}

/**
 * Returns true if the person is 18 or older.
 * isAdult({ name: 'Sam', age: 20 }) → true
 */
export function isAdult(person) {
  // TODO
}

/**
 * Returns the value of obj at the given key. (The key is in a variable, so you need brackets!)
 * getProperty({ color: 'red' }, 'color') → 'red'
 */
export function getProperty(obj, key) {
  // TODO
}

/**
 * Returns a NEW person object with the age changed. Don't change the original!
 * updateAge({ name: 'Sam', age: 20 }, 21) → { name: 'Sam', age: 21 }
 */
export function updateAge(person, newAge) {
  // TODO
}

/**
 * Returns the city from a nested user object.
 * getCity({ name: 'Sam', address: { city: 'Chicago', zip: '60608' } }) → 'Chicago'
 */
export function getCity(user) {
  // TODO
}

/**
 * Adds up all the values in an object of numbers.
 * sumValues({ a: 1, b: 2, c: 3 }) → 6
 */
export function sumValues(obj) {
  // TODO
}

/**
 * Counts how many times each word appears in a sentence (lowercase all words first).
 * countWords('the cat and The hat') → { the: 2, cat: 1, and: 1, hat: 1 }
 */
export function countWords(sentence) {
  // TODO
}

/**
 * A cart is an array of { name, price, quantity } objects. Return the total cost.
 * totalPrice([{ name: 'Pen', price: 2, quantity: 3 }, { name: 'Book', price: 10, quantity: 1 }]) → 16
 */
export function totalPrice(cart) {
  // TODO
}

/**
 * Returns the first person in the array with that name, or null if nobody matches.
 * findByName([{ name: 'Sam', age: 20 }, { name: 'Ana', age: 25 }], 'Ana') → { name: 'Ana', age: 25 }
 */
export function findByName(people, name) {
  // TODO
}

/**
 * Inventory is an object of { itemName: quantity }. Return an array of the names that have 0 left.
 * outOfStock({ apples: 3, bananas: 0, cherries: 12, dates: 0 }) → ['bananas', 'dates']
 */
export function outOfStock(inventory) {
  // TODO
}
