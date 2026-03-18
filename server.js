const express = require("express");
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const app = express();
app.use(express.json());

const client = new Client({
  authStrategy: new LocalAuth()
});

client.on("qr", qr => {
  console.log("Escanea este QR con WhatsApp:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("WhatsApp conectado");
});

client.initialize();

app.post("/send-message", async (req, res) => {

  const { numero, mensaje, pdfUrl } = req.body;

  try {

    const chatId = numero + "@c.us";

    let texto = mensaje;

    if (pdfUrl) {
      texto += "\nPDF: " + pdfUrl;
    }

    await client.sendMessage(chatId, texto);

    console.log("Mensaje enviado a:", numero);

    res.send("Mensaje enviado por WhatsApp");

  } catch (error) {

    console.log("Error:", error);

    res.status(500).send("Error enviando mensaje");

  }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto:", PORT);
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});