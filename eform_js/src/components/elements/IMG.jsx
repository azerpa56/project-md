import React from 'react';
import image from '../../logo.png';


export default function IMG(props) {

  return (
    <img 
        className={props.attributes?.className}
        id={props.attributes?.id}
        src={image}
        width={props.attributes?.width}
        height={props.attributes?.height}
        alt={props.attributes?.alt}
    />
  )
}
