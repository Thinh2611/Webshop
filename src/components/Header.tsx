import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import classNames from 'classnames';

export default function Header() {
  const items = useCartStore((s) => s.items);
  const count = items.reduce((s, it) => s + it.qty, 0);

  return (
    <header className="header">
      <div className="container d-flex align-items-center justify-content-between">
        <div className="brand"><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Clothly</Link></div>
        <nav>
          <Link to="/products" className={classNames('me-3', 'text-white')}>Sản phẩm</Link>
          <Link to="/cart" className="text-white">Giỏ hàng ({count})</Link>
        </nav>
      </div>
    </header>
  );
}
