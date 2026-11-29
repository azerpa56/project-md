// app/edit-create/components/PagePreview.js
import React from 'react';
import styles from './PagePreview.module.css';

const PagePreview = ({ app, selectElement, getElement, functionCode, setFunctionCode }) => {
  return (
    <div className={styles.previewContainer}>
      <h2>Page Preview</h2>
      <div className={styles.previewContent}>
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
                          console.log("Function executed for element:", group.dataElement.function);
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
    </div>
  );
};

export default PagePreview;