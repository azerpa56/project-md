import React from 'react'
import { useMetadata } from '../contexts/EformMetadataProvider'
import NavbarSection from './sections/NavbarSection'
import BodySection from './sections/BodySection'
import FooterSection from './sections/FooterSection'

export default function Structure() {
    const metadata = useMetadata();
  return (
    <>
        {metadata?.eform[0]?.html.map(section =>{
            if(section?.element_tag=='nav'){
                return <NavbarSection key={section?.order_id} section={section}/>
            }else if(section?.element_tag=='body'){
                return <BodySection key={section?.order_id} section={section}/>
            }else if (section?.element_tag=='footer'){
                return <FooterSection key={section?.order_id} section={section}/>
            }
        })} 
    </>
  )
}
