import { useEffect, useState } from "react";
import API from "../api/api";
import AddRow from "../components/AddRow";

function CreatePO() {
  const [vendors, setVendors] = useState([]);
  const [products, setProducts] = useState([]);
  const [rows, setRows] = useState([{ product_id: "", quantity: 1 }]);
  const [vendorId, setVendorId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const v = await API.get("/vendors/");
      const p = await API.get("/products/");
      setVendors(v.data);
      setProducts(p.data);

      if (v.data.length > 0) {
        setVendorId(v.data[0].id); // default select
      }
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  const addRow = () => {
    setRows([...rows, { product_id: "", quantity: 1 }]);
  };

  const removeRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  const validate = () => {
    for (let row of rows) {
      if (!row.product_id || row.quantity <= 0) {
        alert("Please fill all product fields correctly");
        return false;
      }
    }
    if (!vendorId) {
      alert("Select vendor");
      return false;
    }
    return true;
  };

  const submitPO = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      await API.post("/po/", {
        reference_no: "PO-" + Date.now(),
        vendor_id: vendorId,
        items: rows,
      });

      alert("✅ PO Created Successfully");

      // reset form
      setRows([{ product_id: "", quantity: 1 }]);
    } catch (error) {
      console.error(error);
      alert("❌ Failed to create PO");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Create Purchase Order</h2>

      {/* Vendor Dropdown */}
      <select
        className="form-select mb-3"
        value={vendorId}
        onChange={(e) => setVendorId(e.target.value)}
      >
        {vendors.map((v) => (
          <option key={v.id} value={v.id}>
            {v.name}
          </option>
        ))}
      </select>

      {/* Dynamic Rows */}
      {rows.map((row, index) => (
        <AddRow
          key={index}
          index={index}
          row={row}
          products={products}
          handleChange={handleChange}
          removeRow={removeRow}
        />
      ))}

      {/* Buttons */}
      <button className="btn btn-secondary me-2" onClick={addRow}>
        Add Row
      </button>

      <button className="btn btn-success" onClick={submitPO} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}

export default CreatePO;
