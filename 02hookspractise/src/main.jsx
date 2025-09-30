import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UseRefExample from './UseRefExample.jsx'
import UseMemoExample from './UseMemoExample.jsx'
import UseCallbackExample from './UseCallbackExample.jsx'
import ContextProvider from './context/AppContext.jsx'
import UseContextExample from './UseContextExample.jsx'
import UseReducerExample from './UseReducerExample.jsx'
import TimerExample from './TimerExample.jsx'
import Parent from './childToParent/Parent.jsx'
import ModalExample from './ModalExample.jsx'
import SimpleSearch from './Search/SimpleSearch.jsx'
import CurrencyConverter from './CorrencyConvert/CorrencyConverter.jsx'
import ToggleButton from './ToggleButton.jsx'
import Profile from './components/Profile.jsx'
import Contact from './components/Contact.jsx'
import Parent1 from './liftingUp/Parent1.jsx'


createRoot(document.getElementById('root')).render(

    <ContextProvider>
        {/* <Parent1 /> */}
        <ToggleButton />
        {/* <CurrencyConverter /> */}
        {/* <SimpleSearch /> */}
        {/* <ModalExample /> */}
        {/* <Parent /> */}
        {/* <TimerExample /> */}
        {/* <App /> */}
        {/* <UseRefExample></UseRefExample> */}
        {/* <UseMemoExample /> */}
        {/* <UseCallbackExample></UseCallbackExample> */}
        {/* <UseContextExample></UseContextExample> */}
        {/* <UseReducerExample></UseReducerExample> */}

    </ContextProvider>
)
