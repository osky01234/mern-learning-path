// Use array methods only: no for/while loops in this file!
// Each product looks like: { id: 1, name: 'Laptop', price: 999.99, category: 'tech', stock: 5 }

/**
 * Returns an array of all product names.
 * → ['Laptop', 'Desk', ...]
 */
export function getNames(products) {
  // TODO (map)
}

/**
 * Returns only the products that have stock greater than 0.
 */
export function inStock(products) {
  // TODO (filter)
}

/**
 * Returns the product with the given id, or undefined if there isn't one.
 */
export function findById(products, id) {
  // TODO (find)
}

/**
 * Returns true if ANY product has 0 stock.
 */
export function hasAnyOutOfStock(products) {
  // TODO (some)
}

/**
 * Returns true if EVERY product costs less than maxPrice.
 */
export function allCheaperThan(products, maxPrice) {
  // TODO (every)
}

/**
 * Returns the total value of all inventory: the sum of price × stock for every product.
 */
export function totalInventoryValue(products) {
  // TODO (reduce)
}

/**
 * Returns a NEW array of products sorted by price, cheapest first. Don't change the original!
 */
export function sortByPrice(products) {
  // TODO
}

/**
 * Returns the NAMES of the products in the given category. (Chain filter and map.)
 * namesInCategory(products, 'tech') → ['Laptop', 'Headphones', ...]
 */
export function namesInCategory(products, category) {
  // TODO
}

/**
 * Returns labels like 'Laptop: $999.99'. Always show 2 decimals (hint: toFixed).
 * → ['Laptop: $999.99', 'Pen: $1.50', ...]
 */
export function priceLabels(products) {
  // TODO
}

/**
 * Groups product names by category.
 * → { tech: ['Laptop', 'Headphones'], office: ['Pen', 'Desk'], ... }
 */
export function groupByCategory(products) {
  // TODO (reduce, starting with {})
}

/**
 * Returns the average price, rounded to 2 decimal places. Return 0 for an empty array.
 * Hint for rounding: Math.round(value * 100) / 100
 */
export function averagePrice(products) {
  // TODO
}
