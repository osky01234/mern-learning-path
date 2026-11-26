export function makePerson(name, age) {
  return { name: name, age: age };
  // Shorthand that does the same thing: return { name, age };
}

export function getFullName(person) {
  return `${person.firstName} ${person.lastName}`;
}

export function isAdult(person) {
  return person.age >= 18;
}

export function getProperty(obj, key) {
  return obj[key];
}

export function updateAge(person, newAge) {
  return { ...person, age: newAge };
}

export function getCity(user) {
  return user.address.city;
}

export function sumValues(obj) {
  let total = 0;
  for (const value of Object.values(obj)) {
    total += value;
  }
  return total;
}

export function countWords(sentence) {
  const counts = {};
  for (const word of sentence.toLowerCase().split(' ')) {
    if (counts[word]) {
      counts[word] += 1;
    } else {
      counts[word] = 1;
    }
    // Shorter version: counts[word] = (counts[word] || 0) + 1;
  }
  return counts;
}

export function totalPrice(cart) {
  let total = 0;
  for (const item of cart) {
    total += item.price * item.quantity;
  }
  return total;
}

export function findByName(people, name) {
  for (const person of people) {
    if (person.name === name) return person;
  }
  return null;
}

export function outOfStock(inventory) {
  const result = [];
  for (const [item, quantity] of Object.entries(inventory)) {
    if (quantity === 0) result.push(item);
  }
  return result;
}
