import { useState } from 'react'
import TranslationBlock from './components/translation-block.jsx'
import TranslationBlocks from './components/TranslationBlocks.jsx'
import { FaExchangeAlt, FaPlus } from "react-icons/fa";

import './App.css'

function App() {
  const [mainText, setMainText] = useState('');
  const [mainLanguage, setMainLanguage] = useState('en');
  const [blocks, setBlocks] = useState([
    { 
      id: 'default-block',
      text: '',
      language: 'en'
    }
  ]);

  const handleVerticalExchange = () => {
    if (blocks.length > 0) {
      const newBlocks = [...blocks];
      // Get the center index based on block count
      const centerIndex = blocks.length >= 3 ? 1 : 0;
      
      // Swap with center block if 3 or 6 elements, otherwise with first block
      const targetBlock = newBlocks[centerIndex];
      newBlocks[centerIndex] = { 
        ...newBlocks[centerIndex], 
        text: mainText, 
        language: mainLanguage 
      };
      setBlocks(newBlocks);
      setMainText(targetBlock.text);
      setMainLanguage(targetBlock.language);
    }
  };

  const handleAddBlock = () => {
    setBlocks([
      ...blocks,
      {
        id: `block-${blocks.length + 1}`,
        text: '',
        language: 'en'
      }
    ]);
  };

  const handleBlocksChange = (newBlocks) => {
    setBlocks(newBlocks);
  };

  return (
    <>
      <div className="app-container">
        <TranslationBlock  
          id='main-block' 
          isDisable={false} 
          placeHolder={'Enter some text'}
          text={mainText}
          onTextChange={setMainText}
          language={mainLanguage}
          onLanguageChange={setMainLanguage}
        />

        <button 
          className="exchange-button"
          onClick={handleVerticalExchange}
        >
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
