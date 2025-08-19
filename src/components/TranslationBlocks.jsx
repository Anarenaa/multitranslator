import React, {useState, useEffect } from 'react'
import { FaExchangeAlt } from 'react-icons/fa'
import TranslationBlock from './translation-block.jsx'
import './TranslationBlocks.css'

export default function TranslationBlocks({ translationBlocks: initialBlocks }) {
    const [blocks, setBlocks] = useState(initialBlocks);

    useEffect(() => {
        setBlocks(initialBlocks);
    }, [initialBlocks]);

    // Swap first and middle if there are 3 blocks
    if (blocks.length === 3) {
        [blocks[0], blocks[1]] = [blocks[1], blocks[0]];
    }

    function handleSwapBlocks(index1, index2) {
        setBlocks(prevBlocks => {
            const newBlocks = [...prevBlocks];
            [newBlocks[index1], newBlocks[index2]] = [newBlocks[index2], newBlocks[index1]];
            return newBlocks;
        });
    }

    function handleRemoveBlock(id) {
        setBlocks(blocks => blocks.filter(block => block.id !== id));
    }

    return (
        <div className='translation-blocks-container'>
            {blocks.map((block, index) => (
                <React.Fragment key={block.id + '1'}>
                    {index !== 0 && (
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