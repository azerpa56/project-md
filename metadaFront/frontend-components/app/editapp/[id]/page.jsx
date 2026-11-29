// app/edit-create/[id]/page.js
"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "./editpage.module.css"; // Create this CSS module
import Sidebar from "../components/Sidebar"; // Create this component
import PagePreview from "../components/PagePreview"; // Create this component
import AiAssistant from "../components/AiAssistant"; // Create this component
import apiEndpoints from "../../config/apiEndpoints"; // Adjust the path as necessary
import axios from "axios";
import ModalControlPanel from "../components/ControlPanel"; // Create this component
import { useAppContext } from "../../context/CreateAppContext";

const EditCreatePage = () => {
  const { setValuesAppCreate } = useAppContext();
  const {setAppContextValuesApp} = useAppContext();
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [app, setApp] = useState([]);
  const [objectId, setObjectId] = useState(0);
  const [functionCode, setFunctionCode] = useState("");
  const [elements, setElements] = useState([]);
  const [customerId, setCustomerId] = useState(null);
  const [forObjectId, setForObjectId] = useState(0);

  // Define Props ModalControlPanel
  const [selectedElement, setSelectedElement] = useState(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showColorBgPicker, setShowColorBgPicker] = useState(false);

  // New Element Type
  const [newElementType, setNewElementType] = useState("");

  const handleSelectElement = (element) => {
    setSelectedElement(element);
  };

  const handleNewElementChange = (e) => {
    setNewElementType(e.target.value);
  };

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

  // Get Data Apps
  useEffect(() => {
    const fetchGetApp = async () => {
      try {
        setApp([]);
        const response = await axios.get(
          apiEndpoints.apps.getAppById.replace("{appId}", id)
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
  }, [id]);

    const [valuesApp, setValuesApp] = useState([]);
  useEffect(() => {
    if (Array.isArray(app.values)) {
      setValuesApp(app.values);
    } else {
      // console.error('app.values no es un array');
    }
  }, [app, app.values]);

  // Get ObjectId continue
  useEffect(() => {
    if (Array.isArray(app.values) && app.values.length > 0) {
      const maxObjectId = Math.max(
        ...app.values.map((value) => Number(value.objectId))
      );
      setForObjectId(maxObjectId);
    } else {
      setForObjectId(0); // Set to 0 if no values are present
    }
  }, [app.values]);

      // Sincroniza valuesApp local con el contexto global cada vez que cambie
  useEffect(() => {
    setAppContextValuesApp(app);
    setValuesAppCreate(valuesApp);
  }, [app ,valuesApp, setAppContextValuesApp, setValuesAppCreate ]);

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
          colorValueSelected={colorValueSelected}
          setcolorValueSelected={setcolorValueSelected}
          backgroundValueSelected={backgroundValueSelected}
          setBackgroundValueSelected={setBackgroundValueSelected}
          colorValueNew={colorValueNew}
          setColorValueNew={setColorValueNew}
          BackgroundColorValueNew={backgroundValueSelected}
          setBackgroundColorValueNew={setBackgroundValueSelected}
          functionCode={functionCode}
          setFunctionCode={setFunctionCode}
        />
        <PagePreview
          app={app}
          elements={elements}
          selectElement={selectElement}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
          forObjectId={forObjectId}
          setForObjectId={setForObjectId}
          getElement={getElement}
          setGetElement={setGetElement}
          functionCode={functionCode}
          setFunctionCode={setFunctionCode}
        />
        <AiAssistant />
      </div>
    </div>
  );
};

export default EditCreatePage;
