import React from 'react'
import Organizer from '../Organizer'
import {createChildArray} from '../../components/Handlers';

export default function FOOTER(props) {

    let child_array = createChildArray(props.attributes?.child_array);

  return (
    <footer
        className={props.attributes.className}
        id={props.attributes.id}
    >
        {props.attributes.innerText}
        {child_array?.map(child =>{
            return  <Organizer key={child} element_id = {child} sections={props?.sections}></Organizer>
        })}
      
    </footer>
  )
}
