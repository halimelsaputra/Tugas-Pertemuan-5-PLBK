// src/pages/Cart.jsx
import { useState } from 'react';
import dayjs from 'dayjs';
import { z } from 'zod';
import { useCart } from '../context/CartContext';

const checkoutSchema = z.object({
  name: z.string().trim().min(3, 'Nama minimal 3 karakter'),
  address: z.string().trim().min(10, 'Alamat minimal 10 karakter'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,15}$/, 'Nomor telepon harus 10-15 digit angka'),
});

export default function Cart() {
  const { items, totalPrice, removeItem, updateQuantity, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [lastOrder, setLastOrder] = useState(null);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (event) => {
    event.preventDefault();
    const result = checkoutSchema.safeParse(formData);

    if (!result.success) {
      const errors = {};
      for (const issue of result.error.issues) {
        errors[issue.path[0]] = issue.message;
      }
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setLastOrder({
      customer: result.data,
      totalPrice,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      createdAt: dayjs().format('DD MMMM YYYY, HH:mm:ss'),
    });
    clearCart();
    setFormData({ name: '', address: '', phone: '' });
  };

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Keranjang Kosong</h2>
        <p>Belum ada produk di keranjang Anda.</p>
        {lastOrder && (
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1rem',
              maxWidth: '560px',
              marginInline: 'auto',
              border: '1px solid #d5e8d4',
              backgroundColor: '#f6fff5',
              borderRadius: '6px',
              textAlign: 'left',
            }}
          >
            <h3 style={{ marginTop: 0, color: '#1f7a1f' }}>Order Berhasil</h3>
            <p style={{ margin: '0.25rem 0' }}><strong>Nama:</strong> {lastOrder.customer.name}</p>
            <p style={{ margin: '0.25rem 0' }}><strong>Alamat:</strong> {lastOrder.customer.address}</p>
            <p style={{ margin: '0.25rem 0' }}><strong>No. HP:</strong> {lastOrder.customer.phone}</p>
            <p style={{ margin: '0.25rem 0' }}><strong>Total Item:</strong> {lastOrder.totalItems}</p>
            <p style={{ margin: '0.25rem 0' }}><strong>Total Belanja:</strong> ${lastOrder.totalPrice.toFixed(2)}</p>
            <p style={{ margin: '0.25rem 0' }}><strong>Tanggal Order:</strong> {lastOrder.createdAt}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h2>Keranjang Belanja</h2>
      
      {items.map((item) => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
          padding: '1.5rem', borderBottom: '1px solid #eee',
          backgroundColor: '#f9f9f9',
          borderRadius: '4px',
          marginBottom: '1rem',
        }}>
          <img src={item.image} alt={item.title}
            style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
          
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 0.5rem' }}>{item.title}</h4>
            <p style={{ margin: 0, color: '#666' }}>
              ${item.price.toFixed(2)} per item
            </p>
          </div>

          {/* Quantity Control */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            border: '1px solid #ddd', borderRadius: '4px', padding: '0.25rem',
          }}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              style={{
                width: '36px', height: '36px', background: '#f0f0f0',
                border: 'none', cursor: 'pointer', fontSize: '1.1rem',
              }}
            >
              -
            </button>
            <span style={{
              minWidth: '40px', textAlign: 'center', fontWeight: 'bold'
            }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              style={{
                width: '36px', height: '36px', background: '#f0f0f0',
                border: 'none', cursor: 'pointer', fontSize: '1.1rem',
              }}
            >
              +
            </button>
          </div>

          <p style={{ fontWeight: 'bold', minWidth: '120px', textAlign: 'right' }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          <button onClick={() => removeItem(item.id)}
            style={{
              background: '#e74c3c', color: 'white',
              border: 'none', padding: '0.5rem 1rem', borderRadius: '4px',
              cursor: 'pointer'
            }}>
            Hapus
          </button>
        </div>
      ))}

      <div
        style={{
          marginTop: '2rem', padding: '1.5rem', backgroundColor: '#f0f0f0',
          borderRadius: '4px'
        }}
      >
        <h3 style={{ margin: '0 0 1rem', textAlign: 'right' }}>Total: ${totalPrice.toFixed(2)}</h3>
        <form onSubmit={handleCheckout} style={{ display: 'grid', gap: '0.75rem' }}>
          <label style={{ display: 'grid', gap: '0.25rem', textAlign: 'left' }}>
            Nama
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleInputChange}
              placeholder='Contoh: Budi Santoso'
              style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {formErrors.name && <span style={{ color: '#c0392b', fontSize: '0.85rem' }}>{formErrors.name}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.25rem', textAlign: 'left' }}>
            Alamat
            <textarea
              name='address'
              value={formData.address}
              onChange={handleInputChange}
              rows={3}
              placeholder='Masukkan alamat lengkap'
              style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical' }}
            />
            {formErrors.address && <span style={{ color: '#c0392b', fontSize: '0.85rem' }}>{formErrors.address}</span>}
          </label>

          <label style={{ display: 'grid', gap: '0.25rem', textAlign: 'left' }}>
            Nomor Telepon
            <input
              type='tel'
              name='phone'
              value={formData.phone}
              onChange={handleInputChange}
              placeholder='081234567890'
              style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {formErrors.phone && <span style={{ color: '#c0392b', fontSize: '0.85rem' }}>{formErrors.phone}</span>}
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
            <button
              type='button'
              onClick={clearCart}
              style={{
                padding: '0.75rem 1.5rem', background: '#95a5a6',
                color: 'white', border: 'none', borderRadius: '4px',
                fontSize: '1rem', cursor: 'pointer'
              }}
            >
              Kosongkan Keranjang
            </button>
            <button
              type='submit'
              style={{
                padding: '0.75rem 2rem', background: '#27AE60',
                color: 'white', border: 'none', borderRadius: '4px',
                fontSize: '1rem', cursor: 'pointer'
              }}
            >
              Checkout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
