import React from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { useDataEntry } from '../../contexts/DataEntryProvider'


export default function SIGNATURE(props) {
    const  dataEntryDispatch = useDataEntry();
    
    const [data, setData] = React.useState('')
    const [width, setWidth] = React.useState(500);

    let sigPad = React.useRef({});
    
    function handleClear(event) {
        event.preventDefault();
        sigPad.current.clear();
        dataEntryDispatch(props.type,
            {
              id:props.attributes.id,
              value:'',
              name:props.attributes.field_id,
              type:props.attributes.type,
              media:'',
              required: props?.validations.required
            })
      }
    
    let save = () => {
       setData(sigPad.current.toDataURL());
       dataEntryDispatch(props.type,
        {
          id:props.attributes.id,
          value:sigPad.current.toDataURL(),
          name:props.attributes.field_id,
          type:props.attributes.type,
          media:sigPad.current.toDataURL(),
          required: props?.validations.required
        })
    }
    React.useEffect(() => {

        dataEntryDispatch(props.type,
            {
              id:props.attributes.id,
              value:props.attributes?.json_field?sigPad.current.toDataURL():'',
              name:props.attributes.field_id,
              type:props.attributes.type,
              media:props.attributes?.json_field?sigPad.current.toDataURL():'',
              required: props?.validations.required
            })
        setWidth(document.getElementById(props.attributes.field_id).offsetWidth - 20);
        sigPad.current.fromDataURL(props.attributes?.json_field);
    }, [])

    React.useLayoutEffect(() => {
        window.addEventListener('resize', () => {
            setWidth(document.getElementById(props.attributes.field_id).offsetWidth -20);
        });
        }
    )


    return (
        <>
            <div style={{border:'0.5px solid #ababab', borderRadius:'25px'}} className='mb-2 mt-4 ' id={props.attributes.field_id } name={props.attributes.field_id}>
                <SignatureCanvas 
                    ref={sigPad}
                    penColor='green'
                    clearOnResize={false}
                    canvasProps={{ width: width, height: 200, className: 'sigCanvas'}}
                    onEnd={save} 
                    />
            </div>
            <button onClick={handleClear} className='btn btn-danger col-2 container'>Clear</button>
        </>
    )
}
