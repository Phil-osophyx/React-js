
import Checkout from "./Checkout";
import Login from "./Login";
import Logout from "./Logout";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <div>
      <UserProvider>
        <Login />
        <Checkout />
        <Logout />
      </UserProvider>
    </div>
  );
}

export default App;
