export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image?: string;
  description?: string;
}

export const productsData: Product[] = [
  { id: 1, name: 'Áo thun trắng', price: 199000, category: 'Áo', image: 'https://via.placeholder.com/400x400?text=T-shirt', description: 'Áo cotton co dãn' },
  { id: 2, name: 'Quần jean xanh', price: 499000, category: 'Quần', image: 'https://via.placeholder.com/400x400?text=Jeans', description: 'Quần jean chất lượng' },
  { id: 3, name: 'Áo khoác bomber', price: 899000, category: 'Áo khoác', image: 'https://via.placeholder.com/400x400?text=Jacket', description: 'Áo khoác giữ ấm' }
];
