import React from 'react'
import Organizer from '../Organizer';
import {createChildArray} from '../../components/Handlers';

export default function A(props) {

  
    let child_array = createChildArray(props.attributes?.child_array);

  return (
    <a href={props.attributes?.href} className={props.attributes.className}>
      {props.attributes.innerText}
      {child_array?.map(child =>{
        return <Organizer key={child} element_id = {child} sections={props?.sections}></Organizer>
    })}
    </a>
  )
}
