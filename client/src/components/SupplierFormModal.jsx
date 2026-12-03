import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import Row from "react-bootstrap/Row";
import { useDispatch } from "react-redux";
import { addsupplier, editsupplier } from "../redux/supplierSlice";

const EMPTY_FORM = { name: "", email: "", phone: "", address: "" };

const buildForm = (supplier) =>
  supplier
    ? {
        name: supplier.name ?? "",
        email: supplier.email ?? "",
        phone: supplier.phone ?? "",
        address: supplier.address ?? "",
      }
    : { ...EMPTY_FORM };

function SupplierFormModal({ onHide, supplier, onSaved }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(() => buildForm(supplier));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Le nom du fournisseur est obligatoire.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
    };

    try {
      setSaving(true);
      if (supplier) {
        await dispatch(editsupplier({ id: supplier._id, edited: payload })).unwrap();
      } else {
        await dispatch(addsupplier(payload)).unwrap();
      }
      onSaved();
    } catch (err) {
      setError(typeof err === "string" ? err : "Impossible d'enregistrer le fournisseur.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show onHide={onHide} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{supplier ? "Modifier le fournisseur" : "Nouveau fournisseur"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form.Group className="mb-3" controlId="supplier-name">
            <Form.Label>Nom *</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ex : DistriMaroc"
              autoFocus
            />
          </Form.Group>

          <Row className="g-3">
            <Col md={6}>
              <Form.Group controlId="supplier-email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="contact@fournisseur.ma"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="supplier-phone">
                <Form.Label>Téléphone</Form.Label>
                <Form.Control
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="06 00 00 00 00"
                />
              </Form.Group>
            </Col>

            <Col xs={12}>
              <Form.Group controlId="supplier-address">
                <Form.Label>Adresse</Form.Label>
                <Form.Control
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Ville, quartier, rue..."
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

export default SupplierFormModal;
