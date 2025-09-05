import React, { useEffect, useRef } from 'react'
import { FaExchangeAlt } from 'react-icons/fa';
import { translateText } from '../services/translationService.js';
import TranslationBlock from './translation-block.jsx'
import './TranslationBlocks.css'

export default function TranslationBlocks({ translationBlocks, onBlocksChange, mainText, mainLanguage }) {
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

    const handleLanguageChange = async (id, newLanguage) => {
        // Update the block's language first
        let newBlocks = translationBlocks.map(block => 
            block.id === id ? { ...block, language: newLanguage } : block
        );

        // If no source text, just update language and return
        if (!mainText || !mainText.trim()) {
            onBlocksChange(newBlocks);
            return;
        }

        // Re-translate only the changed block using mainText/mainLanguage as source
        const translatedText = await translateText(mainText, mainLanguage, newLanguage);
        newBlocks = newBlocks.map(b => b.id === id ? { ...b, text: translatedText } : b);
        onBlocksChange(newBlocks);
    };

    const handleVerticalSwap = (topIndex, bottomIndex) => {
        const newBlocks = [...translationBlocks];
        [newBlocks[topIndex], newBlocks[bottomIndex]] = [newBlocks[bottomIndex], newBlocks[topIndex]];
        onBlocksChange(newBlocks);
    };

    const firstRow = translationBlocks.slice(0, 3);
    const secondRow = translationBlocks.slice(3, 6);

    return (
        <div className='translation-blocks-container'>
            <div className="translation-block-row">
                {firstRow.map((block, index) => (
                    <React.Fragment key={block.id}>
                        {index !== 0 && (
                            <button 
                                className="exchange-button horizontal"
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
                            onTextChange={undefined}
                            language={block.language}
                            onLanguageChange={(lang) => handleLanguageChange(block.id, lang)}
                        />
                    </React.Fragment>
                ))}
            </div>

            {secondRow.length > 0 && (
                <>
                    <div className="translation-block-row vertical-buttons-container">
                        {secondRow.map((_, index) => (
                            <button 
                                key={`vertical-${index}`}
                                className="exchange-button vertical"
                                onClick={() => handleVerticalSwap(index, index + 3)}
                            >
                                <FaExchangeAlt className="exchange-icon" />
                            </button>
                        ))}
                    </div>
                    <div className="translation-block-row" id='row-2'>
                        {secondRow.map((block, index) => (
                            <React.Fragment key={block.id}>
                                {index !== 0 && (
                                    <button 
                                        className="exchange-button horizontal"
                                        onClick={() => handleSwapBlocks(index + 3, index + 2)}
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
                                    onTextChange={undefined}
                                    language={block.language}
                                    onLanguageChange={(lang) => handleLanguageChange(block.id, lang)}
                                />
                            </React.Fragment>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}