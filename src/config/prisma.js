// adicionando o dotenv 
require('dotenv').config()


const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

// Cria a piscina de conexões usando a DATABASE_URL do .env.
//   idleTimeoutMillis  fecha sozinha as conexões paradas ANTES de o pooler do Supabase derrubá-las
//   keepAlive          mantém as conexões vivas na rede
//   max                o plano gratuito do Supabase aceita poucas conexões
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 15_000,
  keepAlive: true
});

// Quando o banco (na nuvem) derruba uma conexão parada, o pg avisa com o evento 'error'. Sem este ouvinte o Node
// trata o aviso como erro fatal e ENCERRA o servidor inteiro (o nodemon fica aberto, mas a API cai). Aqui só
// registramos: a piscina descarta a conexão ruim e abre outra na próxima consulta.
pool.on('error', (erro) => {
  console.error('Conexão ociosa com o banco foi encerrada (o servidor continua no ar):', erro.message);
});

const adapter = new PrismaPg(pool);

// Inicializa o Prisma utilizando o adaptador
const prisma = new PrismaClient({ adapter });

module.exports = prisma;