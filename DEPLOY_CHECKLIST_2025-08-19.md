# 🚀 LubriBand - Checklist de Deploy Produção (2025-08-19)

## 1. Backend (Railway)
- [ ] Subir código backend para GitHub privado
- [ ] Criar projeto Node.js no Railway
- [ ] Criar banco PostgreSQL no Railway
- [ ] Atualizar `DATABASE_URL` no `.env.production`
- [ ] Adicionar todas as variáveis do `.env.production` no painel Railway
- [ ] Rodar migrações Prisma (`railway run npx prisma migrate deploy`)
- [ ] Configurar Mercado Pago produção
- [ ] Testar API pública

## 2. Frontend (Vercel)
- [ ] Subir código frontend para GitHub
- [ ] Criar projeto Vue.js no Vercel
- [ ] Adicionar variáveis do `.env.production` no painel Vercel
- [ ] Apontar VITE_API_URL para backend Railway
- [ ] Fazer build e deploy
- [ ] Testar site público

## 3. Domínio e SSL
- [ ] Comprar domínio (ex: lubriband.com.br)
- [ ] Apontar DNS para Vercel (frontend)
- [ ] Ativar SSL gratuito no Vercel
- [ ] (Opcional) Configurar subdomínio para API backend

## 4. Pós-Deploy
- [ ] Testar fluxo de compra completo
- [ ] Testar pagamentos Mercado Pago produção
- [ ] Substituir imagens placeholder por reais
- [ ] Configurar emails transacionais
- [ ] Ativar logs e monitoramento
- [ ] Backup automático do banco

## 5. Extras
- [ ] Documentar tudo no README
- [ ] Revisar políticas de privacidade/termos
- [ ] Configurar Google Analytics/Search Console

---

**Dica:** Marque cada item conforme for concluindo para garantir um deploy profissional e seguro!
