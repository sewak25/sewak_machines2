import React, { createContext, useContext } from "react";
import { scaffoldingCouplers, } from "../assets/assets.js";
import { boltscategory , nutscategory ,  washercategory , rodcategory, ulcategory ,  polecategory , trailercategory , couplercategory , propscategory , formworkcategory , storagecategory , ancillariescategory , systemcategory , referencecategory} from "../assets/assets2.js";
// Create context
const AppContext = createContext();
// Context provider component
export const AppProvider = ({ children }) => {
  return (
    <AppContext.Provider value={{ scaffoldingCouplers,boltscategory , nutscategory ,  washercategory , rodcategory , ulcategory ,  polecategory , trailercategory , couplercategory , propscategory , formworkcategory , storagecategory , ancillariescategory , systemcategory , referencecategory}}>
      {children}
    </AppContext.Provider>
  );
};
export const useAppContext = () => useContext(AppContext);
