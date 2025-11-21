import React from 'react';
import { useNavigate } from 'react-router-dom';
import CustomerDeleteHook from '../../hook/CustomerDeleteHook';
import BaseUrl from '../../api/BaseUrl';

export default function ProductTable({ product: products, onProductDeleted,setProduct}) {
  const navigate = useNavigate();
  const { onDelete, error, loading, successMsg } = CustomerDeleteHook(BaseUrl,setProduct);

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
    <div>
      {loading && <p style={{ color: 'orange' }}>Deleting product...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {successMsg && <p style={{ color: 'green' }}>{successMsg}</p>}

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Gender</th>
            <th>Actions</th> {/* Add actions header */}
          </tr>
        </thead>

        <tbody>
          {products && products.length > 0 ? (
            products.map((p, index) => (
              <tr key={p.id || index}>
                <td>{index + 1}</td>
                <td>{p?.name ?? "—"}</td>
                <td>{p?.price ?? "—"}</td>
                <td>{p?.category_name ?? "No category"}</td>
                <td>{p?.gender_name ?? "No gender"}</td>
                <td>
                  <button
                    onClick={() => navigate(`/editProduct/${p.id}`)}
                    disabled={loading}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    style={{ marginLeft: 8, backgroundColor: 'red', color: 'white' }}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
