import React from 'react';

import EformMetadataProvider from './contexts/EformMetadataProvider';
import DataEntryProvider from './contexts/DataEntryProvider';
import Structure from './components/Structure';
import AudioRecognizer from './components/special_elements/AudioRecognizer';




export default function App() {
  

  
  return (
    <>

    {/* <AudioRecognizer></AudioRecognizer> */}
      <EformMetadataProvider>
        <DataEntryProvider>
          <Structure />
        </DataEntryProvider>
      </EformMetadataProvider>
    </>
  );
}

