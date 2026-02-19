import { makeAutoObservable } from 'mobx';

export interface Product {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  status: 'active' | 'inactive';
  image?: string;
}

export class GoodsStore {
  products: Product[] = [
    {
      id: '1',
      name: 'Apple iPhone 15 Pro',
      sku: 'IP15P-001',
      quantity: 25,
      price: 99999,
      status: 'active',
    },
    {
      id: '2',
      name: 'Samsung Galaxy S24',
      sku: 'SGS24-002',
      quantity: 18,
      price: 89999,
      status: 'active',
    },
    {
      id: '3',
      name: 'MacBook Air M2',
      sku: 'MBA2-003',
      quantity: 12,
      price: 129999,
      status: 'active',
    },
    {
      id: '4',
      name: 'iPad Pro 12.9"',
      sku: 'IPP129-004',
      quantity: 8,
      price: 99999,
      status: 'inactive',
    },
    {
      id: '5',
      name: 'AirPods Pro 2',
      sku: 'APP2-005',
      quantity: 45,
      price: 24999,
      status: 'active',
    },
  ];
  selectedProducts: Set<string> = new Set();
  searchQuery = '';
  isLoading = false;
  showAddModal = false;

  constructor() {
    makeAutoObservable(this);
  }

  get filteredProducts() {
    if (!this.searchQuery) return this.products;

    return this.products.filter(
      (product) =>
        product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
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
    this.products.push(newProduct);
    this.toggleAddModal();
  }

  deleteSelectedProducts() {
    this.products = this.products.filter(
      (p) => !this.selectedProducts.has(p.id),
    );
    this.selectedProducts.clear();
  }

  async refreshProducts() {
    this.isLoading = true;
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } finally {
      this.isLoading = false;
    }
  }
}

export const goodsStore = new GoodsStore();
