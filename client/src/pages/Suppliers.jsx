import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import Table from "react-bootstrap/Table";
import { useDispatch, useSelector } from "react-redux";
import ConfirmModal from "../components/ConfirmModal";
import SupplierFormModal from "../components/SupplierFormModal";
import { deletesupplier, getsuppliers } from "../redux/supplierSlice";

function Suppliers() {
  const dispatch = useDispatch();
  const suppliers = useSelector((state) => state.supplier.supplierlist);
  const status = useSelector((state) => state.supplier.status);
  const loadError = useSelector((state) => state.supplier.error);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [pageError, setPageError] = useState("");

  const isLoading = status === "idle" || status === "pending";

  useEffect(() => {
    dispatch(getsuppliers());
  }, [dispatch]);

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (supplier) => {
    setEditing(supplier);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const handleSaved = () => {
    closeForm();
    dispatch(getsuppliers());
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await dispatch(deletesupplier(pendingDelete._id)).unwrap();
      setPendingDelete(null);
      dispatch(getsuppliers());
    } catch (err) {
      setPageError(typeof err === "string" ? err : "Impossible de supprimer ce fournisseur.");
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Fournisseurs</h1>
          <p className="page-subtitle">Gardez les coordonnées de vos partenaires.</p>
        </div>
        <Button className="btn-brand" onClick={openCreate}>
          + Nouveau fournisseur
        </Button>
      </div>

      {pageError && (
        <Alert variant="danger" dismissible onClose={() => setPageError("")}>
          {pageError}
        </Alert>
      )}

      {loadError && suppliers.length === 0 ? (
        <Alert variant="danger">Impossible de charger les fournisseurs : {loadError}</Alert>
      ) : (
        <Card className="table-card">
          {isLoading && suppliers.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <Spinner animation="border" size="sm" className="me-2" />
            Chargement des fournisseurs...
          </div>
        ) : suppliers.length === 0 ? (
          <div className="empty-state border-0">
            <h2 className="h5 mb-2">Aucun fournisseur</h2>
            <p className="text-muted mb-4">
              Ajoutez les entreprises qui vous livrent pour suivre vos approvisionnements.
            </p>
            <Button className="btn-brand" onClick={openCreate}>
              Ajouter un fournisseur
            </Button>
          </div>
        ) : (
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Adresse</th>
                <th className="text-center">Produits</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier._id}>
                  <td className="fw-semibold">{supplier.name}</td>
                  <td className="text-muted">{supplier.email || "—"}</td>
                  <td className="text-muted">{supplier.phone || "—"}</td>
                  <td className="text-muted">{supplier.address || "—"}</td>
                  <td className="text-center">
                    <span className="count-badge">{supplier.productCount ?? 0}</span>
                  </td>
                  <td className="text-end">
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      className="me-2"
                      onClick={() => openEdit(supplier)}
                    >
                      Modifier
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => setPendingDelete(supplier)}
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
        <SupplierFormModal onHide={closeForm} supplier={editing} onSaved={handleSaved} />
      )}

      <ConfirmModal
        show={Boolean(pendingDelete)}
        title="Supprimer le fournisseur"
        body={`Voulez-vous vraiment supprimer « ${pendingDelete?.name || ""} » ?`}
        onHide={() => setPendingDelete(null)}
        onConfirm={handleDelete}
        busy={deleting}
      />
    </>
  );
}

export default Suppliers;
