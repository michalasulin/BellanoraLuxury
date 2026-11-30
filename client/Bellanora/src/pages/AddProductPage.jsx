import { useState } from 'react';
<h1 style={{ color: 'red' }}>
  TEST ADMIN PAGE
</h1>
function AddProductPage() {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    company: 'Bellanora',
    category: '',
    subcategory: '',
    content: ''
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    if (image) {
      formData.append('image', image);
    }

    try {
      const res = await fetch(
        'http://localhost:4000/api/products',
        {
          method: 'POST',
          credentials: 'include',
          body: formData
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setMessage('✅ מוצר נוסף בהצלחה');

    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto' }}>
      <h1>➕ Add Product</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="content"
          placeholder="Content"
          value={form.content}
          onChange={handleChange}
        />

        <br /><br />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Choose Category</option>
          <option value="Special Events">Special Events</option>
          <option value="Desserts">Desserts</option>
          <option value="Showcase Cakes">Showcase Cakes</option>
          <option value="Sweet Hospitality Trays">
            Sweet Hospitality Trays
          </option>
          <option value="Savory Hospitality Trays">
            Savory Hospitality Trays
          </option>
        </select>

        <br /><br />

        <input
          name="subcategory"
          placeholder="Subcategory"
          value={form.subcategory}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <button type="submit">
          Add Product
        </button>

      </form>

      <br />

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddProductPage;