import React from 'react';
import useCustomerEditProduct from '../../hook/useCustomerEditProduct';
import BaseUrl from '../../api/BaseUrl';
import UseEffectHook from '../../hook/UseEffectHook';

export default function EditProduct() {
  const {
    productForm,
    handleChange,
    onSendProduct,
    msg,
    error,
    loading,
  } = useCustomerEditProduct(BaseUrl);

  const [category] = UseEffectHook(`${BaseUrl}/category`);
  const [gender] = UseEffectHook(`${BaseUrl}/gender`);
  const [size] = UseEffectHook(`${BaseUrl}/size`);
  const [color] = UseEffectHook(`${BaseUrl}/color`);

  return (
    <div className="container my-5">
      <h2 className="mb-4">Edit Product</h2>
      <form onSubmit={onSendProduct} className="row g-3" encType="multipart/form-data">
        
        {/* Name */}
        <div className="col-md-6">
          <label className="form-label">Name:</label>
          <input
            type="text"
            name="name"
            value={productForm.name}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Image */}
        <div className="col-md-6">
          <label className="form-label">Image:</label>
          <input
            type="file"
            name="img"
            onChange={handleChange}
            className="form-control"
          />
          {productForm.img && typeof productForm.img === 'string' && (
            <div className="mt-2">
              <img
                src={`${BaseUrl}/uploads/${productForm.img}`}
                alt="Product"
                style={{ width: 120, borderRadius: 5 }}
              />
            </div>
          )}
        </div>

        {/* Price */}
        <div className="col-md-3">
          <label className="form-label">Price (€):</label>
          <input
            type="number"
            name="price"
            value={productForm.price}
            onChange={handleChange}
            className="form-control"
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        {/* Stock */}
        <div className="col-md-3">
          <label className="form-label">Stock:</label>
          <input
            type="number"
            name="stock"
            value={productForm.stock}
            onChange={handleChange}
            className="form-control"
            placeholder="Stock quantity"
            min="0"
          />
        </div>

        {/* Gender */}
        <div className="col-md-3">
          <label className="form-label">Gender:</label>
          <select
            name="gender_id"
            value={productForm.gender_id}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select gender</option>
            {gender.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className="col-md-3">
          <label className="form-label">Category:</label>
          <select
            name="category_id"
            value={productForm.category_id}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select category</option>
            {category.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Size */}
        <div className="col-md-3">
          <label className="form-label">Size:</label>
          <select
            name="size_id"
            value={productForm.size_id}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select size</option>
            {size.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Color */}
        <div className="col-md-3">
          <label className="form-label">Color:</label>
          <select
            name="color_id"
            value={productForm.color_id}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select color</option>
            {color.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Active */}
        <div className="col-md-3 d-flex align-items-center">
          <div className="form-check mt-4">
            <input
              type="checkbox"
              name="is_active"
              checked={productForm.is_active}
              onChange={handleChange}
              className="form-check-input"
              id="isActiveCheck"
            />
            <label className="form-check-label" htmlFor="isActiveCheck">
              Active
            </label>
          </div>
        </div>

        {/* Description */}
        <div className="col-12">
          <label className="form-label">Description:</label>
          <textarea
            name="description"
            value={productForm.description}
            onChange={handleChange}
            className="form-control"
            rows="4"
            placeholder="Enter product description"
          />
        </div>

        {/* Stars */}
        <div className="col-md-3">
          <label className="form-label">Stars:</label>
          <input
            type="number"
            name="stars"
            value={productForm.stars}
            onChange={handleChange}
            className="form-control"
            placeholder="0-5"
            min="0"
            max="5"
          />
        </div>

        {/* Submit */}
        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        {/* Messages */}
        {msg && <div className="col-12"><p className="text-success mt-2">{msg}</p></div>}
        {error && <div className="col-12"><p className="text-danger mt-2">{error}</p></div>}
      </form>
    </div>
  );
}