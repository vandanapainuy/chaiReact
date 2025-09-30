import { useState } from "react"

function useToggleHook(initial = false){
    const [on, setOn] = useState(initial)
    const toggle = () => {setOn(prev => !prev)}
    return { on, toggle }
}
export default useToggleHook