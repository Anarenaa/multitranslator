/**
 * Translate text using MyMemory API.
 * @param {string} text - The text to translate.
 * @param {string} sourceLanguage - Source language code (e.g., 'en').
 * @param {string} targetLanguage - Target language code (e.g., 'fr').
 * @returns {Promise<string>} - The translated text or original text on failure.
 */
export const translateText = async (text, sourceLanguage, targetLanguage) => {
    if (!text.trim()) {
        return '';
    }

    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLanguage}|${targetLanguage}&de=anastasiia.mikulych@gmail.com`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        if (data.responseData) {
            return data.responseData.translatedText;
        } else {
            console.warn('Translation API did not return translated text.', data);
            return text;
        }
    } catch (error) {
        console.error('Error fetching translation:', error);
        return text;
    }
};
