import { useState } from 'react'
import PlayingDesk from './components/playingDesk/playingDesk.tsx'

import './App.css'
interface Block {
  hasItem: boolean;
  clicked: boolean;
  key: string;
}

const App = () => {
    const makeDesk = () => {
    const desk: Block[] = [];
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 6; j++) {
        const block = {
          hasItem: false,
          clicked: false,
          key: crypto.randomUUID()
        }
        desk.push(block);
      }
    }
    const randomIndex: number = Math.floor(Math.random() * desk.length);
    desk[randomIndex].hasItem = true;
    return desk;
  };
  const [blocks, setBlocks] = useState(makeDesk);

  return (
    <>
      <PlayingDesk blocksArr={blocks}/>
    </>
  )
}

export default App
