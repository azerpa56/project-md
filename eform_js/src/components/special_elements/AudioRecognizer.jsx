import React, { useEffect, useState, useRef } from 'react'
import { AudioConfig, SpeechConfig, SpeechRecognizer } from 'microsoft-cognitiveservices-speech-sdk';
import axios from 'axios';
import { useDataEntry } from '../../contexts/DataEntryProvider'


const sdk = require("microsoft-cognitiveservices-speech-sdk")

const getToke = () => {
    let params = new Object();
    console.log('getting token...')
    return axios.get(`/eform/api/v1/azure/token`).then((response) => {
        params.token = response.data.token;
        params.region = response.data.region;
        // console.log(JSON.stringify(params));
        return params;
    }).catch((error) => {
        console.log(error);
    });
}
// recognizer must be a global variable
let recognizer;
// let speechConfig;
export default function AUDIO_RECOGNIZER(props) {
    const dataEntryDispatch = useDataEntry();


    const [recognisedText, setRecognisedText] = useState("")
    const [recognisingText, setRecognisingText] = useState("")
    const [isRecognising, setIsRecognising] = useState(false)

    const textRef = useRef()



    const toggleListener = () => {
        if (!isRecognising) {
            startRecognizer()
        } else {
            stopRecognizer()
        }
    }

    React.useEffect(() => {

        var constraints = {
            video: false,
            audio: {
                channelCount: 1,
                sampleRate: 16000,
                sampleSize: 16,
                volume: 1
            }
        }
        const getMedia = async (constraints, speechConfig) => {
            let stream = null
            try {
                console.log('getting media...')
                stream = await navigator.mediaDevices.getUserMedia(constraints)
                console.log('Got MediaStream:', stream)
                createRecognizer(stream, speechConfig)
            } catch (err) {
                /* handle the error */
                alert(err)
                console.log(err)
            }
        }

        getToke().then((params) => {
            console.log('params: ' + JSON.stringify(params))
            const speechConfig = SpeechConfig.fromAuthorizationToken(params.token, params.region);
            console.log('speechConfig:', speechConfig)
            getMedia(constraints, speechConfig)
        })


        return () => {
            console.log('unmounting...')
            if (recognizer) {
                stopRecognizer()
            }
        }

    }, [])


    const onChangeAudio = (txt) => {
        dataEntryDispatch('text',
            {
                id: props.attributes.id,
                value: txt,
                name: props.attributes.field_id,
                required: props?.validations.required,
            })
    }
        
    const createRecognizer = (audioStream, speechConfig) => {
        console.log('creating recognizer...')
        // configure Azure STT to listen to an audio Stream
        const audioConfig = AudioConfig.fromStreamInput(audioStream)
        console.log('audioConfig:', audioConfig)
        // recognizer is a global variable
        recognizer = new SpeechRecognizer(speechConfig, audioConfig)
        console.log('recognizer:', recognizer)
        recognizer.recognizing = (s, e) => {

            // uncomment to debug
            // console.log(`RECOGNIZING: Text=${e.result.text}`)
            setRecognisingText(e.result.text)
            textRef.current.scrollTop = textRef.current.scrollHeight
        }

        recognizer.recognized = (s, e) => {
            setRecognisingText("")
            if (e.result.reason === sdk.ResultReason.RecognizedSpeech) {

                // uncomment to debug
                // console.log(`RECOGNIZED: Text=${e.result.text}`)

                setRecognisedText((recognisedText) => {
                    if (recognisedText === '') {
                        onChangeAudio(`${e.result.text} `)
                        return `${e.result.text} `
                    }
                    else {
                        onChangeAudio(`${recognisedText}${e.result.text} `)
                        return `${recognisedText}${e.result.text} `
                    }

                })
                textRef.current.scrollTop = textRef.current.scrollHeight
            }
            else if (e.result.reason === sdk.ResultReason.NoMatch) {
                console.log("NOMATCH: Speech could not be recognized.")
            }
        }

        recognizer.canceled = (s, e) => {
            console.log(`CANCELED: Reason=${e.reason}`)

            if (e.reason === sdk.CancellationReason.Error) {
                console.log(`"CANCELED: ErrorCode=${e.errorCode}`)
                console.log(`"CANCELED: ErrorDetails=${e.errorDetails}`)
                console.log("CANCELED: Did you set the speech resource key and region values?")
            }
            recognizer.stopContinuousRecognitionAsync()
        }

        recognizer.sessionStopped = (s, e) => {
            console.log("\n    Session stopped event.")
            recognizer.stopContinuousRecognitionAsync()
        }
    }
    // this function will start a previously created speech recognizer
    const startRecognizer = () => {
        recognizer.startContinuousRecognitionAsync()
        setIsRecognising(true)
    }

    // this function will stop a running speech recognizer
    const stopRecognizer = () => {
        setIsRecognising(false)
        recognizer.stopContinuousRecognitionAsync()
    }

    const export2txt = (text) => {

        const blob = new Blob([text], { type: "text/plain" })
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.download = "transcription.txt"
        link.href = url
        link.click()
    }



    return (
        <>
            <div className="container">
                <textarea name={props.attributes.field_id} id={props.attributes.id} cols="100" rows="10" placeholder="The transcription will go here"
                    value={`${recognisedText}${recognisingText}`}
                    style={{ height: '160px', resize: 'none' }}
                    onChange={(e) => {
                        setRecognisedText(e.target.value)
                        dataEntryDispatch('text',
                            {
                                id: props.attributes.id,
                                value: e.target.value,
                                name: props.attributes.field_id,
                                required: props?.validations.required,
                            })
                    }}></textarea>
            </div>
            <button className="btn btn-primary">
                <span onClick={toggleListener}>{isRecognising ? "Stop" : "Start"}</span>
            </button>
        </>
    )
}
