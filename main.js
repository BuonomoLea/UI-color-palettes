// PALETTES
document.querySelectorAll(".palette-container").forEach(palette => {
    palette.addEventListener("click", (e) => {
        e.stopPropagation();
        document.body.id = palette.id;

        console.log('palette.id');

        const lightbox = document.getElementById("lightbox");
        const content = document.querySelector("ui-template");

        content.innerHTML = "";

        const component = document.createElement("ui-template");
        content.replaceWith(component);
        component.id = "ui-template";        

        lightbox.style.display = "flex";
    });
});

// CLOSE LIGHTBOX
const lightbox = document.getElementById("lightbox");
const closeBtn = document.getElementById("close");

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
    document.querySelector("ui-template").innerHTML = "";
});



document.addEventListener("click", (e) => {
    const content = document.getElementById("ui-template");    
    if (lightbox.style.display !== "flex") {
        console.log('lightbox !== flex');
        return;
    }
    if (content && content.contains(e.target)) {
        console.log('content.contains(e.target)');
        return; 
    }
    console.log("don't return at lightbox !== block & content.contains(e.target)");
    lightbox.style.display = "none";
    content.innerHTML = "";
});

// FILTER BUTTONS
const filterButtons = document.querySelectorAll(".btn-filter");
const palettes = document.querySelectorAll(".palette-container");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const tag = btn.dataset.tag;
        palettes.forEach(palette => {
            if (tag === "all") {
                palette.style.display = "grid";
                return;
            }            
            const tags = palette.dataset.tags
                .toLowerCase()
                .split(",")
                .map(t => t.trim());

            palette.style.display = tags.includes(tag)
                ? "grid"
                : "none";
        });
    });
});
