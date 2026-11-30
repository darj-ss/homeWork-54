import './resetButton.css'
import type {MouseEventHandler} from "react";

interface Props {
    resetHandle: MouseEventHandler<HTMLButtonElement>;
}
const ResetButton = (props: Props) => {
    return (
        <button className="button-reset"
                type="button" onClick={ props.resetHandle }>Reset</button>
    )
}

export default ResetButton