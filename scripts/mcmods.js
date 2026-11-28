function openLink(link) {
    window.open(link, '_blank', 'noopener,noreferrer');
}
function reg(id, link) {
    document.getElementById(id)
        .addEventListener("click", () => openLink(link));
}

document.addEventListener('DOMContentLoaded', () => {

    // ItemTanks
    reg("itemtanks-curseforge", "https://www.curseforge.com/minecraft/mc-mods/itemtanks");
    // todo: modrinth once reviewed
    reg("itemtanks-gist", "https://gist.github.com/Minheur2000/d8b898381a478af6d9c97aeafd39b21f")

    // command crafter
    reg("commandcrafter-curseforge", "https://www.curseforge.com/minecraft/mc-mods/craftbycommands");
    // todo: modrinth once reviewed
});
