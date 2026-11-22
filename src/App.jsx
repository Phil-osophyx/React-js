import { createContext } from "react";
import Checkout from "./Checkout";
export const userContext = createContext();
function App() {
  return (
    <div>
      <userContext.Provider value="guest">
        <Checkout />
      </userContext.Provider>
    </div>
  );
}

export default App;
