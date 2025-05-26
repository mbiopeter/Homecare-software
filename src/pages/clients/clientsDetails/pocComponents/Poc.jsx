import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs';
export const PocVitals = ({ vitals }) => {
    return (
        <SyntaxHighlighter language="json" style={github} wrapLongLines={true}>
            {JSON.stringify(vitals, null, 2)}
        </SyntaxHighlighter>
    );
};

export const PocADLs = ({adls}) => {
    return(
        <SyntaxHighlighter language="json" style={github} wrapLongLines={true}>
            {JSON.stringify(adls, null, 2)}
        </SyntaxHighlighter>
    )
}

export const PocMedications = ({medications}) => {
    return(
        <SyntaxHighlighter language="json" style={github} wrapLongLines={true}>
            {JSON.stringify(medications, null, 2)}
        </SyntaxHighlighter>
    )
}

export const PocObservations = ({observation}) => {
    return(
        <SyntaxHighlighter language="json" style={github} wrapLongLines={true}>
            {JSON.stringify(observation, null, 2)}
        </SyntaxHighlighter>
    )
}

export const PocHandOff = ({handoffNotes}) => {
    return(
        <SyntaxHighlighter language="json" style={github} wrapLongLines={true}>
            {JSON.stringify(handoffNotes, null, 2)}
        </SyntaxHighlighter>
    )
}

export const PocIncidents = ({incidents}) => {
    return(
        <SyntaxHighlighter language="json" style={github} wrapLongLines={true}>
            {JSON.stringify(incidents, null, 2)}
        </SyntaxHighlighter>
    )
}