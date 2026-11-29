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
    colorValueSelected,
    colorValueNew,
    backgroundValueSelected,
    setColorValueNew,
    setBackgroundColorValueNew,
    BackgroundColorValueNew,
    setBackgroundValueSelected,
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
          backgroundColor: colorValueSelected,
          width: "30%",
          height: "5%",
        }}
        onClick={toggleColorPicker}
      >
        {showColorPicker ? "Close" : ""}
      </button>{" "}
      <br />
      {showColorPicker && (
        <SketchPicker
          color={colorValueNew}
          onChangeComplete={(color) => setColorValueNew(color.hex)}
        />
      )}
      <button onClick={handleColorTextChangeElement}>Change Color Text</button>
      {/* Background Color */}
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
