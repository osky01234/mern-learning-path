export function getNames(products) {
  return products.map((product) => product.name);
}

export function inStock(products) {
  return products.filter((product) => product.stock > 0);
}

export function findById(products, id) {
  return products.find((product) => product.id === id);
}

export function hasAnyOutOfStock(products) {
  return products.some((product) => product.stock === 0);
}

export function allCheaperThan(products, maxPrice) {
  return products.every((product) => product.price < maxPrice);
}

export function totalInventoryValue(products) {
  return products.reduce((total, product) => total + product.price * product.stock, 0);
}

export function sortByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
  // or: return products.toSorted((a, b) => a.price - b.price);
}

export function namesInCategory(products, category) {
  return products
    .filter((product) => product.category === category)
    .map((product) => product.name);
}

export function priceLabels(products) {
  return products.map((product) => `${product.name}: $${product.price.toFixed(2)}`);
}

export function groupByCategory(products) {
  return products.reduce((groups, product) => {
    if (!groups[product.category]) {
      groups[product.category] = [];
    }
    groups[product.category].push(product.name);
    return groups;
  }, {});
}

export function averagePrice(products) {
  if (products.length === 0) return 0;
  const total = products.reduce((sum, product) => sum + product.price, 0);
  return Math.round((total / products.length) * 100) / 100;
}
