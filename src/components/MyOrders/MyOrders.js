import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStoredUser, subscribeAuthChange } from '../../services/authService';
import { getMovies, getTransactionsByUserId } from '../../services/transactionService';

const MyOrders = () => {
  const [user, setUser] = useState(() => getStoredUser());
  const [transactions, setTransactions] = useState([]);
  const [movieTitles, setMovieTitles] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    return subscribeAuthChange(() => setUser(getStoredUser()));
  }, []);

  const loadOrders = useCallback(async () => {
    if (!user?.id) {
      setTransactions([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const [txRes, moviesRes] = await Promise.all([
        getTransactionsByUserId(user.id),
        getMovies(),
      ]);
      const txList = Array.isArray(txRes.data) ? txRes.data : [];
      const movies = Array.isArray(moviesRes.data) ? moviesRes.data : [];
      const titles = {};
      for (const m of movies) {
        titles[String(m.id)] = m.title;
      }
      setMovieTitles(titles);
      setTransactions(txList);
    } catch {
      setError('Could not load orders. Is json-server running?');
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const sortedTransactions = useMemo(
    () =>
      [...transactions].sort((a, b) => String(b.id).localeCompare(String(a.id))),
    [transactions],
  );

  if (!user) {
    return (
      <div className="py-4">
        <div className="container">
          <h1 className="h3 mb-3">My orders</h1>
          <p className="text-secondary mb-3">
            Sign in to see your booking history and transactions.
          </p>
          <Link className="btn btn-primary" to="/cart">
            Go to cart / account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <h1 className="h3 mb-0">My orders</h1>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            disabled={loading}
            onClick={loadOrders}
          >
            Refresh
          </button>
        </div>
        <p className="text-muted small mb-3">
          Signed in as <strong>{user.name}</strong> ({user.email})
        </p>

        {error ? <div className="alert alert-danger">{error}</div> : null}

        {loading && !sortedTransactions.length ? (
          <p className="text-muted mb-0">Loading your orders…</p>
        ) : null}

        {!loading && !error && !sortedTransactions.length ? (
          <p className="text-muted mb-0">
            No orders yet. Add tickets to your cart and place an order to see them here.
          </p>
        ) : null}

        {sortedTransactions.length > 0 ? (
          <div className="table-responsive shadow-sm rounded border bg-white">
            <table className="table table-striped table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Order ID</th>
                  <th scope="col">Movie</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Currency</th>
                </tr>
              </thead>
              <tbody>
                {sortedTransactions.map((row) => {
                  const mid = String(row.movieId);
                  const title = movieTitles[mid] ?? `Movie #${row.movieId}`;
                  return (
                    <tr key={row.id}>
                      <td className="font-monospace small">{row.id}</td>
                      <td>{title}</td>
                      <td>{row.price}</td>
                      <td>{row.currency}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default MyOrders;
