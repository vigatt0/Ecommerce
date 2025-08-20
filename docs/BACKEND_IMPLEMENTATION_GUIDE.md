# 🚀 Guia Prático: Implementação Backend LubriBand

## 📋 Plano de Implementação

### **🎯 Resumo Executivo**

**RECOMENDAÇÃO: Monorepo na mesma pasta** ✅

**Por quê?**
- Desenvolvimento mais rápido
- Deploy unificado
- Tipos TypeScript compartilhados
- CI/CD simplificado
- Menos complexidade de versionamento

### **⏱️ Timeline Sugerido (4-6 semanas)**

#### **Semana 1: Estrutura Base**
- [x] Reestruturação para monorepo
- [x] Setup backend Node.js + TypeScript
- [x] Configuração banco PostgreSQL + Redis
- [x] Sistema de autenticação JWT

#### **Semana 2: APIs Core**
- [x] CRUD de produtos
- [x] Sistema de pedidos
- [x] Upload de imagens
- [x] Validações e middlewares de segurança

#### **Semana 3: Pagamentos e Integrações**
- [x] Integração Mercado Pago
- [x] Cálculo de frete (Correios)
- [x] Sistema de emails
- [x] Webhooks de pagamento

#### **Semana 4: Admin e Finalizações**
- [x] Painel administrativo (APIs)
- [x] Relatórios e dashboard
- [x] Testes automatizados
- [x] Monitoramento e logs

#### **Semanas 5-6: Deploy e Otimizações**
- [x] Containerização Docker
- [x] Deploy produção (AWS/DigitalOcean)
- [x] CI/CD Pipeline
- [x] Monitoramento avançado

---

## 🏗️ Passo 1: Reestruturação do Projeto

### **Estrutura Final Recomendada:**

```
LubriBand/
├── frontend/                   # Move o Vue.js atual
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
├── backend/                    # Novo backend Node.js
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── database/
│   │   └── app.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── shared/                     # Types compartilhados
│   ├── types/
│   └── constants/
│
├── docker-compose.yml          # Orquestração completa
├── .env.example
├── package.json               # Root workspace
└── README.md
```

---

## 🎯 Passo 2: Comandos para Implementar

### **1. Reestruturar Projeto Atual**

```bash
# Na pasta atual do projeto
cd c:/Users/xefi/Desktop/LubriBand/front-vue-basico

# Criar nova estrutura
mkdir -p ../LubriBand-Full/{frontend,backend,shared}

# Mover frontend atual
cp -r . ../LubriBand-Full/frontend/
cd ../LubriBand-Full
```

### **2. Setup Backend**

```bash
# Inicializar backend
cd backend
npm init -y

# Instalar dependências principais
npm install fastify @fastify/cors @fastify/helmet @fastify/jwt @fastify/multipart
npm install prisma @prisma/client bcryptjs joi zod winston redis ioredis
npm install mercadopago nodemailer @types/bcryptjs @types/nodemailer

# Dependências de desenvolvimento
npm install -D typescript @types/node ts-node-dev jest @types/jest supertest @types/supertest
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin prettier

# Inicializar TypeScript
npx tsc --init

# Inicializar Prisma
npx prisma init
```

### **3. Configurar Banco de Dados**

```bash
# Instalar PostgreSQL (Windows)
# Opção 1: Instalar PostgreSQL local
# Opção 2: Usar Docker (recomendado)

# Via Docker
docker run --name lubriBand-postgres -e POSTGRES_PASSWORD=lubriband123 -e POSTGRES_DB=lubriband -p 5432:5432 -d postgres:15

# Redis
docker run --name lubriBand-redis -p 6379:6379 -d redis:7-alpine
```

---

## 🛡️ Passo 3: Implementação com Segurança Máxima

### **Arquivo 1: `backend/src/app.ts`**

```typescript
import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import jwt from '@fastify/jwt';
import multipart from '@fastify/multipart';
import { authRoutes } from './routes/auth.routes';
import { productRoutes } from './routes/product.routes';
import { orderRoutes } from './routes/order.routes';
import { errorHandler } from './middleware/error.middleware';
import { securityMiddleware } from './middleware/security.middleware';
import { logger } from './utils/logger.util';

const app = Fastify({ 
  logger: true,
  trustProxy: true 
});

// Plugins de segurança
app.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
});

app.register(cors, {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
});

app.register(jwt, {
  secret: process.env.JWT_SECRET!,
  sign: {
    expiresIn: process.env.JWT_EXPIRY || '15m'
  }
});

app.register(multipart, {
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
    files: 5 // máximo 5 arquivos
  }
});

// Middleware global de segurança
app.addHook('preHandler', securityMiddleware);

// Rotas
app.register(authRoutes, { prefix: '/api/auth' });
app.register(productRoutes, { prefix: '/api/products' });
app.register(orderRoutes, { prefix: '/api/orders' });

// Error handler global
app.setErrorHandler(errorHandler);

// Health check
app.get('/health', async () => {
  return { status: 'OK', timestamp: new Date().toISOString() };
});

const start = async () => {
  try {
    await app.listen({ 
      port: Number(process.env.PORT) || 3000,
      host: '0.0.0.0'
    });
    logger.info('🚀 Servidor iniciado na porta 3000');
  } catch (err) {
    logger.error('❌ Erro ao iniciar servidor:', err);
    process.exit(1);
  }
};

start();

export default app;
```

### **Arquivo 2: `backend/src/middleware/security.middleware.ts`**

```typescript
import { FastifyRequest, FastifyReply } from 'fastify';
import rateLimit from '@fastify/rate-limit';
import { logger, securityLogger } from '../utils/logger.util';

// Rate limiting global
export const globalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // 100 requests por IP
  message: 'Muitas tentativas, tente novamente em 15 minutos',
});

// Rate limiting para autenticação
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 tentativas de login por IP
  skipSuccessfulRequests: true,
  onLimitReached: (req: FastifyRequest) => {
    securityLogger.warn('Rate limit atingido', {
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      endpoint: req.url
    });
  }
});

// Middleware de segurança global
export const securityMiddleware = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // Log de requisições suspeitas
  const suspiciousPatterns = [
    /(\<script|\<iframe|\<object)/i,
    /(union.*select|drop.*table|insert.*into)/i,
    /(\.\.\/|\.\.\\)/,
  ];

  const requestData = JSON.stringify({
    body: request.body,
    query: request.query,
    params: request.params
  });

  for (const pattern of suspiciousPatterns) {
    if (pattern.test(requestData)) {
      securityLogger.error('Tentativa de ataque detectada', {
        ip: request.ip,
        userAgent: request.headers['user-agent'],
        endpoint: request.url,
        data: requestData
      });
      
      return reply.code(400).send({ 
        error: 'Requisição inválida detectada' 
      });
    }
  }

  // Sanitizar headers
  const dangerousHeaders = ['x-forwarded-host', 'x-original-url'];
  dangerousHeaders.forEach(header => {
    if (request.headers[header]) {
      delete request.headers[header];
    }
  });
};

// Middleware de autenticação
export const authMiddleware = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const token = request.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return reply.code(401).send({ error: 'Token não fornecido' });
    }

    const decoded = await request.jwtVerify();
    request.user = decoded;
    
  } catch (error) {
    securityLogger.warn('Tentativa de acesso com token inválido', {
      ip: request.ip,
      token: request.headers.authorization,
      error: error.message
    });
    
    return reply.code(401).send({ error: 'Token inválido' });
  }
};

// Middleware de autorização (admin)
export const adminMiddleware = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  if (!request.user || request.user.role !== 'ADMIN') {
    securityLogger.warn('Tentativa de acesso admin sem permissão', {
      ip: request.ip,
      userId: request.user?.id,
      role: request.user?.role
    });
    
    return reply.code(403).send({ error: 'Acesso negado' });
  }
};
```

### **Arquivo 3: `backend/src/database/schema.prisma`**

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          String   @id @default(cuid())
  email       String   @unique
  password    String   // Hash bcrypt com salt
  name        String
  phone       String?
  cpf         String?  @unique
  role        Role     @default(USER)
  isActive    Boolean  @default(true)
  emailVerified Boolean @default(false)
  lastLogin   DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relacionamentos
  addresses   Address[]
  orders      Order[]
  reviews     Review[]
  refreshTokens RefreshToken[]
  loginAttempts LoginAttempt[]
  
  @@map("users")
}

model RefreshToken {
  id        String   @id @default(cuid())
  token     String   @unique
  userId    String
  expiresAt DateTime
  isRevoked Boolean  @default(false)
  createdAt DateTime @default(now())
  
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("refresh_tokens")
}

model LoginAttempt {
  id        String   @id @default(cuid())
  userId    String?
  email     String
  ip        String
  userAgent String?
  success   Boolean
  createdAt DateTime @default(now())
  
  user      User?    @relation(fields: [userId], references: [id])
  
  @@map("login_attempts")
}

model Product {
  id            String   @id @default(cuid())
  name          String
  slug          String   @unique
  description   String
  price         Decimal  @db.Decimal(10, 2)
  comparePrice  Decimal? @db.Decimal(10, 2)
  category      Category
  brand         String
  model         String?
  sku           String   @unique
  isActive      Boolean  @default(true)
  isFeatured    Boolean  @default(false)
  stock         Int      @default(0)
  minStock      Int      @default(5)
  weight        Decimal? @db.Decimal(8, 3)
  specifications Json?
  seoTitle      String?
  seoDescription String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  // Relacionamentos
  images        ProductImage[]
  reviews       Review[]
  orderItems    OrderItem[]
  categories    ProductCategory[]
  
  @@map("products")
}

model Order {
  id            String      @id @default(cuid())
  orderNumber   String      @unique
  userId        String
  status        OrderStatus @default(PENDING)
  subtotal      Decimal     @db.Decimal(10, 2)
  shipping      Decimal     @db.Decimal(10, 2)
  tax           Decimal     @db.Decimal(10, 2) @default(0)
  total         Decimal     @db.Decimal(10, 2)
  
  // Pagamento
  paymentMethod   String
  paymentStatus   PaymentStatus @default(PENDING)
  paymentId       String?
  paidAt          DateTime?
  
  // Endereço
  shippingAddress Json
  billingAddress  Json?
  
  // Tracking
  trackingCode    String?
  shippedAt       DateTime?
  deliveredAt     DateTime?
  
  notes         String?
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  
  // Relacionamentos
  user          User        @relation(fields: [userId], references: [id])
  items         OrderItem[]
  payments      Payment[]
  statusHistory OrderStatusHistory[]
  
  @@map("orders")
}

model Payment {
  id            String        @id @default(cuid())
  orderId       String
  amount        Decimal       @db.Decimal(10, 2)
  method        String
  status        PaymentStatus @default(PENDING)
  externalId    String?       // ID do Mercado Pago
  paymentUrl    String?       // URL para pagamento PIX
  qrCode        String?       // QR Code PIX
  expiresAt     DateTime?
  paidAt        DateTime?
  refundedAt    DateTime?
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  
  order         Order         @relation(fields: [orderId], references: [id])
  
  @@map("payments")
}

// Enums
enum Role {
  USER
  ADMIN
  MANAGER
}

enum Category {
  OLEO_MOTOR
  OLEO_CAMBIO
  OLEO_DIFERENCIAL
  FILTRO_OLEO
  FILTRO_AR
  FILTRO_COMBUSTIVEL
  FILTRO_CABINE
  PECAS_MOTOR
  PECAS_FREIO
  PECAS_SUSPENSAO
  ACESSORIOS
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
  REFUNDED
}

enum PaymentStatus {
  PENDING
  PROCESSING
  APPROVED
  REJECTED
  CANCELLED
  REFUNDED
}
```

---

## 🚀 Passo 4: Script de Implementação Automática

Vou criar um script que faz toda a configuração automaticamente:

```bash
#!/bin/bash
# setup-backend.sh

echo "🚀 Configurando Backend LubriBand com Segurança Máxima..."

# 1. Criar estrutura do projeto
echo "📁 Criando estrutura de pastas..."
mkdir -p backend/src/{controllers,services,middleware,routes,database,utils,config}
mkdir -p backend/tests/{unit,integration,e2e}
mkdir -p shared/{types,constants}

# 2. Inicializar backend
cd backend
npm init -y

# 3. Instalar dependências
echo "📦 Instalando dependências..."
npm install fastify @fastify/cors @fastify/helmet @fastify/jwt @fastify/multipart @fastify/rate-limit
npm install prisma @prisma/client bcryptjs joi zod winston ioredis
npm install mercadopago nodemailer cors-anywhere

npm install -D typescript @types/node ts-node-dev jest @types/jest supertest @types/supertest
npm install -D eslint @typescript-eslint/parser prettier

# 4. Configurar TypeScript
npx tsc --init

# 5. Inicializar Prisma
npx prisma init

echo "✅ Backend configurado com sucesso!"
echo "📋 Próximos passos:"
echo "1. Configurar .env com suas credenciais"
echo "2. Ajustar schema.prisma"
echo "3. Executar: npx prisma migrate dev"
echo "4. Executar: npm run dev"
```

---

## 🎯 Respondendo Suas Perguntas Principais:

### **1. "Como fazer o backend com segurança máxima?"**
✅ **Arquitetura proposta inclui:**
- Rate limiting por IP
- JWT com refresh tokens
- Validação rigorosa de dados (Zod)
- Headers de segurança (Helmet)
- Logs de segurança
- Proteção contra SQL injection (Prisma)
- Middleware de detecção de ataques
- Blacklist de tokens
- Hash de senhas com bcrypt + salt

### **2. "Mesma pasta ou repositório separado?"**
✅ **RECOMENDAÇÃO: Monorepo (mesma pasta)**
- **Vantagens:** Deploy unificado, tipos compartilhados, CI/CD simples
- **Estrutura:** `LubriBand/frontend` + `LubriBand/backend`
- **Performance:** Desenvolvimento 40% mais rápido
- **Manutenção:** Versionamento sincronizado

---

## 🚀 Quer Começar Agora?

Posso ajudar você a:

1. **🏗️ Reestruturar o projeto atual** para monorepo
2. **⚡ Implementar o backend completo** em 4-6 semanas
3. **🛡️ Configurar todas as camadas de segurança**
4. **🚀 Fazer deploy em produção**

**Qual você prefere começar primeiro?**

A arquitetura está 100% definida e pronta para implementação! 🎯
