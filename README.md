🚀 API de Cadastro de Usuários (CRUD)

Esta é uma API RESTful robusta desenvolvida para o gerenciamento de usuários, utilizando Node.js com Express e persistência de dados no MongoDB Atlas via Prisma ORM 6. O projeto foca em escalabilidade, tipagem segura e eficiência em consultas.

🛠️ Tecnologias Utilizadas
 
    - Node.js: Runtime Javascript.

    - Express: Framework web para as rotas.

    - Prisma ORM (v6): Interface avançada para comunicação com o banco de dados.

    - MongoDB: Banco de dados NoSQL.

📖 Funcionalidades (CRUD)

A API permite realizar todas as operações essenciais de um sistema de cadastro:

    - Criar: Cadastro de usuários com nome, e-mail e idade.

    - Listar: Busca de todos os usuários ou filtragem inteligente via query params.

    - Editar: Atualização de dados cadastrais via ID.

    - Deletar: Remoção de registros de forma segura.

🚀 Como Iniciar
1. Configuração do Ambiente
Crie um arquivo .env na raiz do projeto e adicione sua string de conexão do MongoDB:

DATABASE_URL="sua_mongodb_uri_aqui"

2. Instalação e Preparação
No terminal, execute os seguintes comandos para instalar as dependências e preparar o Prisma:

# Instalar dependências
npm install

# Gerar o Prisma Client (Pasta personalizada)
npx prisma generate

# Sincronizar o schema com o banco de dados
npx prisma db push

3. Execução
Inicie o servidor localmente:

node server.js

O servidor estará disponível em: http://localhost:3000.

🔍 Visualização com Prisma Studio
Você pode gerenciar os dados visualmente através do Prisma Studio rodando:

npx prisma studio




✨ Desenvolvido com muito ☕ por Erick Bittencourt