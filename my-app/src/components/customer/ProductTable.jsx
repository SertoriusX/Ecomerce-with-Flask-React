import React from 'react';
import { useNavigate } from 'react-router-dom';
import CustomerDeleteHook from '../../hook/CustomerDeleteHook';
import BaseUrl from '../../api/BaseUrl';

export default function ProductTable({ product: products, onProductDeleted, setProduct }) {
  const navigate = useNavigate();
  const { onDelete, error, loading, successMsg } = CustomerDeleteHook(BaseUrl, setProduct);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await onDelete(id);
        if (onProductDeleted) onProductDeleted(id);
      } catch (err) {
      }
    }
  };

  return (
    <div className="container my-4">
      {loading && <div className="alert alert-warning">Deleting product...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price (€)</th>
              <th>Category</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products && products.length > 0 ? (
              products.map((p, index) => (
                <tr key={p.id || index}>
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={`${BaseUrl}/uploads/${p?.img ?? "default.jpg"}`}
                      alt={p?.name}
                      style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "5px" }}
                    />
                  </td>
                  <td>{p?.name ?? "—"}</td>
                  <td>{p?.price ?? "—"}</td>
                  <td>{p?.category_name ?? "No category"}</td>
                  <td>{p?.gender_name ?? "No gender"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => navigate(`/editProduct/${p.id}`)}
                      disabled={loading}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(p.id)}
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-3">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}