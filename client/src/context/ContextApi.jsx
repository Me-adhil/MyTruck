import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate(); 
  const [user, setUser] = useState(null); 

  return (
    <AppContext.Provider value={{ user, setUser, navigate }}>
      {children}
    </AppContext.Provider>
  );
};

// custom hook for consuming context
export const useAppContext = () => useContext(AppContext);
