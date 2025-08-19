import React from 'react'
import { FaExchangeAlt } from 'react-icons/fa'
import TranslationBlock from './translation-block.jsx'
import './TranslationBlocks.css'

export default function TranslationBlocks({ translationBlocks, onBlocksChange }) {
    function handleSwapBlocks(index1, index2) {
        const newBlocks = [...translationBlocks];
        [newBlocks[index1], newBlocks[index2]] = [newBlocks[index2], newBlocks[index1]];
        onBlocksChange(newBlocks);
    }

    function handleRemoveBlock(id) {
        const newBlocks = translationBlocks.filter(block => block.id !== id);
        onBlocksChange(newBlocks);
    }

    return (
        <div className='translation-blocks-container'>
            {translationBlocks.map((block, index) => (
                <React.Fragment key={block.id}>
                    {index !== 0 && index !== 3 && (
                        <button 
                            className="exchange-button"
                            onClick={() => handleSwapBlocks(index, index - 1)}
                        >
                            <FaExchangeAlt className="exchange-icon" />
                        </button>
                    )}
                    <TranslationBlock
                        id={block.id}
                        isDisable={true}
                        placeHolder={'Translation'}
                        onRemove={() => handleRemoveBlock(block.id)}
                    />
                </React.Fragment>
            ))}
        </div>
    );
}