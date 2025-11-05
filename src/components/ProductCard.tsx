import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import classNames from 'classnames';

interface Props {
  id: number;
  name: string;
  price: number;
  image?: string;
}

export default function ProductCard({ id, name, price, image }: Props) {
  const add = useCartStore((state) => state.add);

  return (
    <div className={classNames("product-card")}>
      <Link to={`/products/${id}`}>
        <img
          className="product-image"
          src={image || 'https://via.placeholder.com/400'}
          alt={name}
        />
      </Link>

      <div className="product-card-body">
        <div className="product-name">{name}</div>
        <div className="product-price">{price.toLocaleString()} ₫</div>

        <div className="product-actions">
          <button 
            className="btn-main flex-grow-1"
            onClick={() => add({ id, name, price, image })}
          >
            Thêm
          </button>

          <Link className="btn-outline" to={`/products/${id}`}>
            Xem
          </Link>
        </div>
      </div>
    </div>
  );
}
