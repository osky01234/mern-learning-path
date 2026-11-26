// Answer your manager's questions about the order data.
// Remember: cancelled orders don't count toward revenue, top customers, or best sellers.

/**
 * Returns the total cost of ONE order (the sum of price × quantity for its items).
 * The first order in data.js → 33.25
 */
export function orderTotal(order) {
  // TODO
}

/**
 * Returns only the orders that are NOT cancelled.
 */
export function activeOrders(orders) {
  // TODO
}

/**
 * Returns the total revenue from all orders that are NOT cancelled.
 */
export function totalRevenue(orders) {
  // TODO
}

/**
 * Counts orders by status (ALL orders, including cancelled ones).
 * → { delivered: 6, pending: 2, cancelled: 2 }
 */
export function countByStatus(orders) {
  // TODO
}

/**
 * Returns the NAME of the customer who spent the most (not counting cancelled orders).
 */
export function topCustomer(orders) {
  // TODO
}

/**
 * Returns the name of the product with the highest total QUANTITY sold (not counting cancelled orders).
 */
export function bestSellingProduct(orders) {
  // TODO
}

/**
 * Returns revenue per month (not counting cancelled orders), keyed by 'YYYY-MM'.
 * → { '2026-01': 53.25, '2026-02': ..., '2026-03': ... }
 */
export function revenueByMonth(orders) {
  // TODO
}

/**
 * Returns an alphabetically sorted list of the unique customers who ordered the given product
 * (in ANY status, including cancelled).
 * customersWhoOrdered(orders, 'Mug') → ['Ana', 'Ben', 'Eli']
 */
export function customersWhoOrdered(orders, product) {
  // TODO
}

/**
 * Returns a summary of active (not cancelled) orders:
 * { orderCount, revenue, averageOrderValue }
 * averageOrderValue is rounded to 2 decimal places.
 */
export function summary(orders) {
  // TODO
}
