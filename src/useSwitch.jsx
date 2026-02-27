import { useState } from "react";

export default function useSwitch(){
const [toggleValue, setToggleValue] = useState(false)

const toggle = () => setToggleValue(prev => !prev)


return[toggleValue, toggle]

}

