import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { formatPrice, stockInfo } from "../utils/format";

function ProductCard({ product, onEdit, onDelete }) {
  const [failedImage, setFailedImage] = useState("");
  const stock = stockInfo(product.quantity);

  const showImage = product.image && failedImage !== product.image;

  return (
    <Card className="product-card h-100">
      {showImage ? (
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={() => setFailedImage(product.image)}
        />
      ) : (
        <div className="product-image-placeholder">
          {product.name?.charAt(0)?.toUpperCase() || "?"}
        </div>
      )}

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2 gap-2">
          <span className="category-badge">{product.category?.name || "Sans catégorie"}</span>
          <span className={stock.className}>{stock.label}</span>
        </div>

        <Card.Title className="product-name">{product.name}</Card.Title>

        <Card.Text className="product-description">
          {product.description || "Aucune description fournie."}
        </Card.Text>

        <div className="product-meta">
          <span>Fournisseur : {product.supplier?.name || "—"}</span>
          <span>Quantité : {product.quantity}</span>
        </div>

        <div className="mt-auto pt-3 d-flex justify-content-between align-items-center">
          <span className="price-tag">{formatPrice(product.price)}</span>
          <div className="d-flex gap-2">
            <Button size="sm" variant="outline-secondary" onClick={() => onEdit(product)}>
              Modifier
            </Button>
            <Button size="sm" variant="outline-danger" onClick={() => onDelete(product)}>
              Supprimer
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
