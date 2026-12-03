require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3333;

// Uma promessa rejeitada sem tratamento derruba o Node 22 por inteiro. Para uma API que atende várias pessoas,
// um erro isolado (por exemplo, uma falha de rede num envio de e-mail) não pode tirar o site do ar: registramos e seguimos.
process.on('unhandledRejection', (motivo) => {
  console.error('Falha não tratada (o servidor continua no ar):', motivo instanceof Error ? motivo.stack || motivo.message : motivo);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

