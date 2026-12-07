import { createContext } from "react";
import { useState  } from "react";
export const userContext = createContext();

function UserProvider({children}) {
     const [user, setUser] = useState("guest");
  return (
    <userContext.Provider value={{ user, setUser }}>
        {children}
    </userContext.Provider>
  );
}

export {UserProvider}