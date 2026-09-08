import { LabGroupEnum, LabStatusEnum } from "@/services/lab/enums/index.ts"

export const LAB_GROUP_LABEL_MAP = new Map([
    [LabGroupEnum.TEST_UTILS, "Vue Test Utils"],
    [LabGroupEnum.VITEST, "Vitest"],
    [LabGroupEnum.MSW, "MSW"],
    [LabGroupEnum.PLAYWRIGHT, "Playwright"],
])

export const LAB_STATUS_LABEL_MAP = new Map([
    [LabStatusEnum.TODO, "A fazer"],
    [LabStatusEnum.DOING, "Estudando"],
    [LabStatusEnum.DONE, "Concluído"],
])
