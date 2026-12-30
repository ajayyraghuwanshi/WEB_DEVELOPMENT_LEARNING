import { createContext, useState } from "react";

export const DataStore = createContext();
export const ContextDataProvider = ({ children }) => {
  const [RegisteredUserData, setRegisteredUser] = useState(
    JSON.parse(localStorage.getItem("SkyMartUserData")) || [],
  );
  const [isLogged, setIsLogged] = useState(
    JSON.parse(localStorage.getItem("SkyMartLoggedUser")) || null,
  );
 
  
  return (
    <DataStore.Provider
      value={{ RegisteredUserData, setRegisteredUser, isLogged, setIsLogged }}
    >
      {children}
    </DataStore.Provider>
  );
};
