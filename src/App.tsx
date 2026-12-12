import styles from "./App.module.css";
import { MapView } from "./components/MapView/MapView";

function App() {
  return (
    <div className={styles.app}>
      <aside className={styles.panel}>Panel</aside>
      <main className={styles.map}>
        <MapView />
      </main>
    </div>
  );
}

export default App;
