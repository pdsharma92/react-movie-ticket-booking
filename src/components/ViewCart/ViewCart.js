import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearCart,
  removeItem,
  selectCartItems,
} from '../../redux/cart/cartSlice';
import {
  getStoredUser,
  loginUser,
  registerUser,
  clearAuthSession,
} from '../../services/authService';
import { createTransaction } from '../../services/transactionService';

const ViewCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const [user, setUser] = useState(() => getStoredUser());
  const [loginMsg, setLoginMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const [loginForm, setLoginForm] = useState({
    email: 'demo@test.com',
    password: '12345678',
  });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginMsg('');
    setBusy(true);
    try {
      const res = await loginUser(loginForm);
      if (!res.auth) {
        setLoginMsg(res.token);
        setUser(null);
      } else {
        setUser(res.user);
        setLoginMsg('');
      }
    } catch {
      setLoginMsg('Unable to reach the server. Run npm run server.');
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoginMsg('');
    setBusy(true);
    try {
      const res = await registerUser(registerForm);
      setUser(res.user);
      setLoginMsg('');
      setRegisterForm({ name: '', email: '', password: '', phone: '' });
    } catch (err) {
      setLoginMsg(err?.response?.data?.message || 'Registration failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
  };

  const handleCheckout = async () => {
    setCheckoutMsg('');
    if (!user?.id) {
      setCheckoutMsg('Please register or log in first.');
      return;
    }
    if (!items.length) {
      setCheckoutMsg('Your cart is empty.');
      return;
    }
    setBusy(true);
    try {
      for (const line of items) {
        await createTransaction({
          movieId: line.movieId,
          price: line.totalPrice,
          currency: 'INR',
          userId: user.id,
        });
      }
      dispatch(clearCart());
      setCheckoutMsg('Booking saved to transactions in db.json (via json-server).');
    } catch {
      setCheckoutMsg('Checkout failed. Is json-server running on port 9001?');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="py-4">
      <div className="container">
        <h1 className="h3 mb-4">View cart</h1>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card shadow-sm">
              <div className="card-header bg-white fw-semibold">Tickets</div>
              <div className="card-body">
                {!items.length ? (
                  <p className="text-muted mb-0">No items yet. Add seats from the home page.</p>
                ) : (
                  <ul className="list-group list-group-flush">
                    {items.map((line) => (
                      <li
                        key={line.movieId}
                        className="list-group-item d-flex align-items-start gap-3"
                      >
                        <img
                          src={`/images/${line.image}`}
                          alt=""
                          width={72}
                          height={96}
                          className="rounded object-fit-cover"
                          style={{ objectFit: 'cover' }}
                        />
                        <div className="flex-grow-1">
                          <div className="fw-semibold">{line.title}</div>
                          <div className="small text-muted">
                            Seats: {line.seats.join(', ') || '—'}
                          </div>
                          <div className="small">
                            Total: ₹{line.totalPrice} ({line.currency})
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => dispatch(removeItem(line.movieId))}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-white fw-semibold">Account</div>
              <div className="card-body">
                {user ? (
                  <>
                    <p className="mb-1">
                      Signed in as <strong>{user.name}</strong>
                    </p>
                    <p className="small text-muted mb-3">{user.email}</p>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm"
                      onClick={handleLogout}
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <p className="text-muted small mb-0">
                    Register or log in to complete checkout. Credentials are stored in{' '}
                    <code>db.json</code> through json-server.
                  </p>
                )}
              </div>
            </div>

            {!user && (
              <>
                <div className="card shadow-sm mb-4 border-primary">
                  <div className="card-header bg-primary text-white">Login</div>
                  <div className="card-body">
                    <form onSubmit={handleLogin}>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          className="form-control"
                          value={loginForm.email}
                          onChange={(e) =>
                            setLoginForm((f) => ({ ...f, email: e.target.value }))
                          }
                          required
                          type="email"
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                          className="form-control"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm((f) => ({ ...f, password: e.target.value }))
                          }
                          required
                          type="password"
                          minLength={6}
                        />
                      </div>
                      {loginMsg ? (
                        <p className="text-danger small">{loginMsg}</p>
                      ) : null}
                      <button className="btn btn-info text-white" disabled={busy} type="submit">
                        Login
                      </button>
                    </form>
                  </div>
                </div>

                <div className="card shadow-sm mb-4">
                  <div className="card-header bg-success text-white">Register</div>
                  <div className="card-body">
                    <form onSubmit={handleRegister}>
                      <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                          className="form-control"
                          value={registerForm.name}
                          onChange={(e) =>
                            setRegisterForm((f) => ({ ...f, name: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          className="form-control"
                          type="email"
                          value={registerForm.email}
                          onChange={(e) =>
                            setRegisterForm((f) => ({ ...f, email: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                          className="form-control"
                          type="password"
                          minLength={6}
                          value={registerForm.password}
                          onChange={(e) =>
                            setRegisterForm((f) => ({ ...f, password: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input
                          className="form-control"
                          value={registerForm.phone}
                          onChange={(e) =>
                            setRegisterForm((f) => ({ ...f, phone: e.target.value }))
                          }
                        />
                      </div>
                      <button className="btn btn-success" disabled={busy} type="submit">
                        Register
                      </button>
                    </form>
                  </div>
                </div>
              </>
            )}

            <div className="d-grid gap-2">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                disabled={busy || !items.length || !user}
                onClick={handleCheckout}
              >
                Place order
              </button>
              {checkoutMsg ? (
                <div className="alert alert-info mb-0 py-2 small">{checkoutMsg}</div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCart;
