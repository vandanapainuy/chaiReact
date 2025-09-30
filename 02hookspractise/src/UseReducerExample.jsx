import { useReducer, useState } from "react";


function UseReducerExample () {

    const initialState = {count: 0}

    const reducer = (state, action) => {
        switch (action.type) {
            case 'increase':
                return {count: state.count +1}

            case 'decrease':
                return {count: state.count -1}

            case 'input':
                return {count: action.payload}
        
            default:
                return state
        }
        
    }

    const [state, dispatch] = useReducer(reducer, initialState)

    return (
        <>
        <p><b>UseReducer hook</b> is similar to UseState hook but instead of providing state and setter function it provides state and dispatch function. the UsesReducer hook accepts 2 arguments : 1. Reducer Function, 2. intial state And it returns current state and Dispatch method.<br /> The reducer function specifies how the state gets updated.</p>

        <h1>{state.count}</h1>
        <button onClick={() => dispatch({type: 'increase'})}>Increase</button>
        <button onClick={() => dispatch({type: 'decrease'})}>Decrease</button><br />
        <input value= {state.count} onChange={(e) => dispatch({type: 'input', payload: Number(e.target.value)})} type="number"/>
        </>
    )
}

export default UseReducerExample;