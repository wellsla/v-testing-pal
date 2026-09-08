import { createRouter, createWebHistory } from "vue-router"

import catalogRoutes from "@/router/routes/Catalog.ts"
import homeRoutes from "@/router/routes/Home.ts"
import labsRoutes from "@/router/routes/Labs.ts"

export const routes = [...homeRoutes, ...catalogRoutes, ...labsRoutes]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

export default router
