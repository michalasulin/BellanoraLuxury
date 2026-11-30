import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
//import PriceFilter from '../components/PriceFilter';
import "../styles/ProductPages.css";
//import { Range } from "react-range";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
function DessertPage() {
  const [cakes, setCakes] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
const [maxPrice, setMaxPrice] = useState(300);

  const [filterTrigger, setFilterTrigger] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
const [priceRange, setPriceRange] = useState([0, 300]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    //setLoading(true);

    let url = 'http://localhost:4000/api/products';

   if (minPrice > 0 || maxPrice < 300) {
  url = `http://localhost:4000/api/products/price-range?min=${minPrice}&max=${maxPrice}`;
}
console.log("min", minPrice);
console.log("max", maxPrice);
console.log("url", url);
    fetch(url, {
      credentials: 'include'
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('שגיאה בטעינת הקינוחים');
        }
        return res.json();
      })
      .then(data => {
        console.log("DATA FROM SERVER", data);
        if (Array.isArray(data)) {
          const desserts = data.filter(
            product =>
              product.category &&
              product.category.toLowerCase() === 'desserts'
          );

          setCakes(desserts);
        } else {
          setCakes(data['Desserts'] || []);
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

  if (loading) return <p>טוען קינוחים...</p>;

  if (error) {
    return <p style={{ color: 'red' }}>שגיאה: {error}</p>;
  }

  if (!Array.isArray(cakes)) {
    return <p>אין קינוחים להצגה</p>;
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
  
      <section className="category-hero">
  {/* <div className="hero-content">
    <h1>קינוחים מושלמים לכל אירוע</h1>

    <p>
      קולקציית קינוחי הפרימיום שלנו מיוצרת מחומרי גלם
      איכותיים ומעוצבת בקפידה לחוויה בלתי נשכחת.
    </p>

    <Link
      to="/categories"
      className="hero-btn"
    >
      מעבר לכל הקטגוריות
    </Link>
  </div> */}

<div className="hero-image">

  <img
    src="/DESSERTHERO1.png"
    className="hero-full-image"
  />

  <Link
    to="/categories"
    className="hero-btn"
  >
    לגלות את כל הקטגוריות
  </Link>

</div>
</section>
     

<div className="filters-sidebar">

      {/* <PriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
        onApply={() => setFilterTrigger(prev => prev + 1)}
      /> */}
      <div className="luxury-filter-bar">

  {/* <div className="price-filter">

    <span className="price-label">
      ₪{priceRange[0]}
    </span>

    <input
      type="range"
      min="0"
      max="300"
      value={priceRange[0]}
      onChange={(e) =>
        setPriceRange([
          Number(e.target.value),
          priceRange[1]
        ])
      }
    />

    <input
      type="range"
      min="0"
      max="300"
      value={priceRange[1]}
      onChange={(e) =>
        setPriceRange([
          priceRange[0],
          Number(e.target.value)
        ])
      }
    />

    <span className="price-label">
      ₪{priceRange[1]}
    </span>

  </div> */}
  <div className="price-filter">

  {/* <Range
    step={1}
    min={0}
    max={300}
    values={priceRange}
    onChange={(values) => setPriceRange(values)}

    renderTrack={({ props, children }) => (
      <div
        {...props}
        className="range-track"
      >
        {children}
      </div>
    )}

    renderThumb={({ props }) => (
      <div
        {...props}
        className="range-thumb"
      />
    )}
  /> */}
<div className="price-row">

  <span className="min-price">
    ₪{priceRange[0]}
  </span>

  <Slider
    range
    min={0}
    max={300}
    value={priceRange}
    onChange={(value) => {
      if (Array.isArray(value)) {
        setPriceRange(value);
      }
    }}
    onChangeComplete={(value) => {
      if (Array.isArray(value)) {
        setMinPrice(value[0]);
        setMaxPrice(value[1]);
      }
    }}
  />

  <span className="max-price">
    ₪{priceRange[1]}
  </span>

</div>

</div>

  <div className="search-bar">

    <span className="search-icon">
      ⌕
    </span>

    <input
      type="text"
      placeholder="חפש קינוח..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />

  </div>

  <select
    value={sortOption}
    onChange={(e) =>
      setSortOption(e.target.value)
    }
  >
    <option value="">
      מיון
    </option>

    <option value="lowToHigh">
      מהזול ליקר
    </option>

    <option value="highToLow">
      מהיקר לזול
    </option>

    <option value="available">
      זמין במלאי
    </option>
  </select>

</div>

{/* <select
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
    padding: '10px',
    marginLeft: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc'
  }}
/> */}
</div>
<div className="products-wrapper">

<div className="products-container">

        {filteredCakes.map(dess => (
          
          <div
  key={dess.id}
  className="product-card"
>
        
            <Link to={`/dess/${dess.id}`}>
            <img
  src={`http://localhost:4000${dess.imgUrl}`}
  alt={dess.name}
/>
            </Link>

<div className="product-content">
<h3>{dess.name}</h3>
<p className="product-price">
₪{dess.price}
</p>

{user?.role === 'admin' && (
 
   <div className="admin-buttons">
  <button
    onClick={() => handleDelete(dess.id)}
  >
    🗑 מחק מוצר
  </button>

  <button
    onClick={() => handleEdit(dess.id)}
  >
    ✏️ ערוך
  </button>
</div>

 
)}
          </div>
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
      <aside className="benefits-sidebar">

  <div className="benefit-card">
    <span>🌿</span>
    <h4>חומרי גלם מובחרים</h4>
    <p>
      רכיבים טריים ומובחרים ללא פשרות.
    </p>
  </div>

  <div className="benefit-card">
    <span>👨‍🍳</span>
    <h4>עבודת יד</h4>
    <p>
      כל קינוח מיוצר בקפידה ובהתאמה מושלמת.
    </p>
  </div>

  <div className="benefit-card">
    <span>🚚</span>
    <h4>משלוח מהיר</h4>
    <p>
      משלוחים בקירור עד בית הלקוח.
    </p>
  </div>

  <div className="benefit-card">
    <span>🎁</span>
    <h4>אירוח ומתנות</h4>
    <p>
      פתרונות מושלמים לאירועים ולמארזים.
    </p>
  </div>

</aside>

</div>
    </div>
  );
}

export default DessertPage;