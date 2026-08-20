import {createContext,useState} from "react";

export const GlobalContext = createContext();

export default function GlobalHooks(props) {
    
    const [isDrawerShow, setIsDrawerShow] = useState(true)

    const GlobalContextValue = {
        isDrawerShow,
        setIsDrawerShow,
    };

    return (
        <GlobalContext.Provider value={GlobalContextValue}>
            { props.children }
        </GlobalContext.Provider>
    )
} 
