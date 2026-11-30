function PriceFilter({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  onApply
}) {
  const handleEnter = (e) => {
    if (e.key === 'Enter') {
      onApply();
    }
  };

  const clearFilter = () => {
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e8d4a2',
        borderRadius: '20px',
        padding: '20px',
        marginBottom: '25px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
        maxWidth: '600px'
      }}
    >
      <h3
        style={{
          marginTop: 0,
          color: '#b8860b',
          marginBottom: '15px'
        }}
      >
        ✨ Luxury Price Filter
      </h3>

      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}
      >
        <input
          type="number"
          placeholder="Minimum ₪"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          onKeyDown={handleEnter}
          style={{
            padding: '12px',
            borderRadius: '12px',
            border: '1px solid #d4af37',
            minWidth: '140px',
            outline: 'none'
          }}
        />

        <input
          type="number"
          placeholder="Maximum ₪"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          onKeyDown={handleEnter}
          style={{
            padding: '12px',
            borderRadius: '12px',
            border: '1px solid #d4af37',
            minWidth: '140px',
            outline: 'none'
          }}
        />

        <button
          onClick={onApply}
          style={{
            background: '#d4af37',
            color: 'white',
            border: 'none',
            padding: '12px 18px',
            borderRadius: '12px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Apply ✨
        </button>

        <button
          onClick={clearFilter}
          style={{
            background: '#f5f5f5',
            color: '#444',
            border: '1px solid #ddd',
            padding: '12px 18px',
            borderRadius: '12px',
            cursor: 'pointer'
          }}
        >
          Clear
        </button>
      </div>

      <p
        style={{
          marginTop: '12px',
          color: '#777',
          fontSize: '14px'
        }}
      >
        Enter a minimum and maximum price, then click Apply or press Enter.
      </p>
    </div>
  );
}

export default PriceFilter;