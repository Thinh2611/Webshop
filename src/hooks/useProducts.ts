import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { Product } from '../data/products';

export function useProducts() {
  return useQuery<Product[], Error>(['products'], async () => {
    // demo với fakestore; nếu API của bạn trả khác thì map lại
    const res = await api.get('/products');
    // fakestore shape differs; map to Product
    return res.data.map((p: any, idx: number) => ({
      id: p.id || idx + 1,
      name: p.title || p.name,
      price: Math.round((p.price || 100) * 1000),
      category: p.category || 'Khác',
      image: p.image || '',
      description: p.description || ''
    }));
  }, {
    staleTime: 1000 * 60 * 2
  });
}
