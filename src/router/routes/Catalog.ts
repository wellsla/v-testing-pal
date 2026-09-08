import type { RouteRecordRaw } from "vue-router"

const routes: RouteRecordRaw[] = [
    {
        name: "catalog.index",
        path: "/catalog",
        component: () => import("@/pages/catalog/CatalogIndex.vue"),
        meta: {
            title: "Catálogo de testes",
            pageTitle: "Catálogo",
        },
    },
]

export default routes
