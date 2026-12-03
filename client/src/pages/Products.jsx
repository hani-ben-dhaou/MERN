import { useCallback, useEffect, useMemo, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Spinner from "react-bootstrap/Spinner";
import { useDispatch, useSelector } from "react-redux";
import ConfirmModal from "../components/ConfirmModal";
import ProductCard from "../components/ProductCard";
import ProductFormModal from "../components/ProductFormModal";
import { getcategories } from "../redux/categorySlice";
import { deleteproduct, getproducts } from "../redux/productSlice";
import { getsuppliers } from "../redux/supplierSlice";
import { formatPrice } from "../utils/format";

function Products() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.productlist);
  const status = useSelector((state) => state.product.status);
  const loadError = useSelector((state) => state.product.error);
  const categories = useSelector((state) => state.category.categorylist);
  const suppliers = useSelector((state) => state.supplier.supplierlist);

  const [filters, setFilters] = useState({ search: "", category: "", supplier: "", sort: "recent" });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [pageError, setPageError] = useState("");

  const loadProducts = useCallback(() => {
    const params = {};
    if (filters.search.trim()) params.search = filters.search.trim();
    if (filters.category) params.category = filters.category;
    if (filters.supplier) params.supplier = filters.supplier;
    if (filters.sort) params.sort = filters.sort;
    dispatch(getproducts(params));
  }, [dispatch, filters]);

  useEffect(() => {
    dispatch(getcategories());
    dispatch(getsuppliers());
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(loadProducts, 300);
    return () => clearTimeout(timer);
  }, [loadProducts]);

  const stats = useMemo(() => {
    const value = products.reduce(
      (total, product) => total + Number(product.price) * Number(product.quantity || 0),
      0
    );
    return {
      count: products.length,
      value,
      outOfStock: products.filter((product) => Number(product.quantity) <= 0).length,
      lowStock: products.filter(
        (product) => Number(product.quantity) > 0 && Number(product.quantity) < 5
      ).length,
    };
  }, [products]);

  const hasFilters = Boolean(filters.search || filters.category || filters.supplier);
  const isLoading = status === "idle" || status === "pending";

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const handleSaved = () => {
    closeForm();
    loadProducts();
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await dispatch(deleteproduct(pendingDelete._id)).unwrap();
      setPendingDelete(null);
      loadProducts();
    } catch (err) {
      setPageError(typeof err === "string" ? err : "Impossible de supprimer ce produit.");
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const resetFilters = () => {
    setFilters({ search: "", category: "", supplier: "", sort: "recent" });
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Produits</h1>
          <p className="page-subtitle">Gérez le catalogue de votre magasin.</p>
        </div>
        <Button className="btn-brand" onClick={openCreate}>
          + Nouveau produit
        </Button>
      </div>

      <Row className="g-3 mb-4">
        <Col xs={6} lg={3}>
          <div className="stat-card">
            <span className="stat-label">Produits affichés</span>
            <span className="stat-value">{stats.count}</span>
          </div>
        </Col>
        <Col xs={6} lg={3}>
          <div className="stat-card">
            <span className="stat-label">Valeur du stock</span>
            <span className="stat-value">{formatPrice(stats.value)}</span>
          </div>
        </Col>
        <Col xs={6} lg={3}>
          <div className="stat-card">
            <span className="stat-label">Stock faible</span>
            <span className="stat-value">{stats.lowStock}</span>
          </div>
        </Col>
        <Col xs={6} lg={3}>
          <div className="stat-card">
            <span className="stat-label">Ruptures</span>
            <span className="stat-value">{stats.outOfStock}</span>
          </div>
        </Col>
      </Row>

      <Row className="g-2 mb-4">
        <Col lg={4}>
          <Form.Control
            type="search"
            placeholder="Rechercher un produit par nom..."
            value={filters.search}
            onChange={(event) => setFilters({ ...filters, search: event.target.value })}
          />
        </Col>
        <Col sm={6} lg={3}>
          <Form.Select
            value={filters.category}
            onChange={(event) => setFilters({ ...filters, category: event.target.value })}
          >
            <option value="">Toutes les catégories</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col sm={6} lg={3}>
          <Form.Select
            value={filters.supplier}
            onChange={(event) => setFilters({ ...filters, supplier: event.target.value })}
          >
            <option value="">Tous les fournisseurs</option>
            {suppliers.map((supplier) => (
              <option key={supplier._id} value={supplier._id}>
                {supplier.name}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col sm={6} lg={2}>
          <Form.Select
            value={filters.sort}
            onChange={(event) => setFilters({ ...filters, sort: event.target.value })}
          >
            <option value="recent">Plus récents</option>
            <option value="name_asc">Nom (A-Z)</option>
            <option value="price_asc">Prix croissant</option>
            <option value="price_desc">Prix décroissant</option>
            <option value="quantity_asc">Quantité croissante</option>
          </Form.Select>
        </Col>
      </Row>

      {hasFilters && (
        <div className="mb-3">
          <Button variant="link" className="p-0 text-muted" onClick={resetFilters}>
            Réinitialiser les filtres
          </Button>
        </div>
      )}

      {pageError && (
        <Alert variant="danger" dismissible onClose={() => setPageError("")}>
          {pageError}
        </Alert>
      )}

      {loadError && products.length === 0 ? (
        <Alert variant="danger">Impossible de charger les produits : {loadError}</Alert>
      ) : isLoading && products.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <Spinner animation="border" size="sm" className="me-2" />
          Chargement des produits...
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <h2 className="h5 mb-2">Aucun produit trouvé</h2>
          <p className="text-muted mb-4">
            {hasFilters
              ? "Aucun produit ne correspond à vos filtres."
              : "Commencez par ajouter votre premier produit au catalogue."}
          </p>
          {hasFilters ? (
            <Button variant="outline-secondary" onClick={resetFilters}>
              Réinitialiser les filtres
            </Button>
          ) : (
            <Button className="btn-brand" onClick={openCreate}>
              Ajouter un produit
            </Button>
          )}
        </div>
      ) : (
        <Row className="g-4">
          {products.map((product) => (
            <Col key={product._id} xs={12} sm={6} lg={4} xl={3}>
              <ProductCard product={product} onEdit={openEdit} onDelete={setPendingDelete} />
            </Col>
          ))}
        </Row>
      )}

      {showForm && (
        <ProductFormModal
          onHide={closeForm}
          product={editing}
          categories={categories}
          suppliers={suppliers}
          onSaved={handleSaved}
        />
      )}

      <ConfirmModal
        show={Boolean(pendingDelete)}
        title="Supprimer le produit"
        body={`Voulez-vous vraiment supprimer « ${pendingDelete?.name || ""} » ? Cette action est définitive.`}
        onHide={() => setPendingDelete(null)}
        onConfirm={handleDelete}
        busy={deleting}
      />
    </>
  );
}

export default Products;
