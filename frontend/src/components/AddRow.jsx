import React from "react";

function AddRow({ index, row, products, handleChange, removeRow }) {
  return (
    <div className="row mb-2 align-items-center">
      {/* Product Dropdown */}
      <div className="col-md-5">
        <select
          className="form-select"
          value={row.product_id}
          onChange={(e) => handleChange(index, "product_id", e.target.value)}
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (₹{p.unit_price})
            </option>
          ))}
        </select>
      </div>

      {/* Quantity */}
      <div className="col-md-3">
        <input
          type="number"
          min="1"
          className="form-control"
          value={row.quantity}
          onChange={(e) => handleChange(index, "quantity", e.target.value)}
        />
      </div>

      {/* Remove Button */}
      <div className="col-md-2">
        <button
          className="btn btn-danger w-100"
          onClick={() => removeRow(index)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default AddRow;
