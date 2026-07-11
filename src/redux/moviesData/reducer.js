import { LATEST_MOVIES } from './actionType';

export const initialState = {};

const moviesReducer = (state = initialState, action) => {
  switch (action.type) {
    case LATEST_MOVIES: {
      return {
        ...state,
        latestMovies: action.payload,
      };
    }
    default:
      return state;
  }
};

export default moviesReducer;
