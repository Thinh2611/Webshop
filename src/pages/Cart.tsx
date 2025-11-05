import React from 'react';
import { useCartStore } from '../store/useCartStore';
import CheckoutForm from '../components/CheckoutForm';

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);

  const handleCheckout = (values: any) => {
    alert(`Thanh toán thành công ✅\n${JSON.stringify(values, null, 2)}`);
    clear();
  };

  return (
    <div className="container py-3">
      <h2 className="mb-3">🛒 Giỏ hàng</h2>

      {items.length === 0 ? (
        <p>Giỏ hàng trống.</p>
      ) : (
        <div style={{ display: 'flex', gap: 16 }}>
          
          {/* --- CART LIST --- */}
          <div style={{ flex: 1 }}>
            {items.map((it) => (
              <div 
                key={it.id} 
                className="card p-2 mb-2 d-flex align-items-center"
                style={{ gap: 12, borderRadius: 10 }}
              >
                <img 
                  src={it.image || 'https://via.placeholder.com/80'} 
                  alt={it.name} 
                  style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} 
                />

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{it.name}</div>
                  <div>{it.price.toLocaleString()} ₫ × {it.qty}</div>
                </div>

                <button 
                  className="btn btn-sm btn-danger"
                  onClick={() => remove(it.id)}
                >
                  Xóa
                </button>
              </div>
            ))}

            <div className="text-end mt-3">
              <strong style={{ fontSize: 18 }}>
                Tổng: {total.toLocaleString()} ₫
              </strong>
              <div className="mt-2">
                <button className="btn btn-outline-secondary me-2" onClick={clear}>
                  Xóa tất cả
                </button>
              </div>
            </div>
          </div>

          {/* --- CHECKOUT FORM --- */}
          <div style={{ width: 360 }}>
            <h4>Thanh toán</h4>
            <CheckoutForm onSubmit={handleCheckout} />
          </div>
        </div>
      )}
    </div>
  );
}
