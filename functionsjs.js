/*JavaScript Document*/
function updateCSS() {
    let version = Math.floor(Math.random() * 1000) + 1;
    let link = document.getElementById("cssMain");

    // Reemplaza la URL, no crea un link nuevo
    link.href = `estilostimeline.css?v=${version}`;
}
function openReadMore(bio){
    bio.style.animation = "openbio 0.3s ease-out forwards";
}
function closeReadMore(bio){
    bio.style.animation = "closebio 0.3s ease-out forwards";
}
function openInfo(podcast){
    podcast.style.animation = "openinfo 0.3s ease-out forwards";
}

function closeInfo(podcast){
    podcast.style.animation = "closeinfo 0.3s ease-out forwards";
    setTimeout(() => {
        document.getElementById("readinfo").innerHTML = ""; // Limpia contenido al cerrar
    }, 300); 
}

function showInfoPodcast(index) {

    const panel = document.getElementById("infopodcast");
    const readinfo = document.getElementById("readinfo");

    // Limpia antes de insertar contenido NUEVO
    readinfo.innerHTML = "";

    fetch("timeline.json")
        .then(res => res.json())
        .then(data => {
            const lista = data.schema;

            // recordatorio: los arrays empiezan en 0
            const item = lista[index]; 

            if (!item) return;

            // Insertar contenido nuevo
            for(let i = 1; i <= lista.length; i++){
                if(i == index){
                    readinfo.innerHTML = `
                        <h1 class='title'>${lista[i].title}</h1>
                        <h3 class='date'>${lista[i].date}</h3>
                        <article class='article'>${lista[i].description}</article>
                    `;
                }
            }
            

            // Mostrar el panel con animación
            openInfo(panel);
        })
        .catch(err => console.error("Error cargando los datos del JSON. Motivo:", err));
}