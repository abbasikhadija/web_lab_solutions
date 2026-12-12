// Activity B — one copyright line
function Footer() {
  // {} inside JSX runs a JavaScript expression
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>&copy; {year} ShopKit. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
