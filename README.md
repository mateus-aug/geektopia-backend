NEXUS / GEEKTOPIA — Backend
===========================

API do sistema NEXUS, do CCPOP (Conselho de Cultura POP de Ponta Grossa), para vender ingressos e organizar a Geektopia e os Pockets. O site fica no repositório geektopia-frontend.

O que precisa para rodar
------------------------

- Node.js 22 ou mais novo (testado com v22.23.4)
- npm 10 (testado com 10.9.9)
- Arquivo .env na raiz desta pasta, ao lado do package.json (enviado junto com o trabalho)
- Internet (o banco de dados fica no Supabase)

Como rodar
----------

    npm install
    npm run dev

A API sobe em http://localhost:3333/api.

Se o Prisma reclamar do client, rode npx prisma generate e tente de novo. Depois de baixar atualizações que mudam o banco, rode npx prisma migrate deploy.

Dependências
------------

- express 5.2.1
- @prisma/client 7.9.1
- @prisma/adapter-pg 7.9.1
- pg 8.22.0
- @supabase/supabase-js 2.116.0
- mercadopago 3.4.0
- jsonwebtoken 9.0.3
- bcryptjs 3.0.3
- cors 2.8.6
- helmet 8.3.0
- express-rate-limit 8.7.0
- multer 2.2.0
- sharp 0.35.4
- pdfkit 0.20.2
- qrcode 1.5.4
- nodemailer 10.0.10
- dotenv 17.4.2

Só para desenvolvimento:

- prisma 7.9.1
- nodemon 3.1.14
- @types/node 26.1.1

Banco de dados: PostgreSQL (hospedado no Supabase).

Variáveis do .env (só os nomes)
-------------------------------

- DATABASE_URL e DIRECT_URL: conexão com o banco
- JWT_SECRET: segredo do login
- URL_FRONTEND: endereço do site (por padrão http://localhost:5173)
- MP_ACCESS_TOKEN, URL_WEBHOOK e MP_WEBHOOK_SECRET: Mercado Pago (pagamento e aviso de pagamento aprovado)
- STORAGE_DRIVER, SUPABASE_URL, SUPABASE_SERVICE_KEY e SUPABASE_BUCKET: onde guardar as imagens. Com "supabase" todos veem as mesmas fotos; com "local" a foto fica só no computador de quem enviou
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS e EMAIL_REMETENTE: envio de e-mails (sem eles nenhum e-mail é enviado e nada quebra)

O arquivo .env.example mostra todas as variáveis. O .env de verdade não vai para o Git.

Funcionalidades
---------------

Usuário:

- Cadastro com gênero e aceite dos Termos de Uso e da Política de Privacidade (LGPD)
- Confirmação do e-mail por link; e-mails e avisos por e-mail só chegam a endereços confirmados
- Login e "Esqueci a minha senha" por e-mail
- Perfil com foto, apelido, gênero e sexualidade (opcional)
- Encerrar a conta: quem tem atividade (pedido, ingresso, inscrição, perfil de expositor ou competidor...) tem a conta inativada e os dados ficam guardados; quem nunca fez nada tem a conta excluída
- Comprar ingressos com limite por compra e por lote, dados de quem vai usar cada ingresso e pagamento pelo Mercado Pago
- Ingresso com QR code e PDF
- Avisos no site (sininho) e por e-mail
- Pedir espaço como expositor (link de portfólio obrigatório)
- Inscrever-se em competições (portfólio obrigatório; o apelido de competidor não pode se repetir na mesma edição)
- Enviar eventos da comunidade para divulgação
- Central de ajuda com passo a passo (25 artigos, com busca)

Administrador:

- Criar e gerenciar edições (lotes, programação, competições, convidados, espaços)
- Aprovar ou recusar solicitações, com motivo; a pessoa é avisada por e-mail
- Gerenciar usuários: inativar e reativar contas, dar ou remover o acesso de administrador (quem tem atividade não pode ser excluído, só inativado)
- Editar a página inicial e a página Geektopia (textos e carrossel de fotos)
- Check-in por QR code
- Relatórios do público e das vendas com filtros (cidade, estado, gênero, faixa etária e outros), sem dados pessoais nos resultados

Segurança e pagamento
---------------------

- O ingresso só é emitido depois que o Mercado Pago aprova o pagamento e o valor confere com o pedido, sem duplicar
- Senhas guardadas com hash, login por token, limite de tentativas (login, cadastro, e-mails) e validação dos dados
- Imagens redimensionadas e comprimidas antes de guardar (limite de 15 MB no envio)
- Os avisos para os administradores têm um teto de não lidos por tipo, para o sininho não lotar
- Comentários e textos enviados pelas pessoas são sempre mostrados como texto, nunca como código

Estrutura
---------

- src/routes rotas da API
- src/controllers regras de cada rota
- src/services pagamento, imagens, notificações, e-mails e relatórios
- prisma banco de dados (schema e migrações)
- tests testes automatizados

Testes
------

    npm test

São 77 testes de integração que usam o banco, só com dados de teste (prefixo ZZ) que são apagados no fim. O Mercado Pago e o envio de e-mails são simulados nos testes, então nenhum teste gera cobrança nem manda e-mail de verdade.

Ainda não existe
----------------

- Gerenciar competidores (colocações, chaves e ranking)
- Cancelamento e reembolso, ingresso cortesia, evento gratuito e expiração de pedido pendente
- Formulário de satisfação do evento (está pronto, mas guardado fora da versão principal)

Diferenças em relação ao documento do projeto
---------------------------------------------

- Usamos Express 5 (o documento cita a versão 4)
- A taxa de inscrição em competição é cobrada depois da aprovação da organização (o documento descreve o pagamento antes)
- Os e-mails podem cair na caixa de spam enquanto o site roda em localhost; com um endereço público isso melhora
