import BlockEl from '../block/block.tsx'
import './playingDesk.css'

interface Props {
    blocksArr: { hasItem: boolean, clicked: boolean, key: string }[];
}
const PlayingDesk = (props: Props) => {

    return (
        <div className="playing-desk">
            {props.blocksArr.map((block) => {
               return <BlockEl hasItem={block.hasItem}
                               clicked={block.clicked}
                               key={block.key} />
            })}
        </div>
    )
}

export default PlayingDesk