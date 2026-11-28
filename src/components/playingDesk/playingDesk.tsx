import BlockEl from '../block/block.tsx'
import './playingDesk.css'

interface Props {
    blocksArr: { hasItem: boolean, clicked: boolean, id: string }[];
    handleClick: (id: string) => void;
}
const PlayingDesk = (props: Props) => {

    return (
        <div className="playing-desk">
            {props.blocksArr.map((block) => {
               return <BlockEl handleBlockClick={ () => props.handleClick(block.id) }
                               key={ block.id }
                               hasItem={ block.hasItem }
                               clicked={ block.clicked }/>
            })}
        </div>
    )
}

export default PlayingDesk