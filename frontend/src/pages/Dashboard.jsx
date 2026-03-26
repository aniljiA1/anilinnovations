import { useEffect, useState } from "react";
import API from "../api/api";
import POCard from "../components/POCard";

function Dashboard() {
  const [pos, setPos] = useState([]);

  useEffect(() => {
    fetchPOs();
  }, []);

  const fetchPOs = async () => {
    try {
      const res = await API.get("/po/");
      setPos(res.data);
    } catch (error) {
      console.error("Error fetching POs", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Purchase Orders</h2>

      {pos.length === 0 ? (
        <p>No Purchase Orders Found</p>
      ) : (
        pos.map((po) => <POCard key={po.id} po={po} />)
      )}
    </div>
  );
}

export default Dashboard;
