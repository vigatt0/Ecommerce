import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Products from '@/views/Products.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import Services from '@/views/Services.vue'
import Contact from '@/views/Contact.vue'

const routes = [
  {
    path: '/',
    redirect: '/ecommerce'
  },
  {
    path: '/ecommerce',
    name: 'Home',
    component: Home,
    meta: {
      title: 'LubriBand - Especialistas em Manutenção Automotiva'
    }
  },
  {
    path: '/ecommerce/produtos',
    name: 'Products',
    component: Products,
    meta: {
      title: 'Produtos - LubriBand'
    }
  },
  {
    path: '/ecommerce/categoria/:category',
    name: 'CategoryProducts',
    component: Products,
    meta: {
      title: 'Categoria - LubriBand'
    }
  },
  {
    path: '/ecommerce/busca',
    name: 'SearchProducts',
    component: Products,
    meta: {
      title: 'Busca - LubriBand'
    }
  },
  {
    path: '/ecommerce/produto/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    meta: {
      title: 'Produto - LubriBand'
    }
  },
  {
    path: '/ecommerce/servicos',
    name: 'Services',
    component: Services,
    meta: {
      title: 'Serviços - LubriBand'
    }
  },
  {
    path: '/ecommerce/contato',
    name: 'Contact',
    component: Contact,
    meta: {
      title: 'Contato - LubriBand'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation guards
router.beforeEach((to, from, next) => {
  // Set page title
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router
