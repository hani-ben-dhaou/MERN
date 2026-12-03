import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthError, register } from "../redux/authSlice";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLocalError("");

    if (form.password.length < 6) {
      setLocalError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (form.password !== form.confirm) {
      setLocalError("Les deux mots de passe ne correspondent pas.");
      return;
    }

    dispatch(register({ name: form.name, email: form.email, password: form.password }));
  };

  return (
    <div className="auth-wrapper">
      <Card className="auth-card">
        <Card.Body className="p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="auth-logo">G</div>
            <h1 className="h4 mt-3 mb-1">Créer un compte</h1>
            <p className="text-muted mb-0">Rejoignez GestiMag en quelques secondes.</p>
          </div>

          {(localError || error) && <Alert variant="danger">{localError || error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="register-name">
              <Form.Label>Nom complet</Form.Label>
              <Form.Control
                autoComplete="name"
                placeholder="Votre nom"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="register-email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                autoComplete="email"
                placeholder="vous@exemple.com"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="register-password">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control
                type="password"
                autoComplete="new-password"
                placeholder="6 caractères minimum"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="register-confirm">
              <Form.Label>Confirmer le mot de passe</Form.Label>
              <Form.Control
                type="password"
                autoComplete="new-password"
                placeholder="Répétez le mot de passe"
                value={form.confirm}
                onChange={(event) => setForm({ ...form, confirm: event.target.value })}
                required
              />
            </Form.Group>

            <Button type="submit" className="btn-brand w-100" disabled={status === "pending"}>
              {status === "pending" ? "Création..." : "Créer mon compte"}
            </Button>
          </Form>

          <p className="text-center text-muted mt-4 mb-0">
            Déjà inscrit ? <Link to="/login">Se connecter</Link>
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Register;
