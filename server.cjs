require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { translate } = require("./google.cjs");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "google backend çalışıyor",
  });
});

app.post("/translate", async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    const targetLang = targetLanguage || "en";

    if (!text) {
      return res.json({ translatedText: "metin boş" });
    }

    const result = await translate(text, targetLang);

    res.json({
      translatedText: result,
    });
  } catch (e) {
    console.error("SERVER HATA:", e);
    res.json({ translatedText: "çeviri hatası" });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log("GOOGLE SERVER ÇALIŞIYOR:", port);
});