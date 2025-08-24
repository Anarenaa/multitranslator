import { FaTimes, FaCopy, FaVolumeUp} from 'react-icons/fa'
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
    return (
        <div className='translation-block' id={id}>
            {(id!='default-block' && id!='main-block') && 
                <button className='close-button' onClick={() => onRemove && onRemove(id)}><FaTimes className='close-icon'/></button>
            }
            <select 
                value={language || 'en'} 
                onChange={(e) => onLanguageChange && onLanguageChange(e.target.value)}
            >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
            </select>

            <textarea 
                value={text || ''}
                onChange={(e) => onTextChange && onTextChange(e.target.value)}
                placeholder={placeHolder} 
                readOnly={isDisable}
            />
            <div className="controls">
                <FaVolumeUp className='icon'/>
                <FaCopy className='icon'/>
            </div>
        </div>
    )
}