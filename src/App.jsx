import React from "react";

const listMenu = [
  { code: "home", name: "Home"},
  { code: "about", name: "About"},
  { code: "contact", name: "Contact"},
];

function App() {
  return(
    <div>
      <header style={style.header}>
        <nav>
          <ul style={style.menu}>
            {listMenu.map((item) => (
              <li key={item.code} style={style.menuItem}>
                {item.name}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main style={style.main}>
        <h1>Hallo Semua</h1>
      </main>
    </div>
  );
}

const style = {
  header: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: "16px 0",
  },
  menu: {
    display: "flex",
    gap: "32px",
    listStyle: "none",
    justifyContent: "center",
    margin: 0,
    padding: 0,
  },
  menuItem: {
    cursor: "pointer",
    fontWeight: "500",
  },
  main: {
    textAlign: "center",
    marginTop: "80px",
  },
};

export default App;