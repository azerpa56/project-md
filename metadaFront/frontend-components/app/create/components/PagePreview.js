// app/edit-create/components/PagePreview.js
import React from "react";
import styles from "./PagePreview.module.css";

const PagePreview = ({ elements, selectElement, functionCode }) => {
  return (
    <div className={styles.previewContainer}>
      <h2>Page Preview</h2>
      {/* <div className={styles.previewContent} dangerouslySetInnerHTML={{ __html: content }} /> */}
      <div className={styles.previewContent}>
        {elements.map((element) => {
          const ElementTag = element.name;
          switch (ElementTag) {
            case "input":
            case "textarea":
            case "select":
            case "br":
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
                <img
                  key={element.objectId}
                  src={element.text}
                  style={{
                    ...element.style,
                    position: "absolute",
                    zIndex: element.objectId,
                  }}
                  onClick={() => selectElement(element)}
                  alt=""
                />
              );
            // Elementos sin texto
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
            // Elementos con texto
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
            case "button":
              return (
                <button
                  key={element.objectId}
                  id={element.objectId}
                  style={{
                    ...element.style,
                    position: "absolute",
                    zIndex: element.objectId,
                  }}
                  onClick={() => {
                    if (typeof selectElement === "function") {
                      selectElement(element);
                    }
                    if (functionCode) {
                      // Ejecuta la función si existe código
                      // eslint-disable-next-line no-new-func
                      const newFunction = new Function("event", functionCode);
                      newFunction();
                    }
                  }}
                >
                  {element.text}
                </button>
              );
            case "audio":
              return (
                <audio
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
                </audio>
              );
            case "video":
              return (
                <video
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
                </video>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};

export default PagePreview;
