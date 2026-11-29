'use client'
import "./page.css";
import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Principal() {
  const [pageData, setPageData] = useState([]);
  const [error, setError] = useState(null);
  const [apiUrl, setApiUrl] = useState('');
  const [domainInput, setDomainInput] = useState(''); // Estado para el input del dominio

  const fetchData = (url) => {
    axios(url)
      .then(response => {
        setPageData(response.data);
        console.log(response.data);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setError('Error fetching data');
      });
  };

  const handleSearch = () => {
    if (domainInput.trim()) {
      const newUrl = `http://localhost:8080/master/${domainInput}`;
      setApiUrl(newUrl);
      fetchData(newUrl);
    }
  };

  // useEffect(() => {
  //   const currentPath = window.location.pathname.slice(1); // Elimina la barra inicial "/"
  //   const domainToSearch = currentPath || 'default.com'; // Si no hay nada, usa un dominio por defecto
  //   console.log('Dominio a buscar:', domainToSearch); // Verifica el dominio que estás buscando
  //   const newUrl = `http://localhost:8080/master/${domainToSearch}`;
  //   setApiUrl(newUrl);
  //   fetchData(newUrl); // Llama a fetchData automáticamente al cargar la página
  // }, []); // El array vacío asegura que se ejecute solo una vez al montar el componente

  const voidElements = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'];

  const parseStyleString = (styleString) => {
    return styleString.replace(/[{}]/g, '').split(',').reduce((acc, style) => {
      const [key, value] = style.split('=').map(item => item.trim());
      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {});
  };

  const renderElements = (elements) => {
    return elements.map((element) => {
      const { element_name, element_children, attributes } = element;
      const ElementTag = element_name;

      const props = { style: { position: 'absolute' } }; // Default style
      let innerText = null;

      attributes.forEach(attr => {
        if (attr.attributeName === 'style') {
          const styleObject = parseStyleString(attr.attributeValue);
          props.style = { ...props.style, ...styleObject }; // Merge styles
        } else if (attr.attributeName.toLowerCase() === 'innertext') {
          innerText = attr.attributeValue;
        } else if (attr.attributeName.toLowerCase() === 'function') {
          // Parse and assign the function dynamically
          try {
            const func = new Function(attr.attributeValue); // Create a new function
            props.onClick = func; // Assign it to the onClick event
          } catch (error) {
            console.error('Error parsing function:', error);
          }
        } else {
          props[attr.attributeName] = attr.attributeValue;
        }
      });

      if (ElementTag === 'img' && innerText) {
        props.src = innerText;
      }

      if (voidElements.includes(ElementTag)) {
        return <ElementTag key={element.element_id} {...props} />;
      }

      return (
        <ElementTag key={element.element_id} {...props}>
          {innerText}
          {element_children && element_children.length > 0 && renderElements(element_children)}
        </ElementTag>
      );
    });
  };

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Ingrese un dominio"
          value={domainInput}
          onChange={(e) => setDomainInput(e.target.value)}
        />
        <button onClick={handleSearch}>Buscar</button>
      </div>
      {pageData.sections && pageData.sections.map((section, index) => (
        <div key={index}>
          {renderElements([section])}
        </div>
      ))}
    </div>
  );
}