import { LabStatusEnum } from "@/services/lab/enums/index.ts"
import { LAB_STATUS_LABEL_MAP } from "@/services/lab/enums/maps.ts"
import type { SelectOptionInterface } from "@/shared/interfaces/form.ts"

// A ordem reflete o avanço do estudo: a fazer, estudando, concluído.
export const LAB_STATUS_OPTIONS: SelectOptionInterface<LabStatusEnum>[] = [
    LabStatusEnum.TODO,
    LabStatusEnum.DOING,
    LabStatusEnum.DONE,
].map((status) => ({ label: LAB_STATUS_LABEL_MAP.get(status) ?? status, value: status }))
