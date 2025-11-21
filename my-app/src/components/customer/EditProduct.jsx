import React from 'react';
import useCustomerEditProduct from '../../hook/useCustomerEditProduct';
import BaseUrl from '../../api/BaseUrl';
import UseEffectHook from '../../hook/UseEffectHook';

export default function EditProduct() {
  const {
    productForm,
    setProductForm,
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
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <h1>Edit Product</h1>

      <form onSubmit={onSendProduct} encType="multipart/form-data">
        {/* Name */}
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            value={productForm.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Price */}
        <div>
          <label>Price:</label><br />
          <input
            type="number"
            name="price"
            value={productForm.price}
            onChange={handleChange}
            step="0.01"
            min="0"
            required
          />
        </div>

        {/* Stock */}
        <div>
          <label>Stock:</label><br />
          <input
            type="number"
            name="stock"
            value={productForm.stock}
            onChange={handleChange}
            min="0"
          />
        </div>

        {/* Category Select */}
        <div>
          <label>Category:</label><br />
          <select
            name="category_id"
            value={productForm.category_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {category?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Gender Select */}
        <div>
          <label>Gender:</label><br />
          <select
            name="gender_id"
            value={productForm.gender_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            {gender?.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        {/* Size Select */}
        <div>
          <label>Size:</label><br />
          <select
            name="size_id"
            value={productForm.size_id}
            onChange={handleChange}
          >
            <option value="">Select Size</option>
            {size?.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Color Select */}
        <div>
          <label>Color:</label><br />
          <select
            name="color_id"
            value={productForm.color_id}
            onChange={handleChange}
          >
            <option value="">Select Color</option>
            {color?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label>Description:</label><br />
          <textarea
            name="description"
            value={productForm.description}
            onChange={handleChange}
            rows={4}
          />
        </div>

        {/* Stars */}
        <div>
          <label>Stars (0-5):</label><br />
          <input
            type="number"
            name="stars"
            value={productForm.stars}
            onChange={handleChange}
            min="0"
            max="5"
          />
        </div>

        {/* Active Checkbox */}
        <div>
          <label>Active:</label>
     <input
  type="checkbox"
  name="is_active"
  checked={productForm.is_active}
  onChange={handleChange}  // no need for the complicated manual event creation
/>
        </div>

        {/* Image Upload */}
        <div>
          <label>Image:</label><br />
          <input type="file" name="img" onChange={handleChange} />
          {productForm.img && typeof productForm.img === 'string' && (
            <div>
              <img
                src={`${BaseUrl}/uploads/${productForm.img}`}
                alt="Product"
                style={{ width: 100, marginTop: 10 }}
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      {/* Messages */}
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
