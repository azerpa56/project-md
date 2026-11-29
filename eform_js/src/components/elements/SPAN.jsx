import React from 'react'
import Organizer from '../Organizer'
import {createChildArray} from '../../components/Handlers';

export default function SPAN(props) {

  let child_array = createChildArray(props.attributes?.child_array);

  return (
    <span 
        className={props.attributes.className}
        id={props.attributes.id}
    >
      {props.attributes.innerText}
    {child_array?.map(child =>{
      return  <Organizer element_id = {child} sections={props?.sections}></Organizer>
    })}
    </span>
  )
}
