import { formatPrice, pluralize, clamp, roundTo } from './index.js';

console.log(formatPrice(1999)); // $19.99
console.log(pluralize(3, 'module')); // 3 modules
console.log(clamp(150, 0, 100)); // 100
console.log(roundTo(Math.PI, 3)); // 3.142
