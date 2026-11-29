import React from 'react'
import axios from 'axios';
import data from '../file.json';
import data_upload from '../file_upload.json';

import ReactLoading from "react-loading";
const EFormMetadataContext = React.createContext({});

export function useMetadata (){
    return React.useContext(EFormMetadataContext);
}



export default function EformMetadataProvider({ children }) {

    const [metadata, setMetadata] = React.useState({});
    const [done, setDone] = React.useState(false);
    //make an api call to get the metadata use the useeffect hook

    let api = ()=>{
        axios.get('/eform/api/v1/html')
            .then((response) => {
                setMetadata(response.data);
            })
            .catch((error) => {
                setMetadata(data);
                console.log(error);
            })
            .finally(() => {
                setDone(true);
                console.log('finally');
            });
    }
    React.useEffect(() => {
        
        api();
    }, []);

    return (
        <>
            {!done ? <div className="container d-flex align-items-center justify-content-center" style={{ "marginTop": "40vh" }} >
                <ReactLoading type="spokes" color="#0000FF"
                    height={150} width={150} />
            </div> :
            
                <EFormMetadataContext.Provider value={metadata}>
                    {children}
                </EFormMetadataContext.Provider>
            }
        </>
    )
}

