# 🛡️ Arquitetura Backend LubriBand - Segurança Máxima

## 🎯 Stack Tecnológico Recomendado

### **Core Backend**
- **Node.js 20+** com TypeScript
- **Fastify** (mais rápido e seguro que Express)
- **Prisma ORM** (type-safe database queries)
- **PostgreSQL** (banco robusto e seguro)
- **Redis** (cache e sessions)

### **Segurança**
- **Helmet.js** - Headers de segurança
- **CORS** configurado restritivamente
- **Rate Limiting** - Proteção contra ataques
- **JWT + Refresh Tokens** - Autenticação segura
- **bcrypt** - Hash de senhas com salt
- **Joi/Zod** - Validação de dados de entrada
- **CSRF Protection** - Proteção contra ataques CSRF
- **SQL Injection Protection** - Via Prisma ORM

### **Monitoramento e Logs**
- **Winston** - Sistema de logs estruturados
- **Prometheus + Grafana** - Métricas
- **Sentry** - Error tracking
- **Morgan** - HTTP request logging

## 🏗️ Estrutura do Projeto Backend

```
backend/
├── src/
│   ├── controllers/           # Lógica dos endpoints
│   │   ├── auth.controller.ts
│   │   ├── products.controller.ts
│   │   ├── orders.controller.ts
│   │   └── admin.controller.ts
│   │
│   ├── services/              # Lógica de negócio
│   │   ├── auth.service.ts
│   │   ├── products.service.ts
│   │   ├── orders.service.ts
│   │   ├── payment.service.ts
│   │   └── email.service.ts
│   │
│   ├── repositories/          # Acesso aos dados
│   │   ├── user.repository.ts
│   │   ├── product.repository.ts
│   │   └── order.repository.ts
│   │
│   ├── middleware/            # Middlewares de segurança
│   │   ├── auth.middleware.ts
│   │   ├── validation.middleware.ts
│   │   ├── rate-limit.middleware.ts
│   │   ├── security.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── routes/                # Definição das rotas
│   │   ├── auth.routes.ts
│   │   ├── products.routes.ts
│   │   ├── orders.routes.ts
│   │   └── admin.routes.ts
│   │
│   ├── schemas/               # Validação de dados
│   │   ├── auth.schemas.ts
│   │   ├── product.schemas.ts
│   │   └── order.schemas.ts
│   │
│   ├── utils/                 # Utilitários
│   │   ├── jwt.util.ts
│   │   ├── encryption.util.ts
│   │   ├── validation.util.ts
│   │   └── logger.util.ts
│   │
│   ├── database/              # Configuração do banco
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── migrations/
│   │   │   └── seeds/
│   │   └── redis.ts
│   │
│   ├── config/                # Configurações
│   │   ├── database.ts
│   │   ├── redis.ts
│   │   ├── jwt.ts
│   │   └── app.ts
│   │
│   └── app.ts                 # Entrada da aplicação
│
├── tests/                     # Testes automatizados
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docker/                    # Containerização
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── .dockerignore
│
├── scripts/                   # Scripts de automação
│   ├── seed.ts
│   ├── migrate.ts
│   └── deploy.ts
│
├── docs/                      # Documentação da API
│   ├── openapi.yml
│   └── postman.json
│
├── .env.example              # Variáveis de ambiente
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🛡️ Camadas de Segurança Implementadas

### **1. Autenticação e Autorização**

```typescript
// JWT com Refresh Token
interface TokenPayload {
  userId: string;
  email: string;
  role: 'USER' | 'ADMIN';
  permissions: string[];
}

// Middleware de autenticação
export const authMiddleware = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    const token = request.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return reply.code(401).send({ error: 'Token não fornecido' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
    request.user = decoded;
    
    // Verificar se token não está na blacklist (Redis)
    const isBlacklisted = await redis.get(`blacklist:${token}`);
    if (isBlacklisted) {
      return reply.code(401).send({ error: 'Token inválido' });
    }
    
  } catch (error) {
    return reply.code(401).send({ error: 'Token inválido' });
  }
};
```

### **2. Rate Limiting**

```typescript
// Proteção contra ataques de força bruta
export const rateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: 'Muitas tentativas, tente novamente em 15 minutos',
  standardHeaders: true,
  legacyHeaders: false,
};

// Rate limit específico para login
export const loginRateLimit = {
  windowMs: 15 * 60 * 1000,
  max: 5, // máximo 5 tentativas de login por IP
  skipSuccessfulRequests: true,
};
```

### **3. Validação de Dados**

```typescript
// Schema de validação com Zod
export const createProductSchema = z.object({
  name: z.string().min(3).max(100),
  description: z.string().min(10).max(1000),
  price: z.number().positive(),
  category: z.enum(['OLEO', 'FILTRO', 'PECAS']),
  images: z.array(z.string().url()).max(5),
  specifications: z.record(z.string()),
});

// Middleware de validação
export const validateSchema = (schema: z.ZodSchema) => {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const validatedData = schema.parse(request.body);
      request.body = validatedData;
    } catch (error) {
      return reply.code(400).send({
        error: 'Dados inválidos',
        details: error.errors
      });
    }
  };
};
```

### **4. Proteção contra SQL Injection**

```typescript
// Usando Prisma ORM (100% type-safe)
export class ProductRepository {
  async findProducts(filters: ProductFilters) {
    return await prisma.product.findMany({
      where: {
        name: {
          contains: filters.search,
          mode: 'insensitive'
        },
        category: filters.category,
        price: {
          gte: filters.minPrice,
          lte: filters.maxPrice
        }
      },
      include: {
        images: true,
        reviews: true
      }
    });
  }
}
```

### **5. Headers de Segurança**

```typescript
// Configuração do Helmet.js
export const securityHeaders = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", "https:"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: true,
  crossOriginOpenerPolicy: true,
  crossOriginResourcePolicy: { policy: "cross-origin" },
  dnsPrefetchControl: true,
  frameguard: { action: 'deny' },
  hidePoweredBy: true,
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  ieNoOpen: true,
  noSniff: true,
  originAgentCluster: true,
  permittedCrossDomainPolicies: false,
  referrerPolicy: "no-referrer",
  xssFilter: true,
};
```

## 🔒 Schema do Banco de Dados

```prisma
// schema.prisma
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
  password    String   // Hash bcrypt
  name        String
  phone       String?
  role        Role     @default(USER)
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relacionamentos
  addresses   Address[]
  orders      Order[]
  reviews     Review[]
  refreshTokens RefreshToken[]
  
  @@map("users")
}

model Product {
  id            String   @id @default(cuid())
  name          String
  description   String
  price         Decimal  @db.Decimal(10, 2)
  category      Category
  brand         String
  model         String?
  isActive      Boolean  @default(true)
  stock         Int      @default(0)
  specifications Json?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  // Relacionamentos
  images        ProductImage[]
  reviews       Review[]
  orderItems    OrderItem[]
  
  @@map("products")
}

model Order {
  id            String      @id @default(cuid())
  userId        String
  status        OrderStatus @default(PENDING)
  total         Decimal     @db.Decimal(10, 2)
  shipping      Decimal     @db.Decimal(10, 2)
  paymentMethod String
  paymentStatus PaymentStatus @default(PENDING)
  shippingAddress Json
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  
  // Relacionamentos
  user          User        @relation(fields: [userId], references: [id])
  items         OrderItem[]
  payments      Payment[]
  
  @@map("orders")
}

// Enums
enum Role {
  USER
  ADMIN
}

enum Category {
  OLEO
  FILTRO
  PECAS
}

enum OrderStatus {
  PENDING
  CONFIRMED
  SHIPPED
  DELIVERED
  CANCELLED
}

enum PaymentStatus {
  PENDING
  APPROVED
  REJECTED
  REFUNDED
}
```

## 🚀 APIs Principais

### **Autenticação**
- `POST /auth/register` - Registro de usuário
- `POST /auth/login` - Login com rate limiting
- `POST /auth/refresh` - Renovar token
- `POST /auth/logout` - Logout (blacklist token)
- `POST /auth/forgot-password` - Recuperar senha
- `POST /auth/reset-password` - Resetar senha

### **Produtos**
- `GET /products` - Listar produtos (com filtros)
- `GET /products/:id` - Detalhes do produto
- `POST /products` - Criar produto (admin)
- `PUT /products/:id` - Atualizar produto (admin)
- `DELETE /products/:id` - Deletar produto (admin)

### **Pedidos**
- `GET /orders` - Listar pedidos do usuário
- `GET /orders/:id` - Detalhes do pedido
- `POST /orders` - Criar pedido
- `PUT /orders/:id/status` - Atualizar status (admin)

### **Pagamentos**
- `POST /payments/pix` - Gerar pagamento PIX
- `POST /payments/credit-card` - Pagamento cartão
- `POST /payments/webhook` - Webhook Mercado Pago
- `GET /payments/:id/status` - Status do pagamento

## 🧪 Testes de Segurança

### **Testes Automatizados**

```typescript
// Teste de autenticação
describe('Auth Security', () => {
  it('should prevent SQL injection in login', async () => {
    const maliciousPayload = {
      email: "admin@test.com'; DROP TABLE users; --",
      password: "password"
    };
    
    const response = await request(app)
      .post('/auth/login')
      .send(maliciousPayload);
      
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Dados inválidos');
  });
  
  it('should rate limit login attempts', async () => {
    // Fazer 6 tentativas consecutivas
    for (let i = 0; i < 6; i++) {
      await request(app)
        .post('/auth/login')
        .send({ email: 'test@test.com', password: 'wrong' });
    }
    
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'test@test.com', password: 'correct' });
      
    expect(response.status).toBe(429);
  });
});
```

## 📊 Monitoramento e Logs

### **Sistema de Logs**

```typescript
// Logger configurado com Winston
export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'lubriBand-api' },
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

// Log de segurança
export const securityLogger = winston.createLogger({
  level: 'warn',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'logs/security.log' })
  ]
});
```

## 🔧 Variáveis de Ambiente

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/lubriband"
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="super-secret-key-change-in-production"
JWT_REFRESH_SECRET="another-super-secret-key"
JWT_EXPIRY="15m"
JWT_REFRESH_EXPIRY="7d"

# APIs Externas
MERCADOPAGO_ACCESS_TOKEN="your-mp-token"
SENDGRID_API_KEY="your-sendgrid-key"
CORREIOS_USER="your-correios-user"
CORREIOS_PASSWORD="your-correios-password"

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Monitoring
SENTRY_DSN="your-sentry-dsn"
LOG_LEVEL="info"
```

## 🚀 Próximos Passos

1. **Configurar estrutura do monorepo**
2. **Implementar autenticação segura**
3. **Criar APIs de produtos e pedidos**
4. **Integrar com Mercado Pago**
5. **Configurar monitoramento**
6. **Testes de segurança**
7. **Deploy com Docker**

Esta arquitetura garante **máxima segurança** e **escalabilidade** para o projeto LubriBand! 🛡️
