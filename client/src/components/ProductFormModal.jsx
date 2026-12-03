import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import Row from "react-bootstrap/Row";
import { useDispatch } from "react-redux";
import { addproduct, editproduct } from "../redux/productSlice";

const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  quantity: 0,
  category: "",
  supplier: "",
  image: "",
};

const buildForm = (product) =>
  product
    ? {
        name: product.name ?? "",
        description: product.description ?? "",
        price: product.price ?? "",
        quantity: product.quantity ?? 0,
        category: product.category?._id ?? "",
        supplier: product.supplier?._id ?? "",
        image: product.image ?? "",
      }
    : { ...EMPTY_FORM };

function ProductFormModal({ onHide, product, categories, suppliers, onSaved }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(() => buildForm(product));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Le nom du produit est obligatoire.");
      return;
    }
    if (form.price === "" || Number.isNaN(Number(form.price)) || Number(form.price) < 0) {
      setError("Le prix doit être un nombre positif.");
      return;
    }
    if (form.quantity === "" || Number.isNaN(Number(form.quantity)) || Number(form.quantity) < 0) {
      setError("La quantité doit être un nombre positif ou zéro.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
      category: form.category || null,
      supplier: form.supplier || null,
      image: form.image.trim(),
    };

    try {
      setSaving(true);
      if (product) {
        await dispatch(editproduct({ id: product._id, edited: payload })).unwrap();
      } else {
        await dispatch(addproduct(payload)).unwrap();
      }
      onSaved();
    } catch (err) {
      setError(typeof err === "string" ? err : "Impossible d'enregistrer le produit.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show onHide={onHide} centered size="lg">
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{product ? "Modifier le produit" : "Nouveau produit"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Row className="g-3">
            <Col md={8}>
              <Form.Group controlId="product-name">
                <Form.Label>Nom du produit *</Form.Label>
                <Form.Control
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ex : Café Arabica 500g"
                  autoFocus
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="product-price">
                <Form.Label>Prix (DH) *</Form.Label>
                <Form.Control
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0.00"
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="product-quantity">
                <Form.Label>Quantité en stock</Form.Label>
                <Form.Control
                  name="quantity"
                  type="number"
                  min="0"
                  step="1"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="0"
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="product-category">
                <Form.Label>Catégorie</Form.Label>
                <Form.Select name="category" value={form.category} onChange={handleChange}>
                  <option value="">— Aucune —</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="product-supplier">
                <Form.Label>Fournisseur</Form.Label>
                <Form.Select name="supplier" value={form.supplier} onChange={handleChange}>
                  <option value="">— Aucun —</option>
                  {suppliers.map((supplier) => (
                    <option key={supplier._id} value={supplier._id}>
                      {supplier.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="product-image">
                <Form.Label>URL de l'image</Form.Label>
                <Form.Control
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://exemple.com/image.jpg"
                />
                <Form.Text className="text-muted">
                  Laissez vide pour afficher une vignette avec l'initiale du produit.
                </Form.Text>
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="product-description">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Courte description du produit..."
                />
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="light" onClick={onHide} disabled={saving}>
            Annuler
          </Button>
          <Button type="submit" className="btn-brand" disabled={saving}>
            {saving ? "Enregistrement..." : "Enregistrer"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default ProductFormModal;
