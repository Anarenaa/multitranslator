import { useState, useRef } from "react";
import TranslationBlock from "./components/TranslationBlock";
import TranslationBlocks from "./components/TranslationBlocks";
import { FaExchangeAlt, FaPlus } from "react-icons/fa";
import { translateText } from "./services/translationService.js";

import "./App.css";

function App() {
  const requestIdRef = useRef(0); //prevent leftovers
  const [mainText, setMainText] = useState("");
  const [mainLanguage, setMainLanguage] = useState("en-GB");
  const [blocks, setBlocks] = useState([
    {
      id: "default-block",
      text: "",
      language: "uk-UA",
    },
  ]);

  const translateAllTargets = async (text, sourceLang, targetBlocks) => {
    const promises = targetBlocks.map((b) =>
      translateText(text, sourceLang, b.language)
    );
    const translated = await Promise.all(promises);
    return targetBlocks.map((b, i) => ({ ...b, text: translated[i++] }));
  };

  //main vertical exchange
  const handleVerticalExchange = async () => {
    if (blocks.length > 0) {
      const newBlocks = [...blocks];
      const centerIndex =
        blocks.length >= 3 && window.innerWidth >= 1024 ? 1 : 0;

      // Swap with center block if 3 or more elements, otherwise with first block
      const targetBlock = newBlocks[centerIndex];
      newBlocks[centerIndex] = {
        ...newBlocks[centerIndex],
        text: mainText,
        language: mainLanguage,
      };
      setMainText(targetBlock.text);
      setMainLanguage(targetBlock.language);
      setBlocks(newBlocks);
    }
  };

  const idCounter = useRef(1); //let i = 1; - does not work because of render
  const handleAddBlock = () => {
    setBlocks([
      ...blocks,
      {
        id: `block-${idCounter.current++}`, //increase id by 1
        text: mainText,
        language: mainLanguage,
      },
    ]);
  };

  const handleBlocksChange = (newBlocks) => {
    setBlocks(newBlocks);
  };

  const handleMainTextChange = async (text) => {
    setMainText(text);
    if (!text.trim()) {
      requestIdRef.current += 1;
      setBlocks(blocks.map((b) => ({ ...b, text: "" }))); // clear targets
      return;
    }
    const myRequestId = ++requestIdRef.current;
    const updated = await translateAllTargets(text, mainLanguage, blocks);
    if (myRequestId === requestIdRef.current && text.trim()) {
      setBlocks(updated);
    }
  };

  const handleMainLanguageChange = async (lang) => {
    setMainLanguage(lang);
    setMainText("");
    requestIdRef.current += 1;
    setBlocks((prev) => prev.map((b) => ({ ...b, text: "" })));
  };

  return (
    <>
      <div className="app-container">
        <TranslationBlock
          id="main-block"
          isDisable={false}
          placeHolder={"Enter some text"}
          text={mainText}
          onTextChange={handleMainTextChange}
          language={mainLanguage}
          onLanguageChange={handleMainLanguageChange}
        />
        <FaExchangeAlt
          className="exchange-button vertical main-vertical-button"
          onClick={handleVerticalExchange}
        />

        <TranslationBlocks
          translationBlocks={blocks}
          onBlocksChange={handleBlocksChange}
          mainText={mainText}
          mainLanguage={mainLanguage}
        />

        {blocks.length < 6 && (
          <button className="add-block-button" onClick={handleAddBlock}>
            <FaPlus className="add-block-icon" />
          </button>
        )}
      </div>
    </>
  );
}

export default App;
