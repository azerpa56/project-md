import React from 'react';
import Organizer from '../Organizer';
import {createChildArray} from '../../components/Handlers';

export default function LABEL(props) {

    let child_array = createChildArray(props.attributes?.child_array);
  return (
    <label
        htmlFor={props.attributes.for}
        id={props.attributes.id}
        className={props.attributes.className}
    >
        {props.attributes.innerText}
        {child_array?.map(child =>{
            return  <Organizer element_id = {child} sections={props?.sections}></Organizer>
        })}
      
    </label>
  )
}
