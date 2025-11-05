import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const { data: products, isLoading, isError } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState<'none'|'asc'|'desc'>('none');

  const filtered = useMemo(() => {
    if (!products) return [];
    let res = [...products];
    if (search) res = res.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'all') res = res.filter((p) => p.category === category);
    if (sort === 'asc') res.sort((a,b) => a.price - b.price);
    if (sort === 'desc') res.sort((a,b) => b.price - a.price);
    return res;
  }, [products, search, category, sort]);

  return (
    <div className="container">
      <h1>Sản phẩm</h1>

      <div className="d-flex gap-2">
        <input className="form-control" placeholder="Tìm kiếm..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">Tất cả</option>
          <option value="men's clothing">Men</option>
          <option value="women's clothing">Women</option>
          <option value="jewelery">Accessory</option>
        </select>
        <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value as any)}>
          <option value="none">Mặc định</option>
          <option value="asc">Giá tăng dần</option>
          <option value="desc">Giá giảm dần</option>
        </select>
      </div>

      <div style={{ marginTop: '1rem' }}>
        {isLoading && <p>Đang tải...</p>}
        {isError && <p className="text-danger">Lỗi tải dữ liệu</p>}
        {products && (
          <div className="products-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} image={p.image} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
