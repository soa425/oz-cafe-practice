import { createContext, useState } from "react";
import data from "../assets/data";

export const MenuContext = createContext();

export function MenuProvider({ children }) {
  const [menu] = useState(data.menu);
  const [options] = useState(data.options);

  return (
    <MenuContext.Provider value={{ menu, options }}>
      {children}
    </MenuContext.Provider>
  );
}
