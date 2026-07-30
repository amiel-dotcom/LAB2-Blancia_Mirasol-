import type { Product, State } from '../../types';

export function getFilteredProducts(products: Product[], filters: State['filters']): Product[] {
  const query = filters.searchQuery.trim().toLowerCase();

  return products
    .filter((product) => {
      const matchesCategory = filters.category === 'all' || product.category === filters.category;
      const matchesPrice = product.price <= filters.maxPrice;
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesPrice && matchesQuery;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'title':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
}
