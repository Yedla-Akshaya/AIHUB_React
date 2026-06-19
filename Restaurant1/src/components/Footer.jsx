
const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <p>© {year} My Restaurant</p>
    </div>
  );
};

export default Footer;
