import { useState } from "react";

function useSwitch(initialValue = false) {

    const [value, setValue] = useState(initialValue);

    function toggle() {
        setValue(prev => !prev);
    }

    return [value, toggle];

}

export default useSwitch;