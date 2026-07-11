const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-dark text-light py-4 mt-auto border-top border-secondary">
      <div className="container text-center small">
        <div>
          © {year} BookMovieTicket. All rights reserved.
        </div>
        <div className="text-secondary mt-1">Developed by Xtreme Plus</div>
      </div>
    </footer>
  );
};

export default Footer;
