import { useState } from 'react'
import TranslationBlock from './components/translation-block.jsx'
import TranslationBlocks from './components/TranslationBlocks.jsx'
import { FaExchangeAlt, FaPlus } from "react-icons/fa";

import './App.css'

function App() {
  const [mainText, setMainText] = useState('');
  const [blocks, setBlocks] = useState([
    { 
      id: 'block-1',
      text: '',
      language: 'en'
    }
  ]);

  const handleAddBlock = () => {
    if (blocks.length >= 3) return;
    setBlocks([
      ...blocks,
      {
        id: `block-${blocks.length + 1}`,
        text: '',
        language: 'en'
      }
    ]);
  }

  const handleVerticalSwap = () => {
    if (blocks.length > 0) {
      const firstBlock = blocks[0];
      setBlocks(prevBlocks => [{
        ...prevBlocks[0],
        text: mainText
      }, ...prevBlocks.slice(1)]);
      setMainText(firstBlock.text);
    }
  }

  return (
    <>
      <div className="app-container">
        <TranslationBlock  
          id='main-block' 
          isDisable={false} 
          placeHolder={'Enter some text'}
          text={mainText}
          onTextChange={setMainText}
        />

        <button 
          className="exchange-button"
          onClick={handleVerticalSwap}
        >
            <FaExchangeAlt className="vertical-icon"/>
        </button>

        <TranslationBlocks 
          translationBlocks={blocks} 
          onBlocksChange={setBlocks}
        />

        {blocks.length < 3 && (
          <button 
            className="add-block-button"
            onClick={handleAddBlock}
          >
            <FaPlus className="add-block-icon"/>
          </button>
        )}
      </div>
    </>
  )
}

export default App
