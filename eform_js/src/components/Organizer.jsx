import React from 'react'
import Div from './elements/Div';
import A from './elements/A';
import SPAN from './elements/SPAN';
import NAV from './elements/NAV';
import IMG from './elements/IMG';
import LABEL from './elements/LABEL';
import FORM from './elements/FORM';
import INPUT from './elements/INPUT';
import SELECT from './elements/SELECT';
import OPTION from './elements/OPTION';
import FOOTER from './elements/FOOTER';
import P from './elements/P';
import BUTTON from './elements/BUTTON';
import SIGNATURE from './elements/SIGNATURE';
import AUDIO_RECOGNIZER from './special_elements/AudioRecognizer';
import {today, minDate, maxDate} from './MetadataFunctions';

export default function Organizer(props) {

    //all type of html elements
    const ELEMENTS = {
        DIV:'div',
        A:'a',
        SPAN:'span',
        INPUT:'input',
        NAV:'nav',
        IMG:'img',
        LABEL:'label',
        FORM:'form',
        SELECT:'select',
        OPTION:'option',
        FOOTER:'footer',
        P:'p',
        BUTTON:'button',
        SIGNATURE:'signature',
        AUDIO_RECOGNIZER:'speechText'
    }

    //all type of html attributes
    const ATTRIBUTES = {
        CLASSNAME:'className',
        ID:'id',
        TYPE:'type',
        INNER_TEXT:'innerText',
        SRC:'src',
        WIDTH:'width',
        HEIGHT:'height',
        ALT:'alt',
        FOR:'for',
        ACTION:'action',
        VALUE:'value',
        JSON_FIELD:'json_field',
        DISABLED:'disabled',
        HREF:'href'
    }
    const VALIDATIONS = {
        MIN:'minvalue',
        MIN_LENGTH:'minlength',
        MAX:'maxvalue',
        MAX_LENGTH:'maxlength',
        REQUIRED:'required'
    }

    const FUNCTIONS = {
        TODAY:'today',
        MIN_DATE:'minDate',
        MAX_DATE:'maxDate' 
    }

    let extractAttributes = (section) =>{
        let elementAttributes = {
            className:'',
            id:'',
            name:'',
            type:'',
            child_array:'',
            innerText:'',
            src:'',
            width:'',
            height:'',
            alt:'',
            for:'',
            action:'',
            field_id:'',
            value:'',
            json_field:'',
            disabled:false,
            type:'',
            href:''
        }
        
        elementAttributes.child_array = section.child_array
        elementAttributes.field_id = section.field_id
        section?.attributes.forEach(attribute => {
            switch(attribute.attribute_desc){
                case ATTRIBUTES.CLASSNAME:
                    elementAttributes.className = attribute.attribute_value
                    break;
                case ATTRIBUTES.ID:
                    elementAttributes.id = attribute.attribute_value
                    break;
                case ATTRIBUTES.TYPE:
                    elementAttributes.type = attribute.attribute_value
                    break;
                case ATTRIBUTES.INNER_TEXT:
                    elementAttributes.innerText = attribute.attribute_value
                    break;
                case ATTRIBUTES.SRC:
                    elementAttributes.src = attribute.attribute_value
                    break;
                case ATTRIBUTES.WIDTH:
                    elementAttributes.width = attribute.attribute_value
                    break;
                case ATTRIBUTES.HEIGHT:
                    elementAttributes.height = attribute.attribute_value
                    break;
                case ATTRIBUTES.ALT:
                    elementAttributes.alt = attribute.attribute_value
                    break;
                case ATTRIBUTES.FOR:
                    elementAttributes.for = attribute.attribute_value
                    break;
                case ATTRIBUTES.ACTION:
                    elementAttributes.action = attribute.attribute_value
                    break;
                case ATTRIBUTES.VALUE:
                    elementAttributes.value = attribute.attribute_value
                    break;
                case ATTRIBUTES.JSON_FIELD:
                    elementAttributes.json_field = attribute.attribute_value
                    break;
                case ATTRIBUTES.DISABLED:
                    elementAttributes.disabled = true;
                    break;
                case ATTRIBUTES.HREF:
                    elementAttributes.href = attribute.attribute_value;
                    break;
                default:
                    // console.log('attribute not handled: '+attribute.attribute_desc)
            }
        });
        
        return elementAttributes;
    }

    let functions = (functionAndArg) =>{
        let params = functionAndArg.split(':');
        let func = params[0];
        let arg = params[1];
        switch(func){
            case FUNCTIONS.TODAY:
                console.log('today')
                return today();
            case FUNCTIONS.MIN_DATE:
                return minDate(arg);
            case FUNCTIONS.MAX_DATE:
                return maxDate(arg);
            default:
                return functionAndArg;
        }
    }
    let extractValidations = (section) =>{
        let validations = {
            min_length:'',
            max_length:'',
            min:'',
            max:'',
            required:false
        }
        section?.field_validation.map(validation =>{
            switch(validation.field_desc){
                case VALIDATIONS.MAX:
                    validations.max = functions(validation.emr_form_validation_value)
                    break;
                case VALIDATIONS.MAX_LENGTH:
                    validations.max_length = functions(validation.emr_form_validation_value)
                    break;
                case VALIDATIONS.MIN:
                    validations.min = functions(validation.emr_form_validation_value)
                    break;
                case VALIDATIONS.MIN_LENGTH:
                    validations.min_length = functions(validation.emr_form_validation_value)
                    break;
                case VALIDATIONS.REQUIRED:
                    validations.required = true
                    break;
            }
        })
        return validations;
    }

  return (
    <>
        {props?.sections.map(section =>{
            if(props.element_id==section.element_id ){
                switch(section?.body_element_tag){
                    case ELEMENTS.DIV:
                        return <Div key={section.element_id} attributes = {extractAttributes(section)}  sections={props?.sections}/>        
                    case ELEMENTS.A:
                        return <A key={section.element_id} attributes = {extractAttributes(section)}  sections={props?.sections}/>
                    case ELEMENTS.SPAN:
                        return <SPAN key={section.element_id} attributes = {extractAttributes(section)}  sections={props?.sections}/>
                    case ELEMENTS.NAV:
                        return <NAV key={section.element_id} attributes = {extractAttributes(section)}  sections={props?.sections}/>
                    case ELEMENTS.IMG:
                        return <IMG key={section.element_id} attributes = {extractAttributes(section)}/>
                    case ELEMENTS.LABEL:
                        return <LABEL key={section.element_id} attributes = {extractAttributes(section)}  sections={props?.sections}/>
                    case ELEMENTS.FORM:
                        return <FORM key={section.element_id} attributes = {extractAttributes(section)}  sections={props?.sections}/>
                    case ELEMENTS.INPUT:
                        return <INPUT key={section.element_id} attributes = {extractAttributes(section)} validations={extractValidations(section)}/>
                    case ELEMENTS.SELECT:
                        return <SELECT key={section.element_id} attributes = {extractAttributes(section)} sections={props?.sections} validations={extractValidations(section)}/>
                    case ELEMENTS.OPTION:
                        return <OPTION key={section.element_id} attributes = {extractAttributes(section)}/>
                    case ELEMENTS.FOOTER:
                        return <FOOTER key={section.element_id} attributes = {extractAttributes(section)} sections={props?.sections}/>
                    case ELEMENTS.P:
                        return <P key={section.element_id} attributes = {extractAttributes(section)} sections={props?.sections}/>
                    case ELEMENTS.BUTTON:
                        return <BUTTON key={section.element_id} attributes = {extractAttributes(section)} sections={props?.sections}/>
                    case ELEMENTS.SIGNATURE:
                        return <SIGNATURE key={section.element_id} attributes = {extractAttributes(section)} type={ELEMENTS.SIGNATURE} validations={extractValidations(section)}/>
                    case ELEMENTS.AUDIO_RECOGNIZER:
                        return <AUDIO_RECOGNIZER key={section.element_id} attributes = {extractAttributes(section)} type={ELEMENTS.AUDIO_RECOGNIZER} validations={extractValidations(section)}/>
                }
            }
            
        })}
        {/* {JSON.stringify(props.sections)} */}
    </>
    
  )
}
