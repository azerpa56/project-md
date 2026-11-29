import React from 'react'
import { useDataEntry } from '../../contexts/DataEntryProvider';



export default function OPTION(props) {


  return (
    <option
        className={props.attributes.className}
        id={props.attributes.id}
        value={props.attributes.value}
        
    >
        {props.attributes.innerText}
      
    </option>
  )
}
