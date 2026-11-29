import { SketchPicker } from "react-color";

export default function ModalControlPanel(props) {
  const {
    selectedElement,
    showIsSrc,
    inputNewSrcElement,
    handleInputChangeSrc,
    handleSrcElementChange,
    inputNewElementText,
    handleInputChange,
    handleTextElementChange,
    handleFunctionCodeChange,
    applyFunctionToElement,
    showColorPicker,
    toggleColorPicker,
    handleColorTextChangeElement,
    showColorBgPicker,
    toggleColorBackGroundPicker,
    handleColorBgChangeElement,
    positionX,
    changePositionX,
    positionY,
    changePositionY,
    changePosition,
    sizeWidth,
    changeSizeWidth,
    sizeHeight,
    changeSizeHeight,
    changeSize,
    deleteElement,
    deselectElement,
  } = props;

  if (!selectedElement) return null;

  return (
    <div id="modal">
      <h2>Control Panel</h2>
      {/* Text/Src Element */}
      {showIsSrc ? (
        <>
          <label>Src</label>
          <br />
          <input
            placeholder={selectedElement.text}
            value={inputNewSrcElement}
            onChange={handleInputChangeSrc}
          />
          <br />
          <button onClick={handleSrcElementChange}>Asigned SRC</button>
        </>
      ) : (
        <>
          <label>Text</label>
          <br />
          <input
            placeholder={selectedElement.text}
            value={inputNewElementText}
            onChange={handleInputChange}
          />
          <br />
          <button onClick={handleTextElementChange}>Change Text</button>
        </>
      )}
      {/* Function Element */}
      <label>Function Code:</label>
      <br />
      <textarea onChange={handleFunctionCodeChange} />
      <br />
      <button onClick={applyFunctionToElement}>Apply Function</button>
      {/* Color Text */}
      <label>Color Text: </label>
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
      </button>
      <br />
      {showColorPicker && (
        <SketchPicker
          color={selectedElement.style.color}
          onChangeComplete={handleColorTextChangeElement}
        />
      )}
      {/* Background Color */}
      <label>BackGround Color: </label>
      <button
        className="buttonPicker"
        style={{
          backgroundColor: selectedElement.style.background,
          width: "30%",
          height: "5%",
        }}
        onClick={toggleColorBackGroundPicker}
      >
        {showColorBgPicker ? "Close" : ""}
      </button>
      <br />
      {showColorBgPicker && (
        <SketchPicker
          color={selectedElement.style.background}
          onChangeComplete={handleColorBgChangeElement}
        />
      )}
      {/* Position */}
      <label>Position</label>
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
      {/* Size */}
      <label>Size</label>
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
      {/* Delete/Deselect */}
      <button className="buttonDeleteElement" onClick={deleteElement}>
        Delete Element
      </button>
      <button className="buttonDeselectElement" onClick={deselectElement}>
        Change Ready
      </button>
    </div>
  );
}