const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

// Em produção (Render) vamos usar TELEGRAM_BOT_TOKEN, localmente usamos o valor por defeito
const token = process.env.TELEGRAM_BOT_TOKEN || "8434445922:AAEn7U2C50Yk9erpeQNp7yWr7ZaDaBR5-O8";

if (!token) {
  console.error("Token do bot em falta.");
  process.exit(1);
}

// Bot Telegram em modo polling
const bot = new TelegramBot(token, { polling: true });
console.log("Agente ProTVDE, bot Telegram iniciado.");

// Função comum de resposta
function gerarRespostaProtvde(textoBruto) {
  const texto = (textoBruto || "").trim();
  if (!texto) {
    return "Sou o Agente ProTVDE, envie a sua pergunta por escrito para eu poder ajudar.";
  }

  const pergunta = texto.toLowerCase();

  if (
    pergunta.includes("ola") ||
    pergunta.includes("olá") ||
    pergunta.includes("bom dia") ||
    pergunta.includes("boa tarde") ||
    pergunta.includes("boa noite")
  ) {
    return "Olá, sou o Agente ProTVDE, diga se é motorista ou operador e em que tema precisa de ajuda, rendimentos, custos, legislação, operadores ou segurança.";
  }

  if (pergunta.includes("lei") || pergunta.includes("legisla")) {
    return "Posso ajudar com esclarecimentos sobre a legislação TVDE em Portugal, indique o ponto concreto em que precisa de ajuda.";
  }

  if (pergunta.includes("seguro") || pergunta.includes("seguros")) {
    return "Sobre seguros TVDE, é importante analisar RC, AP e coberturas específicas para TVDE, diga se é motorista ou operador para orientar melhor.";
  }

  if (
    pergunta.includes("ganho") ||
    pergunta.includes("rendimento") ||
    pergunta.includes("salário")
  ) {
    return "Para analisar ganhos e rendimentos TVDE precisamos de dados reais, cidade, operador, plataformas, horas de trabalho e custos, diga em que cidade trabalha e se é motorista independente ou trabalha com operador.";
  }

  return "Sou o Agente ProTVDE, para ajudar melhor diga se é motorista ou operador e qual é o tema, rendimentos, custos, legislação, operadores, segurança ou plataformas.";
}

// Handler Telegram
bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const texto = (msg.text || "").trim();
  console.log("Mensagem recebida (Telegram),", chatId, texto);

  const resposta = gerarRespostaProtvde(texto);

  try {
    await bot.sendMessage(chatId, resposta);
  } catch (err) {
    console.error("Erro ao enviar mensagem Telegram,", err);
  }
});

// Servidor HTTP
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Agente ProTVDE online.");
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body || {};
  const resposta = gerarRespostaProtvde(message);
  res.json({ reply: resposta });
});

app.listen(PORT, () => {
  console.log(`Servidor HTTP a ouvir na porta ${PORT}`);
});

