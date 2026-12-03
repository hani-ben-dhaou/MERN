import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { logout } from "../redux/authSlice";

function Navbarr() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Navbar expand="lg" className="app-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to={user ? "/" : "/login"} className="brand">
          <span className="brand-mark">G</span>
          <span>GestiMag</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          {user ? (
            <>
              <Nav className="me-auto">
                <Nav.Link as={NavLink} to="/" end>
                  Produits
                </Nav.Link>
                <Nav.Link as={NavLink} to="/categories">
                  Catégories
                </Nav.Link>
                <Nav.Link as={NavLink} to="/fournisseurs">
                  Fournisseurs
                </Nav.Link>
              </Nav>

              <NavDropdown
                align="end"
                id="user-menu"
                title={<span className="user-chip">{user.name}</span>}
              >
                <NavDropdown.ItemText className="small text-muted">
                  {user.email}
                </NavDropdown.ItemText>
                <NavDropdown.ItemText className="small">
                  <span className="role-badge">{user.isAdmin ? "Administrateur" : "Vendeur"}</span>
                </NavDropdown.ItemText>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Déconnexion</NavDropdown.Item>
              </NavDropdown>
            </>
          ) : (
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/login">
                Connexion
              </Nav.Link>
              <Nav.Link as={NavLink} to="/register">
                Créer un compte
              </Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarr;
