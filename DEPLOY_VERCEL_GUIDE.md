# Implantação do LubriBand Shop na Vercel

## Pré-requisitos

1. Conta na [Vercel](https://vercel.com)
2. GitHub com o código do projeto

## Passos para Deploy

### 1. Configurar o Projeto no Vercel

1. Faça login na sua conta Vercel
2. Clique em "New Project" (Novo Projeto)
3. Importe seu repositório do GitHub
4. Selecione o repositório `Ecommerce-SaaS`
5. Configure o projeto:
   - **Framework Preset**: Vue.js
   - **Root Directory**: `frontend/Ecommerce-SaaS/front-vue-basico`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 2. Configuração de Ambiente

Adicione as seguintes variáveis de ambiente:

- `VITE_API_URL` = `https://lubriband-backend-production.up.railway.app`
- `VITE_USE_MOCKS` = `true`

### 3. Deploy

1. Clique em "Deploy"
2. Aguarde a conclusão do deploy
3. Seu projeto estará disponível em uma URL como `https://lubriband-shop.vercel.app`

## Notas Importantes

- A configuração atual utiliza mocks para simular o backend até que o backend real esteja disponível.
- Verifique o arquivo `vercel.json` na raiz do projeto para configurações avançadas.
- Para futuras atualizações, basta fazer push para o repositório e o Vercel fará o deploy automaticamente.
