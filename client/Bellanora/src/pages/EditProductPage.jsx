import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    company: '',
    category: '',
    subcategory: '',
    content: ''
  });

  useEffect(() => {
    fetch(`http://localhost:4000/api/products/${id}`, {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        setForm({
          name: data.name || '',
          description: data.description || '',
          price: data.price || '',
          quantity: data.quantity || '',
          company: data.company || '',
          category: data.category || '',
          subcategory: data.subcategory || '',
          content: data.content || ''
        });
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      `http://localhost:4000/api/products/${id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(form)
      }
    );

    if (!res.ok) {
      alert('שגיאה בעדכון');
      return;
    }

    alert('✅ מוצר עודכן בהצלחה');

    navigate('/products/special-events');
  };

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto' }}>
      <h1>✏️ עריכת מוצר</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="שם מוצר"
        />

        <br /><br />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          שמירת שינויים
        </button>
      </form>
    </div>
  );
}

export default EditProductPage;