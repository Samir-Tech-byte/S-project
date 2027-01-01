import { useNavigate } from "react-router-dom";
import Button from "./Button";
function Navbar() {
  const navigate = useNavigate();


  return (
    <>


      <div className="nav">
        <section><img src="/logo.png" alt="navlogo" className="navlogo" /></section>

        <div className="nav-links">
          <ul className="navlist">
            <li className="nav-item">
              <a className="nav-link" onClick={() => navigate("/home")}>Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" onClick={() => navigate("/service")}>Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" onClick={() => navigate("/about")}>About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" onClick={() => navigate("/projects")} >Portfolio</a>
            </li>
          </ul>
        </div>
        <Button
          name="Get quote" />
      </div>
    </>
  )
}

export default Navbar;