import type { RouteRecordRaw } from "vue-router"

/**
 * Cada lab tem duas telas: a prática e os casos de uso. As rotas são declaradas
 * à mão, e não geradas por convenção de pasta — `Labs.spec.ts` falha se um lab ficar
 * sem rota, ou se sobrar uma rota sem lab.
 */
const routes: RouteRecordRaw[] = [
    {
        name: "labs.mountProps.practice",
        path: "/labs/mount-props",
        component: () => import("@/pages/labs/mountProps/LabPractice.vue"),
        meta: {
            title: "mount() e props",
            pageTitle: "Prática",
        },
    },
    {
        name: "labs.mountProps.cases",
        path: "/labs/mount-props/cases",
        component: () => import("@/pages/labs/mountProps/LabCases.vue"),
        meta: {
            title: "mount() e props",
            pageTitle: "Casos de uso",
        },
    },
]

export default routes
