import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { orders as originalOrders } from './data.js';
import {
  orderTotal,
  activeOrders,
  totalRevenue,
  countByStatus,
  topCustomer,
  bestSellingProduct,
  revenueByMonth,
  customersWhoOrdered,
  summary,
} from './orders.js';

// Each test gets a fresh deep copy, so one function can't break the data for the next.
const fresh = () => structuredClone(originalOrders);

describe('orderTotal(order)', () => {
  it('adds price × quantity for each item', () => {
    const data = fresh();
    assert.equal(orderTotal(data[0]), 33.25);
    assert.equal(orderTotal(data[1]), 20);
    assert.equal(orderTotal(data[3]), 57.5);
  });
});

describe('activeOrders(orders)', () => {
  it('removes cancelled orders', () => {
    const result = activeOrders(fresh());
    assert.equal(result.length, 8);
    assert.ok(result.every((order) => order.status !== 'cancelled'));
  });
});

describe('totalRevenue(orders)', () => {
  it('sums all non-cancelled orders', () => {
    assert.equal(totalRevenue(fresh()), 265);
  });
});

describe('countByStatus(orders)', () => {
  it('counts every status', () => {
    assert.deepEqual(countByStatus(fresh()), { delivered: 6, pending: 2, cancelled: 2 });
  });
});

describe('topCustomer(orders)', () => {
  it('finds the biggest spender, ignoring cancelled orders', () => {
    assert.equal(topCustomer(fresh()), 'Dev');
  });
  it('really does ignore cancelled orders', () => {
    const data = fresh();
    data.push({
      id: 11,
      customer: 'Zoe',
      date: '2026-03-30',
      status: 'cancelled',
      items: [{ product: 'French Press', price: 45, quantity: 10 }],
    });
    assert.equal(topCustomer(data), 'Dev');
  });
});

describe('bestSellingProduct(orders)', () => {
  it('finds the product with the most units sold', () => {
    assert.equal(bestSellingProduct(fresh()), 'Coffee Beans');
  });
});

describe('revenueByMonth(orders)', () => {
  it('groups revenue by YYYY-MM', () => {
    assert.deepEqual(revenueByMonth(fresh()), {
      '2026-01': 53.25,
      '2026-02': 131.5,
      '2026-03': 80.25,
    });
  });
});

describe('customersWhoOrdered(orders, product)', () => {
  it('lists unique customers alphabetically', () => {
    assert.deepEqual(customersWhoOrdered(fresh(), 'Mug'), ['Ana', 'Ben', 'Eli']);
    assert.deepEqual(customersWhoOrdered(fresh(), 'Coffee Beans'), ['Ana', 'Chloe', 'Dev', 'Eli']);
  });
  it('includes cancelled orders', () => {
    assert.deepEqual(customersWhoOrdered(fresh(), 'French Press'), ['Ana', 'Dev']);
  });
  it('returns an empty array for unknown products', () => {
    assert.deepEqual(customersWhoOrdered(fresh(), 'Croissant'), []);
  });
});

describe('summary(orders)', () => {
  it('summarizes active orders', () => {
    assert.deepEqual(summary(fresh()), {
      orderCount: 8,
      revenue: 265,
      averageOrderValue: 33.13,
    });
  });
});
