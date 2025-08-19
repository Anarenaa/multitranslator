import { useState } from 'react'
import TranslationBlock from './components/translation-block.jsx'
import TranslationBlocks from './components/TranslationBlocks.jsx'
import { FaExchangeAlt, FaPlus } from "react-icons/fa";

import './App.css'

function App() {
  const [blocks, setBlocks] = useState([
    { 
      id: 'block-1'
    }
  ]);

  const handleAddBlock = () => {
    setBlocks([
      ...blocks,
      {
        id: `block-${blocks.length + 1}`
      }
    ])
  }

  const handleBlocksChange = (newBlocks) => {
    setBlocks(newBlocks);
  };

  return (
    <>
      <div className="app-container">
        <TranslationBlock  id='main-block' isDisable={false} placeHolder={'Enter some text'}/>

        <button className="exchange-button">
            <FaExchangeAlt className="vertical-icon"/>
        </button>

        <TranslationBlocks 
          translationBlocks={blocks}
          onBlocksChange={handleBlocksChange}
        />

        { blocks.length < 6 && 
          <button 
            className="add-block-button"
            onClick={handleAddBlock}
          >
            <FaPlus className="add-block-icon"/>
          </button>
        }
      </div>
    </>
  )
}

export default App
