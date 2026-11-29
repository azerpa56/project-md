import axios from 'axios';

export function radioHandler(action, dataEntry) {
    let data = dataEntry?.filter((entry) => {
        return entry.field_id !== action.payload.name
    })
    data.push(newDataEntry(action));
    return data;
}
export function checkboxHandler(action, dataEntry) {
    let entry = dataEntry?.find((entry) => { return entry.field_id === action.payload.name });
    dataEntry = dataEntry?.filter((entry) => { return entry.field_name !== action.payload.name });
    if (entry == undefined && action.payload.checked) {
        dataEntry.push(newDataEntry(action));
    } else {
        if (action.payload.checked) {
            dataEntry.forEach(element => {
                element.field_value = element.field_value.filter((value) => {
                    return value !== action.payload.id
                })
                if (element.field_id === action.payload.name) {
                    element.field_value.push(action.payload.id);
                }
            });
        } else {

            dataEntry?.forEach(element => {
                if (element.field_id === action.payload.name) {
                    element.field_value = element.field_value.filter((value) => {
                        return value !== action.payload.id
                    })
                }
                if (element.field_value.length === 0) {
                    dataEntry = dataEntry?.filter((entry) => { return entry.field_id !== element.field_id });
                }
            });
        }
    }
    return dataEntry;
}
export function textHandler(action, dataEntry) {
    dataEntry = dataEntry?.filter((entry) => { return entry.field_id !== action.payload.name });
    let value = [action.payload.value];
    dataEntry.push({
        field_id: action.payload.name,
        field_value: value,
        field_type: action.payload.type,
        field_madia: action.payload.media_type | '',
        required: action.payload.required,
        min: action.payload.min,
        max: action.payload.max,
        minLength: action.payload.minLength,
        maxLength: action.payload.maxLength,
    });
    return dataEntry;
}


let newDataEntry = (action) => {
    let value = [action.payload.id];
    return {
        field_id: action.payload.name,
        field_value: value,
        field_type: action.payload.type,
        field_madia: action.payload.media_type | '',
        field_lov_selected_txt: action.payload.name|'',
        required: action.payload.required,
        min: action.payload.min,
        max: action.payload.max,
        minLength: action.payload.minLength,
        maxLength: action.payload.maxLength,
    }
}

export function createChildArray(prop_array) {

    if (prop_array === '') {
        prop_array = null;
    }
    let child_array = prop_array?.split(",").map(child => {
        return Number(child)
    })

    return child_array;
}

export function signatureHandler(action, dataEntry) {
    dataEntry = dataEntry?.filter((entry) => { return entry.field_id !== action.payload.name });
    let value = [action.payload.value];
    dataEntry.push({
        field_id: action.payload.name,
        field_value: value,
        field_type: 'media',
        field_madia: 'image/png',
        required: action.payload.required,
        min: action.payload.min,
        max: action.payload.max,
        minLength: action.payload.minLength,
        maxLength: action.payload.maxLength,
    });

    return dataEntry;
}

export function selectHandler(action, dataEntry) {
    dataEntry = dataEntry?.filter((entry) => { return entry.field_id !== action.payload.id });
    let value = [action.payload.name];
    dataEntry.push({
        field_id: action.payload.id,
        field_value: value,
        field_type: action.payload.type,
        field_madia: action.payload.media_type | '',
        field_lov_selected_txt: action.payload.value,
        required: action.payload.required,
        min: action.payload.min,
        max: action.payload.max,
        minLength: action.payload.minLength,
        maxLength: action.payload.maxLength,
    });
    return dataEntry;
}

export function submit(action, dataEntry) {
    // alert('Form submitted successfully');
    action.payload.isLoading(true); 
    if(dataEntry===undefined||dataEntry===null||dataEntry.length===0){
        action.payload.isLoading(false);
        return dataEntry;
    }
    let isValid = true;
            let data = {
                form_data: dataEntry
            }
            dataEntry?.forEach(element => {
                document.getElementsByName(element.field_id).forEach(e=>{
                    e.animate(validBorder, validBorderTiming);
                });
                if(element.required){
                    element.field_value.forEach(value => {
                        if(value === ''||value===undefined||value===null){
                            isValid = false;
                            console.log('element: '+ element.required + ' ' + element.field_id); 
                            let elements = document.getElementsByName(element.field_id);
                            elements[0].scrollIntoView();
                            elements.forEach(e=>{
                                // e.scrollIntoView();
                                e.animate(invalidBorder, invalidBorderTiming);
                            }); 
                            action.payload.isLoading(false);   
                            return dataEntry;
                        } 
                    });
                }
            });
            if(!isValid){

                return dataEntry;
            } else { 
                let fileFlag = false 
                let file;
                dataEntry.forEach(element => {
                    if(element.field_type === 'file'){
                        file = element.file;
                        fileFlag = true;
                    }
                });
                if(fileFlag){
                    axios.post('/eform/api/v1/upload/azure', file, {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    })
                    .then((response) =>{
                        document.getElementById('fileResponse')?.remove();
                        const str = response.data;
                        const d = document.createElement("div");
                        d.id = "fileResponse";
                        d.innerHTML = str;
                        document.body.appendChild(d);
                        console.log('file response.data: '+response.data)
                        // window.open('/eform/idcs_logout', '_self');
                        dataEntry.forEach(element => {
                            if(element.field_type === 'file'){
                                element.field_type=null;
                                element.file = null;
 
                            }
                        });
                        return dataEntry;  
                    })
                    .catch((error) =>{
                        console.log(error) 
                        return dataEntry;
                    }).finally(() => {
                        action.payload.isLoading(false); 
                    }); 
                    return dataEntry;
                } else {
                    console.log('no file attached');
                    axios.post('/eform/api/v1/submit', data).then((response) => {
                        if (response.status == '200') {
                            alert('Form submitted successfully');
                            window.open('/eform/idcs_logout', '_self');
                            return [];
                        } else {
                            alert('Form submission failed');
                            return dataEntry;
                        }
                    }).catch((error) => {
                        alert('somthing went wrong');
                        console.log(error);
                        return dataEntry;
                    }).finally(() => {
                        action.payload.isLoading(false); 
                    });
                }
                
            }
}
export function fileHandler(action, dataEntry) {
    dataEntry = dataEntry?.filter((entry) => { return entry.field_id !== action.payload.name });

    if(action.payload?.file){ 
        const formData = new FormData();
        formData.append('file', action.payload?.file[0]);
        dataEntry.push({
            field_id: action.payload.id,
            field_type:'file',
            file:formData
        });
    }
    return dataEntry;
}

export const validBorder = [
    { transform: "scale(1)", border: "0.5px solid lightgray"  },
  ];
export const invalidBorder = [
    { transform: "scale(1)", border: "1px solid red"  },
    { transform: "scale(1.005)", border: "5px solid red" },
    { transform: "scale(1)", border: "3px solid red" },
  ];
  export  const invalidBorderTiming = {
    duration: 200,
    iterations: 3,
    fill: "forwards",
  };

  export const validBorderTiming = {
    duration: 200,
    iterations: 1,
    fill: "forwards",
  };

