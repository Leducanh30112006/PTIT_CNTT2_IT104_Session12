import { Plus } from "./components/Calculation";
import { Minus } from "./components/Calculation";
import { Time } from "./components/Calculation";
import { Divided } from "./components/Calculation";

function App() {
  return (
    <>
      <h1>Danh sách kết quả</h1>
      <ul>
        <Plus />
        <Minus />
        <Time />
        <Divided />
      </ul>
    </>
  );
}

export default App;
