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
});