import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="empty-state mt-5">
      <h1 className="display-4 fw-bold mb-2">404</h1>
      <h2 className="h5 mb-2">Page introuvable</h2>
      <p className="text-muted mb-4">La page que vous cherchez n'existe pas.</p>
      <Button as={Link} to="/" className="btn-brand">
        Retour à l'accueil
      </Button>
    </div>
  );
}

export default NotFound;
