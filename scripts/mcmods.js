function openLink(link) {
    window.open(link, '_blank', 'noopener,noreferrer');
}
function reg(id, link) {
    document.getElementById(id)
        .addEventListener("click", () => openLink(link));
}

document.addEventListener('DOMContentLoaded', () => {

    // dc
    document.querySelectorAll(".dc-btn")
        .forEach(btn => btn.addEventListener("click", () =>
            openLink("https://discord.gg/Hvr5Pa22NW")))

    // ItemTanks
    reg("itemtanks-curseforge", "https://www.curseforge.com/minecraft/mc-mods/itemtanks");
    reg("itemtanks-modrinth", "https://modrinth.com/mod/itemtanks");
    reg("itemtanks-gist", "https://gist.github.com/Minheur2000/d8b898381a478af6d9c97aeafd39b21f#file-itemtanks-md");

    // command crafter
    reg("commandcrafter-curseforge", "https://www.curseforge.com/minecraft/mc-mods/craftbycommands");
    reg("commandcrafter-modrinth", " https://modrinth.com/mod/craftbycommands");
    reg("commandcrafter-gist", "https://gist.github.com/Minheur2000/d8b898381a478af6d9c97aeafd39b21f#file-commandcrafter-md");

    // better osc
    reg("betterosc-curseforge", "https://www.curseforge.com/minecraft/mc-mods/betterorbitalstrikecannon");
    // todo: publish on modrinth
    reg("betterosc-gist", "https://gist.github.com/Minheur2000/d8b898381a478af6d9c97aeafd39b21f#file-betterosc-md");

    // manhunthelper
    reg("manhunthelper-curseforge", "https://www.curseforge.com/minecraft/mc-mods/compass-manhunt-helper");
    reg("manhunthelper-modrinth", "https://modrinth.com/mod/compass-manhunt-helper");
    reg("manhunthelper-gist", "https://gist.github.com/Minheur2000/d8b898381a478af6d9c97aeafd39b21f#file-manhunt-helper-md");
});
