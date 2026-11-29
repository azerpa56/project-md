// app/edit-create/components/Sidebar.js
"use client";
import React, { useState, useEffect } from "react";
import styles from "./Sidebar.module.css";

const Sidebar = (props) => {
  const {
    addNewElement,
    newElementType,
    handleNewElementChange,
    getElement
  } = props;

  return (
    <div className={styles.sidebar}>
      <h3>Control Panel</h3>
      <div>
        <label htmlFor="addElement">Add New Element</label>
        <select
          id="addElement"
          onChange={handleNewElementChange}
          value={newElementType}
        >
          <option value="">-</option>
          {getElement.map((listElements, idx) => (
            <option key={listElements.id ?? idx} value={listElements.name}>
              {listElements.name}
            </option>
          ))}
          {/* Add more elements */}
        </select>
        <button className={styles.addElementButton} onClick={addNewElement}>
          Add Element
        </button>
      </div>
      {/* Add more control panel features */}
    </div>
  );
};

export default Sidebar;
