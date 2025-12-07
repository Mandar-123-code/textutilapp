import PropTypes from "prop-types";
import { useState } from "react";

export default function Navbar(props) {
  const [searchInput, setSearchInput] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    props.onSearch(searchInput);
  };

  const navbarStyle = {
    backgroundColor:"#cacaccff",
    color: props.mode === "dark" ? "white" : "black",
    transition: "0.3s ease",
  };

  return (
    <nav className="navbar navbar-expand-lg" style={navbarStyle}>
      <div className="container-fluid">

        <a className="navbar-brand" href="/" style={{ color: "blue",fontWeight:"bold" }}>
          {props.title}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
          <form className="d-flex" role="search" onSubmit={handleSearchSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search text to highlight..."
              aria-label="Search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{
                backgroundColor:"white",
                color: navbarStyle.color,
                border:"1px solid #ced4da",
              }}
            />
            <button className="btn btn-primary" type="submit">
              Search
            </button>
          </form>
        </div>

      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  onSearch: PropTypes.func.isRequired,
  mode: PropTypes.string.isRequired,
};

Navbar.defaultProps = {
  title: "Set title here",
  mode: "light",
};
