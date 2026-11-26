// Order data for The Daily Grind online shop. Don't edit this file.

export const orders = [
  {
    id: 1,
    customer: 'Ana',
    date: '2026-01-05',
    status: 'delivered',
    items: [
      { product: 'Coffee Beans', price: 12.5, quantity: 2 },
      { product: 'Mug', price: 8.25, quantity: 1 },
    ],
  },
  {
    id: 2,
    customer: 'Ben',
    date: '2026-01-12',
    status: 'delivered',
    items: [{ product: 'Tea Sampler', price: 20, quantity: 1 }],
  },
  {
    id: 3,
    customer: 'Ana',
    date: '2026-01-20',
    status: 'cancelled',
    items: [{ product: 'French Press', price: 45, quantity: 1 }],
  },
  {
    id: 4,
    customer: 'Chloe',
    date: '2026-02-02',
    status: 'delivered',
    items: [
      { product: 'Coffee Beans', price: 12.5, quantity: 4 },
      { product: 'Filters', price: 3.75, quantity: 2 },
    ],
  },
  {
    id: 5,
    customer: 'Ben',
    date: '2026-02-14',
    status: 'pending',
    items: [{ product: 'Mug', price: 8.25, quantity: 2 }],
  },
  {
    id: 6,
    customer: 'Dev',
    date: '2026-02-21',
    status: 'delivered',
    items: [
      { product: 'French Press', price: 45, quantity: 1 },
      { product: 'Coffee Beans', price: 12.5, quantity: 1 },
    ],
  },
  {
    id: 7,
    customer: 'Ana',
    date: '2026-03-03',
    status: 'delivered',
    items: [{ product: 'Filters', price: 3.75, quantity: 4 }],
  },
  {
    id: 8,
    customer: 'Chloe',
    date: '2026-03-09',
    status: 'cancelled',
    items: [{ product: 'Tea Sampler', price: 20, quantity: 2 }],
  },
  {
    id: 9,
    customer: 'Eli',
    date: '2026-03-15',
    status: 'pending',
    items: [
      { product: 'Coffee Beans', price: 12.5, quantity: 2 },
      { product: 'Mug', price: 8.25, quantity: 2 },
    ],
  },
  {
    id: 10,
    customer: 'Dev',
    date: '2026-03-28',
    status: 'delivered',
    items: [
      { product: 'Tea Sampler', price: 20, quantity: 1 },
      { product: 'Filters', price: 3.75, quantity: 1 },
    ],
  },
];
