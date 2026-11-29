import React from 'react';
import  Organizer  from '../Organizer';

export default function NavbarSection(props) {
// const metadata = useMetadata()
  
return (
    <nav>
        <Organizer sections={props.section.sections} element_id={0}/>
    </nav>
  )
}
