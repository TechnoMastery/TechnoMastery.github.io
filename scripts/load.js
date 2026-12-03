const footerElement = document.querySelector('footer');

async function loadFooter() {
    const response = await fetch("https://technomastery.github.io/ressources/footer.html");

    if (!response.ok)
        throw new Error(`HTTP error: ${response.status}`);

    const content = await response.text();

    if (footerElement && content)
        footerElement.outerHTML = content;
}

loadFooter().then(() => {});
