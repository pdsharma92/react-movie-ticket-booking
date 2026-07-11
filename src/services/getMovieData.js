import axios from 'axios';
import { LATEST_MOVIES } from '../redux/moviesData/actionType';
import { JSON_SERVER_BASE } from '../constants/api';

const base_url = JSON_SERVER_BASE;

export const getLatestMovies = () => {
  return (dispatch) => {
    dispatch({
      type: LATEST_MOVIES,
      payload: { data: [] },
    });

    return axios
      .get(`${base_url}/movies`)
      .then((resp) => {
        const respData = resp.data;
        dispatch({
          type: LATEST_MOVIES,
          payload: { data: respData },
        });
      })
      .catch(() => {
        dispatch({
          type: LATEST_MOVIES,
          payload: { data: [] },
        });
      });
  };
};
