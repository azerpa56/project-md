import React from 'react'
import Organizer from '../Organizer'

export default function BodySection(props) {
  return (
    <>
      <Organizer sections={props.section.sections} element_id={0}/>
    </>
  )
}
