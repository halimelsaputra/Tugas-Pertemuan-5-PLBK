// src/components/SearchBar.jsx
// Komponen untuk mencari produk berdasarkan nama
export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <input
        type="text"
        placeholder="Cari produk..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          fontSize: '1rem',
          border: '2px solid #1B4F72',
          borderRadius: '4px',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
}
