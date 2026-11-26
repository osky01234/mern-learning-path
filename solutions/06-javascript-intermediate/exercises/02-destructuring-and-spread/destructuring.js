export function firstAndRest(arr) {
  const [first, ...rest] = arr;
  return { first, rest };
}

export function swap(pair) {
  const [a, b] = pair;
  return [b, a];
}

export function describe({ name, age }) {
  return `${name} is ${age} years old`;
}

export function toPoint([x, y]) {
  return { x, y };
}

export function mergeSettings(defaults, overrides) {
  return { ...defaults, ...overrides };
}

export function addItem(cart, item) {
  return [...cart, item];
}

export function removeKey(obj, key) {
  // Pull out obj[key] into "removed" (which we ignore) and collect everything else into "rest".
  const { [key]: removed, ...rest } = obj;
  return rest;
}

export function combine(...arrays) {
  return [].concat(...arrays);
  // also works: return arrays.flat();
}

export function getDisplayName(user) {
  return user.profile?.displayName ?? user.username;
}

export function updateCity(user, newCity) {
  return {
    ...user,
    address: {
      ...user.address,
      city: newCity,
    },
  };
}
