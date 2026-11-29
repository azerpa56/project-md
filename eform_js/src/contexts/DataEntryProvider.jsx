import React from 'react'
import { radioHandler, checkboxHandler, textHandler, signatureHandler, selectHandler, validBorder, validBorderTiming, fileHandler } from '../components/Handlers';
import { submit } from '../components/Handlers';


const initialState = [];

function reducer(dataEntry, action) {

    console.log('action: ', action);
    document.getElementsByName(action.payload.name).forEach(e=>{
        e.animate(validBorder, validBorderTiming);
    });
    switch (action.type) {
        case ACTIONS.RADIO_HANDLER:
            return radioHandler(action, dataEntry);
        case ACTIONS.CHECKBOX_HANDLER:
            return checkboxHandler(action, dataEntry);
        case ACTIONS.TEXT_HANDLER:
            return textHandler(action, dataEntry);
        case ACTIONS.NUMBER_HANDLER:
            return textHandler(action, dataEntry);
        case ACTIONS.DATE_HANDLER:
            return textHandler(action, dataEntry);
        case ACTIONS.SELECT_HANDLER:
            return selectHandler(action, dataEntry);
        case ACTIONS.SUBMIT:
            return submit(action,dataEntry);
        case ACTIONS.SIGNATURE_HANDLER:
            return signatureHandler(action, dataEntry);
        case ACTIONS.FILE:
            return fileHandler(action, dataEntry);
        default:
            return dataEntry;
    }
}

export const ACTIONS = {
    RADIO_HANDLER: 'radio',
    CHECKBOX_HANDLER: 'checkbox',
    TEXT_HANDLER: 'text',
    NUMBER_HANDLER: 'number',
    DATE_HANDLER: 'date',
    SIGNATURE_HANDLER: 'signature',
    SELECT_HANDLER: 'select',
    OPTION_HANDLER: 'option',
    SUBMIT: 'submit',
    FILE: 'file',
}


const DataEntryContext = React.createContext();

export function useDataEntry() {
    return React.useContext(DataEntryContext);
}

export default function DataEntryProvider({ children }) {

    const [dataEntry, dispatch] = React.useReducer(reducer, initialState);


    function stateHandler(action, payload) {

        dispatch({ type: action, payload: { 
            id: payload.id,
            value: payload.value, 
            name: payload.name, 
            type: payload.type, 
            checked: payload.checked, 
            required: payload.required,
            min: payload.min,
            max: payload.max,
            minLength: payload.minLength,
            maxLength: payload.maxLength,
            file: payload.file,
            isLoading: payload.isLoading,
        } });
    }

    console.log('dataEntry: ', dataEntry);
    return (
        <>
            <DataEntryContext.Provider value={stateHandler}>
                {children}
            </DataEntryContext.Provider>
        </>
    )
}
