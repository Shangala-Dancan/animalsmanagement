import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md bg-info">
        <div className="container-fluid fw-bold">
            <Link to="/" className="navbar-brand fs-2">Cow Management</Link>

            <button className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbarcollapse"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarcollapse">
                <div className="navbar-nav">
                    <Link className="nav-link active" to="/">Dashboard</Link>
                    <Link className="nav-link">Add Cow</Link>
                    <Link className="nav-link" to="login">Login</Link>
                    <Link className="nav-link">Cow List</Link>
                    <Link className="nav-link" to="register">Register</Link>
                </div>
            </div>
        </div>
    </nav>
  );
}

export default Navbar;
