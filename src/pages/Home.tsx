import React from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  return (
    <div className="container">
      <section style={{ margin: '1.5rem 0' }}>
        <h1>Chào mừng đến Clothly</h1>
        <p>Mua sắm thời trang — phong cách hiện đại.</p>
        <Link to="/products" className="btn btn-primary">Khám phá</Link>
      </section>

      <section>
        <h2>Sản phẩm nổi bật</h2>
        <div className="products-grid" style={{ marginTop: '1rem' }}>
          {productsData.slice(0, 3).map((p) => (
            <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} image={p.image} />
          ))}
        </div>
      </section>
    </div>
  );
}
