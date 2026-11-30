import { useState } from 'react'
import PlayingDesk from './components/playingDesk/playingDesk.tsx'
import TryCounter from './components/tryCounter/tryCounter.tsx';
import ResetButton from './components/resetButton/resetButton.tsx';

import './App.css'

interface Block {
  hasItem: boolean;
  clicked: boolean;
  id: string;
}

const App = () => {

    const makeDesk = (): Block[] => {
        const desk: Block[] = [];
        for (let i = 0; i < 6; i++) {
          for (let j = 0; j < 6; j++) {
            const block = {
              hasItem: false,
              clicked: false,
              id: crypto.randomUUID()
            }
            desk.push(block);
          }
        }
        const randomIndex: number = Math.floor(Math.random() * desk.length);
        desk[randomIndex].hasItem = true;
        return desk;
    };
    const [blocks, setBlocks] = useState<Block[]>(makeDesk);
    const [tries, setTries] = useState<number>(0);
    const [isFound, setIsFound] = useState<boolean>(false);

    const handleClick = (id: string) => {
        if (isFound) {
            alert('The item has already been found! Click "reset" to start over.');
            return;
        }
        const copyDesk: Block[] = [...blocks];
        const index = copyDesk.findIndex(block => block.id === id);

        if (index <= -1) {
            alert(`Could not find ${id} desk`);
            return;
        }

        if (!copyDesk[index].clicked) {
            const updatedBlock: Block = {...copyDesk[index], clicked: true};
            copyDesk[index] = updatedBlock;

            setBlocks(copyDesk);
            setTries(prev => prev + 1);

            if (updatedBlock.clicked && updatedBlock.hasItem) {
                alert('You found a hidden item!');
                setIsFound(true);
                return;
            }
        }
    };
    const resetGame = () => {
        setBlocks(makeDesk);
        setTries(0);
        setIsFound(false);
    }

    return (
        <div className="container">
            <PlayingDesk blocksArr={ blocks } handleClick={ handleClick } />
            <TryCounter tries={ tries }/>
            <ResetButton resetHandle={ resetGame } />
        </div>
    )
}
export default App
