import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import Table from "react-bootstrap/Table";
import { useDispatch, useSelector } from "react-redux";
import CategoryFormModal from "../components/CategoryFormModal";
import ConfirmModal from "../components/ConfirmModal";
import { deletecategory, getcategories } from "../redux/categorySlice";

function Categories() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.categorylist);
  const status = useSelector((state) => state.category.status);
  const loadError = useSelector((state) => state.category.error);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [pageError, setPageError] = useState("");

  const isLoading = status === "idle" || status === "pending";

  useEffect(() => {
    dispatch(getcategories());
  }, [dispatch]);

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (category) => {
    setEditing(category);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const handleSaved = () => {
    closeForm();
    dispatch(getcategories());
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await dispatch(deletecategory(pendingDelete._id)).unwrap();
      setPendingDelete(null);
      dispatch(getcategories());
    } catch (err) {
      setPageError(typeof err === "string" ? err : "Impossible de supprimer cette catégorie.");
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Catégories</h1>
          <p className="page-subtitle">Organisez vos produits par famille.</p>
        </div>
        <Button className="btn-brand" onClick={openCreate}>
          + Nouvelle catégorie
        </Button>
      </div>

      {pageError && (
        <Alert variant="danger" dismissible onClose={() => setPageError("")}>
          {pageError}
        </Alert>
      )}

      {loadError && categories.length === 0 ? (
        <Alert variant="danger">Impossible de charger les catégories : {loadError}</Alert>
      ) : (
        <Card className="table-card">
          {isLoading && categories.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <Spinner animation="border" size="sm" className="me-2" />
            Chargement des catégories...
          </div>
        ) : categories.length === 0 ? (
          <div className="empty-state border-0">
            <h2 className="h5 mb-2">Aucune catégorie</h2>
            <p className="text-muted mb-4">
              Créez une catégorie pour classer vos produits (Boissons, Épicerie...).
            </p>
            <Button className="btn-brand" onClick={openCreate}>
              Ajouter une catégorie
            </Button>
          </div>
        ) : (
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>
                <th className="text-center">Produits</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id}>
                  <td className="fw-semibold">{category.name}</td>
                  <td className="text-muted">{category.description || "—"}</td>
                  <td className="text-center">
                    <span className="count-badge">{category.productCount ?? 0}</span>
                  </td>
                  <td className="text-end">
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      className="me-2"
                      onClick={() => openEdit(category)}
                    >
                      Modifier
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => setPendingDelete(category)}
                    >
                      Supprimer
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          )}
        </Card>
      )}

      {showForm && (
        <CategoryFormModal onHide={closeForm} category={editing} onSaved={handleSaved} />
      )}

      <ConfirmModal
        show={Boolean(pendingDelete)}
        title="Supprimer la catégorie"
        body={`Voulez-vous vraiment supprimer « ${pendingDelete?.name || ""} » ?`}
        onHide={() => setPendingDelete(null)}
        onConfirm={handleDelete}
        busy={deleting}
      />
    </>
  );
}

export default Categories;
