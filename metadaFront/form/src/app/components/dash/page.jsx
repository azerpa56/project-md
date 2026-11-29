"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams, useNavigate } from "react-router-dom";
import { SketchPicker } from "react-color";
import "./css/style.css";
import apiEndpoints from '../../../config/apiEndpoints.json';

export default function Dashboard() {
  const { customerId } = useParams();
  const [customer, setCustomer] = useState([]);
  const [app, setApp] = useState([]);
  const [elements, setElements] = useState([]);
  const [tittle, setTittle] = useState("");
  const [domain, setDomain] = useState("");
  const [valuesApp, setValuesApp] = useState([]);
  const [objectId, setObjectId] = useState(0);
  const navigate = useNavigate();
  const [functionCode, setFunctionCode] = useState("");

  // Get Data Customer
  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setCustomer([]);
        const response = await axios.get(
          apiEndpoints.customer.getCustomerById.replace('{customerId}', customerId)
        );
        setCustomer(response.data);
        console.log(customerId)
      } catch (error) {
        console.error("Error fetching customer:", error);
      }
    };

    if (customerId) {
      fetchCustomer();
    }
  }, [customerId]);

  // Get Data Apps
  useEffect(() => {
    const fetchGetApp = async () => {
      try {
        setApp([]); // Limpiar el estado antes de actualizarlo
        const response = await axios.get(
          apiEndpoints.customer.getAppCustomers.replace('{customerId}', customerId)
        );
        setApp(response.data);
        console.log("THIS IS APP:", response.data);
      } catch (error) {
        console.error("Error fetching app:", error);
      }
    };
    fetchGetApp();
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

  // Get Data Attributes
  const [getAttributes, setGetAttributes] = useState([]);

  useEffect(() => {
    const fetchAttributes = async () => {
      try {
        const response = await axios.get(apiEndpoints.attributes.get);
        setGetAttributes(response.data);
      } catch (error) {
        console.error('Error fetching element:', error);
      }
    };

    fetchAttributes();
  }, []);

  // Get Data DataTypeTable
  const [getDataTypeTable, setGetDataTypeTable] = useState([]);

  useEffect(() => {
    const fetchDataTypeTable = async () => {
      try {
        const response = await axios.get(apiEndpoints.dataTypeIds.get);
        setGetDataTypeTable(response.data);
      } catch (error) {
        console.error('Error fetching DataTypeTable:', error);
      }
    };

    fetchDataTypeTable();
  }, []);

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

if (selectedElement.name === 'img' || selectedElement.name === 'audio' || selectedElement.name === 'video') {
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

  };


  // SAVED PAGE
  const handleSavePage = () => {
    console.log("Save Page");
    console.log("Values:", valuesApp);
    SavedApp(tittle, domain, valuesApp, customer, setApp, app, navigate);
  };

  // EVENT WITH CLICK IN BUTTON SAVED PAGE
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const submitter = e.nativeEvent.submitter;
    if (submitter && submitter.id === "submitSavedPage") {
      handleSavePage();
    } else {
    }
  };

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
    <div>
      <div>
        <header id="headerPrincipal">
          {/* NAV */}
          <nav>
            <ul>
              <li>
                <a href="/">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 512 512"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="32"
                      d="M249.38 336 170 256l79.38-80m-68.35 80H342"
                    ></path>
                    <path
                      fill="none"
                      strokeMiterlimit="10"
                      strokeWidth="32"
                      d="M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z"
                    ></path>
                  </svg>
                </a>
              </li>
            </ul>
          </nav>

          {/* DATA USER */}
          <h2>Welcome, {customer.name}</h2>
        </header>

        {/* Chose Select Create App or Select */}
        <div id="selectCreateApp" className="container">
          {/* Choose App */}
          {/* <div id='selectApp' className={isSelectAppVisible ? 'activeSelectApp' : 'inactiveSelectApp'}> */}
          <div
            id="selectApp"
            className={
              isSelectAppVisible ? "inactiveSelectApp" : "activeSelectApp"
            }
          >
            <div id="selectAppSection">
              <h2>Select Your Apps</h2>

              {/* Button Change Select */}
              <button onClick={toggleSections}>Create App</button>
              {app.length > 0 ? (
                app.map(
                  (
                    application // Cambié 'aplications' a 'application' por convención
                  ) => (
                    <div key={application.appId}>
                      {" "}
                      {/* Asegura que 'appId' sea único y definido */}
                      <Link
                        id="linkSelectApp"
                        to={`/applications/${application.appId}?customerId=${customer.customerId}`}
                      >
                        <button id="buttonSelectApp">
                          <h3>{application.tittle}</h3>
                          <label>Domain: {application.domain}</label>
                          <br />
                          <label>
                            Status: {application.status ? "Active" : "Inactive"}
                          </label>
                        </button>
                      </Link>
                    </div>
                  )
                )
              ) : (
                <p>No applications available</p>
              )}
            </div>
          </div>

          {/* Panel CreateApp */}
          {/* <div id='panelCreateApp' className={isSelectAppVisible ? 'inactiveCreateApp' : 'activeCreateApp'}> */}
          <div
            id="panelCreateApp"
            className={
              isSelectAppVisible ? "activeCreateApp" : "inactiveCreateApp"
            }
          >
            <h2 id="tittleCreateNewApp">Create New App</h2>
            <div id="boxButtonChangeSelectApp">
              <button id="buttonChangeSelectApp" onClick={toggleSections}>
                Select App
              </button>
            </div>
            <div id="createAppPageDraw">
              {/* Create App */}
              <div id="createApp">
                <form id="formCreateApp" onSubmit={handleFormSubmit}>
                  <div id="dataPageInfoTittleAndDomain">
                    <label htmlFor="tittle">Tittle App:</label>
                    <input
                      type="text"
                      id="tittle"
                      name="tittle"
                      value={tittle}
                      onChange={(e) => setTittle(e.target.value)}
                    />
                    <br />
                    <label htmlFor="domain">Domain App:</label>
                    <input
                      type="domain"
                      id="domain"
                      name="domain"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                    />
                    <br />
                    <button id="submitSavedPage" type="submit">
                      SAVED PAGE
                    </button>
                  </div>

                  {/* Visual Page */}
                  <div id="drawPage">
                    {/* read elements */}
                    {elements.map((element) => {
                      const ElementTag = element.name;
                      switch (ElementTag) {
                        // case element void
                        case "input":
                          return (
                            <ElementTag
                              key={element.objectId}
                              placeholder={element.text}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            />
                          );
                        case "textarea":
                          return (
                            <ElementTag
                              key={element.objectId}
                              placeholder={element.text}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            />
                          );
                        case "select":
                          return (
                            <ElementTag
                              key={element.objectId}
                              placeholder={element.text}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            />
                          );
                        case "img":
                          return (
                            <ElementTag
                              key={element.objectId}
                              src={element.text}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            />
                          );
                        case "br":
                          return (
                            <ElementTag
                              key={element.objectId}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            />
                          );
                        //<-- element with two etiquets -->
                        //element whitout text
                        case "header":
                        case "section":
                        case "article":
                        case "nav":
                        case "footer":
                        case "aside":
                        case "form":
                          return (
                            <ElementTag
                              key={element.objectId}
                              id={element.objectId}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            ></ElementTag>
                          );
                        // element with text
                        case "p":
                        case "label":
                        case "li":
                        case "ul":
                        case "ol":
                        case "h1":
                        case "h2":
                        case "h3":
                        case "h4":
                        case "h5":
                        case "h6":
                          return (
                            <ElementTag
                              key={element.objectId}
                              id={element.objectId}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            >
                              {element.text}
                            </ElementTag>
                          );
                        case "button":
                          return (
                            <ElementTag
                              key={element.objectId}
                              id={element.objectId}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => {
                                selectElement(element);
                                const newFunction = new Function(
                                  "event",
                                  functionCode
                                );
                                newFunction();
                              }}
                            >
                              {element.text}
                            </ElementTag>
                          );
                        case "audio":
                          return (
                            <ElementTag
                              key={element.objectId}
                              id={element.objectId}
                              controls
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            >
                              <source src={element.text} type="audio/mpeg" />
                              Your browser does not support the audio element.
                            </ElementTag>
                          );
                        case "video":
                          return (
                            <ElementTag
                              key={element.objectId}
                              id={element.objectId}
                              controls
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            >
                              <source src={element.text} type="video/mp4" />
                              Your browser does not support the video tag.
                            </ElementTag>
                          );
                        case "div":
                          return (
                            <ElementTag
                              key={element.objectId}
                              id={element.objectId}
                              style={{
                                ...element.style,
                                position: "absolute",
                                zIndex: element.objectId,
                              }}
                              onClick={() => selectElement(element)}
                            >
                              {element.text}
                            </ElementTag>
                          );
                        default:
                          return null;
                      }
                    })}
                  </div>
                </form>
              </div>

              {/* Modal Control Panel */}
              <div id="modal">
                <h2>Control Panel</h2>

                {/* Add New Element */}
                <div className="windowNewElement">
                  <h3>Add New Element</h3>
                  <select
                    name="newElement"
                    id="newElement"
                    onChange={handleNewElementChange}
                    value={newElementType}
                  >
                    <option value="">-</option>
                    {getElement.map((listElements) => (
                      <option key={listElements.id} value={listElements.name}>
                        {listElements.name}
                      </option>
                    ))}
                  </select>
                  <button
                    className="buttonAddNewElement"
                    onClick={addNewElement}
                  >
                    Add Element
                  </button>
                </div>

                {/* Condicionalmente renderizar las secciones de estilo y atributos */}
                {selectedElement && (
                  <div>
                    <h2>Style Elements</h2>
                    {/* Text Element */}
                    {showIsSrc ? (
                      <>
                        <label htmlFor="">Src</label>
                        <br />
                        <input
                          htmlFor=""
                          placeholder={selectedElement.text}
                          value={inputNewSrcElement}
                          onChange={handleInputChangeSrc}
                        />
                        <br />
                        <button onClick={handleSrcElementChange}>
                          Asigned SRC
                        </button>
                      </>
                    ) : (
                      <>
                        <label htmlFor="">Text</label>
                        <br />
                        <input
                          htmlFor=""
                          placeholder={selectedElement.text}
                          value={inputNewElementText}
                          onChange={handleInputChange}
                        />
                        <br />
                        <button onClick={handleTextElementChange}>
                          Change Text
                        </button>
                      </>
                    )}
                    {/* Function Element */}
                    <label htmlFor="functionCode">Function Code:</label>
                    <br />
                    <textarea
                      id="functionCode"
                      // value={functionCode}
                      onChange={handleFunctionCodeChange}
                    />
                    <br />
                    <button onClick={applyFunctionToElement}>
                      Apply Function
                    </button>
                    {/* Button Color Text Element */}
                    <label htmlFor="buttonPickerBg">Color Text: </label>
                    <button
                      className="buttonPicker"
                      style={{
                        backgroundColor: selectedElement.style.color,
                        width: "30%",
                        height: "5%",
                      }}
                      onClick={toggleColorPicker}
                    >
                      {showColorPicker ? "Close" : ""}
                    </button>{" "}
                    <br />
                    {/* Show Color Text Element */}
                    {showColorPicker && (
                      <SketchPicker
                        color={selectedElement.style.color}
                        onChangeComplete={handleColorTextChangeElement}
                      />
                    )}
                    {/* Button BackGround Color Element */}
                    <label htmlFor="buttonPickerBg">BackGround Color: </label>
                    <button
                      className="buttonPicker"
                      id="buttonPickerBg"
                      style={{
                        backgroundColor: selectedElement.style.background,
                        width: "30%",
                        height: "5%",
                      }}
                      onClick={toggleColorBackGroundPicker}
                    >
                      {showColorBgPicker ? "Close" : ""}
                    </button>{" "}
                    <br />
                    {/* Show Color BackGround Element */}
                    {showColorBgPicker && (
                      <SketchPicker
                        background={selectedElement.style.background}
                        onChangeComplete={handleColorBgChangeElement}
                      />
                    )}
                    {/* Position Element */}
                    <label htmlFor="position">Position</label>
                    <br />
                    <input
                      type="text"
                      value={positionX}
                      placeholder="Position X"
                      onChange={changePositionX}
                    />
                    <input
                      type="text"
                      value={positionY}
                      placeholder="Position Y"
                      onChange={changePositionY}
                    />
                    <button onClick={changePosition}>Change Position</button>
                    {/* Size element */}
                    <label htmlFor="size">Size</label>
                    <br />
                    <input
                      type="text"
                      value={sizeWidth}
                      placeholder="Size Width"
                      onChange={changeSizeWidth}
                    />
                    <input
                      type="text"
                      value={sizeHeight}
                      placeholder="Size Height"
                      onChange={changeSizeHeight}
                    />
                    <button onClick={changeSize}>Change Size</button>
                    {/* Button Delete Element */}
                    <button
                      className="buttonDeleteElement"
                      variant="contained"
                      color="secondary"
                      onClick={deleteElement}
                    >
                      Delete Element
                    </button>
                    {/* Button Deselect element */}
                    <button
                      className="buttonDeselectElement"
                      variant="contained"
                      color="secondary"
                      onClick={deselectElement}
                    >
                      Change Ready
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
