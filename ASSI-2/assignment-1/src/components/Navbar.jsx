function Navbar({ setPage }) {
  return (
    <div style={styles.navbar}>
      <div style={styles.logo}>MyLogo</div>

      <div>
        <button onClick={() => setPage("api1")} style={styles.btn}>
          API 1
        </button>

        <button onClick={() => setPage("api2")} style={styles.btn}>
          API 2
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#222",
    color: "white",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  btn: {
    marginLeft: "10px",
    padding: "8px 16px",
    cursor: "pointer",
  },
};

export default Navbar;