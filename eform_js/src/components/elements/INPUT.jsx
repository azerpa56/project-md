import React from 'react'
import { useDataEntry } from '../../contexts/DataEntryProvider'

export default function INPUT(props) {

  const dataEntryDispatch = useDataEntry();

  if (props.attributes.type === '' || props.attributes.type === undefined || props.attributes.type === null) {
    props.attributes.type = 'text';
  }

  let checked = props.attributes.json_field === props.attributes.id ? true : false;
  React.useEffect(() => {
    dataEntryDispatch(props.attributes.type,
      {
        id: '',
        value: '',
        name: props.attributes.field_id,
        type: props.attributes.type,
        required: props?.validations.required,
        min: props?.validations.min,
        max: props?.validations.max,
        minLength: props?.validations.min_lenght,
        maxLength: props?.validations.max_length,

      })
    if ((props.attributes.type === 'radio' || props.attributes.type === 'checkbox') && checked === true) {
      dataEntryDispatch(props.attributes.type,
        {
          id: props.attributes.id,
          value: props.attributes.json_field,
          checked: checked,
          name: props.attributes.field_id,
          type: props.attributes.type,
          required: props?.validations.required,
          min: props?.validations.min,
          max: props?.validations.max,
          minLength: props?.validations.min_lenght,
          maxLength: props?.validations.max_length,

        })
    }
    if ((props.attributes.type !== 'radio' && props.attributes.type !== 'checkbox') && props.attributes.json_field !== undefined && props.attributes.json_field !== null && props.attributes.json_field !== '') {
      dataEntryDispatch(props.attributes.type,
        {
          id: props.attributes.id,
          value: props.attributes.json_field,
          checked: checked,
          name: props.attributes.field_id,
          type: props.attributes.type,
          required: props?.validations.required,
          min: props?.validations.min,
          max: props?.validations.max,
          minLength: props?.validations.min_lenght,
          maxLength: props?.validations.max_length,
        })
    }

  }, [])

  return (
    <input
      id={props.attributes.id}
      className={props.attributes.className}
      type={props.attributes.type}
      disabled={props.attributes.disabled}
      name={props.attributes.field_id}
      defaultValue={props.attributes.json_field}
      defaultChecked={checked}
      min={props?.validations.min}
      max={props?.validations.max}
      minLength={props?.validations.min_lenght}
      maxLength={props?.validations.max_length}
      required={props?.validations.required}
      onChange={(e) => {

        checked = e.target.checked;
        dataEntryDispatch(props.attributes.type,
          {
            id: props.attributes.id,
            file: e.target.files,
            value: e.target.value,
            checked: e.target.checked,
            name: props.attributes.field_id,
            type: props.attributes.type,
            required: props?.validations.required,
            min: props?.validations.min,
            max: props?.validations.max,
            minLength: props?.validations.min_lenght,
            maxLength: props?.validations.max_length,
          })
      }}
    />

  )
}
