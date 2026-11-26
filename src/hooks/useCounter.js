import { useState } from "react"

// ex2
export function useCounter(initial) {

    const [value, setValue] = useState(initial)

    function inc() {
        setValue(prev => prev + 1)
    }
    function dec() {
        setValue(prev => prev - 1)
    }
    function reset() {
        setValue(initial)
    }
    return { value, inc, dec, reset }
}