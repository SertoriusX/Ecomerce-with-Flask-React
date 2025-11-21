import React from 'react';
import UseEffectHook from '../../hook/UseEffectHook';
import BaseUrl from '../../api/BaseUrl';

export default function CreateProduct({ productForm, handleChange, onSendProduct, msg, error }) {
  // Fetch category and gender options
const [category] = UseEffectHook(`${BaseUrl}/category`);
const [gender] = UseEffectHook(`${BaseUrl}/gender`);
const [size] = UseEffectHook(`${BaseUrl}/size`);
const [color] = UseEffectHook(`${BaseUrl}/color`);
  return (
    <form onSubmit={onSendProduct}>
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={productForm.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Image:</label>
        <input
          type="file"
          name="img"
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Price:</label>
        <input
          type="number"
          name="price"
          value={productForm.price}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Stock:</label>
        <input
          type="number"
          name="stock"
          value={productForm.stock}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Gender:</label>
        <select
          name="gender_id"
          value={productForm.gender_id}
          onChange={handleChange}
        >
          <option value="">Select gender</option>
          {gender.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Category:</label>
        <select
          name="category_id"
          value={productForm.category_id}
          onChange={handleChange}
        >
          <option value="">Select category</option>
          {category?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>





 <div>
        <label>Size:</label>
        <select
          name="size_id"
          value={productForm.size_id}
          onChange={handleChange}
        >
          <option value="">Select size</option>
          {size.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>





 <div>
        <label>Color:</label>
        <select
          name="color_id"
          value={productForm.color_id}
          onChange={handleChange}
        >
          <option value="">Select color</option>
          {color.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>








      <div>
        <label>Active:</label>
        <input
          type="checkbox"
          name="is_active"
          checked={productForm.is_active}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Description:</label>
        <textarea
          name="description"
          value={productForm.description}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Stars:</label>
        <input
          type="number"
          name="stars"
          value={productForm.stars}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Submit</button>

      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
