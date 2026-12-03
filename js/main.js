// Services stored in the browser
const STORAGE_KEY = "rheus-services";
const DEFAULT_SERVICES = [
    { id: 1, name: "Atención inteligente", description: "Automatiza las consultas frecuentes y ayuda a responder a tus clientes con mayor agilidad.", category: "Automatización" },
    { id: 2, name: "Integración de herramientas", description: "Conecta las aplicaciones que utilizas para reducir el trabajo manual entre plataformas.", category: "Integración" },
    { id: 3, name: "Informes y análisis", description: "Organiza la información de tu negocio para facilitar el seguimiento de tareas y resultados.", category: "Análisis" }
];

const serviceList = document.querySelector("#service-list");
const serviceForm = document.querySelector("#service-form");
const serviceId = document.querySelector("#service-id");
const serviceName = document.querySelector("#service-name");
const serviceDescription = document.querySelector("#service-description");
const serviceCategory = document.querySelector("#service-category");
const searchInput = document.querySelector("#service-search");
const feedback = document.querySelector("#catalog-feedback");
const cancelButton = document.querySelector("#cancel-edit");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");

let services = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_SERVICES;

// Show all services
function showServices() {
    serviceList.innerHTML = "";

    services.forEach(function (service) {
        if (!service.name.toLowerCase().includes(searchInput.value.toLowerCase())) {
            return;
        }

        const card = document.createElement("article");
        card.className = "service-card";

        const content = document.createElement("div");
        content.className = "service-card-content";

        const category = document.createElement("span");
        category.className = "service-category";
        category.textContent = service.category;

        const title = document.createElement("h4");
        title.textContent = service.name;

        const description = document.createElement("p");
        description.textContent = service.description;

        const editButton = document.createElement("button");
        editButton.className = "icon-button";
        editButton.textContent = "Editar";
        editButton.type = "button";
        editButton.addEventListener("click", function () {
            serviceId.value = service.id;
            serviceName.value = service.name;
            serviceDescription.value = service.description;
            serviceCategory.value = service.category;
            document.querySelector("#form-title").textContent = "Modificar servicio";
            cancelButton.hidden = false;
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "icon-button delete-button";
        deleteButton.textContent = "Eliminar";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", function () {
            services = services.filter(function (item) {
                return item.id !== service.id;
            });
            saveServices();
            showServices();
            feedback.textContent = "Servicio eliminado.";
        });

        content.append(category, title, description);
        card.append(content, editButton, deleteButton);
        serviceList.append(card);
    });

    if (serviceList.innerHTML === "") {
        serviceList.textContent = "No hay servicios para mostrar.";
    }
}

// Save the list as JSON
function saveServices() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
}

// Add a new service or update an existing one
serviceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const service = {
        name: serviceName.value.trim(),
        description: serviceDescription.value.trim(),
        category: serviceCategory.value
    };

    if (serviceId.value) {
        services = services.map(function (item) {
            if (item.id == serviceId.value) {
                return { id: item.id, ...service };
            }
            return item;
        });
        feedback.textContent = "Servicio actualizado.";
    } else {
        service.id = Date.now();
        services.push(service);
        feedback.textContent = "Servicio añadido.";
    }

    saveServices();
    showServices();
    serviceForm.reset();
    serviceId.value = "";
    cancelButton.hidden = true;
    document.querySelector("#form-title").textContent = "Añadir un servicio";
});

// Cancel editing
cancelButton.addEventListener("click", function () {
    serviceForm.reset();
    serviceId.value = "";
    cancelButton.hidden = true;
    document.querySelector("#form-title").textContent = "Añadir un servicio";
});

// Search services
searchInput.addEventListener("input", showServices);

// Open and close the mobile menu
menuButton.addEventListener("click", function () {
    menu.classList.toggle("is-open");
});

menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("is-open");
    });
});

showServices();


// Change the circle color
const exerciseCircle = document.querySelector("#exercise-circle");
const greenButton = document.querySelector("#green-button");
const blueButton = document.querySelector("#blue-button");
const redButton = document.querySelector("#red-button");

greenButton.addEventListener("click", function () {
    exerciseCircle.style.backgroundColor = "green";
    console.log("Se ha pulsado el botón verde");
});

blueButton.addEventListener("click", function () {
    exerciseCircle.style.backgroundColor = "blue";
    console.log("Se ha pulsado el botón azul");
});

redButton.addEventListener("click", function () {
    exerciseCircle.style.backgroundColor = "red";
    console.log("Se ha pulsado el botón rojo");
});
