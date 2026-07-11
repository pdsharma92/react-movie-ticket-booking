import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { moviesSelectors } from '../redux/moviesData';
import { getLatestMovies } from '../services/getMovieData';
import HeroSlider from '../components/Home/Slider';
import AboutUs from '../components/Home/AboutUs';
import MovieDisplay from '../components/Home/MovieDisplay';

const Home = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getLatestMovies());
  }, [dispatch]);

  const latestMovieslist = useSelector(moviesSelectors.getLatestMovies);

  return (
    <>
      <HeroSlider />
      <AboutUs />
      <MovieDisplay ldata={latestMovieslist?.data} />
    </>
  );
};

export default Home;
