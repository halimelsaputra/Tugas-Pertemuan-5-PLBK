// src/pages/ProductDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const productData = await getProductById(id);
        setProduct(productData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setQuantity(1);
    alert('Produk berhasil ditambahkan ke keranjang!');
  };

  if (loading) return <Loading />;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (!product) return <p>Produk tidak ditemukan</p>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
      <Link to='/' style={{
        color: '#1B4F72', textDecoration: 'none', marginBottom: '1rem',
        display: 'inline-block', fontSize: '0.9rem'
      }}>
        ← Kembali ke katalog
      </Link>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 1fr)',
        gap: '2rem',
        marginTop: '1.5rem',
        alignItems: 'start'
      }}>
        {/* Gambar Produk */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backgroundColor: '#f9f9f9', borderRadius: '8px', padding: '2rem'
        }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>

        {/* Detail Produk */}
        <div>
          <h1 style={{
            margin: '0 0 0.75rem',
            color: '#1B4F72',
            fontSize: '2rem',
            lineHeight: 1.25,
            letterSpacing: 'normal',
            wordBreak: 'break-word'
          }}>
            {product.title}
          </h1>
          
          <p style={{
            fontSize: '1.5rem', fontWeight: 'bold', color: '#E67E22',
            margin: '1rem 0'
          }}>
            ${product.price.toFixed(2)}
          </p>

          <div style={{
            backgroundColor: '#f0f0f0', padding: '1rem', borderRadius: '4px',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ marginTop: 0, color: '#666' }}>Kategori</h3>
            <p style={{
              margin: 0, textTransform: 'capitalize', color: '#1B4F72',
              fontWeight: 'bold'
            }}>
              {product.category}
            </p>
          </div>

          <div style={{
            backgroundColor: '#ffffff', padding: '1rem', border: '1px solid #ddd',
            borderRadius: '4px', marginBottom: '1.5rem'
          }}>
            <h3 style={{ marginTop: 0, color: '#666' }}>Deskripsi</h3>
            <p style={{ margin: 0, lineHeight: '1.6', color: '#333' }}>
              {product.description}
            </p>
          </div>

          {/* Rating */}
          <div style={{
            backgroundColor: '#EBF5FB', padding: '1rem', borderRadius: '4px',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ marginTop: 0, color: '#1B4F72' }}>Rating</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.2rem', color: '#F39C12' }}>
                ★ {product.rating?.rate || 'N/A'} / 5
              </span>
              <span style={{ color: '#666' }}>
                ({product.rating?.count || 0} ulasan)
              </span>
            </div>
          </div>

          {/* Quantity dan Add to Cart */}
          <div style={{
            display: 'flex', gap: '1rem', alignItems: 'center'
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              border: '2px solid #1B4F72', borderRadius: '4px', padding: '0.5rem'
            }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: '36px', height: '36px', background: '#f0f0f0',
                  border: 'none', cursor: 'pointer', fontSize: '1.1rem',
                  borderRadius: '4px'
                }}
              >
                -
              </button>
              <span style={{
                minWidth: '40px', textAlign: 'center', fontWeight: 'bold',
                fontSize: '1.1rem'
              }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: '36px', height: '36px', background: '#f0f0f0',
                  border: 'none', cursor: 'pointer', fontSize: '1.1rem',
                  borderRadius: '4px'
                }}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              style={{
                flex: 1, padding: '0.75rem 2rem', background: '#27AE60',
                color: 'white', border: 'none', borderRadius: '4px',
                fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold'
              }}
            >
              + Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
