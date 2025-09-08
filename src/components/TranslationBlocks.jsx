import { useEffect, useRef } from 'react'
import { FaExchangeAlt } from 'react-icons/fa';
import { translateText } from '../services/translationService.js';
import TranslationBlock from './translation-block.jsx'
import './TranslationBlocks.css'

export default function TranslationBlocks({ translationBlocks, onBlocksChange, mainText, mainLanguage }) {
    const hasSwapped = useRef(false);

    useEffect(() => {
        if (window.innerWidth >=1024 && translationBlocks.length === 3 && !hasSwapped.current) {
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


    const ROW_SIZE = window.innerWidth < 641 
                    ? 1 
                    : window.innerWidth < 1024
                    ? 2
                    : 3;

    function chunkArray(array, size) {
        const result = [];
        for (let i = 0; i < array.length; i += size) {
            result.push(array.slice(i, i + size));
        }
        return result;
    }
    const rows = chunkArray(translationBlocks, ROW_SIZE);

    return (
        <div className="translation-blocks-container">
            {rows.map((row, rowIndex) => (
                <>
                    {/* Vertical buttons between rows */}
                    {rowIndex > 0 && (
                        <div key={`vertical-buttons-container-${rowIndex}`} 
                            className="translation-block-row vertical-buttons-container"
                            style={{ gridTemplateColumns: `repeat(${ROW_SIZE}, 1fr)` }}
                        >
                            {row.map((_, index) => (
                                <FaExchangeAlt 
                                    className="exchange-button vertical" 
                                    onClick={() =>
                                        handleVerticalSwap(index + (rowIndex - 1) * ROW_SIZE, index + rowIndex * ROW_SIZE)
                                    }
                                />
                            ))}
                        </div>
                    )}

                    <div key={`translation-block-row-${rowIndex}`} 
                        className="translation-block-row" 
                        id={rowIndex === 0 ? 'row1' : undefined}
                    >
                        {row.map((block, index) => {
                            const globalIndex = rowIndex * ROW_SIZE + index;

                            return (
                                <>
                                {/* horizontal buttons where the first one in a row without a button */}
                                    {index !== 0 && (
                                            <FaExchangeAlt className="exchange-button" onClick={() => handleSwapBlocks(globalIndex, globalIndex - 1)}/>
                                    )}

                                    <TranslationBlock
                                        key={block.id}
                                        id={block.id}
                                        isDisable={true}
                                        placeHolder="Translation"
                                        onRemove={() => handleRemoveBlock(block.id)}
                                        text={block.text}
                                        onTextChange={undefined}
                                        language={block.language}
                                        onLanguageChange={(lang) => handleLanguageChange(block.id, lang)}
                                    />
                                </>
                            );
                        })}
                    </div>
                </>
            ))}
        </div>
    );
}