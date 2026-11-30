import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PriceFilter from '../components/PriceFilter';
import { useAuth } from '../context/AuthContext';
import "../styles/ProductPages.css";

function SweetHospitalityTrayesPage() {
  const [items, setItems] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filterTrigger, setFilterTrigger] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [sortOption, setSortOption] = useState('');
const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);

    let url = 'http://localhost:4000/api/products';

    if (minPrice || maxPrice) {
      url = `http://localhost:4000/api/products/price-range?min=${minPrice || 0}&max=${maxPrice || 999999}`;
    }

    fetch(url, {
      credentials: 'include'
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('שגיאה בטעינת מגשי האירוח המתוקים');
        }
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          const sweetTrays = data.filter(
            product =>
              product.subcategory &&
              product.subcategory.toLowerCase().includes('sweet')
          );

          setItems(sweetTrays);
        } else {
          setItems(data['Sweet Hospitality Trays'] || []);
        }
      })
      .catch(err => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [filterTrigger, minPrice, maxPrice]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:4000/api/products/${id}`,
        {
          method: 'DELETE',
          credentials: 'include'
        }
      );

      if (!res.ok) {
        throw new Error('מחיקה נכשלה');
      }

      setItems(prev =>
        prev.filter(item => item.id !== id)
      );

    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/edit-product/${id}`);
  };

  if (loading) return <p>טוען מגשי אירוח מתוקים...</p>;

  if (error) {
    return <p style={{ color: 'red' }}>שגיאה: {error}</p>;
  }
let filteredItems = [...items];

if (sortOption === 'lowToHigh') {
  filteredItems.sort((a, b) => a.price - b.price);
}

if (sortOption === 'highToLow') {
  filteredItems.sort((a, b) => b.price - a.price);
}
if (searchTerm.trim() !== '') {
  filteredItems = filteredItems.filter(item =>
    item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
}
if (sortOption === 'available') {
  filteredItems = filteredItems.filter(
    item => Number(item.quantity) > 0
  );
}

  return (
    <div>
      <h2>Sweet Hospitality Trayes</h2>

      <PriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
        onApply={() => setFilterTrigger(prev => prev + 1)}
      />
<select
  value={sortOption}
  onChange={(e) => setSortOption(e.target.value)}
>
  <option value="">כל המוצרים</option>
  <option value="lowToHigh">מהזול ליקר</option>
  <option value="highToLow">מהיקר לזול</option>
  <option value="available">זמינים במלאי</option>
</select>

<input
  type="text"
  placeholder="🔍 חפש מוצר..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  style={{
    marginLeft: '10px',
    padding: '8px',
    borderRadius: '8px'
  }}
/>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px'
        }}
      >
        {filteredItems.map(tray => (
          <div
            key={tray.id}
            style={{
              width: '300px',
              border: '1px solid #ccc',
              padding: '10px'
            }}
          >
        <Link to={`/tray/${tray.id}`}>
  <img
    src={`http://localhost:4000${tray.imgUrl}`}
    alt={tray.name}
    style={{
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    }}
  />
</Link>

            <h3>{tray.name}</h3>

            <p>
              <b>price:</b> ₪{tray.price}
            </p>

            {user?.role === 'admin' && (
              <>
                <button
                  onClick={() => handleDelete(tray.id)}
                >
                  🗑 מחק מוצר
                </button>

                <button
                  onClick={() => handleEdit(tray.id)}
                  style={{ marginLeft: '10px' }}
                >
                  ✏️ ערוך
                </button>
              </>
            )}
          </div>
        ))}

        {user?.role === 'admin' && (
          <div
            onClick={() => navigate('/admin/add-product')}
            style={{
              width: '300px',
              height: '350px',
              border: '3px dashed #c9a227',
              borderRadius: '12px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              color: '#c9a227',
              fontWeight: 'bold'
            }}
          >
            <div style={{ fontSize: '80px' }}>+</div>

            <div
              style={{
                fontSize: '22px'
              }}
            >
              הוסף מוצר
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SweetHospitalityTrayesPage;