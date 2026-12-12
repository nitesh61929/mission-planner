import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <aside className={styles.panel}>Panel</aside>
      <main className={styles.map}>Map</main>
    </div>
  );
}

export default App;
