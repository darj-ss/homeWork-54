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
    const [tries, setTries] = useState<Block[]>([]);

  const handleClick = (id: string) => {
      const copyDesk: Block[] = [...blocks];
      const index = copyDesk.findIndex(block => block.id === id);

      if (index > -1 && !copyDesk[index].clicked) {
          const updatedBlock: Block = {...copyDesk[index], clicked: true};
          const triesArrCopy: Block[] = [...tries];

          copyDesk[index] = updatedBlock;
          triesArrCopy.push(updatedBlock);

          setBlocks(copyDesk);
          setTries(triesArrCopy);
      }
  };
  const resetGame = () => {
      setBlocks(makeDesk);
      setTries([]);
  }

  return (
    <>
        <PlayingDesk blocksArr={ blocks } handleClick={ handleClick } />
        <TryCounter tries={ tries.length }/>
        <ResetButton resetHandle={ resetGame } />
    </>
  )
}
export default App
