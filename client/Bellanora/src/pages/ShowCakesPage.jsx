import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PriceFilter from '../components/PriceFilter';
import "../styles/ProductPages.css";

function ShowCakesPage() {
  const [cakes, setCakes] = useState([]);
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
    if (!user) {
      console.log("SHOW CAKES USER:", user);
      setError('לא מחובר!');
      setLoading(false);
      return;
    }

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
          throw new Error('שגיאה בטעינת העוגות');
        }
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          const showcaseCakes = data.filter(
            product =>
              product.category &&
              product.category.toLowerCase() === 'showcase cakes'
          );

          setCakes(showcaseCakes);
        } else {
          setCakes(data['Showcase Cakes'] || []);
        }
      })
      .catch(err => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [user, filterTrigger]);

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

      setCakes(prev =>
        prev.filter(cake => cake.id !== id)
      );

    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/edit-product/${id}`);
  };

  if (loading) return <p>טוען עוגות...</p>;

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }
let filteredCakes = [...cakes];

if (sortOption === 'lowToHigh') {
  filteredCakes.sort((a, b) => a.price - b.price);
}

if (sortOption === 'highToLow') {
  filteredCakes.sort((a, b) => b.price - a.price);
}
if (searchTerm.trim() !== '') {
  filteredCakes = filteredCakes.filter(cake =>
    cake.name.toLowerCase().includes(
      searchTerm.toLowerCase()
    )
  );
}
if (sortOption === 'available') {
  filteredCakes = filteredCakes.filter(
    cake => Number(cake.quantity) > 0
  );
}

  return (
    <div>
      <h2>Showcase Cakes</h2>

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
        {filteredCakes.map(cake => (
          <div
            key={cake.id}
            style={{
              width: '300px',
              border: '1px solid #ccc',
              padding: '10px'
            }}
          >
            <Link to={`/cake/${cake.id}`}>
              <img
                src={`http://localhost:4000${cake.imgUrl}`}
                alt={cake.name}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover'
                }}
              />
            </Link>

            <h3>{cake.name}</h3>

            <p>
              <b>price:</b> ₪{cake.price}
            </p>

           {user?.role === 'admin' && (
  <>
    <button
      onClick={() => handleDelete(cake.id)}
    >
      🗑 מחק מוצר
    </button>

    <button
      onClick={() => handleEdit(cake.id)}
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

            <div style={{ fontSize: '22px' }}>
              הוסף מוצר
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShowCakesPage;