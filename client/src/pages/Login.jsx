import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearAuthError, login } from "../redux/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, status, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ email: "", password: "" });
  const from = location.state?.from || "/";

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="auth-wrapper">
      <Card className="auth-card">
        <Card.Body className="p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="auth-logo">G</div>
            <h1 className="h4 mt-3 mb-1">Bon retour !</h1>
            <p className="text-muted mb-0">Connectez-vous pour gérer votre magasin.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="login-email">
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

            <Form.Group className="mb-4" controlId="login-password">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control
                type="password"
                autoComplete="current-password"
                placeholder="Votre mot de passe"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                required
              />
            </Form.Group>

            <Button type="submit" className="btn-brand w-100" disabled={status === "pending"}>
              {status === "pending" ? "Connexion..." : "Se connecter"}
            </Button>
          </Form>

          <p className="text-center text-muted mt-4 mb-0">
            Pas encore de compte ? <Link to="/register">Créer un compte</Link>
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Login;
