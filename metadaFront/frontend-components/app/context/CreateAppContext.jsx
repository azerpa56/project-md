"use client";
import { createContext, useContext, useState, useEffect } from "react";
import apiEndpoints from "../config/apiEndpoints.json";
import axios from "axios";


export const AppContext = createContext();

export function AppProvider({ children }) {
  const [valuesApp, setValuesApp] = useState({});
  const [app, setApp] = useState([]);
  const [tittle, setTittle] = useState("");
  const [domain, setDomain] = useState("");
  const [customerId, setCustomerId] = useState("");

  // Get customerId from localStorage when the component mounts
    useEffect(() => {
      if (typeof window !== "undefined") {
        setCustomerId(localStorage.getItem("customerId"));
      }
    }, []);


  // Function to save values for the app
  const setValuesAppCreate = (values) => setValuesApp(values);

  // Function Save App
  const handleSave = () => {
    SavedApp(tittle,domain,valuesApp,customerId, valuesApp,);
    console.log("Guardar desde contexto", { tittle, domain, valuesApp, customerId });
  };

    // FUNCTION SAVEDAPP
  function SavedApp(
    tittle,
    domain,
    valuesApp,
    customerId,
  ) {
    axios
      .post(apiEndpoints.apps.createApp, {
        tittle: tittle,
        domain: domain,
        status: true,
        values: valuesApp,
        customer: {
          customerId: customerId,
        },
      })
      .then((response) => {
        console.log(response.data);
        alert("Register App successfully!");
        console.log(response.data);
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Error Register App");
      });
  }

  //Functions to update the app

    const setAppContextValuesApp = (app) => setApp(app);

    const handleFormSubmit = () => {
      console.log(valuesApp);
      // const newValuesApp = valuesApp.map(({ table, ...rest }) => rest); line using for delete table json
      const newValuesApp = valuesApp.map(({ value, ...rest }) => {
        if (value.value !== undefined) {
          return {
            ...rest,
            value: value.value,
          };
        } else {
          return {
            ...rest,
            value: value,
          };
        }
      });
      console.log("new object", newValuesApp);
      const tittle = app.tittle;
      const domain = app.domain;
      const appId = app.appId;
      SavedApp(appId, tittle, domain, newValuesApp);
  };

  // Function to update the app
    function SavedApp(appId, tittle, domain, valuesApp, customerId) {
    const data = {
      appId: appId,
      tittle: tittle,
      domain: domain,
      status: true,
      values: valuesApp,
        customer: {
          customerId: customerId,
        },
    };
    axios
      .put(apiEndpoints.apps.put, data)
      .then((response) => {
        console.log(response.data);
        alert("Register App successfully!");
        const newApp = response.data;
        setApp([...app, newApp]);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }

  //Function to compile the app
    const handleCompile = () => {
    const domainCompileApp = domain;

    axios
      .get(apiEndpoints.masterTables.getMasterTables.replace('{domainCompileApp}', domainCompileApp))
      .then((response) => {
        console.log(response.data);
        alert("Compile App");
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <AppContext.Provider value={{
      valuesApp, setValuesApp,
      setValuesAppCreate,
      setAppContextValuesApp,
      tittle, setTittle,
      domain, setDomain,
      customerId, setCustomerId,
      handleSave, 
      handleCompile,
      handleFormSubmit
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);