// app/create/page.js
"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "./editpage.module.css";
import Sidebar from "./components/Sidebar";
import PagePreview from "./components/PagePreview";
import AiAssistant from "./components/AiAssistant";
import apiEndpoints from "../config/apiEndpoints.json";
import axios from "axios";
import ModalControlPanel from "./components/ControlPanel";
import { useAppContext } from "../context/CreateAppContext";


const CreateApp = () => {
  const { setValuesAppCreate } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [customerId, setCustomerId] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCustomerId(localStorage.getItem("customerId"));
    }
  }, []);

  const [customer, setCustomer] = useState([]);
  const [valuesApp, setValuesApp] = useState([]);
  const [objectId, setObjectId] = useState(0);
  const [functionCode, setFunctionCode] = useState("");
  const [elements, setElements] = useState([]);

  //API
  // Get Data Customer
  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setCustomer([]);
        const response = await axios.get(
          apiEndpoints.customer.getCustomerById.replace(
            "{customerId}",
            customerId
          )
        );
        setCustomer(response.data);
      } catch (error) {
        console.error("Error fetching customer:", error);
      } finally {
        setLoading(false); // <-- Agrega esto aquí
      }
    };

    if (customerId) {
      fetchCustomer();
    } else {
      setLoading(false); // <-- Y aquí si no hay customerId
    }
  }, [customerId]);

  // Get Data Elements
  const [getElement, setGetElement] = useState([]);

  useEffect(() => {
    const fetchElement = async () => {
      try {
        const response = await axios.get(apiEndpoints.elements.getElement);
        setGetElement(response.data);
      } catch (error) {
        console.error("Error fetching element:", error);
      }
    };

    fetchElement();
  }, []);

  // Sincroniza valuesApp local con el contexto global cada vez que cambie
useEffect(() => {
  setValuesAppCreate(valuesApp);
}, [valuesApp, setValuesAppCreate]);

  // FUNCTION SAVEDAPP
  function SavedApp(
    tittle,
    domain,
    valuesApp,
    customer,
    setApp,
    app,
    navigate
  ) {
    axios
      .post(apiEndpoints.apps.createApp, {
        tittle: tittle,
        domain: domain,
        status: true,
        values: valuesApp,
        customer: {
          customerId: customer.customerId, // Use the provided customer's ID
          name: customer.name,
          phone: customer.phone,
          status: customer.status,
        },
      })
      .then((response) => {
        console.log(response.data);
        alert("Register App successfully!");
        const newApp = response.data;
        setApp([...app, newApp]);
        // Redirect after successful creation
        navigate(
          `/applications/${newApp.appId}?customerId=${customer.customerId}`
        );
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Error Register App");
      });
  }

  // ADD NEW ELEMENT
  const addNewElement = () => {
    const selectedElement = getElement.find((el) => el.name === newElementType);
    const newObjectId = objectId + 1;

    const newElement = {
      id: newObjectId.toString(),
      name: newElementType,
      style: {},
      text: newElementType,
      objectId: newObjectId,
    };

    setElements([...elements, newElement]);
    setObjectId(newObjectId);

    // Base del nuevo valor que se agregará
    const baseNewValue = {
      tables: {
        tablesId: 3,
      },
      entityId: selectedElement.elementId,
      objectId: newObjectId,
      attribute: {
        attributeId: 18,
      },
      dataTypeTableId: {
        dataTypeId: 1,
        type: "string_table",
      },
      value: newObjectId,
    };

    if (
      selectedElement.name === "img" ||
      selectedElement.name === "audio" ||
      selectedElement.name === "video"
    ) {
      console.log("Element is Media");
      setValuesApp([...valuesApp, { ...baseNewValue, value: newObjectId }]);
    } else {
      const newValueWithText = {
        ...baseNewValue,
        attribute: {
          attributeId: 51,
        },
        value: selectedElement.name,
      };
      setValuesApp([...valuesApp, baseNewValue, newValueWithText]);
    }

    console.log(valuesApp);
  };

   // Selected Element
  const [selectedElement, setSelectedElement] = useState(null);

  // Show Or Hide if img or text
  const [showIsSrc, setShowIsSrc] = useState(null);

  // verify if element is img
  const verifyImg = (element) => {
    if (
      element.name === "img" ||
      element.name === "audio" ||
      element.name === "video"
    ) {
      setShowIsSrc(true);
    } else {
      setShowIsSrc(false);
    }
  };

  // Color text Picker
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Color text Picker
  const [showColorBgPicker, setShowColorBgPicker] = useState(false);

  // New Element Type
  const [inputNewElementText, setInputNewElementText] = useState("");

  // New Element Type
  const [newElementType, setNewElementType] = useState("");

  // Toggle Color Picker
  const toggleColorPicker = () => {
    setShowColorPicker(!showColorPicker);
  };

  // Toggle Color Text Picker
  const toggleColorBackGroundPicker = () => {
    setShowColorBgPicker(!showColorBgPicker);
  };

  // Handle Select Element
  const handleSelectElement = (element) => {
    selectElement(element);
    verifyImg(element);
  };

  // Select Element
  const selectElement = (element) => {
    verifyImg(element);
    setSelectedElement(element);
    setInputNewElementText("");
    setPositionX("");
    setPositionY("");
    setSizeWidth("");
    setSizeHeight("");
    setShowColorPicker(false);
    setShowColorBgPicker(false);
  };

  // Deselect Element
  const deselectElement = () => {
    setSelectedElement(null);
    setInputNewElementText("");
    setPositionX("");
    setPositionY("");
    setSizeWidth("");
    setSizeHeight("");
    setShowColorPicker(false);
    setShowColorBgPicker(false);
    setShowColorPicker(false);
  };

  // Delete Element
  const deleteElement = () => {
    setElements(elements.filter((el) => el.id !== selectedElement.id));
    setSelectedElement(null);
    setInputNewElementText("");
    setPositionX("");
    setPositionY("");
    setSizeWidth("");
    setSizeHeight("");
    setShowColorPicker(false);
    setShowColorBgPicker(false);

    // Delete element of the array of values
    setValuesApp(
      valuesApp.filter((value) => value.objectId !== selectedElement.objectId)
    );
    console.log("Values:", valuesApp);
  };

  // Handle Style Color Text Element
  const handleColorTextChangeElement = (color) => {
    const newElement = {
      ...selectedElement,
      style: { ...selectedElement.style, color: color.hex },
    };
    setElements(
      elements.map((el) => (el.id === selectedElement.id ? newElement : el))
    );
    setSelectedElement(newElement);

    //Add new element to the array of values
    for (let i = 0; i < valuesApp.length; i++) {
      const value = valuesApp[i];
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 45
      ) {
        value.value = { ...value.value, color: color.hex };
        setValuesApp([...valuesApp]);
        console.log("values with new style:", [...valuesApp]);
      } else {
        const entityIdElement = getElement.find(
          (el) => el.name === newElementType
        );
        const newValue = {
          tables: {
            tablesId: 3,
          },
          entityId: entityIdElement.elementId,
          objectId: selectedElement.objectId,
          attribute: {
            attributeId: 45,
          },
          dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
          },
          value: { color: color.hex },
        };
        setValuesApp([...valuesApp, newValue]);

        console.log("values with new style:", [...valuesApp, newValue]);
      }
    }
  };

  // Handle Style Color BG Element
  const handleColorBgChangeElement = (background) => {
    const newElement = {
      ...selectedElement,
      style: { ...selectedElement.style, background: background.hex },
    };
    setElements(
      elements.map((el) => (el.id === selectedElement.id ? newElement : el))
    );
    setSelectedElement(newElement);

    //Add new element to the array of values
    for (let i = 0; i < valuesApp.length; i++) {
      const value = valuesApp[i];
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 45
      ) {
        value.value = { ...value.value, background: background.hex };
        setValuesApp([...valuesApp]);
        console.log("values with new style:", [...valuesApp]);
      } else {
        const entityIdElement = getElement.find(
          (el) => el.name === newElementType
        );
        const newValue = {
          tables: {
            tablesId: 3,
          },
          entityId: entityIdElement.elementId,
          objectId: selectedElement.objectId,
          attribute: {
            attributeId: 45,
          },
          dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
          },
          value: { background: background.hex },
        };
        setValuesApp([...valuesApp, newValue]);

        console.log("values with new style:", [...valuesApp, newValue]);
      }
    }
  };

  // Asigned Src Element
  const [inputNewSrcElement, setInputNewSrcElement] = useState("");

  // Change Src element
  const handleInputChangeSrc = (e) => {
    setInputNewSrcElement(e.target.value);
  };

  // Handle Src Element
  const handleSrcElementChange = () => {
    const newSrc = inputNewSrcElement;
    console.log("SRC Asigned", newSrc);

    const newElement = {
      ...selectedElement,
      text: newSrc,
    };
    setElements(
      elements.map((el) => (el.id === selectedElement.id ? newElement : el))
    );
    setSelectedElement(newElement);

    // Add new element to the array of values
    let updated = false;
    const updatedValuesApp = valuesApp.map((value) => {
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 41
      ) {
        updated = true;
        return { ...value, value: newSrc };
      }
      return value;
    });

    if (!updated) {
      const entityIdElement = getElement.find(
        (el) => el.name === newElementType
      );
      const newValue = {
        tables: {
          tablesId: 3,
        },
        entityId: entityIdElement.elementId,
        objectId: selectedElement.objectId,
        attribute: {
          attributeId: 41,
        },
        dataTypeTableId: {
          dataTypeId: 1,
          type: "string_table",
        },
        value: newSrc,
      };
      setValuesApp([...updatedValuesApp, newValue]);
      console.log("values with new style:", [...updatedValuesApp, newValue]);
    } else {
      setValuesApp(updatedValuesApp);
      console.log("values with new style:", updatedValuesApp);
    }

    // Limpiar el estado del input
    setInputNewSrcElement("");
  };

  // Change Text element
  const handleInputChange = (e) => {
    setInputNewElementText(e.target.value);
  };

  // Handle Text Element
  const handleTextElementChange = () => {
    const newText = inputNewElementText;
    console.log("Text Asign", newText);

    const newElement = {
      ...selectedElement,
      text: newText,
    };
    setElements(
      elements.map((el) => (el.id === selectedElement.id ? newElement : el))
    );
    setSelectedElement(newElement);

    // Add new element to the array of values
    let updated = false;
    const updatedValuesApp = valuesApp.map((value) => {
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 51
      ) {
        updated = true;
        return { ...value, value: newText };
      }
      return value;
    });

    if (!updated) {
      const entityIdElement = getElement.find(
        (el) => el.name === newElementType
      );
      const newValue = {
        tables: {
          tablesId: 3,
        },
        entityId: entityIdElement.elementId,
        objectId: selectedElement.objectId,
        attribute: {
          attributeId: 51,
        },
        dataTypeTableId: {
          dataTypeId: 1,
          type: "string_table",
        },
        value: newText,
      };
      setValuesApp([...updatedValuesApp, newValue]);
      console.log("values with new style:", [...updatedValuesApp, newValue]);
    } else {
      setValuesApp(updatedValuesApp);
      console.log("values with new style:", updatedValuesApp);
    }

    // Limpiar el estado del input
    setInputNewElementText("");
  };

  // Handle New Element
  const handleNewElementChange = (e) => {
    setNewElementType(e.target.value);
  };

  // Show or Hide Create App
  const [isSelectAppVisible, setIsSelectAppVisible] = useState(true);

  const toggleSections = () => {
    setIsSelectAppVisible(!isSelectAppVisible);
  };

  // Change Position Element
  // Variables Position Element
  const [positionX, setPositionX] = useState("");
  const [positionY, setPositionY] = useState("");

  // Take the value of the position X
  const changePositionX = (e) => {
    setPositionX(e.target.value);
  };

  // Take the value of the position Y
  const changePositionY = (e) => {
    setPositionY(e.target.value);
  };

  // Change Position Element when click button
  const changePosition = (e) => {
    e.preventDefault();

    // Take the value of the position X and Y and add to the style of the element
    const newElement = {
      ...selectedElement,
      style: {
        ...selectedElement.style,
        transform: `translateX(${positionX}px) translateY(${positionY}px)`,
      },
    };
    setElements(
      elements.map((el) => (el.id === selectedElement.id ? newElement : el))
    );
    setSelectedElement(newElement);

    //Add new element to the array of values with position
    for (let i = 0; i < valuesApp.length; i++) {
      const value = valuesApp[i];
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 45
      ) {
        value.value = {
          ...value.value,
          transform: `translateX(${positionX}px) translateY(${positionY}px)`,
        };
        setValuesApp([...valuesApp]);
        console.log("values with new style:", [...valuesApp]);
      } else {
        const entityIdElement = getElement.find(
          (el) => el.name === newElementType
        );
        const newValue = {
          tables: {
            tablesId: 3,
          },
          entityId: entityIdElement.elementId,
          objectId: selectedElement.objectId,
          attribute: {
            attributeId: 45,
          },
          dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
          },
          value: {
            transform: `translateX(${positionX}px) translateY(${positionY}px)`,
          },
        };
        setValuesApp([...valuesApp, newValue]);

        console.log("values with new style:", [...valuesApp, newValue]);
      }
      setPositionX("");
      setPositionY("");
    }

    // function children
    childrenElement(positionX, positionY);
  };

  // Function Children Element
  const childrenElement = (x, y) => {
    const newElementX = parseInt(x, 10);
    const newElementY = parseInt(y, 10);
    let idElementParent = null;

    // verify if the new element is on the same position as an existing element
    for (const element of elements) {
      const elementStyle = element.style.transform || "";
      const match = elementStyle.match(
        /translateX\((\d+)px\) translateY\((\d+)px\)/
      );
      if (match) {
        const elementX = parseInt(match[1], 10);
        const elementY = parseInt(match[2], 10);

        if (newElementX === elementX && newElementY === elementY) {
          idElementParent = element.id;
          console.log("hola mundo", element);
          console.log(idElementParent);
          break;
        }
      }
    }

    // Add new element to the array of values with position
    for (let i = 0; i < valuesApp.length; i++) {
      const value = valuesApp[i];
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 30
      ) {
        value.value = { ...value.value, idElementParent };
        setValuesApp([...valuesApp]);
        console.log("values with new style:", [...valuesApp]);
      } else {
        const entityIdElement = getElement.find(
          (el) => el.name === newElementType
        );
        if (idElementParent) {
          const newValue = {
            tables: {
              tablesId: 3,
            },
            entityId: entityIdElement.elementId,
            objectId: selectedElement.objectId,
            attribute: {
              attributeId: 30,
            },
            dataTypeTableId: {
              dataTypeId: 2,
              type: "number_table",
            },
            value: idElementParent,
          };
          setValuesApp([...valuesApp, newValue]);
          console.log("values with new style:", [...valuesApp, newValue]);
        }
      }
    }
  };

  // Size Element
  const [sizeWidth, setSizeWidth] = useState("");
  const [sizeHeight, setSizeHeight] = useState("");

  const changeSizeWidth = (e) => {
    setSizeWidth(e.target.value);
  };

  const changeSizeHeight = (e) => {
    setSizeHeight(e.target.value);
  };

  const changeSize = (e) => {
    e.preventDefault();

    const newElement = {
      ...selectedElement,
      style: {
        ...selectedElement.style,
        width: `${sizeWidth}px`,
        height: `${sizeHeight}px`,
      },
    };
    setElements(
      elements.map((el) => (el.id === selectedElement.id ? newElement : el))
    );
    setSelectedElement(newElement);

    //Add new element to the array of values
    for (let i = 0; i < valuesApp.length; i++) {
      const value = valuesApp[i];
      if (
        value.objectId === selectedElement.objectId &&
        value.attribute.attributeId === 45
      ) {
        value.value = {
          ...value.value,
          width: `${sizeWidth}px`,
          height: `${sizeHeight}px`,
        };
        setValuesApp([...valuesApp]);
        console.log("values with new style:", [...valuesApp]);
      } else {
        const entityIdElement = getElement.find(
          (el) => el.name === newElementType
        );
        const newValue = {
          tables: {
            tablesId: 3,
          },
          entityId: entityIdElement.elementId,
          objectId: selectedElement.objectId,
          attribute: {
            attributeId: 45,
          },
          dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
          },
          value: { width: `${sizeWidth}px`, height: `${sizeHeight}px` },
        };
        setValuesApp([...valuesApp, newValue]);

        console.log("values with new style:", [...valuesApp, newValue]);
      }
    }
  };

  // Handle Function Code Change
  const handleFunctionCodeChange = (e) => {
    setFunctionCode(e.target.value);
  };

  // Apply Function to Element
  const applyFunctionToElement = () => {
    if (selectedElement) {
      const newFunctionString = functionCode;

      const newElement = {
        ...selectedElement,
        function: newFunctionString,
      };
      setElements(
        elements.map((el) => (el.id === selectedElement.id ? newElement : el))
      );
      setSelectedElement(newElement);

      // Add new element to the array of values
      for (let i = 0; i < valuesApp.length; i++) {
        const value = valuesApp[i];
        if (
          value.objectId === selectedElement.objectId &&
          value.attribute.attributeId === 52
        ) {
          value.value = newFunctionString;
          setValuesApp([...valuesApp]);
          console.log("values with new style:", [...valuesApp]);
        } else {
          const entityIdElement = getElement.find(
            (el) => el.name === newElementType
          );
          const newValue = {
            tables: {
              tablesId: 3,
            },
            entityId: entityIdElement.elementId,
            objectId: selectedElement.objectId,
            attribute: {
              attributeId: 52,
            },
            dataTypeTableId: {
              dataTypeId: 1,
              type: "string_table",
            },
            value: newFunctionString,
          };
          setValuesApp([...valuesApp, newValue]);
          console.log("values with new style:", [...valuesApp, newValue]);
      }
    }
    }
  };

  return (
    <div className={styles.editCreateContainer}>
      <div className={styles.mainContent}>
        <Sidebar
          handleNewElementChange={handleNewElementChange}
          newElementType={newElementType}
          addNewElement={addNewElement}
          getElement={getElement}
        />
        <ModalControlPanel
          selectedElement={selectedElement}
          showIsSrc={showIsSrc}
          inputNewSrcElement={inputNewSrcElement}
          handleInputChangeSrc={handleInputChangeSrc}
          handleSrcElementChange={handleSrcElementChange}
          inputNewElementText={inputNewElementText}
          handleInputChange={handleInputChange}
          handleTextElementChange={handleTextElementChange}
          handleFunctionCodeChange={handleFunctionCodeChange}
          applyFunctionToElement={applyFunctionToElement}
          showColorPicker={showColorPicker}
          toggleColorPicker={toggleColorPicker}
          handleColorTextChangeElement={handleColorTextChangeElement}
          showColorBgPicker={showColorBgPicker}
          toggleColorBackGroundPicker={toggleColorBackGroundPicker}
          handleColorBgChangeElement={handleColorBgChangeElement}
          positionX={positionX}
          changePositionX={changePositionX}
          positionY={positionY}
          changePositionY={changePositionY}
          changePosition={changePosition}
          sizeWidth={sizeWidth}
          changeSizeWidth={changeSizeWidth}
          sizeHeight={sizeHeight}
          changeSizeHeight={changeSizeHeight}
          changeSize={changeSize}
          deleteElement={deleteElement}
          deselectElement={deselectElement}
        />
        <PagePreview
          elements={elements}
          selectElement={handleSelectElement} // Asegúrate que esto es una función
          functionCode={functionCode}
        />
        <AiAssistant />
      </div>
    </div>
  );
};

export default CreateApp;
