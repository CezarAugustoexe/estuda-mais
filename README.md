# Estuda Mais

Aplicação web para ajudar estudantes de faculdade e pessoas que estão começando a se preparar para concursos a organizar sua rotina de estudos.

**Acesse:** [estuda-mais-cezar.vercel.app](https://estuda-mais-cezar.vercel.app/)

## O que é possível fazer

- **Criar uma conta e entrar:** cadastro com nome, data de nascimento, e-mail e senha, com confirmação por e-mail quando habilitada no Supabase.
- **Organizar o planejamento:** cadastrar matérias e metas, associar metas a matérias, definir prazos e marcar itens concluídos.
- **Usar o tempo de foco:** configurar a duração do estudo e da pausa e consultar o histórico dos períodos de foco concluídos. O temporizador funciona na aba aberta.
- **Pesquisar artigos:** consultar publicações por assunto usando a API do Crossref.
- **Encontrar livros gratuitos:** pesquisar no Open Library e verificar no Internet Archive se há um PDF público identificado.
- **Editar o perfil:** atualizar nome e área de estudos.
- **Acompanhar o dia:** visualizar um resumo do planejamento no painel inicial.

O projeto está em desenvolvimento e os recursos são adicionados por etapas.

## Tecnologias

- HTML, CSS e JavaScript
- Supabase Authentication e PostgreSQL
- Open Library e Internet Archive para livros
- Crossref e OpenAlex para pesquisa de publicações
- Vercel para hospedagem

## Como os dados funcionam

A autenticação é feita pelo Supabase. O planejamento usa as tabelas `study_subjects` e `study_goals`; sessões concluídas ficam em `focus_sessions`. Nome e área de estudos são armazenados nos metadados da conta.

Há também um protótipo anterior que utiliza armazenamento local do navegador. Dados desse protótipo não são transferidos automaticamente para o planejamento da conta.

## Executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/CezarAugustoexe/estuda-mais.git
   cd estuda-mais
   ```

2. Inicie um servidor HTTP simples na pasta do projeto. Por exemplo, com Python 3:

   ```bash
   python -m http.server 8000
   ```

3. Abra [http://localhost:8000](http://localhost:8000).

A aplicação carrega bibliotecas, fontes e dados de serviços externos, portanto precisa de conexão com a internet para essas funções.

## Configuração do Supabase

O código atual usa a URL e uma chave publicável do projeto Supabase diretamente nas páginas HTML. Para executar uma cópia conectada ao **seu próprio projeto**, substitua essas informações nos arquivos que criam o cliente Supabase.

No painel do Supabase, configure o provedor de autenticação por e-mail e adicione o endereço de retorno do seu ambiente em **Authentication → URL Configuration**. O cadastro usa o caminho `/estuda-acesso` como endereço de confirmação; na Vercel, `vercel.json` direciona esse caminho para `estuda-acesso.html`. Para outro servidor, configure uma rota equivalente.

As migrações em `supabase/migrations/` criam as tabelas `study_subjects`, `study_goals` e `focus_sessions`, seus vínculos e políticas de acesso. Para um novo projeto Supabase, aplique os arquivos SQL **em ordem cronológica**, uma única vez, pelo SQL Editor ou pelo fluxo de migrações do Supabase. Não reaplique essas migrações no banco já configurado. Configure também as URLs permitidas para autenticação. Nunca coloque uma chave secreta ou de serviço no código público.

## Publicação na Vercel

Importe o repositório na Vercel como projeto estático. O arquivo `vercel.json` configura o caminho de retorno usado na confirmação de e-mail. Depois de publicar, adicione a URL de acesso do novo domínio às URLs permitidas na configuração de autenticação do Supabase.

## Estrutura principal

| Arquivo | Função |
| --- | --- |
| `index.html` | Página inicial |
| `estuda-acesso.html` | Login e cadastro |
| `estuda-painel.html` | Visão geral |
| `estuda-metas.html` | Matérias e planejamento |
| `estuda-foco.html` | Temporizador de foco |
| `estuda-pesquisa.html` | Busca de artigos |
| `estuda-livros.html` | Busca de livros com PDF público |
| `estuda-perfil.html` | Perfil |
