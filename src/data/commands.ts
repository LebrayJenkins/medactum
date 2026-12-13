import type { Command } from '../types/command'

export const commands: Command[] = [
    {
        id: "1",
        title: "Kontrollera puls",
        text: "/me kontrollerar patientens puls",
        category: "Ambulans"
    },
    {
        id: "2",
        title: "Kontrollera andning",
        text: "/me kontrollerar patientens andning",
        category: "Ambulans"
    },
    {
        id: "3",
        title: "Medvetandegrad",
        text: "/me kontrollerar patientens medvetandegrad",
        category: "Ambulans"
    },
    {
        id: "4",
        title: "Sårinspektion",
        text: "/me inspekterar såret",
        category: "Sårskador"
    },
    {
        id: "5",
        title: "Kontrollera suturer",
        text: "/me inspekterar suturerna",
        category: "Återbesök"
    }
]