import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../redux/cart/cartSlice';
import { getStoredUser, subscribeAuthChange } from '../../services/authService';

const Header = () => {
  const cartCount = useSelector(selectCartCount);
  const [user, setUser] = useState(() => getStoredUser());

  useEffect(() => {
    return subscribeAuthChange(() => setUser(getStoredUser()));
  }, []);

  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-semibold text-white text-decoration-none" to="/">
          BookMovieTicket
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
                to="/"
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
                to="/about"
              >
                About
              </NavLink>
            </li>
            {user ? (
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                  to="/my-orders"
                >
                  My orders
                </NavLink>
              </li>
            ) : null}
          </ul>
          <NavLink
            className="btn btn-outline-light position-relative ms-lg-3"
            to="/cart"
            title="view-cart"
          >
            <span aria-hidden="true">🛒</span>
            <span className="visually-hidden">Cart</span>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartCount}
            </span>
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;
