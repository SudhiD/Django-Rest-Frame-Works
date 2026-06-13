import { useState } from "react";
import { Link } from "react-router-dom";
// import { userLogout } from "./sevices/apicall";
import { useNavigate } from "react-router-dom";

function Navbar({ fun, isLogin }) {
  const [word, setword] = useState('')
  const navigate = useNavigate()
  async function logout(){
    // let res = await userLogout()
    // console.log(res)
    // if(res.status==200){
      localStorage.removeItem("Token")
      localStorage.removeItem("RefreshToken");
      fun()
      console.log(localStorage.getItem("Token"))
      navigate('/login')
  }

  function searchPage(){
    navigate(`/search?word=${word}`)
  }  
    return(
<nav className="navbar navbar-expand-lg navbar-light sticky-top py-3">
  <div className="container px-4">

    {/* Logo - Left */}
    <Link className="navbar-brand fw-extrabold fs-3 d-flex align-items-center gap-2" to="/">
      <span>Cook</span>Book
    </Link>

    <button
      className="navbar-toggler border-0"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">

      {/* Center Navigation */}
      <ul className="navbar-nav mx-auto gap-1">
        {isLogin &&
        <>
        <li className="nav-item">
          <Link to="/" className="nav-link">
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/add-recipe" className="nav-link">
            Add Recipe
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/add-review" className="nav-link">
            Add Review
          </Link>
        </li>
        </>
        }
        {!isLogin &&
        <>
        <li className="nav-item">
          <Link to="/login" className="nav-link">
            Login
          </Link>
        </li>

        <li className="nav-item">
          <Link to="/register" className="nav-link">
            Register
          </Link>
        </li>        
        </>
        }
      </ul>

      {/* Right Side */}
      <div className="d-flex align-items-center gap-3">

        <div className="d-flex">
          <input
            className="form-control"
            type="search"
            placeholder="Search recipes..."
            onChange={(e) => setword(e.target.value)}
            style={{ minWidth: "200px" }}
          />
          <button className="btn btn-light ms-2" onClick={searchPage}>
            Search
          </button>
        </div>

        {isLogin && (
          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        )}

      </div>

    </div>

  </div>
</nav>
    )
}
export default Navbar