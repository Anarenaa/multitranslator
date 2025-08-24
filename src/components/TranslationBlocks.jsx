import React, { useEffect, useRef } from 'react'
import { FaExchangeAlt } from 'react-icons/fa'
import TranslationBlock from './translation-block.jsx'
import './TranslationBlocks.css'

export default function TranslationBlocks({ translationBlocks, onBlocksChange }) {
    const hasSwapped = useRef(false);

    useEffect(() => {
        if (translationBlocks.length === 3 && !hasSwapped.current) {
            const defaultBlockIndex = translationBlocks.findIndex(b => b.id === 'default-block');
            if (defaultBlockIndex !== 1) {
                const newBlocks = [...translationBlocks];
                [newBlocks[defaultBlockIndex], newBlocks[1]] = [newBlocks[1], newBlocks[defaultBlockIndex]];
                hasSwapped.current = true;
                onBlocksChange(newBlocks);
            }
        } else if (translationBlocks.length !== 3) {
            hasSwapped.current = false;
        }
    }, [translationBlocks.length]);

    function handleSwapBlocks(index1, index2) {
        const newBlocks = [...translationBlocks];
        [newBlocks[index1], newBlocks[index2]] = [newBlocks[index2], newBlocks[index1]];
        onBlocksChange(newBlocks);
    }

    function handleRemoveBlock(id) {
        const newBlocks = translationBlocks.filter(block => block.id !== id);
        onBlocksChange(newBlocks);
    }

    const handleTextChange = (id, newText) => {
        const newBlocks = translationBlocks.map(block => 
            block.id === id ? { ...block, text: newText } : block
        );
        onBlocksChange(newBlocks);
    };

    const handleLanguageChange = (id, newLanguage) => {
        const newBlocks = translationBlocks.map(block => 
            block.id === id ? { ...block, language: newLanguage } : block
        );
        onBlocksChange(newBlocks);
    };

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
                        text={block.text}
                        onTextChange={(text) => handleTextChange(block.id, text)}
                        language={block.language}
                        onLanguageChange={(lang) => handleLanguageChange(block.id, lang)}
                    />
                </React.Fragment>
            ))}
        </div>
    );
}