import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark p-3">
      <Link to="/" className="navbar-brand">
        PO System
      </Link>
      <div>
        <Link to="/" className="btn btn-light me-2">
          Dashboard
        </Link>
        <Link to="/create" className="btn btn-success">
          Create PO
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
