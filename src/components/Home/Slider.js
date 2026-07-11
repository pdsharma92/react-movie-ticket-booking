import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const SLIDE_IMAGES = [
  '/sliders/movie1.jpg',
  '/sliders/movie2.jpg',
  '/images/1.jpg',
  '/images/2.jpg',
  '/images/3.jpg',
];

const settings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4500,
  arrows: true,
  adaptiveHeight: false,
};

const HeroSlider = () => {
  return (
    <section className="hero-slider mb-0">
      <Slider {...settings}>
        {SLIDE_IMAGES.map((src, index) => (
          <div key={src + index}>
            <div className="ratio ratio-21x9 bg-black">
              <img
                src={src}
                alt={`Featured ${index + 1}`}
                className="w-100 h-100 object-fit-cover"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default HeroSlider;
