import './block.css'
import type {MouseEventHandler} from "react";

interface Props {
    hasItem: boolean;
    clicked: boolean;
    key: string;
    handleBlockClick: MouseEventHandler;
}
const Block = (props: Props) => {
    return (
        <div className="block"
             onClick={ props.handleBlockClick }></div>
    )
}

export default Block;