import "bootstrap/dist/css/bootstrap.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <div className="fixed-bottom bg-light">
      <footer className="container-fluid d-flex flex-wrap justify-content-between align-items-center py-3 border-top">
        <div className="col-md-4 d-flex align-items-center">
          <a
            href="/"
            className="mb-3 me-2 mb-md-0 text-muted text-decoration-none lh-1"
          >
            <svg className="bi" width="30" height="24">
              <use href="#bootstrap" />
            </svg>
          </a>
          <span className="mb-3 mb-md-0 text-muted">&copy; 2025 RRSYSTEMS</span>
        </div>

        <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
          <li className="ms-3">
            <a className="text-muted" href="#">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
          </li>
          <li className="ms-3">
            <a className="text-muted" href="#">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </li>
          <li className="ms-3">
            <a className="text-muted" href="#">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </li>
        </ul>
      </footer>
    </div>
  );
};

export default Footer;
