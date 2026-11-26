export function orderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function activeOrders(orders) {
  return orders.filter((order) => order.status !== 'cancelled');
}

export function totalRevenue(orders) {
  return activeOrders(orders).reduce((sum, order) => sum + orderTotal(order), 0);
}

export function countByStatus(orders) {
  return orders.reduce((counts, order) => {
    counts[order.status] = (counts[order.status] || 0) + 1;
    return counts;
  }, {});
}

// A small helper: return the key with the biggest value in an object like { a: 3, b: 7 } → 'b'
function keyWithMaxValue(obj) {
  return Object.entries(obj).reduce((best, current) => (current[1] > best[1] ? current : best))[0];
}

export function topCustomer(orders) {
  const spendByCustomer = activeOrders(orders).reduce((totals, order) => {
    totals[order.customer] = (totals[order.customer] || 0) + orderTotal(order);
    return totals;
  }, {});
  return keyWithMaxValue(spendByCustomer);
}

export function bestSellingProduct(orders) {
  const quantities = {};
  for (const order of activeOrders(orders)) {
    for (const item of order.items) {
      quantities[item.product] = (quantities[item.product] || 0) + item.quantity;
    }
  }
  return keyWithMaxValue(quantities);
}

export function revenueByMonth(orders) {
  return activeOrders(orders).reduce((months, order) => {
    const month = order.date.slice(0, 7);
    months[month] = (months[month] || 0) + orderTotal(order);
    return months;
  }, {});
}

export function customersWhoOrdered(orders, product) {
  const customers = orders
    .filter((order) => order.items.some((item) => item.product === product))
    .map((order) => order.customer);
  return [...new Set(customers)].sort();
}

export function summary(orders) {
  const active = activeOrders(orders);
  const revenue = totalRevenue(orders);
  const average = active.length === 0 ? 0 : revenue / active.length;
  return {
    orderCount: active.length,
    revenue,
    averageOrderValue: Math.round(average * 100) / 100,
  };
}
