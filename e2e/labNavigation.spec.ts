import { expect, test } from "@playwright/test"

import { LABS } from "../src/shared/variables/LabsVariables"

test("navega da home até a prática de um lab", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { name: "v-testing-pal" })).toBeVisible()

    await page.getByTestId("nav-catalog").click()
    await expect(page.getByRole("heading", { name: "Catálogo de testes" })).toBeVisible()

    await page.getByRole("link", { name: "mount() e props" }).first().click()
    await expect(page).toHaveURL(/\/labs\/mount-props$/)

    await page.getByRole("link", { name: "Casos de uso" }).click()
    await expect(page).toHaveURL(/\/labs\/mount-props\/cases$/)
})

test("mantém o status escolhido após recarregar a página", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByTestId("progress-summary")).toContainText(`0/${LABS.length}`)

    // O VSelect mantém o input acessível sob a superfície visual do campo; abrir
    // pelo teclado exercita o mesmo combobox sem depender da estrutura interna.
    await page.getByLabel("Status do lab").first().press("Enter")
    await page.getByRole("option", { name: "Concluído" }).click()
    await expect(page.getByTestId("progress-summary")).toContainText(`1/${LABS.length}`)

    await page.reload()
    await expect(page.getByTestId("progress-summary")).toContainText(`1/${LABS.length}`)
})
