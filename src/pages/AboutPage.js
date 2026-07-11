import AboutUs from '../components/Home/AboutUs';

const AboutPage = () => {
  return (
    <div className="py-4">
      <AboutUs />
      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h3 className="h5 mb-3">Our Mission</h3>
            <p className="text-secondary">
              We make booking tickets simple, fast, and reliable. Whether you're planning a movie night, a weekend getaway, or attending a live event, our platform helps you find the best options with ease. Transparent pricing, real-time availability, and a smooth user experience are at the heart of everything we do.
            </p>

            <h3 className="h5 mb-3 mt-4">Why Choose Us</h3>
            <p className="text-secondary">
              Our system is designed to give you complete control over your bookings. With secure payments, instant confirmations, and personalized recommendations, you can focus on enjoying your plans while we handle the rest behind the scenes.
            </p>

            <h3 className="h5 mb-3 mt-4">Contact</h3>
            <p className="text-secondary mb-0">
              Need assistance? Our support team is available 24/7 to help you with bookings, cancellations, or any queries. Just reach out and we'll make sure your experience stays smooth and hassle-free.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
