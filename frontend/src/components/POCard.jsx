import React from "react";

function POCard({ po }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h5 className="card-title">Ref: {po.reference_no}</h5>

        <p className="card-text">
          <strong>Vendor ID:</strong> {po.vendor_id}
        </p>

        <p className="card-text">
          <strong>Total:</strong> ₹{po.total_amount}
        </p>

        <span
          className={`badge ${
            po.status === "CREATED"
              ? "bg-warning"
              : po.status === "APPROVED"
                ? "bg-success"
                : "bg-secondary"
          }`}
        >
          {po.status}
        </span>
      </div>
    </div>
  );
}

export default POCard;
