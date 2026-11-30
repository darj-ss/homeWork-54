import './block.css'
import type {MouseEventHandler} from "react";

interface Props {
    hasItem: boolean;
    clicked: boolean;
    handleBlockClick: MouseEventHandler<HTMLDivElement>;
}

const Block = (props: Props) => {
    const blockClasses = ['block'];
    if (props.clicked) {
        blockClasses.push('block-clicked');
    }
    if (props.hasItem) {
        blockClasses.push('block-has-item');
    }

    return (
        <div className={ blockClasses.join(' ') }
             onClick={ props.handleBlockClick }></div>
    )
}

export default Block;