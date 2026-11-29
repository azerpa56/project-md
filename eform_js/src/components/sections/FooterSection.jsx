import React from 'react'
import Organizer from '../Organizer'

export default function FooterSection(props) {
  return (
    <footer>
            <Organizer sections={props.section.sections} element_id={0}/>
    </footer>
  )
}
