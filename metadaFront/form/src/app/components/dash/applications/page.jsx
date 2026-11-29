"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useLocation } from "react-router-dom";
import "../css/style.css";
import { SketchPicker } from 'react-color';
import apiEndpoints from '../../../../config/apiEndpoints.json';

export default function Dashboard() {
  const { appId } = useParams();
  const [app, setApp] = useState([]);
  const [customer, setCustomer] = useState(1);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const customerId = queryParams.get("customerId");
  const [elements, setElements] = useState([]);
  const [forObjectId, setForObjectId] = useState(0);
  const [functionCode, setFunctionCode] = useState(''); // Estado para el código de la función


  // Get Data Customer
  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setCustomer([]);
        const response = await axios.get(
          apiEndpoints.customer.getCustomerById.replace('{customerId}', customerId)
        );
        setCustomer(response.data);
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
        setApp([]);
        const response = await axios.get(
          apiEndpoints.apps.getAppById.replace('{appId}', appId)
        );
        setApp(response.data);
      } catch (error) {
        // setError('Error fetching app data');
        console.error("Error fetching app:", error);
      } finally {
        // setLoading(false);
      }
    };
    fetchGetApp();
  }, [appId]);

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

  // Saved App
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const submitter = e.nativeEvent.submitter;
    if (submitter && submitter.id === "submitSavedPage") {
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
    } else {

    }
  };

  function SavedApp(appId, tittle, domain, valuesApp) {
    const data = {
      appId: appId,
      tittle: tittle,
      domain: domain,
      status: true,
      values: valuesApp,
      customer: {
        customerId: 1,
        name: customer.name,
        phone: customer.phone,
        status: customer.status,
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

  // Compile APP
  const handleCompile = () => {
    const domainCompileApp = app.domain;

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

  const [valuesApp, setValuesApp] = useState([]);
  useEffect(() => {
    if (Array.isArray(app.values)) {
      setValuesApp(app.values);
      console.log(app);
    } else {
      // console.error('app.values no es un array');
    }
  }, [app, app.values]);

  // Get ObjectId continue
  useEffect(() => {
    if (Array.isArray(app.values) && app.values.length > 0) {
      console.log("app.values:", app.values);
      const maxObjectId = Math.max(
        ...app.values.map((value) => Number(value.objectId))
      );
      setForObjectId(maxObjectId);
    } else {
      console.error("app.values no es un array o está vacío");
    }
  }, [app.values]);

  // Selected Element
  const [selectedElement, setSelectedElement] = useState(null);

  // Color text Picker
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Color text Picker
  const [showColorBgPicker, setShowColorBgPicker] = useState(false);


  // Select Element
  const selectElement = (group) => {
    verifyImg(group);
    setSelectedElement(group);
    setInputNewElementText("");
    setPositionX("");
    setPositionY("");
    setSizeWidth("");
    setSizeHeight("");
    setShowColorPicker(false);
    setShowColorBgPicker(false);

    if (group.dataElement.style === undefined) {

    } else {
      // Get the background of the element and asign to the state
      const styleString = group.dataElement.style;
      const backgroundMatch = styleString.match(/background=([^,]+)/);
      const backgroundValue = backgroundMatch ? backgroundMatch[1] : null;
      setBackgroundValueSelected(backgroundValue);

      // Get the color of the element and asign to the state
      const colorMatch = styleString.match(/color=([^,]+)/);
      const colorValue = colorMatch ? colorMatch[1] : null;
      setcolorValueSelected(colorValue);
    }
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
    setElements(elements.filter((el) => el.id !== selectedElement.objectId));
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

  // Handle New Element
    const handleNewElementChange = (e) => {
        setNewElementType(e.target.value);
    };

    // Add New Element in PageDraw
    const [newElementType, setNewElementType] = useState(""); //Identify the type of element to add

    const addNewElement = () => {
        const selectedElement = getElement.find((el) => el.name === newElementType);
        console.log("Selected Element:", selectedElement);
        if (!selectedElement) {
        console.error("Element not found:", newElementType);
        return;
        }

        // Incrementing ObjectId before using it
        setForObjectId((prevObjectId) => {
        const currentObjectId = Number(prevObjectId);
        if (isNaN(currentObjectId)) {
            console.error("prevObjectId is not a number:", prevObjectId);
            return prevObjectId; // Return the previous value if it's not a number
        }
        const newObjectId = currentObjectId + 1;
        console.log("NewObjectId", newObjectId);

        // Create new elements with the new objectId
        const newElementWithId = {
            tables: {
            tablesId: 3,
            },
            entityId: selectedElement.elementId,
            objectId: newObjectId,
            attribute: {
            attributeId: 18,
            label: "id",
            },
            dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table", //verify and change that id saved in number_table
            },
            value: newObjectId.toString(),
        };

        const newElementWithInnerText = {
            tables: {
            tablesId: 3,
            },
            entityId: selectedElement.elementId,
            objectId: newObjectId,
            attribute: {
            attributeId: 51,
            label: "innerText",
            },
            dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
            },
            value: selectedElement.name,
        };

        // Update app status with new items
        setApp((prevApp) => {
            const updatedValues = [
            ...prevApp.values,
            newElementWithId,
            newElementWithInnerText,
            ];
            return {
            ...prevApp,
            values: updatedValues,
            };
        });

        return newObjectId;
        });
    };

  // Handle Text Element
      // Text For Element
          const [inputNewElementText, setInputNewElementText] = useState("");

    // Change Text element
        const handleInputChange = (e) => {
            setInputNewElementText(e.target.value);
        };

        const handleTextElementChange = () => {
            const newText = inputNewElementText;

            setApp((prevApp) => {
            let updated = false;
            const updatedValues = prevApp.values.map((value) => {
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
                const newValue = {
                tables: {
                    tablesId: 3,
                },
                entityId: selectedElement.elementId,
                objectId: selectedElement.objectId,
                attribute: {
                    attributeId: 51,
                    label: "innerText",
                },
                dataTypeTableId: {
                    dataTypeId: 1,
                    type: "string_table",
                },
                value: newText,
                };
                updatedValues.push(newValue);
            }

            return {
                ...prevApp,
                values: updatedValues,
            };
            });

            setSelectedElement((prev) => ({ ...prev, text: newText }));
        };

    // Handle Src Element
          // Show Or Hide Src
            const [showIsSrc, setShowIsSrc] = useState(null);

            const verifyImg = (group) => {
                if (
                group.entityId === 19 ||
                group.entityId === 20 ||
                group.entityId === 21
                ) {
                setShowIsSrc(true);
                } else {
                setShowIsSrc(false);
                }
            };
    
        const [inputNewSrcElement, setInputNewSrcElement] = useState('');

        const handleInputChangeSrc = (e) => {
            setInputNewSrcElement(e.target.value);
        };

        const handleSrcElementChange = () => {
            const newText = inputNewSrcElement;

            setApp((prevApp) => {
            let updated = false;
            const updatedValues = prevApp.values.map((value) => {
                if (
                value.objectId === selectedElement.objectId &&
                value.attribute.attributeId === 41
                ) {
                updated = true;
                return { ...value, value: newText };
                }
                return value;
            });

            if (!updated) {
                const newValue = {
                tables: {
                    tablesId: 3,
                },
                entityId: selectedElement.elementId,
                objectId: selectedElement.objectId,
                attribute: {
                    attributeId: 41,
                    label: "src",
                },
                dataTypeTableId: {
                    dataTypeId: 1,
                    type: "string_table",
                },
                value: newText,
                };
                updatedValues.push(newValue);
            }

            return {
                ...prevApp,
                values: updatedValues,
            };
            });

            setSelectedElement((prev) => ({ ...prev, text: newText }));
        };



// Color
    // Variable Select Element Style Background
    const [backgroundValueSelected, setBackgroundValueSelected] = useState("");

    // Variable Select Element Style Color
    const [colorValueSelected, setcolorValueSelected] = useState("");

    // Toggle Color Text Picker
        const toggleColorBackGroundPicker = () => {
            setShowColorBgPicker(!showColorBgPicker);
        };
        
    // Variable used to store the new text Color
    const [colorValueNew, setColorValueNew] = useState("");

    // Handle Style Color Text Element
    const handleColorTextChangeElement = () => {
        console.log(selectedElement);
        if (!colorValueNew) {
        console.error("colorValueNew es null");
        return;
        }

        const newColor = colorValueNew;

        const updatedValuesApp = valuesApp.map((valuesTotalApp) => {
        if (
            valuesTotalApp.objectId === selectedElement.objectId &&
            valuesTotalApp.attribute.attributeId === 45
        ) {
            // Verificar si valuesTotalApp.value.value es una cadena
            if (typeof valuesTotalApp.value.value === "string") {
            // Eliminar la propiedad color si existe
            const styleString = valuesTotalApp.value.value.replace(
                /^\{|\}$/g,
                ""
            );
            const styleObject = styleString.split(",").reduce((acc, style) => {
                const [key, value] = style.split("=");
                if (key.trim() !== "color") {
                acc[key.trim()] = value.trim();
                }
                return acc;
            }, {});

            // Agregar el nuevo color
            styleObject.color = newColor;

            // Convertir el objeto de estilo de nuevo a cadena
            const newStyleString = `{${Object.entries(styleObject)
                .map(([key, value]) => `${key}=${value}`)
                .join(", ")}}`;

            return {
                ...valuesTotalApp,
                value: { ...valuesTotalApp.value, value: newStyleString },
            };
            } else {
            console.error(
                "valuesTotalApp.value.value no es una cadena:",
                valuesTotalApp.value.value
            );
            }
        }
        return valuesTotalApp;
        });

        const elementExists = updatedValuesApp.some(
        (valuesTotalApp) =>
            valuesTotalApp.objectId === selectedElement.objectId &&
            valuesTotalApp.attribute.attributeId === 45
        );

        if (!elementExists) {
        const newValue = {
            tables: {
            tablesId: 3,
            },
            entityId: selectedElement.entityId,
            objectId: selectedElement.objectId,
            attribute: {
            attributeId: 45,
            },
            dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
            },
            value: { value: `{color=${newColor}}` },
        };
        updatedValuesApp.push(newValue);
        }

        setValuesApp(updatedValuesApp);
        setApp((prevApp) => ({ ...prevApp, values: updatedValuesApp }));
    }; 

    // Toggle Color Picker
        const toggleColorPicker = () => {
            setShowColorPicker(!showColorPicker);
        };

    //Variable used to store the new color
    const [BackgroundColorValueNew, setBackgroundColorValueNew] = useState("");

    // Handle Style Color BG Element
    const handleColorBgChangeElement = () => {
        if (!BackgroundColorValueNew) {
        console.error("BackgroundColorValueNew es null");
        return;
        }

        const newColor = BackgroundColorValueNew;

        const updatedValuesApp = valuesApp.map((valuesTotalApp) => {
        if (
            valuesTotalApp.objectId === selectedElement.objectId &&
            valuesTotalApp.attribute.attributeId === 45
        ) {
            // Verificar si valuesTotalApp.value.value es una cadena
            if (typeof valuesTotalApp.value.value === "string") {
            // Eliminar la propiedad color si existe
            const styleString = valuesTotalApp.value.value.replace(
                /^\{|\}$/g,
                ""
            );
            const styleObject = styleString.split(",").reduce((acc, style) => {
                const [key, value] = style.split("=");
                if (key.trim() !== "background") {
                acc[key.trim()] = value.trim();
                }
                return acc;
            }, {});

            // Agregar el nuevo color
            styleObject.background = newColor;

            // Convertir el objeto de estilo de nuevo a cadena
            const newStyleString = `{${Object.entries(styleObject)
                .map(([key, value]) => `${key}=${value}`)
                .join(", ")}}`;

            return {
                ...valuesTotalApp,
                value: { ...valuesTotalApp.value, value: newStyleString },
            };
            } else {
            console.error(
                "valuesTotalApp.value.value no es una cadena:",
                valuesTotalApp.value.value
            );
            }
        }
        return valuesTotalApp;
        });

        const elementExists = updatedValuesApp.some(
        (valuesTotalApp) =>
            valuesTotalApp.objectId === selectedElement.objectId &&
            valuesTotalApp.attribute.attributeId === 45
        );

        if (!elementExists) {
        const newValue = {
            tables: {
            tablesId: 3,
            },
            entityId: selectedElement.entityId,
            objectId: selectedElement.objectId,
            attribute: {
            attributeId: 45,
            },
            dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
            },
            value: { value: `{background=${newColor}}` },
        };
        updatedValuesApp.push(newValue);
        }

        setValuesApp(updatedValuesApp);
        setApp((prevApp) => ({ ...prevApp, values: updatedValuesApp }));
    };

  // Change Position Element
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

    console.log("click");
    console.log("position", positionX, positionY);

    const updatedValuesApp = valuesApp.map((valuesTotalApp) => {
      if (
        valuesTotalApp.objectId === selectedElement.objectId &&
        valuesTotalApp.attribute.attributeId === 45
      ) {
        // Verify if valuesTotalApp.value.value is string
        if (typeof valuesTotalApp.value.value === "string") {
          // Verify if valuesTotalApp.value.value is string
          const styleString = valuesTotalApp.value.value.replace(
            /^\{|\}$/g,
            ""
          );
          const styleObject = styleString.split(",").reduce((acc, style) => {
            const [key, value] = style.split("=");
            if (key.trim() !== "transform") {
              acc[key.trim()] = value.trim();
            }
            return acc;
          }, {});

          // Add new position
          styleObject.transform = `translateX(${positionX}px) translateY(${positionY}px)`;

          // Convert object style of new chain
          const newStyleString = `{${Object.entries(styleObject)
            .map(([key, value]) => `${key}=${value}`)
            .join(", ")}}`;

          return {
            ...valuesTotalApp,
            value: { ...valuesTotalApp.value, value: newStyleString },
          };
        } else {
          console.error(
            "valuesTotalApp.value.value no es una cadena:",
            valuesTotalApp.value.value
          );
        }
      }
      return valuesTotalApp;
    });

    const elementExists = updatedValuesApp.some(
      (valuesTotalApp) =>
        valuesTotalApp.objectId === selectedElement.objectId &&
        valuesTotalApp.attribute.attributeId === 45
    );

    if (!elementExists) {
      const newValue = {
        tables: {
          tablesId: 3,
        },
        entityId: selectedElement.entityId,
        objectId: selectedElement.objectId,
        attribute: {
          attributeId: 45,
        },
        dataTypeTableId: {
          dataTypeId: 1,
          type: "string_table",
        },
        value: {
          value: `{transform=translateX(${positionX}px) translateY(${positionY}px)}`,
        },
      };
      updatedValuesApp.push(newValue);
    }

    setValuesApp(updatedValuesApp);
    setApp((prevApp) => ({ ...prevApp, values: updatedValuesApp }));

    setPositionX("");
    setPositionY("");

    // function children
    // childrenElement(positionX, positionY);
  };

  // Function Children Element
//   const childrenElement = (x, y) => {
//     const newElementX = parseInt(x, 10);
//     const newElementY = parseInt(y, 10);
//     let idElementParent = null;

//     // verify if the new element is on the same position as an existing element
//     for (const element of elements) {
//       const elementStyle = element.style.transform || "";
//       const match = elementStyle.match(
//         /translateX\((\d+)px\) translateY\((\d+)px\)/
//       );
//       if (match) {
//         const elementX = parseInt(match[1], 10);
//         const elementY = parseInt(match[2], 10);

//         if (newElementX === elementX && newElementY === elementY) {
//           idElementParent = element.id;
//           console.log("hola mundo", element);
//           console.log(idElementParent);
//           break;
//         }
//       }
//     }

//     // Add new element to the array of values with position
//     for (let i = 0; i < valuesApp.length; i++) {
//       const value = valuesApp[i];
//       if (
//         value.objectId === selectedElement.objectId &&
//         value.attribute.attributeId === 30
//       ) {
//         value.value = { ...value.value, idElementParent };
//         setValuesApp([...valuesApp]);
//         console.log("values with new style:", [...valuesApp]);
//       } else {
//         const entityIdElement = getElement.find(
//           (el) => el.name === newElementType
//         );
//         if (idElementParent) {
//           const newValue = {
//             tables: {
//               tablesId: 3,
//             },
//             entityId: entityIdElement.elementId,
//             objectId: selectedElement.objectId,
//             attribute: {
//               attributeId: 30,
//             },
//             dataTypeTableId: {
//               dataTypeId: 2,
//               type: "number_table",
//             },
//             value: idElementParent,
//           };
//           setValuesApp([...valuesApp, newValue]);
//           console.log("values with new style:", [...valuesApp, newValue]);
//         }
//       }
//     }
//   };

    // Change Size Element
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

        const updatedValuesApp = valuesApp.map((valuesTotalApp) => {
        if (
            valuesTotalApp.objectId === selectedElement.objectId &&
            valuesTotalApp.attribute.attributeId === 45
        ) {
            // Verify if valuesTotalApp.value.value is string
            if (typeof valuesTotalApp.value.value === "string") {
            // Verify if valuesTotalApp.value.value is string
            const styleString = valuesTotalApp.value.value.replace(
                /^\{|\}$/g,
                ""
            );
            const styleObject = styleString.split(",").reduce((acc, style) => {
                const [key, value] = style.split("=");
                if (key.trim() !== "width" && key.trim() !== "height") {
                acc[key.trim()] = value.trim();
                }
                return acc;
            }, {});

            // Add new size
            styleObject.width = `${sizeWidth}px`;
            styleObject.height = `${sizeHeight}px`;

            // Convert object style of new chain
            const newStyleString = `{${Object.entries(styleObject)
                .map(([key, value]) => `${key}=${value}`)
                .join(", ")}}`;

            return {
                ...valuesTotalApp,
                value: { ...valuesTotalApp.value, value: newStyleString },
            };
            } else {
            console.error(
                "valuesTotalApp.value.value no es una cadena:",
                valuesTotalApp.value.value
            );
            }
        }
        return valuesTotalApp;
        });

        const elementExists = updatedValuesApp.some(
        (valuesTotalApp) =>
            valuesTotalApp.objectId === selectedElement.objectId &&
            valuesTotalApp.attribute.attributeId === 45
        );

        if (!elementExists) {
        const newValue = {
            tables: {
            tablesId: 3,
            },
            entityId: selectedElement.entityId,
            objectId: selectedElement.objectId,
            attribute: {
            attributeId: 45,
            },
            dataTypeTableId: {
            dataTypeId: 1,
            type: "string_table",
            },
            value: { value: `{width=${sizeWidth}px, height=${sizeHeight}px}` },
        };
        updatedValuesApp.push(newValue);
        }

        setValuesApp(updatedValuesApp);
        setApp((prevApp) => ({ ...prevApp, values: updatedValuesApp }));
    };

  // Handle Function Code Change
  const handleFunctionCodeChange = (e) => {
    setFunctionCode(e.target.value);
  };

  // Apply Function to Element
  const applyFunctionToElement = () => {
    if (selectedElement) {
        const newFunctionString = functionCode.toString();
        console.log("newFunctionString", newFunctionString);
        
        const updatedValuesApp = valuesApp.map((valuesTotalApp) => {
            if (valuesTotalApp.objectId === selectedElement.objectId && valuesTotalApp.attribute.attributeId === 52) {
                return { ...valuesTotalApp, value: newFunctionString };
            }
            return valuesTotalApp;
        });

        const elementExists = updatedValuesApp.some(
            (valuesTotalApp) =>
                valuesTotalApp.objectId === selectedElement.objectId &&
                valuesTotalApp.attribute.attributeId === 52
        );

        if (!elementExists) {
            const newValue = {
                tables: {
                    tablesId: 3,
                },
                entityId: selectedElement.entityId,
                objectId: selectedElement.objectId,
                attribute: {
                    attributeId: 52,
                    label: "function",
                },
                dataTypeTableId: {
                    dataTypeId: 5,
                    type: "clob_table",
                },
                value: newFunctionString,
            };
            updatedValuesApp.push(newValue);
        }

        setValuesApp(updatedValuesApp);
        setApp((prevApp) => ({ ...prevApp, values: updatedValuesApp }));
    }
};

  return (
    <div>
      <nav>
        <ul>
          <li>
            <a href={`/dash/${customer.customerId}`}>back</a>
          </li>
        </ul>
      </nav>

      {/* Panel CreateApp */}
      <div id="panelCreateApp">
        {/* Render Data App */}
        <div id="createAppPageDraw">
          <div id="createApp">
            <form id="formCreateApp" onSubmit={handleFormSubmit}>
              <div id="dataPageInfoTittleAndDomain">
                {/* Data App */}
                <h1>{app.tittle}</h1>
                <p>{app.domain}</p>
                <p>{app.status ? "Active" : "Inactive"}</p>
                <p>Creator: {customer.name}</p>

                <br />
                <button id="submitSavedPage" type="submit">
                  SAVED PAGE
                </button>

                <button onClick={handleCompile}>Compile</button>
              </div>

              {/* Render Data Values App */}
              {/* Visual Page */}
              <div id="drawPage">
                {Array.isArray(app.values) &&
                  app.values.length > 0 &&
                  Object.values(
                    app.values.reduce((acc, element) => {
                      if (element.value.value == undefined) {
                        if (!acc[element.objectId]) {
                          acc[element.objectId] = {
                            ...element,
                            dataElement: {},
                          };
                        }
                        if (element.attribute.attributeId === 45) {
                          const styleValue = element.value.replace(
                            /^\{|\}$/g,
                            ""
                          );
                          acc[element.objectId].dataElement.style = styleValue;
                        } else if (element.attribute.attributeId === 51) {
                          acc[element.objectId].dataElement.text =
                            element.value;
                        } else if (element.attribute.attributeId === 41) {
                          acc[element.objectId].dataElement.src = element.value;
                        } else if (element.attribute.attributeId === 18) {
                          acc[element.objectId].dataElement.id = element.value;
                        } else if (element.attribute.attributeId === 60) {
                          acc[element.objectId].dataElement.functionCode = element.value;
                      }else {
                          acc[element.objectId].dataElement[
                            element.attribute.label
                          ] = element.value;
                        }
                        return acc;
                      } else {
                        if (!acc[element.objectId]) {
                          acc[element.objectId] = {
                            ...element,
                            dataElement: {},
                          };
                        }
                        if (element.attribute.attributeId === 45) {
                          const styleValue = element.value.value.replace(
                            /^\{|\}$/g,
                            ""
                          );
                          acc[element.objectId].dataElement.style = styleValue;
                        } else if (element.attribute.attributeId === 51) {
                          acc[element.objectId].dataElement.text =
                            element.value.value;
                        } else if (element.attribute.attributeId === 41) {
                          acc[element.objectId].dataElement.src =
                            element.value.value;
                        } else if (element.attribute.attributeId === 18) {
                          acc[element.objectId].dataElement.id =
                            element.value.value;
                        }else if (element.attribute.attributeId === 60) {
                          acc[element.objectId].dataElement.functionCode = element.value.value;
                        } else {
                          acc[element.objectId].dataElement[
                            element.attribute.label
                          ] = element.value.value;
                        }
                        return acc;
                      }
                    }, {})
                  ).map((group) => {
                    const nameElement = getElement.find(
                      (el) => el.elementId === group.entityId
                    );
                    const ElementTag = nameElement.name; // ElementName
                    let StyleElement = {}; // StyleElement
                    if (group.dataElement.style) {
                      try {
                        // Convert style to style object
                        group.dataElement.style.split(",").forEach((style) => {
                          const [key, value] = style.split("=");
                          if (key && value) {
                            StyleElement[key.trim()] = value.trim();
                          }
                        });
                      } catch (error) {
                        console.error("Error parsing style:", error);
                      }
                    }

                    // Handle the function code
                    const handleClick = () => {
                      selectElement(group);
                      if (group.dataElement.function) {
                          const newFunction = new Function("event", group.dataElement.function);
                          newFunction();
                      }else {
                          console.error("No function code", group.dataElement.id);
                      }
                  };


                    switch (ElementTag) {
                      // case element void
                      case "input":
                        return (
                          <ElementTag
                            key={group.objectId}
                            id={group.objectId}
                            placeholder={group.dataElement.text}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          />
                        );
                      case "textarea":
                        return (
                          <ElementTag
                            key={group.objectId}
                            placeholder={group.dataElement.text}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          />
                        );
                      case "select":
                        return (
                          <ElementTag
                            key={group.objectId}
                            placeholder={group.dataElement.text}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          />
                        );
                      case "img":
                        return (
                          <ElementTag
                            key={group.objectId}
                            id={group.objectId}
                            src={group.dataElement.src}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          />
                        );
                      case "br":
                        return (
                          <ElementTag
                            key={group.objectId}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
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
                            key={group.objectId}
                            id={group.objectId}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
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
                            key={group.objectId}
                            id={group.objectId}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => 
                              {selectElement(group);
                              const newFunction = new Function("event", functionCode);
                              newFunction();
                            }}
                          >
                            {group.dataElement.text}
                          </ElementTag>
                        );
                      case "button":
                        return (
                            <ElementTag
                            key={group.objectId}
                            id={group.objectId}
                            style={{ ...StyleElement, position: 'absolute', zIndex: group.objectId }}
                            onClick={handleClick}
                          >
                            {group.dataElement.text}
                          </ElementTag>
                        );
                      case "audio":
                        return (
                          <ElementTag
                            key={group.objectId}
                            id={group.objectId}
                            controls
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          >
                            <source
                              src={group.dataElement.src}
                              type="audio/mpeg"
                            />
                            Your browser does not support the audio element.
                          </ElementTag>
                        );
                      case "video":
                        return (
                          <ElementTag
                            key={group.objectId}
                            id={group.objectId}
                            controls
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          >
                            <source
                              src={group.dataElement.src}
                              type="video/mp4"
                            />
                            Your browser does not support the video tag.
                          </ElementTag>
                        );
                      case "div":
                        return (
                          <ElementTag
                            key={group.objectId}
                            id={group.objectId}
                            style={{
                              ...StyleElement,
                              position: "absolute",
                              zIndex: group.objectId,
                            }}
                            onClick={() => selectElement(group)}
                          >
                            {group.dataElement.text}
                          </ElementTag>
                        );
                      default:
                        return console.error(
                          "ElementTag no encontrado:",
                          ElementTag
                        );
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
              <button className="buttonAddNewElement" onClick={addNewElement}>
                Add Element
              </button>
            </div>

            {/* SHOW CONTROL PANEL FOR EDIT ELEMENT*/}
            {selectedElement && (
              <div>
                <h2>Style Elements</h2>
                {/* Text Element Or SRC */}
                {showIsSrc ? (
                  <>
                    <label htmlFor="">Src</label>
                    <br />
                    <input
                      htmlFor=""
                      placeholder={selectedElement.dataElement.src}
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
                      placeholder={selectedElement.dataElement.text}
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
                  value={functionCode}
                  onChange={handleFunctionCodeChange}
                />
                <br />
                <button onClick={applyFunctionToElement}>Apply Function</button>

                {/* Button Color Text Element */}
                <label htmlFor="buttonPickerBg">Color Text: </label>
                <button
                  className="buttonPicker"
                  style={{
                    backgroundColor: colorValueSelected,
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
                    color={colorValueNew}
                    onChangeComplete={(color) => setColorValueNew(color.hex)}
                  />
                )}
                <button onClick={handleColorTextChangeElement}>
                  Change Color Text
                </button>
                {/* Button BackGround Color Element */}
                <label htmlFor="buttonPickerBg">BackGround Color: </label>
                <button
                  className="buttonPicker"
                  id="buttonPickerBg"
                  style={{
                    backgroundColor: backgroundValueSelected,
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
                    background={BackgroundColorValueNew}
                    onChangeComplete={(background) =>
                      setBackgroundColorValueNew(background.hex)
                    }
                  />
                )}
                <button onClick={handleColorBgChangeElement}>
                  Change Background Color
                </button>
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
  );
}
