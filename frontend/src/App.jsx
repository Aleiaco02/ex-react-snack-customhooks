import useSwitch from "./hooks/useSwitch";
import useDate from "./hooks/useDate";
import useCustomPointer from "./hooks/useCustomPointer";

function App() {

  const [isOn, toggle] = useSwitch();
  const currentDate = useDate();
  const customPointer = useCustomPointer("🔥");

  return (
    <div className="app">

      {customPointer}

      <h1>Custom Hooks</h1>

      <section>
        <h2>Snack 1: useSwitch()</h2>

        <p>Il valore è: {isOn ? "ON" : "OFF"}</p>

        <button onClick={toggle}>
          Cambia Stato
        </button>
      </section>

      <section>
        <h2>Snack 2: useDate()</h2>

        <p>{currentDate.toLocaleString()}</p>
      </section>

      <section>
        <h2>Snack 3: useCustomPointer()</h2>

        <p>Sposta il mouse per vedere il cursore personalizzato</p>
      </section>

    </div>
  );
}

export default App;