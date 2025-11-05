import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { useCartStore } from '../store/useCartStore';

export default function ProductDetail() {
  const { id } = useParams();
  const add = useCartStore((s) => s.add);

  const { data, isLoading } = useQuery(
    ['product', id], 
    async () => {
      const res = await api.get(`/products/${id}`);
      const p = res.data;
      return {
        id: p.id,
        name: p.title || p.name,
        price: Math.round((p.price || 100) * 1000),
        image: p.image || 'https://via.placeholder.com/400',
        description: p.description || ''
      };
    },
    { enabled: !!id }
  );

  if (isLoading) return <div className="container">Đang tải...</div>;
  if (!data) return <div className="container">Không tìm thấy sản phẩm.</div>;

  return (
    <div className="container">
      <Link to="/products" className="mb-3 d-inline-block">← Quay lại</Link>
      <div style={{ display: 'flex', gap: 16 }}>
        <img 
          src={data.image} 
          style={{ width: 400, height: 400, objectFit: 'cover' }} 
          alt={data.name} 
        />
        <div>
          <h2>{data.name}</h2>
          <p>{data.description}</p>
          <h3>{data.price.toLocaleString()} ₫</h3>

          <button 
            className="btn btn-success"
            onClick={() => add({ id: data.id, name: data.name, price: data.price, image: data.image })}
          >
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  );
}
