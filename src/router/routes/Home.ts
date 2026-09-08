import type { RouteRecordRaw } from "vue-router"

const routes: RouteRecordRaw[] = [
    {
        name: "home.index",
        path: "/",
        component: () => import("@/pages/home/HomeIndex.vue"),
        meta: {
            title: "v-testing-pal",
            pageTitle: "Home",
        },
    },
]

export default routes
