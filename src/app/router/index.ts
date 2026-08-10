import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { labs } from '@/entities/lab/model/labs.registry'

// O caminho e derivado do slug por convencao. O import dinamico com variavel
// exige caminho relativo e extensao explicita: o alias @ nao funciona aqui.
// routes.spec.ts garante que todo slug tem os dois arquivos.
const labRoutes: RouteRecordRaw[] = labs.flatMap((lab) => [
  {
    path: `/labs/${lab.slug}`,
    name: `lab-${lab.slug}`,
    component: () => import(`../../pages/labs/${lab.slug}/ui/PracticePage.vue`),
  },
  {
    path: `/labs/${lab.slug}/cases`,
    name: `lab-${lab.slug}-cases`,
    component: () => import(`../../pages/labs/${lab.slug}/ui/CasesPage.vue`),
  },
])

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('@/pages/home/ui/HomePage.vue') },
  {
    path: '/catalog',
    name: 'catalog',
    component: () => import('@/pages/catalog/ui/CatalogPage.vue'),
  },
  ...labRoutes,
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
