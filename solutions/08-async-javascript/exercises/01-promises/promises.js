export function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function delayedValue(value, ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

export function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve('Access granted');
    } else {
      reject(new Error('Too young'));
    }
  });
}

export function processNumber(n) {
  return Promise.resolve(n)
    .then((x) => x * 2)
    .then((x) => x + 10)
    .then((x) => `Result: ${x}`);
}

export function recover(promise) {
  return promise.catch(() => 'Recovered');
}

export function getAllValues(promises) {
  return Promise.all(promises);
}

export function firstToFinish(promises) {
  return Promise.race(promises);
}

export function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timed out')), ms);
  });
  return Promise.race([promise, timeout]);
}
