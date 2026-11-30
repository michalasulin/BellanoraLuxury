//AdminDashboard.jsx – לוח ניהול (גישה רק למנהל)
import { Link } from 'react-router-dom';

function AdminDashboardPage() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>פאנל ניהול</h1>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginTop: '30px'
        }}
      >
        <Link
          to="/admin/add-product"
          style={{
            padding: '20px',
            border: '2px solid gold',
            borderRadius: '12px',
            textDecoration: 'none'
          }}
        >
          ➕ הוספת מוצר
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboardPage;