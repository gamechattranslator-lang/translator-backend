const { Translate } = require("@google-cloud/translate").v2;

const translateClient = new Translate({
  key: process.env.GOOGLE_API_KEY,
});

async function translateText(text, targetLang) {
  try {
    const [translation] = await translateClient.translate(text, targetLang);
    return translation;
  } catch (error) {
    console.error("GOOGLE TRANSLATE HATA:", error);
    return "çeviri hatası";
  }
}

module.exports = {
  translate: translateText,
};