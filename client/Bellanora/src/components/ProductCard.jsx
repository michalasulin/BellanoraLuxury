import { Link } from "react-router-dom";

function ProductCard({
  product,
  detailsRoute,
  user,
  onDelete,
  onEdit,
}) {
  return (
    <div className="product-card">
     <Link to={`${detailsRoute}/${product.id}`}>
  <img
    className="product-image"
    src={`http://localhost:4000${product.imgUrl}`}
    alt={product.name}
  />
</Link>

        <p className="product-price">
          ₪{product.price}
        </p>

        {user?.role === "admin" && (
          <div className="product-admin-buttons">
            <button onClick={() => onDelete(product.id)}>
              🗑 מחק
            </button>

            <button onClick={() => onEdit(product.id)}>
              ✏️ ערוך
            </button>
          </div>
        )}
      </div>
   
  );
}

export default ProductCard;