import { mount } from "@vue/test-utils"
import { createMemoryHistory, createRouter } from "vue-router"
import PrimeVue from "primevue/config"
import { describe, expect, it } from "vitest"

import AppSidebar from "@/layouts/components/AppSidebar.vue"
import { primeVueOptions } from "@/plugins/primevue.ts"

// AppSidebar usa useRoute(), que lê da injeção do router. Um global.mocks.$route
// NÃO funcionaria aqui: aquele mock só alimenta this.$route da Options API.
async function mountAppSidebar(path: string) {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: "/", component: { template: "<div />" } },
            { path: "/catalog", component: { template: "<div />" } },
            { path: "/labs/:slug", component: { template: "<div />" } },
            { path: "/labs/:slug/cases", component: { template: "<div />" } },
        ],
    })

    await router.push(path)
    await router.isReady()

    return mount(AppSidebar, {
        global: {
            plugins: [router, [PrimeVue, primeVueOptions]],
        },
    })
}

describe("AppSidebar", () => {
    it("mostra os links de topo", async () => {
        const wrapper = await mountAppSidebar("/")

        expect(wrapper.get(".app-sidebar__nav").text()).toContain("Home")
        expect(wrapper.get(".app-sidebar__nav").text()).toContain("Catálogo")
    })

    it("lista os labs sob o rótulo do tema", async () => {
        const wrapper = await mountAppSidebar("/")

        expect(wrapper.get(".app-sidebar__group-label").text()).toBe("Vue Test Utils")
        expect(wrapper.get(".app-sidebar__link--lab").text()).toBe("mount() e props")
    })

    it("marca como ativo o item da rota atual", async () => {
        const wrapper = await mountAppSidebar("/labs/mount-props")

        expect(wrapper.get("[pipe-test-id=\"nav-lab-mount-props\"]").attributes("aria-current")).toBe("page")
    })

    it("não marca como ativo um item de outra rota", async () => {
        const wrapper = await mountAppSidebar("/catalog")

        expect(wrapper.get("[pipe-test-id=\"nav-lab-mount-props\"]").attributes("aria-current")).toBeUndefined()
    })

    it("mantém o lab marcado enquanto o usuário está nos casos de uso dele", async () => {
        const wrapper = await mountAppSidebar("/labs/mount-props/cases")

        expect(wrapper.get("[pipe-test-id=\"nav-lab-mount-props\"]").attributes("aria-current")).toBe("page")
    })
})
