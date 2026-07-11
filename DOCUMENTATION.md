# BookMovieTicket — Application Documentation

## Overview

BookMovieTicket is a React (Create React App) front end for browsing movies, choosing seat categories, managing a cart in `sessionStorage`, and completing checkout as a logged-in user. Movie and transaction persistence uses **json-server** backed by `db.json`. Authentication mirrors the **loginapp** UX (register / login forms) but calls **local json-server resources** instead of the remote auth API.

## Tech Stack

| Layer | Choice |
| --- | --- |
| UI | React 19, Bootstrap 5 |
| Routing | `react-router-dom` |
| State (movies + cart) | Redux Toolkit (`configureStore`), `react-redux` |
| HTTP | `axios` |
| Carousel | `react-slick` + `slick-carousel` CSS |
| REST data | `json-server` watching `db.json` on port **9001** |

## Running the Project

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the API** (from the project root, same folder as `db.json`)

   ```bash
   npm run server
   ```

   This runs: `json-server --watch db.json --port 9001`.

3. **Start the React app** (second terminal)

   ```bash
   npm start
   ```

4. **Environment**

   - Optional: create `.env` with `REACT_APP_JSON_SERVER=http://localhost:9001`.
   - If unset, the code defaults to `http://localhost:9001`.

## Folder Layout

| Path | Role |
| --- | --- |
| `src/container/Home.js` | Home container: dispatches `getLatestMovies`, selects Redux state, passes movie list into the Movies UI. |
| `src/services/getMovieData.js` | Axios thunk: loads `/movies` from json-server, dispatches `LATEST_MOVIES`. |
| `src/services/authService.js` | Register (`POST /users`), login (`GET /users` + password check), session helpers. |
| `src/services/transactionService.js` | `POST /transactions` for checkout. |
| `src/redux/moviesData/` | `actionType`, `reducer`, `selector`, `index` exports (per your specification). |
| `src/redux/cart/` | Cart slice: items + count, synced with `sessionStorage` key `movieTicketCart`. |
| `src/redux/rootReducer.js` | Combines `moviesData` and `cart` reducers. |
| `src/redux/store.js` | Redux Toolkit store with `serializableCheck: false`. |
| `src/components/` | Presentational pieces: `Header`, `Footer`, `Slider`, `AboutUs`, `Movies`, `ViewCart`. |
| `public/images/` | Movie posters (`1.jpg` … `9.jpg` referenced by `db.json`). |
| `public/sliders/` | Hero images (`movie1.jpg`, `movie2.jpg`; slider repeats/mixes to five slides). |

## Data Model (`db.json`)

### `movies`

Each movie includes `id`, `title`, `image`, metadata, and `prices` for **normal**, **superior**, and **sofa**.

### `users`

Local auth records (no external API). Fields align with the loginapp-style payloads: `id`, `name`, `email`, `password`, `phone`, `role`. New registrations receive a generated string `id` (used as `userId` on transactions).

### `transactions`

Each successful checkout creates one row per cart line (per movie booking):

```json
{
  "movieId": 4,
  "price": 200,
  "currency": "INR",
  "userId": "<logged-in user id>",
  "id": "<auto by json-server>"
}
```

**Currency** is always **INR** for new writes (per requirements), regardless of legacy `THB` fields on movie rows.

## User Flows

### Home

1. **Slider**: Five full-width slides (`react-slick`).
2. **About Us**: Short copy about the site.
3. **Movies**: Data from Redux (loaded via `getMovieData.js`). Each card shows poster `/images/{image}`, seat-type **checkboxes** (normal / superior / sofa). **Add to cart** is disabled until at least one seat type is selected. Clicking add merges/replaces that movie in the cart, updates the header badge, and persists cart JSON to `sessionStorage`.

### Header

- Brand: **BookMovieTicket**.
- Links: Home (`/`), About (`/about`).
- Cart icon with numeric badge; hover tooltip **view-cart**; click navigates to `/cart`.

### About Page (`/about`)

Standalone About Us content plus shared header/footer.

### View Cart (`/cart`)

- Reads cart from `sessionStorage` (and Redux keeps count in sync).
- **Register** / **Login** forms (loginapp-style fields, Bootstrap panels) talk to json-server `users`.
- After login, **Place order** posts one transaction per cart line with aggregated price for selected seat types, `currency: "INR"`, and `userId` from the session user. Cart is cleared and `sessionStorage` is updated.

## Redux Conventions (Movies)

- **Action type**: `LATEST_MOVIES`.
- **Reducer state shape**: `latestMovies: { data: [...] }`.
- **Selector**: `moviesSelectors.getLatestMovies(state)` → `latestMovies` object.

The thunk initially dispatches an empty `data` array, then replaces it with the API response (same pattern as your reference snippet; the route used is `/movies` to list **all** movies for the home grid).

## Security Note

Passwords are stored and compared in plain text in `db.json` for local/demo use only. Do not use this pattern in production.

## Demo login

A sample user ships in `db.json`: **demo@test.com** / **12345678** (string id `he6fe54u4s56o71d36z51no`). Registering creates a new `users` row with a generated string `id` used as `userId` on transactions.

## Credits

Footer: copyright notice and **Developed by Xtreme Plus** (as requested).
