import { useState } from 'react';
import { FaTimes, FaCopy, FaVolumeUp } from 'react-icons/fa';
import { MdClose } from "react-icons/md";
import countries from '../../data/countries.js'
import './TranslationBlock.css'


export default function TranslationBlock({ 
    id, 
    isDisable, 
    placeHolder, 
    onRemove,
    text,
    onTextChange,
    language,
    onLanguageChange
}) {

    const [copied, setCopied] = useState(false);
    
    function copyToClipboard() {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 500);
    }

    function handleSpeak() {
        if(!text.trim()) return;

        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language || 'en-GB';
        speechSynthesis.speak(utterance);
    };

    function handleClear() {
        onTextChange('');
    }

    return (
        <div className='translation-block' id={id}>
            {(id!='default-block' && id!='main-block') && 
                <button className='close-button' onClick={() => onRemove && onRemove(id)}><FaTimes className='close-icon'/></button>
            }
            <select 
                value={language || 'en-GB'} 
                onChange={(e) => onLanguageChange && onLanguageChange(e.target.value)}
            >
                {Object.entries(countries).map(([code, name]) => (
                        <option key={code} value={code}>{name}</option>
                    ))
                }
            </select>

            <div className="textarea-container">
                {id=='main-block' && text && <MdClose 
                    className='clear-button icon'
                    onClick={handleClear}/>
                }
                <textarea 
                    value={text || ''}
                    onChange={(e) => onTextChange && onTextChange(e.target.value)}
                    placeholder={placeHolder} 
                    readOnly={isDisable}
                />
            </div>
            
            <div className="controls">
                <FaVolumeUp 
                    className='sound-icon icon' 
                    onClick={handleSpeak}
                />
                <FaCopy className={copied ? "copy-icon icon copied" : "copy-icon icon"} onClick={copyToClipboard}/>
            </div>
        </div>
    )
}