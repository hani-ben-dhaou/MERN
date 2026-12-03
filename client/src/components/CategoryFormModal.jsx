import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { useDispatch } from "react-redux";
import { addcategory, editcategory } from "../redux/categorySlice";

const EMPTY_FORM = { name: "", description: "" };

const buildForm = (category) =>
  category
    ? { name: category.name ?? "", description: category.description ?? "" }
    : { ...EMPTY_FORM };

function CategoryFormModal({ onHide, category, onSaved }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(() => buildForm(category));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Le nom de la catégorie est obligatoire.");
      return;
    }

    const payload = { name: form.name.trim(), description: form.description.trim() };

    try {
      setSaving(true);
      if (category) {
        await dispatch(editcategory({ id: category._id, edited: payload })).unwrap();
      } else {
        await dispatch(addcategory(payload)).unwrap();
      }
      onSaved();
    } catch (err) {
      setError(typeof err === "string" ? err : "Impossible d'enregistrer la catégorie.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show onHide={onHide} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{category ? "Modifier la catégorie" : "Nouvelle catégorie"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form.Group className="mb-3" controlId="category-name">
            <Form.Label>Nom *</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ex : Boissons"
              autoFocus
            />
          </Form.Group>

          <Form.Group controlId="category-description">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="À quoi correspond cette catégorie ?"
            />
          </Form.Group>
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

export default CategoryFormModal;
