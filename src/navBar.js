
function navBar({ cartCount }) {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>ShopEasy 🛍️</h2>

      <div>
        <a href="#" style={styles.link}>Home</a>
        <a href="#" style={styles.link}>Products</a>
        <a href="#" style={styles.link}>Contact</a>
        <span style={styles.cart}>🛒 {cartCount}</span>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#a45d5d",
    color: "white",
    padding: "12px 20px"
  },
  logo: {
    margin: 0
  },
  link: {
    color: "white",
    margin: "0 12px",
    textDecoration: "none",
    fontWeight: "bold"
  },
  cart: {
    marginLeft: "15px",
    fontWeight: "bold"
  }
};

export default navBar;
