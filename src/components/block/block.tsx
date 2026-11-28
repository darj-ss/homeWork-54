import './block.css'

interface Props {
    hasItem: boolean;
    clicked: boolean;
    key: string;
}
const Block = (props: Props) => {
    return (
        <div className="block"></div>
    )
}

export default Block;