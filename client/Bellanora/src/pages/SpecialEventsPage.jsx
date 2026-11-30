import { useEffect, useState } from 'react';
import PriceFilter from '../components/PriceFilter';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import "../styles/ProductPages.css";

function SpecialEventsPage() {
  const [events, setEvents] = useState([]);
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
  let url = 'http://localhost:4000/api/products';

  if (minPrice || maxPrice) {
    url = `http://localhost:4000/api/products/price-range?min=${minPrice || 0}&max=${maxPrice || 999999}`;
  }

  fetch(url, {
    credentials: 'include'
  })
    .then(res => {
      if (!res.ok) {
        throw new Error('Error loading products');
      }
      return res.json();
    })
.then(data => {

  if (Array.isArray(data)) {

    const specialEvents = data.filter(
      product =>
        product.category &&
        product.category.toLowerCase() === 'special events'
    );

    setEvents(specialEvents);

  } else {

    setEvents(data["Special Events"] || []);

  }

})
    .catch(err => {
      setError(err.message);
    })
    .finally(() => {
      setLoading(false);
    });

}, [filterTrigger]);


  if (loading) return <p>טוען אירועים מיוחדים...</p>;
  if (error) return <p style={{ color: 'red' }}>שגיאה: {error}</p>;
  if (!Array.isArray(events) || events.length === 0) return <p>אין אירועים להצגה</p>;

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

    setEvents(prev =>
      prev.filter(event => event.id !== id)
    );

  } catch (err) {
    alert(err.message);
  }
};
const handleEdit = (id) => {
  navigate(`/admin/edit-product/${id}`);
};
let filteredEvents = [...events];

if (sortOption === 'lowToHigh') {
  filteredEvents.sort((a, b) => a.price - b.price);
}

if (sortOption === 'highToLow') {
  filteredEvents.sort((a, b) => b.price - a.price);
}
if (searchTerm.trim() !== '') {
  filteredEvents = filteredEvents.filter(event =>
    event.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
}
if (sortOption === 'available') {
  filteredEvents = filteredEvents.filter(
    event => Number(event.quantity) > 0
  );
}

 return (
  <div>
    <h2>Special Events</h2>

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
  placeholder="🔍 חפש אירוע..."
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
      {filteredEvents.map(event => (
        <div
          key={event.id}
          style={{
            width: '300px',
            border: '1px solid #ccc',
            padding: '10px'
          }}
        >
<Link to={`/event/${event.id}`}>
  <img
    src={`http://localhost:4000${event.imgUrl}`}
    alt={event.name}
    style={{
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    }}
  />
</Link>

          <h3>{event.name}</h3>

          <p>{event.description}</p>

          <p>
            <b>מחיר:</b> ₪{event.price}
          </p>

          {user?.role === 'admin' && (
            <>
              <button
                onClick={() => handleDelete(event.id)}
              >
                🗑 מחק מוצר
              </button>

              <button
                onClick={() => handleEdit(event.id)}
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

export default SpecialEventsPage;
