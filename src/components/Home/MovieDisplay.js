import { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addOrUpdateItem } from '../../redux/cart/cartSlice';

const SEAT_KEYS = [
  { key: 'normal', label: 'Normal' },
  { key: 'superior', label: 'Superior' },
  { key: 'sofa', label: 'Sofa' },
];

function emptySelection() {
  return { normal: false, superior: false, sofa: false };
}

const formatSeatPrice = (amount, currency) => {
  const c = currency || 'INR';
  if (c === 'INR') return `₹${amount}`;
  return `${amount} ${c}`;
};

const MovieDisplay = ({ ldata }) => {
  const dispatch = useDispatch();
  const [selectionByMovie, setSelectionByMovie] = useState({});

  const movies = useMemo(() => (Array.isArray(ldata) ? ldata : []), [ldata]);

  const setSeat = (movieId, seatKey, checked) => {
    setSelectionByMovie((prev) => ({
      ...prev,
      [movieId]: {
        ...(prev[movieId] || emptySelection()),
        [seatKey]: checked,
      },
    }));
  };

  const selectionFor = (movieId) => selectionByMovie[movieId] || emptySelection();

  const selectedSeatKeys = (movieId) =>
    SEAT_KEYS.filter(({ key }) => selectionFor(movieId)[key]).map(({ key }) => key);

  const totalForMovie = (movie, movieId) => {
    const keys = selectedSeatKeys(movieId);
    return keys.reduce((sum, k) => sum + (movie.prices?.[k] ?? 0), 0);
  };

  const handleAddToCart = (movie) => {
    const seats = selectedSeatKeys(movie.id);
    const totalPrice = totalForMovie(movie, movie.id);
    dispatch(
      addOrUpdateItem({
        movieId: movie.id,
        title: movie.title,
        image: movie.image,
        seats,
        totalPrice,
        currency: 'INR',
      }),
    );
  };

  if (!movies.length) {
    return (
      <section className="py-5">
        <div className="container">
          <p className="text-muted mb-0">
            Loading movies… If this persists, start json-server: <code>npm run server</code>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="mb-4">Movies</h2>
        <div className="row g-4">
          {movies.map((movie) => {
            const anySeat = selectedSeatKeys(movie.id).length > 0;
            return (
              <div className="col-md-6 col-lg-4" key={movie.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={`/images/${movie.image}`}
                    className="card-img-top"
                    alt={movie.title}
                    style={{ height: 320, objectFit: 'cover' }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{movie.title}</h5>
                    <p className="card-text small text-muted mb-2">{movie.genre}</p>
                    {movie.director ? (
                      <p className="small mb-1">
                        <span className="text-muted">Director:</span> {movie.director}
                      </p>
                    ) : null}
                    {movie.stars ? (
                      <p className="small mb-2">
                        <span className="text-muted">Cast:</span> {movie.stars}
                      </p>
                    ) : null}
                    {movie.plot ? (
                      <p className="card-text small text-secondary mb-3">{movie.plot}</p>
                    ) : null}
                    <div className="mb-2 small">
                      <div>Normal: {formatSeatPrice(movie.prices?.normal, movie.currency)}</div>
                      <div>Superior: {formatSeatPrice(movie.prices?.superior, movie.currency)}</div>
                      <div>Sofa: {formatSeatPrice(movie.prices?.sofa, movie.currency)}</div>
                    </div>
                    <div className="mb-3">
                      {SEAT_KEYS.map(({ key, label }) => (
                        <div className="form-check" key={key}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`${movie.id}-${key}`}
                            checked={!!selectionFor(movie.id)[key]}
                            onChange={(e) => setSeat(movie.id, key, e.target.checked)}
                          />
                          <label className="form-check-label" htmlFor={`${movie.id}-${key}`}>
                            {label}
                          </label>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary mt-auto"
                      disabled={!anySeat}
                      onClick={() => handleAddToCart(movie)}
                    >
                      Add to cart {anySeat ? `(₹${totalForMovie(movie, movie.id)})` : ''}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MovieDisplay;
