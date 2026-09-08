import { LabGroupEnum } from "@/services/lab/enums/index.ts"
import { LAB_GROUP_LABEL_MAP } from "@/services/lab/enums/maps.ts"
import type { LabGroupSectionInterface, LabInterface } from "@/services/lab/interfaces/index.ts"

const GROUP_ORDER: LabGroupEnum[] = [
    LabGroupEnum.TEST_UTILS,
    LabGroupEnum.VITEST,
    LabGroupEnum.MSW,
    LabGroupEnum.PLAYWRIGHT,
]

/**
 * Agrupa os labs por tema, em ordem fixa, descartando temas vazios.
 *
 * @param {LabInterface[]} labs Labs a agrupar, em qualquer ordem.
 * @returns {LabGroupSectionInterface[]} Seções na ordem de estudo.
 */
export function groupLabs(labs: LabInterface[]): LabGroupSectionInterface[] {
    return GROUP_ORDER.map((group) => ({
        group,
        label: LAB_GROUP_LABEL_MAP.get(group) ?? group,
        labs: labs.filter((lab) => lab.group === group),
    })).filter((section) => section.labs.length > 0)
}
