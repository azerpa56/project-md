import React from 'react'
import Organizer from '../Organizer'
import {createChildArray} from '../../components/Handlers';

export default function NAV(props) {

  let child_array = createChildArray(props.attributes?.child_array);

  return (
    <>
    <nav className={props.attributes.className}
    id={props.attributes.id}>
      {child_array?.map(child =>{
      return  <Organizer key={child} element_id = {child} sections={props?.sections}></Organizer>
    })}
    </nav>
    
</>
  )
}
