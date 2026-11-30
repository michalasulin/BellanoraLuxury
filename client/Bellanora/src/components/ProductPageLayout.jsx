function ProductPageLayout({
  title,
  children
}) {
  return (
    <div className="product-page">
      <div className="page-hero">
        <h1>{title}</h1>

        <p>
          Bellanora Luxury Collection
        </p>
      </div>

      {children}
    </div>
  );
}

export default ProductPageLayout;
