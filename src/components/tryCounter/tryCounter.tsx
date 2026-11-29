import './tryCounter.css'

interface  Props {
    tries: number;
}
const TryCounter = (props: Props) => {
    return (
        <p className="tries">Tries: { props.tries }</p>
    )
}

export default TryCounter