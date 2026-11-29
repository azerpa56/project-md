import React from 'react';
import Organizer from '../Organizer';
import {createChildArray} from '../../components/Handlers';
import { useDataEntry } from '../../contexts/DataEntryProvider'


export default function SELECT(props) {

  const dataEntryDispatch = useDataEntry();
  const selectRef = React.useRef();
    
  let child_array = createChildArray(props.attributes?.child_array);


React.useEffect(() => {
  const selectedOption = selectRef.current?.options[selectRef.current?.selectedIndex];
  const value = selectedOption.value;
  const innerText = selectedOption.innerText;
  const checked = selectRef.current.checked;
  if(props.attributes?.json_field){
    dataEntryDispatch('select',
            {
              id: props.attributes.field_id,
              value: innerText,
              checked:checked,
              name: value,
              type: 'select',
              required: props?.validations.required,
              min: props?.validations.min,
              max: props?.validations.max,
              minLength: props?.validations.min_lenght,
              maxLength: props?.validations.max_length,
            })
          }
      }, []);


  
  return (
    <select 
        ref={selectRef}
        className={props.attributes.className}
        id={props.attributes.id}
        disabled={props.attributes.disabled}
        defaultValue={props.attributes.json_field}
        name={props.attributes.field_id}
        onChange={(e) => {
          const selectedOption = e.target.options[e.target.selectedIndex];
          const value = selectedOption.value;
          const innerText = selectedOption.innerText;
          dataEntryDispatch('select',
            {
              id: value,
              value: innerText,
              checked: e.target.checked,
              name: props.attributes.field_id,
              type: 'select',
              required: props?.validations.required,
              min: props?.validations.min,
              max: props?.validations.max,
              minLength: props?.validations.min_lenght,
              maxLength: props?.validations.max_length,
            })
        }}
    >
        {props.attributes.innerText}
        {child_array?.map(child =>{
          return  <Organizer key={child} element_id = {child} sections={props?.sections}></Organizer>
        })}
    </select>
  )
}
