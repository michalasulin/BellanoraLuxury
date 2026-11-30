import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  detailsRoute,
  user,
  onDelete,
  onEdit
}) {
  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          detailsRoute={detailsRoute}
          user={user}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default ProductGrid;