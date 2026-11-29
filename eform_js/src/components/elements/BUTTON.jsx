import React from 'react'
import Organizer from '../Organizer'
import { useDataEntry } from '../../contexts/DataEntryProvider';
import {createChildArray} from '../../components/Handlers';
import { Button, Spinner } from 'react-bootstrap';

export default function BUTTON(props) {

  const  dataEntryDispatch = useDataEntry();
  let child_array = createChildArray(props.attributes?.child_array);
  const [isLoading, setIsLoading] = React.useState(false);



  return (
    <>
    {isLoading ?<Button variant="primary" disabled >
                        <Spinner
                            as="span"
                            animation="grow"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                        />
                        Loading...
                    </Button> :
                    <button
                    className={props.attributes.className}
                    id={props.attributes.id}
                    type='button'
                    onClick={(e)=>{
                      dataEntryDispatch(props.attributes.type,
                        {
            
                          id:props.attributes.id,
                          value:e.target.value,
                          checked:e.target.checked,
                          name:props.attributes.field_id,
                          type:props.attributes.type,
                          isLoading:setIsLoading
                        });
                    }}
                >
                   {props.attributes.innerText}
                    {child_array?.map(child =>{
                        return  <Organizer key={child} element_id = {child} sections={props?.sections}></Organizer>
                    })} 
                </button>
                    } 

    </>
  )
}
