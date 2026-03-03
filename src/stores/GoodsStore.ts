import { makeAutoObservable, runInAction } from 'mobx';

import { formatNumber } from '../utils';

export interface Product {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  brand: string;
  sku: string;
  rating: number;
  price: number | string;
}

export interface DummyJsonResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export class GoodsStore {
  products: Product[] = [];
  selectedProducts: Set<string> = new Set();
  searchQuery = '';
  isLoading = false;
  showAddModal = false;

  // Pagination properties
  currentPage = 1;
  itemsPerPage = 20;
  totalItems = 0;

  // Sorting properties
  sortBy = '';
  sortOrder: 'asc' | 'desc' | '' = '';

  // Temporary added products
  tempAddedProducts: Product[] = [];

  // Debounce timer
  private searchDebounceTimer: number | null = null;

  // Exchange rate (EUR to RUB)
  eurToRubRate = 100; // Default fallback value

  constructor() {
    makeAutoObservable(this);
    this.initializeFromStorage();
    this.initializeFromURL();
    
    // Chain promises to ensure exchange rate loads before products
    this.fetchExchangeRate()
      .then(() => {
        this.fetchProducts();
      })
      .catch((error) => {
        console.error('Failed to fetch exchange rate, using default and fetching products:', error);
        // Even if exchange rate fails, still fetch products with default rate
        this.fetchProducts();
      });

    // Listen for browser navigation
    window.addEventListener('popstate', () => {
      this.initializeFromURL();
      this.fetchProducts();
    });
  }

  initializeFromStorage() {
    try {
      const sortingData = sessionStorage.getItem('goodsSorting');
      if (sortingData) {
        const { sortBy, sortOrder } = JSON.parse(sortingData);
        this.sortBy = sortBy || '';
        this.sortOrder = sortOrder || '';
      }
    } catch (error) {
      console.warn('Failed to load sorting state from sessionStorage:', error);
    }
  }

  saveSortingToStorage() {
    try {
      const sortingData = {
        sortBy: this.sortBy,
        sortOrder: this.sortOrder,
      };
      sessionStorage.setItem('goodsSorting', JSON.stringify(sortingData));
    } catch (error) {
      console.warn('Failed to save sorting state to sessionStorage:', error);
    }
  }

  clearSortingFromStorage() {
    try {
      sessionStorage.removeItem('goodsSorting');
    } catch (error) {
      console.warn('Failed to clear sorting state from sessionStorage:', error);
    }
  }

  async fetchExchangeRate() {
    try {
      const response = await fetch(
        'https://www.nginx.solarlime.dev/cbr/scripts/XML_daily.asp',
      );
      const xmlText = await response.text();

      // Parse XML using DOMParser
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

      // Find EUR rate
      const currencies = xmlDoc.getElementsByTagName('Valute');
      for (let i = 0; i < currencies.length; i++) {
        const currency = currencies[i];
        const charCode =
          currency.getElementsByTagName('CharCode')[0]?.textContent;

        if (charCode === 'EUR') {
          const value = currency.getElementsByTagName('Value')[0]?.textContent;
          const nominal =
            currency.getElementsByTagName('Nominal')[0]?.textContent;

          if (value && nominal) {
            // Parse Russian decimal format (comma as decimal separator)
            const rate = parseFloat(value.replace(',', '.'));
            const nominalNum = parseFloat(nominal.replace(',', '.'));

            // Calculate rate for 1 EUR
            const finalRate = rate / nominalNum;

            runInAction(() => {
              this.eurToRubRate = Math.round(finalRate * 100) / 100; // Round to 2 decimal places
            });

            console.log(`EUR to RUB rate: ${this.eurToRubRate}`);
            return;
          }
        }
      }

      console.warn('EUR rate not found in CBR response');
    } catch (error) {
      console.error('Failed to fetch exchange rate:', error);
      // Keep default value if fetch fails
    }
  }

  initializeFromURL() {
    const params = new URLSearchParams(window.location.search);
    const page = parseInt(params.get('page') || '1', 10);
    if (page >= 1) {
      this.currentPage = page;
    }

    // Check for search query in URL and set it immediately
    const searchQuery = params.get('search') || '';
    if (searchQuery !== this.searchQuery) {
      this.setSearchQueryImmediate(searchQuery);
    }
  }

  updateURL() {
    const url = new URL(window.location.href);

    // Update page parameter
    if (this.currentPage === 1) {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', this.currentPage.toString());
    }

    // Update search parameter
    if (this.searchQuery.trim()) {
      url.searchParams.set('search', this.searchQuery);
    } else {
      url.searchParams.delete('search');
    }

    window.history.replaceState({}, '', url.toString());
  }

  async fetchProducts() {
    this.isLoading = true;
    try {
      const isSearch = this.searchQuery.trim() !== '';
      let baseUrl = isSearch
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(this.searchQuery)}&`
        : 'https://dummyjson.com/products?';

      // Add sorting parameters if sorting is active
      if (this.sortBy && this.sortOrder) {
        baseUrl += `sortBy=${this.sortBy}&order=${this.sortOrder}&`;
      }

      const url = `${baseUrl}select=title,category,thumbnail,brand,sku,rating,price&limit=${this.itemsPerPage}&skip=${(this.currentPage - 1) * this.itemsPerPage}`;

      const result: DummyJsonResponse = await fetch(url).then((res) =>
        res.json(),
      );

      runInAction(() => {
        this.products = result.products.map((item) => ({
          ...item,
          rating: Math.round(10 * item.rating) / 10,
          price: formatNumber((item.price as number) * this.eurToRubRate),
        }));
        this.totalItems = result.total;
      });
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  get totalPages() {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  get startIndex() {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endIndex() {
    const baseEndIndex = Math.min(
      this.currentPage * this.itemsPerPage,
      this.totalItems,
    );

    // If we have temporary products on first page without sorting, add them to the count
    if (
      this.tempAddedProducts.length > 0 &&
      !this.sortBy &&
      this.currentPage === 1
    ) {
      return baseEndIndex + this.tempAddedProducts.length;
    }

    return baseEndIndex;
  }

  get displayTotalItems() {
    // If we have temporary products on first page without sorting, add them to total
    if (
      this.tempAddedProducts.length > 0 &&
      !this.sortBy &&
      this.currentPage === 1
    ) {
      return this.totalItems + this.tempAddedProducts.length;
    }

    return this.totalItems;
  }

  setCurrentPage(page: number) {
    // Clear temporary added products when pagination is activated (except staying on page 1)
    if (page !== 1) {
      this.tempAddedProducts = [];
    }

    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updateURL();
      this.fetchProducts();
    }
  }

  nextPage() {
    this.setCurrentPage(this.currentPage + 1);
  }

  prevPage() {
    this.setCurrentPage(this.currentPage - 1);
  }

  get filteredProducts() {
    // If we have temporary added products and no sorting/pagination is active, show them first
    if (
      this.tempAddedProducts.length > 0 &&
      !this.sortBy &&
      this.currentPage === 1
    ) {
      return [...this.tempAddedProducts, ...this.products];
    }
    return this.products;
  }

  setSearchQuery(query: string) {
    // Clear temporary added products when search is performed
    this.tempAddedProducts = [];

    this.searchQuery = query;
    this.currentPage = 1;
    this.updateURL();

    // Debounce the search
    if (this.searchDebounceTimer) {
      clearTimeout(this.searchDebounceTimer);
    }

    this.searchDebounceTimer = setTimeout(() => {
      this.fetchProducts();
    }, 1000); // 1000ms delay
  }

  setSearchQueryImmediate(query: string) {
    // For immediate search without debounce (e.g., from URL)
    this.tempAddedProducts = [];
    this.searchQuery = query;
    this.currentPage = 1;
    this.updateURL();
    this.fetchProducts();
  }

  setSorting(field: string) {
    // Clear temporary added products when sorting is activated
    this.tempAddedProducts = [];

    if (this.sortBy === field) {
      // Toggle through: asc -> desc -> none
      if (this.sortOrder === 'asc') {
        this.sortOrder = 'desc';
      } else if (this.sortOrder === 'desc') {
        this.sortBy = '';
        this.sortOrder = '';
      } else {
        this.sortOrder = 'asc';
      }
    } else {
      // New field, start with asc
      this.sortBy = field;
      this.sortOrder = 'asc';
    }

    this.saveSortingToStorage();
    this.currentPage = 1;
    this.updateURL();
    this.fetchProducts();
  }

  toggleProductSelection(productId: string) {
    if (this.selectedProducts.has(productId)) {
      this.selectedProducts.delete(productId);
    } else {
      this.selectedProducts.add(productId);
    }
  }

  selectAll() {
    this.selectedProducts = new Set(this.filteredProducts.map((p) => p.id));
  }

  deselectAll() {
    this.selectedProducts.clear();
  }

  toggleAddModal() {
    this.showAddModal = !this.showAddModal;
  }

  addProduct(product: Omit<Product, 'id'>) {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    };

    // Add to temporary products instead of main products array
    this.tempAddedProducts.unshift(newProduct);

    // Reset sorting and pagination
    this.sortBy = '';
    this.sortOrder = '';
    this.currentPage = 1;
    this.clearSortingFromStorage();
    this.updateURL();

    // Fetch fresh data to ensure we have the correct unsorted, first page data
    this.fetchProducts();
  }

  async refreshProducts() {
    // Clear temporary added products when refreshing from server
    this.tempAddedProducts = [];

    // Simply call fetchProducts to refresh current data with current page and sorting
    await this.fetchProducts();
  }
}

export const goodsStore = new GoodsStore();
