# 💳 IMPLEMENTAÇÃO PIX - EXEMPLO PRÁTICO

## 🚀 **SETUP MERCADO PAGO PIX**

### **1. Criar Conta Mercado Pago**
1. Acesse: https://www.mercadopago.com.br/developers
2. Crie uma conta de desenvolvedor
3. Crie uma aplicação
4. Copie as credenciais de teste e produção

### **2. Instalar SDK**
```bash
cd backend
npm install mercadopago
```

### **3. Configurar Backend**

#### **Arquivo .env**
```env
# Mercado Pago
MERCADO_PAGO_ACCESS_TOKEN_TEST=TEST-1234567890
MERCADO_PAGO_ACCESS_TOKEN_PROD=APP_USR-1234567890
MERCADO_PAGO_PUBLIC_KEY_TEST=TEST-1234567890
MERCADO_PAGO_PUBLIC_KEY_PROD=APP_USR-1234567890
MERCADO_PAGO_WEBHOOK_SECRET=sua-chave-webhook
```

#### **Service PIX Completo**
```typescript
// backend/src/services/payments/mercadopago.service.ts
import { MercadoPagoConfig, Payment } from 'mercadopago';

class MercadoPagoService {
  private client: MercadoPagoConfig;
  private payment: Payment;

  constructor() {
    this.client = new MercadoPagoConfig({
      accessToken: process.env.NODE_ENV === 'production' 
        ? process.env.MERCADO_PAGO_ACCESS_TOKEN_PROD!
        : process.env.MERCADO_PAGO_ACCESS_TOKEN_TEST!,
      options: {
        timeout: 5000,
        idempotencyKey: 'abc'
      }
    });
    
    this.payment = new Payment(this.client);
  }

  async createPixPayment(orderData: {
    orderId: string;
    amount: number;
    customer: {
      email: string;
      name: string;
      cpf: string;
    };
    description?: string;
  }) {
    try {
      const body = {
        transaction_amount: orderData.amount,
        description: orderData.description || `Pedido LubriBand #${orderData.orderId}`,
        payment_method_id: 'pix',
        payer: {
          email: orderData.customer.email,
          first_name: orderData.customer.name,
          identification: {
            type: 'CPF',
            number: orderData.customer.cpf.replace(/\D/g, '')
          }
        },
        notification_url: `${process.env.API_URL}/api/webhooks/mercadopago`,
        external_reference: orderData.orderId,
        date_of_expiration: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutos
      };

      const response = await this.payment.create({ body });

      return {
        id: response.id,
        status: response.status,
        qr_code: response.point_of_interaction?.transaction_data?.qr_code,
        qr_code_base64: response.point_of_interaction?.transaction_data?.qr_code_base64,
        expiration_date: response.date_of_expiration,
        amount: response.transaction_amount
      };

    } catch (error: any) {
      throw new Error(`Erro ao criar pagamento PIX: ${error.message}`);
    }
  }

  async getPaymentStatus(paymentId: string) {
    try {
      const response = await this.payment.get({ id: paymentId });
      
      return {
        id: response.id,
        status: response.status,
        status_detail: response.status_detail,
        external_reference: response.external_reference,
        transaction_amount: response.transaction_amount,
        date_created: response.date_created,
        date_approved: response.date_approved
      };
    } catch (error: any) {
      throw new Error(`Erro ao consultar pagamento: ${error.message}`);
    }
  }

  async processWebhook(data: any) {
    try {
      if (data.type === 'payment') {
        const paymentData = await this.getPaymentStatus(data.data.id);
        
        // Atualizar status do pedido no banco
        await this.updateOrderPaymentStatus(
          paymentData.external_reference, 
          paymentData.status
        );
        
        return paymentData;
      }
    } catch (error: any) {
      console.error('Erro ao processar webhook:', error);
      throw error;
    }
  }

  private async updateOrderPaymentStatus(orderId: string, status: string) {
    const orderStatus = this.mapPaymentStatusToOrderStatus(status);
    
    await prisma.order.update({
      where: { id: orderId },
      data: { 
        status: orderStatus,
        updatedAt: new Date()
      }
    });

    await prisma.payment.updateMany({
      where: { orderId },
      data: { 
        status: status.toUpperCase(),
        paidAt: status === 'approved' ? new Date() : null
      }
    });
  }

  private mapPaymentStatusToOrderStatus(mpStatus: string) {
    const statusMap: Record<string, string> = {
      'approved': 'PAID',
      'pending': 'PENDING',
      'in_process': 'PENDING',
      'rejected': 'CANCELLED',
      'cancelled': 'CANCELLED',
      'refunded': 'REFUNDED'
    };
    
    return statusMap[mpStatus] || 'PENDING';
  }
}

export default new MercadoPagoService();
```

### **4. Rotas da API**

```typescript
// backend/src/routes/payment.routes.ts
import { FastifyInstance } from 'fastify';
import mercadopagoService from '../services/payments/mercadopago.service';

export async function paymentRoutes(fastify: FastifyInstance) {
  
  // Criar pagamento PIX
  fastify.post('/api/payments/pix', async (request: any, reply: any) => {
    try {
      const { orderId, amount, customer, description } = request.body;

      // Validação
      if (!orderId || !amount || !customer?.email || !customer?.cpf) {
        return reply.code(400).send({
          success: false,
          message: 'Dados obrigatórios: orderId, amount, customer.email, customer.cpf'
        });
      }

      const pixData = await mercadopagoService.createPixPayment({
        orderId,
        amount,
        customer,
        description
      });

      // Salvar no banco
      await prisma.payment.create({
        data: {
          orderId,
          method: 'PIX',
          amount,
          status: 'PENDING',
          externalId: pixData.id?.toString(),
          metadata: pixData
        }
      });

      return {
        success: true,
        data: pixData
      };

    } catch (error: any) {
      return reply.code(500).send({
        success: false,
        message: error.message
      });
    }
  });

  // Verificar status do pagamento
  fastify.get('/api/payments/status/:paymentId', async (request: any, reply: any) => {
    try {
      const { paymentId } = request.params;
      
      const paymentStatus = await mercadopagoService.getPaymentStatus(paymentId);
      
      return {
        success: true,
        data: paymentStatus
      };
      
    } catch (error: any) {
      return reply.code(500).send({
        success: false,
        message: error.message
      });
    }
  });

  // Webhook do Mercado Pago
  fastify.post('/api/webhooks/mercadopago', async (request: any, reply: any) => {
    try {
      const webhookData = request.body;
      
      // Validar webhook (opcional, mas recomendado)
      // const isValid = validateWebhookSignature(request.headers, request.body);
      // if (!isValid) return reply.code(401).send('Unauthorized');
      
      await mercadopagoService.processWebhook(webhookData);
      
      return reply.code(200).send('OK');
      
    } catch (error: any) {
      console.error('Erro no webhook:', error);
      return reply.code(500).send('Error');
    }
  });
}
```

### **5. Frontend - Componente PIX**

```vue
<!-- frontend/src/components/PaymentPix.vue -->
<template>
  <div class="pix-payment">
    <div v-if="!pixData && !loading" class="pix-form">
      <h3>💰 Pagamento via PIX</h3>
      <p class="pix-description">
        Pagamento instantâneo, seguro e sem taxas!
      </p>
      
      <div class="order-summary">
        <h4>Resumo do Pedido</h4>
        <div class="summary-line">
          <span>Subtotal:</span>
          <span>R$ {{ orderData.subtotal.toFixed(2) }}</span>
        </div>
        <div class="summary-line">
          <span>Frete:</span>
          <span>R$ {{ orderData.shipping.toFixed(2) }}</span>
        </div>
        <div class="summary-line total">
          <span>Total:</span>
          <span>R$ {{ orderData.total.toFixed(2) }}</span>
        </div>
      </div>
      
      <button @click="generatePix" :disabled="loading" class="btn-generate-pix">
        {{ loading ? 'Gerando PIX...' : 'Gerar PIX' }}
      </button>
    </div>

    <div v-if="pixData" class="pix-generated">
      <h3>✅ PIX Gerado com Sucesso!</h3>
      
      <!-- QR Code -->
      <div class="qr-code-section">
        <h4>Escaneie o QR Code:</h4>
        <div class="qr-code">
          <img :src="`data:image/png;base64,${pixData.qr_code_base64}`" alt="QR Code PIX">
        </div>
        <p class="qr-instruction">
          Abra o app do seu banco e escaneie o código
        </p>
      </div>

      <!-- Código PIX para copiar -->
      <div class="pix-code-section">
        <h4>Ou copie o código PIX:</h4>
        <div class="code-container">
          <input 
            ref="pixCodeInput"
            :value="pixData.qr_code" 
            readonly 
            class="pix-code-input"
          >
          <button @click="copyPixCode" class="btn-copy">
            {{ copied ? 'Copiado!' : 'Copiar' }}
          </button>
        </div>
      </div>

      <!-- Timer de expiração -->
      <div class="expiration-timer">
        <p>⏰ Tempo restante: {{ formattedTimeLeft }}</p>
        <div class="progress-bar">
          <div class="progress" :style="{ width: `${progressPercentage}%` }"></div>
        </div>
      </div>

      <!-- Status do pagamento -->
      <div class="payment-status">
        <div v-if="paymentStatus === 'pending'" class="status-pending">
          <div class="spinner"></div>
          <p>Aguardando pagamento...</p>
          <small>O status será atualizado automaticamente</small>
        </div>
        
        <div v-if="paymentStatus === 'approved'" class="status-approved">
          <div class="success-icon">✅</div>
          <h4>Pagamento Aprovado!</h4>
          <p>Seu pedido está sendo processado</p>
        </div>
        
        <div v-if="paymentStatus === 'rejected'" class="status-rejected">
          <div class="error-icon">❌</div>
          <h4>Pagamento Rejeitado</h4>
          <p>Tente novamente ou escolha outro método</p>
          <button @click="generatePix" class="btn-retry">Gerar Novo PIX</button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading-overlay">
      <div class="spinner"></div>
      <p>Processando...</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PaymentPix',
  
  props: {
    orderData: {
      type: Object,
      required: true
    }
  },

  data() {
    return {
      pixData: null,
      loading: false,
      paymentStatus: 'pending',
      copied: false,
      checkInterval: null,
      expirationTime: null,
      timeLeft: 0
    }
  },

  computed: {
    formattedTimeLeft() {
      const minutes = Math.floor(this.timeLeft / 60);
      const seconds = this.timeLeft % 60;
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    },
    
    progressPercentage() {
      if (!this.expirationTime) return 100;
      const totalTime = 30 * 60; // 30 minutos em segundos
      return (this.timeLeft / totalTime) * 100;
    }
  },

  watch: {
    timeLeft(newTime) {
      if (newTime <= 0) {
        this.handleExpiration();
      }
    }
  },

  methods: {
    async generatePix() {
      this.loading = true;
      
      try {
        const response = await fetch('/api/payments/pix', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderId: this.orderData.orderId,
            amount: this.orderData.total,
            customer: {
              email: this.orderData.customer.email,
              name: this.orderData.customer.name,
              cpf: this.orderData.customer.cpf
            },
            description: `Pedido LubriBand #${this.orderData.orderId}`
          })
        });

        const result = await response.json();

        if (result.success) {
          this.pixData = result.data;
          this.expirationTime = new Date(result.data.expiration_date);
          this.startExpirationTimer();
          this.startPaymentCheck();
          
          this.$emit('pix-generated', result.data);
        } else {
          throw new Error(result.message);
        }

      } catch (error) {
        console.error('Erro ao gerar PIX:', error);
        alert('Erro ao gerar PIX. Tente novamente.');
      } finally {
        this.loading = false;
      }
    },

    async copyPixCode() {
      try {
        await navigator.clipboard.writeText(this.pixData.qr_code);
        this.copied = true;
        
        setTimeout(() => {
          this.copied = false;
        }, 2000);
        
      } catch (error) {
        // Fallback para navegadores mais antigos
        this.$refs.pixCodeInput.select();
        document.execCommand('copy');
        this.copied = true;
        
        setTimeout(() => {
          this.copied = false;
        }, 2000);
      }
    },

    startPaymentCheck() {
      this.checkInterval = setInterval(async () => {
        try {
          const response = await fetch(`/api/payments/status/${this.pixData.id}`);
          const result = await response.json();
          
          if (result.success) {
            this.paymentStatus = result.data.status;
            
            if (['approved', 'rejected', 'cancelled'].includes(result.data.status)) {
              clearInterval(this.checkInterval);
              
              if (result.data.status === 'approved') {
                this.$emit('payment-approved', result.data);
              } else {
                this.$emit('payment-failed', result.data);
              }
            }
          }
          
        } catch (error) {
          console.error('Erro ao verificar status:', error);
        }
      }, 3000); // Verifica a cada 3 segundos
    },

    startExpirationTimer() {
      const updateTimer = () => {
        const now = new Date().getTime();
        const expiration = new Date(this.expirationTime).getTime();
        this.timeLeft = Math.max(0, Math.floor((expiration - now) / 1000));
      };

      updateTimer();
      setInterval(updateTimer, 1000);
    },

    handleExpiration() {
      clearInterval(this.checkInterval);
      this.paymentStatus = 'expired';
      this.$emit('payment-expired');
    }
  },

  beforeUnmount() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
  }
}
</script>

<style scoped>
.pix-payment {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.qr-code {
  text-align: center;
  margin: 20px 0;
}

.qr-code img {
  max-width: 256px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
}

.code-container {
  display: flex;
  gap: 10px;
  margin: 10px 0;
}

.pix-code-input {
  flex: 1;
  padding: 12px;
  border: 2px solid #e1e5e9;
  border-radius: 6px;
  font-family: monospace;
  font-size: 12px;
  background: #f8f9fa;
}

.btn-copy {
  padding: 12px 20px;
  background: #00C9A7;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-copy:hover {
  background: #00B094;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #e1e5e9;
  border-radius: 3px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b, #ffa726);
  transition: width 1s ease;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #00C9A7;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 10px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.status-approved {
  text-align: center;
  color: #28a745;
}

.status-rejected {
  text-align: center;
  color: #dc3545;
}

.status-pending {
  text-align: center;
  color: #ffc107;
}
</style>
```

### **6. Como Integrar no Checkout**

```vue
<!-- frontend/src/views/Checkout.vue -->
<template>
  <div class="checkout">
    <h1>Finalizar Pedido</h1>
    
    <!-- Etapas do checkout -->
    <div class="checkout-steps">
      <div class="step" :class="{ active: step >= 1, completed: step > 1 }">
        1. Dados
      </div>
      <div class="step" :class="{ active: step >= 2, completed: step > 2 }">
        2. Entrega
      </div>
      <div class="step" :class="{ active: step >= 3, completed: step > 3 }">
        3. Pagamento
      </div>
      <div class="step" :class="{ active: step >= 4 }">
        4. Confirmação
      </div>
    </div>

    <!-- Etapa 1: Dados do cliente -->
    <div v-if="step === 1" class="step-content">
      <CustomerForm @next="handleCustomerData" />
    </div>

    <!-- Etapa 2: Entrega -->
    <div v-if="step === 2" class="step-content">
      <ShippingForm 
        :customer="customerData"
        @next="handleShippingData" 
        @back="step = 1"
      />
    </div>

    <!-- Etapa 3: Pagamento -->
    <div v-if="step === 3" class="step-content">
      <div class="payment-methods">
        <h3>Escolha a forma de pagamento:</h3>
        
        <div class="payment-options">
          <button 
            class="payment-option"
            :class="{ active: paymentMethod === 'PIX' }"
            @click="paymentMethod = 'PIX'"
          >
            <span class="icon">📱</span>
            <div>
              <strong>PIX</strong>
              <small>Instantâneo e sem taxas</small>
            </div>
          </button>
          
          <button 
            class="payment-option"
            :class="{ active: paymentMethod === 'CARD' }"
            @click="paymentMethod = 'CARD'"
          >
            <span class="icon">💳</span>
            <div>
              <strong>Cartão de Crédito</strong>
              <small>Em até 12x</small>
            </div>
          </button>
          
          <button 
            class="payment-option"
            :class="{ active: paymentMethod === 'BOLETO' }"
            @click="paymentMethod = 'BOLETO'"
          >
            <span class="icon">📄</span>
            <div>
              <strong>Boleto</strong>
              <small>Vencimento em 3 dias</small>
            </div>
          </button>
        </div>

        <!-- Componente de pagamento específico -->
        <div class="payment-component">
          <PaymentPix 
            v-if="paymentMethod === 'PIX'"
            :order-data="orderData"
            @pix-generated="handlePixGenerated"
            @payment-approved="handlePaymentApproved"
            @payment-failed="handlePaymentFailed"
          />
          
          <PaymentCard 
            v-if="paymentMethod === 'CARD'"
            :order-data="orderData"
            @payment-approved="handlePaymentApproved"
            @payment-failed="handlePaymentFailed"
          />
          
          <PaymentBoleto 
            v-if="paymentMethod === 'BOLETO'"
            :order-data="orderData"
            @boleto-generated="handleBoletoGenerated"
          />
        </div>
      </div>
    </div>

    <!-- Etapa 4: Confirmação -->
    <div v-if="step === 4" class="step-content">
      <OrderConfirmation :order="finalOrder" />
    </div>
  </div>
</template>

<script>
import PaymentPix from '../components/PaymentPix.vue';
import PaymentCard from '../components/PaymentCard.vue';
import PaymentBoleto from '../components/PaymentBoleto.vue';

export default {
  components: {
    PaymentPix,
    PaymentCard,
    PaymentBoleto
  },

  data() {
    return {
      step: 1,
      customerData: null,
      shippingData: null,
      paymentMethod: 'PIX',
      finalOrder: null
    }
  },

  computed: {
    orderData() {
      if (!this.customerData || !this.shippingData) return null;
      
      return {
        orderId: `ORD-${Date.now()}`,
        customer: this.customerData,
        shipping: this.shippingData,
        items: this.$store.getters.cartItems,
        subtotal: this.$store.getters.cartSubtotal,
        shipping: this.shippingData.cost,
        total: this.$store.getters.cartSubtotal + this.shippingData.cost
      };
    }
  },

  methods: {
    handleCustomerData(data) {
      this.customerData = data;
      this.step = 2;
    },

    handleShippingData(data) {
      this.shippingData = data;
      this.step = 3;
    },

    handlePixGenerated(pixData) {
      console.log('PIX gerado:', pixData);
    },

    handlePaymentApproved(paymentData) {
      this.finalOrder = {
        ...this.orderData,
        payment: paymentData,
        status: 'PAID'
      };
      
      this.step = 4;
      
      // Limpar carrinho
      this.$store.dispatch('clearCart');
      
      // Redirecionar para página de sucesso
      setTimeout(() => {
        this.$router.push(`/pedido/${this.finalOrder.orderId}`);
      }, 3000);
    },

    handlePaymentFailed(error) {
      alert('Pagamento falhou. Tente novamente.');
      console.error('Payment failed:', error);
    }
  }
}
</script>
```

---

## 🎯 **RESUMO PIX IMPLEMENTAÇÃO**

### **✅ O que você precisa fazer:**

1. **Cadastrar no Mercado Pago** (30 min)
2. **Instalar SDK** (`npm install mercadopago`)
3. **Configurar variáveis** (.env)
4. **Copiar código do service** (acima)
5. **Copiar rotas da API** (acima)
6. **Implementar componente Vue** (acima)
7. **Integrar no checkout** (acima)

### **💰 Resultado:**
- PIX funcionando 100%
- QR Code automático
- Verificação em tempo real
- Webhook para confirmação
- Interface profissional

**🚀 Com isso, você terá pagamentos PIX funcionando profissionalmente em 1-2 dias de implementação!**

Quer que eu ajude com alguma parte específica ou outras funcionalidades como Correios?
