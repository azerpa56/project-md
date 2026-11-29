import React from 'react';
import Organizer from '../Organizer';
import DOMPurify from 'dompurify';
import {createChildArray} from '../../components/Handlers';

export default function P(props) {

  // let child_array = createChildArray(props.attributes?.child_array);

const sanitizedHtml = DOMPurify.sanitize(props.attributes.innerText);
  return (
    <p
    className={props.attributes.className}
    id={props.attributes.id}
    dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    >
    {/* { props.attributes.innerText}
    {child_array?.map(child =>{
      return  <Organizer element_id = {child} sections={props?.sections}></Organizer>
    })} */}
    </p>
  )
}
