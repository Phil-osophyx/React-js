
import Checkout from "./Checkout";
import Login from "./Login";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <div>
      <UserProvider>
        <Login />
        <Checkout />
      </UserProvider>
    </div>
  );
}

export default App;
