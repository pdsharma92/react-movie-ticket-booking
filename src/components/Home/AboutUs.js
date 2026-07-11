const AboutUs = () => {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <h2 className="mb-3">About Us</h2>
        <p className="lead text-secondary mb-3">
          BookMovieTicket helps you discover showtimes, compare seat categories, and reserve tickets in a single smooth flow.
        </p>
        <p className="mb-0">
          Browse curated titles, pick between normal, superior, or sofa seating to match your budget and comfort, then review everything in your cart before confirming. Accounts are stored locally through our demo API powered by{' '}
          <code>json-server</code> and <code>db.json</code>, so you can register, sign in, and record bookings without leaving your machine.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
