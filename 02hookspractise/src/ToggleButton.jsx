import useToggleHook from './HeadlessComponent/useToggleHook'

function ToggleButton(){
    const { on, toggle } = useToggleHook()

    return (
        <button onClick={toggle}>
            {on ? 'ON' : 'OFF'}
        </button>
    )
}
export default ToggleButton