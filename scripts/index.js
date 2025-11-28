async function initMenu(){
    const res = await fetch("./products.json");
    const data = await res.json();

    /* HEADER */
    document.getElementById("localLogo").src = data.restaurant.logo;
    document.getElementById("localName").textContent = data.restaurant.name;

    document.getElementById("followers").textContent = data.restaurant.followers;
    document.getElementById("productsCount").textContent = data.restaurant.products_count;
    document.getElementById("rating").textContent = data.restaurant.rating;

    const banner = document.querySelector(".banner");
    banner.style.backgroundImage = `
        linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 40%),
        url('${data.restaurant.banner}')
    `;

    /* LOAD CATEGORIES */
    const tabs = document.querySelector(".menuTabs");
    const content = document.querySelector(".menuContent");

    tabs.innerHTML = "";
    content.innerHTML = "";

    data.categories.forEach((cat, i) => {

        // TAB
        const tab = document.createElement("button");
        tab.className = "tab" + (i === 0 ? " active" : "");
        tab.textContent = cat.name;
        tab.dataset.tab = cat.slug;
        tabs.appendChild(tab);

        // PANEL
        const panel = document.createElement("div");
        panel.className = "tabPanel" + (i === 0 ? " active" : "");
        panel.id = cat.slug;

        // PRODUCTS
        cat.products.forEach(prod => {
            const card = document.createElement("div");
            card.className = "productCard";
            card.onclick = () => window.location.href = `product-detail.html?id=${prod.id}`;

            card.innerHTML = `
                <img src="${prod.img}">
                <div class="info">
                    <h3>${prod.title}</h3>
                    <p>${prod.desc}</p>
                    <div class="priceAdd">
                        <span>$${prod.price}</span>
                    </div>
                </div>
            `;
            panel.appendChild(card);
        });

        content.appendChild(panel);
    });

    setupTabs();
}

/* Tabs */
function setupTabs(){
    const tabs = document.querySelectorAll(".tab");
    const panels = document.querySelectorAll(".tabPanel");

    tabs.forEach(t => {
        t.onclick = () => {
            tabs.forEach(x => x.classList.remove("active"));
            panels.forEach(p => p.classList.remove("active"));

            t.classList.add("active");
            document.getElementById(t.dataset.tab).classList.add("active");
        };
    });
}

initMenu();
updateCartCount();
