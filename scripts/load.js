const footerElement = document.querySelector('footer');

async function loadFooter() {
    const response = await fetch("../ressources/footer.html");

    if (!response.ok)
        throw new Error(`HTTP error: ${response.status}`);

    const content = await response.text();

    if (footerElement && content)
        footerElement.outerHTML = content;
}

loadFooter().then(() => {});
