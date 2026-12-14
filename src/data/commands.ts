import type { Command } from '../types/command'

function createCommands(
    category: string,
    entries: [string, string][]
): Command[] {

    return entries.map(([id, text]) => ({
        id,
        title: "",
        text: `/me ${text}`,
        category
    }))
}

export const commands: Command[] = [

    // Accident scene

    ...createCommands("Olycksplatsen", [
        ["scene-001", "kontrollerar puls och andning"],
        ["scene-002", "undersöker kroppen efter skador"],
        ["scene-003", "kontrollerar hur kraftigt såret blöder"],
        ["scene-004", "applicerar tryckförband"],
        ["scene-005", "tamponerar skadan"],
        ["scene-006", "stabiliserar frakturen"],
        ["scene-007", "applicerar värmefilt"],
        ["scene-008", "applicerar tourniquet"],
        ["scene-009", "sätter PVK"],
        ["scene-010", "ansluter vätskedropp"],
        ["scene-011", "administrerar vitamin K"],
        ["scene-012", "administrerar syrgas"],
        ["scene-013", "administrerar propofol"],
        ["scene-014", "förbereder patienten för transport"]
    ]),

    // Ambulance

    ...createCommands("Ambulansen", [
        ["ambulance-001", "kontrollerar puls och andning"],
        ["ambulance-002", "kontrollerar patientens blödningar"],
        ["ambulance-003", "kontrollerar att förbanden sitter ordentligt"],
        ["ambulance-004", "kontrollerar patientens PVK"],
        ["ambulance-005", "applicerar värmefilt"],
        ["ambulance-006", "sätter PVK"],
        ["ambulance-007", "ansluter vätskedropp"],
        ["ambulance-008", "administrerar syrgas"],
        ["ambulance-009", "administrerar vitamin K"],
        ["ambulance-010", "administrerar propofol"]
    ]),

    // Surgery

    ...createCommands("Operation", [
        ["surgery-001", "kontrollerar puls och andning"],
        ["surgery-002", "ansluter patienten till övervakningsutrustningen"],
        ["surgery-003", "avlägsnar tidigare förband"],
        ["surgery-004", "undersöker skadan"],
        ["surgery-005", "kontrollerar hur djupt såret är"],
        ["surgery-006", "kontrollerar hur kraftigt såret blöder"],
        ["surgery-007", "förbereder sterila operationsinstrument"],
        ["surgery-008", "sätter PVK"],
        ["surgery-009", "ansluter vätskedropp"],
        ["surgery-010", "administrerar syrgas"],
        ["surgery-011", "administrerar vitamin K"],
        ["surgery-012", "administrerar lokalbedövning runt skadan"],
        ["surgery-013", "administrerar propofol"],
        ["surgery-014", "förbereder patienten för narkos"],
        ["surgery-015", "söver patienten under övervakning"],
        ["surgery-016", "rengör skadan"],
        ["surgery-017", "använder blodsug för att få bättre sikt"],
        ["surgery-018", "undersöker om några blodkärl är skadade"],
        ["surgery-019", "försluter blödande blodkärl"],
        ["surgery-020", "avlägsnar kulan från såret"],
        ["surgery-021", "kontrollerar om blödningen har upphört"],
        ["surgery-022", "förbereder material för suturering"],
        ["surgery-023", "försluter såret med suturer"],
        ["surgery-024", "inspekterar suturerna och kontrollerar sårkanterna"],
        ["surgery-025", "applicerar sterila stripes"],
        ["surgery-026", "applicerar steril kompress"]
    ]),

    // Reception

    ...createCommands("Mottagning", [
        ["reception-001", "kontrollerar puls och andning"],
        ["reception-002", "undersöker kroppen efter skador"],
        ["reception-003", "känner försiktigt på det skadade området"],
        ["reception-004", "kontrollerar om patienten har några svullnader"],
        ["reception-005", "kontrollerar patientens rörlighet"],
        ["reception-006", "kontrollerar patientens pupiller"],
        ["reception-007", "applicerar kylgel på det skadade området"],
        ["reception-008", "applicerar kylpåse på det skadade området"],
        ["reception-009", "rengör skadan"],
        ["reception-010", "applicerar steril kompress"],
        ["reception-011", "applicerar sterila stripes"],
        ["reception-012", "avlägsnar tidigare förband"],
        ["reception-013", "inspekterar suturerna"],
        ["reception-014", "kontrollerar sårläkningen"],
        ["reception-015", "avlägsnar suturerna"],
        ["reception-016", "rengör sårområdet"],
        ["reception-017", "tar blodprov"],
        ["reception-018", "analyserar blodprovet"]
    ]),

    // Wound injuries

    ...createCommands("Sårskador", [
        ["wound-001", "inspekterar såret"],
        ["wound-002", "kontrollerar hur djupt såret är"],
        ["wound-003", "kontrollerar hur kraftigt såret blöder"],
        ["wound-004", "undersöker huden runt såret"],
        ["wound-005", "kontrollerar om såret visar tecken på infektion"],
        ["wound-006", "rengör såret"],
        ["wound-007", "applicerar tryckförband"],
        ["wound-008", "tamponerar skadan"],
        ["wound-009", "applicerar tourniquet"],
        ["wound-010", "administrerar lokalbedövning runt skadan"],
        ["wound-011", "försluter såret med suturer"],
        ["wound-012", "applicerar sterila stripes"],
        ["wound-013", "applicerar steril kompress"],
        ["wound-014", "kontrollerar om blödningen har upphört"],
        ["wound-015", "inspekterar suturerna och kontrollerar sårkanterna"],
        ["wound-016", "kontrollerar att förbandet sitter ordentligt"]
    ])

    // Fractures - planned for a future content update

]