import React from 'react';
import Organizer from '../Organizer';
import {createChildArray} from '../../components/Handlers';

export default function FORM(props) {

  let child_array = createChildArray(props.attributes?.child_array);
  return (
    <form
        className={props.attributes.className}
        id={props.attributes.id}
        action={props.attributes.action}
    >
    {props.attributes.innerText}
    {child_array?.map(child =>{
      return  <Organizer key={child} element_id = {child} sections={props?.sections}></Organizer>
    })}
    </form>
  )
}
