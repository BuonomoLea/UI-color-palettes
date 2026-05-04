class UITemplate extends HTMLElement {
    async connectedCallback() {
        const html = await fetch("./template.html").then(r => r.text());
        this.innerHTML = html;
    }
}

customElements.define("ui-template", UITemplate);
