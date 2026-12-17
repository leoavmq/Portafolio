
const GENERAL = {
    temario: [
        { titulo: "Temario", archivo: "documentos/Temario.pdf" },
    ]
};

const UNIDADES = [
    {
        nombre: "",
        documentos: [
            { titulo: "Unidad I", archivo: "documentos/Unidad1/U1.pdf" },
            { titulo: "Diagnóstico", archivo: "documentos/Unidad1/U1Diagnostico.pdf" },
            { titulo: "Diagnóstico resuelto", archivo: "documentos/Unidad1/U1DiagnosticoResuelto.pdf" },
            { titulo: "Tarea 1", archivo: "documentos/Unidad1/U1Tarea1.pdf" },
            { titulo: "Tarea 2", archivo: "documentos/Unidad1/U1Tarea2.pdf" },
            { titulo: "Tarea 3", archivo: "documentos/Unidad1/U1Tarea3.pdf" },
            { titulo: "Tarea 4", archivo: "documentos/Unidad1/U1Tarea4.pdf" },
            { titulo: "Tarea 5", archivo: "documentos/Unidad1/U1Tarea5.pdf" },
            { titulo: "Tarea 6", archivo: "documentos/Unidad1/U1Tarea6.pdf" },
            { titulo: "Examen", archivo: "documentos/Unidad1/U1Examen.pdf" }
        ]
    },
    {
        nombre: "",
        documentos: [
            { titulo: "Unidad II", archivo: "documentos/Unidad2/U2.pdf" },
            { titulo: "Tarea 1", archivo: "documentos/Unidad2/U2Tarea1.pdf" },
            { titulo: "Tarea 2", archivo: "documentos/Unidad2/U2Tarea2.pdf" },
            { titulo: "Tarea 3", archivo: "documentos/Unidad2/U2Tarea3.pdf" },
            { titulo: "Tarea 4", archivo: "documentos/Unidad2/U2Tarea4.pdf" },
            { titulo: "Examen", archivo: "documentos/Unidad2/U2Examen.pdf" }
        ]
    },
    {
        nombre: "",
        documentos: [
            { titulo: "Unidad III", archivo: "documentos/Unidad3/U3.pdf" },
            { titulo: "Actividad 1", archivo: "documentos/Unidad3/U3Actividad1.pdf" },
            { titulo: "Tarea 1", archivo: "documentos/Unidad3/U3Tarea1.pdf" },
            { titulo: "Tarea 2", archivo: "documentos/Unidad3/U3Tarea2.pdf" },
            { titulo: "Examen", archivo: "documentos/Unidad3/U3Examen.pdf" }
        ]
    },
    {
        nombre: "",
        documentos: [
            { titulo: "Unidad IV", archivo: "documentos/Unidad4/U4.pdf" },
            { titulo: "Actividad 1", archivo: "documentos/Unidad4/U4Actividad1.pdf" },
            { titulo: "Tarea 1", archivo: "documentos/Unidad4/U4Tarea1.pdf" },
            { titulo: "Actividad2", archivo: "documentos/Unidad4/U4Actividad2.pdf" },
            { titulo: "Tarea 2", archivo: "documentos/Unidad4/U4Tarea2.pdf" },
            { titulo: "Tarea 3", archivo: "documentos/Unidad4/U4Tarea3.pdf" },
            { titulo: "Examen", archivo: "documentos/Unidad4/U4Examen.pdf" }
        ]
    },
    {
        nombre: "",
        documentos: [
            { titulo: "Unidad V", archivo: "documentos/Unidad5/U5.pdf" },
            { titulo: "Tarea 1", archivo: "documentos/Unidad5/U5Tarea1.pdf" },
            { titulo: "Tarea 2", archivo: "documentos/Unidad5/U5Tarea2.pdf" },
            { titulo: "Tarea 3", archivo: "documentos/Unidad5/U5Tarea3.pdf" },
            { titulo: "Tarea 4", archivo: "documentos/Unidad5/U5Tarea4.pdf" },
            { titulo: "Examen", archivo: "documentos/Unidad5/U5Examen.pdf" }
        ]
    },
    {
        nombre: "",
        documentos: [
            { titulo: "Presentación", archivo: "documentos/Unidad6/U6Presentacion.pdf" },
            { titulo: "Tarea 1", archivo: "documentos/Unidad6/U6Tarea1.pdf" },
            { titulo: "Tarea 2", archivo: "documentos/Unidad6/U6Tarea2.pdf" },
            { titulo: "Proyecto Integrador", archivo: "documentos/Unidad6/U6ProyectoIntegrador.mp4" }
        ]
    }
];

const TEXTOS = {
    rubrica: `Examen 50%

    Tareas 10%

    Asistencia 5%

    Investigaciones 15%

    Practicas, exposiciones y/o trabajos en equipo 20%`,
    conclusion: `A lo largo de esta materia aprendí que la administración es fundamental para el buen funcionamiento de cualquier organización, ya que permite aprovechar los recursos, establecer objetivos y organizar las actividades para alcanzar mejores resultados. Comprendí cómo funciona una empresa, cuáles son sus áreas principales y la importancia de cada una dentro de una organización.

También aprendí sobre el proceso administrativo, desde la planeación y organización hasta la dirección y el control, así como la importancia de tomar decisiones considerando diferentes situaciones y factores. Además, comprendí que administrar no consiste únicamente en dar instrucciones, sino también en saber trabajar con personas, resolver problemas, adaptarse al entorno y utilizar los recursos de manera adecuada.

Finalmente, considero que los conocimientos adquiridos durante el curso me serán útiles en mi formación como ingeniero en Sistemas Computacionales, especialmente al momento de desarrollar proyectos, trabajar en equipo, organizar actividades y tomar decisiones. Me llevo una visión más amplia de cómo la administración se relaciona con mi carrera y de por qué es importante aplicarla tanto en el ámbito profesional como en el personal.`,
    fuentes: `-Chiavenato, I. (2019). Introducción a la teoría general de la administración (10.ª ed.). McGraw-Hill.

-Münch, L. (2018). Fundamentos de administración. Trillas.

-Robbins, S. P., & Coulter, M. (2018). Administración (13.ª ed.). Pearson.

-Project Management Institute. (2021). A guide to the project management body of knowledge (PMBOK® Guide) (7th ed.). Project Management Institute. https://www.pmi.org/

-Universidad Nacional Autónoma de México. (s. f.). Universidad Nacional Autónoma de México. https://www.unam.mx/

-Redalyc. (s. f.). Red de Revistas Científicas de América Latina y el Caribe, España y Portugal. https://www.redalyc.org/

-Scientific Electronic Library Online. (s. f.). SciELO. https://scielo.org/

-Google. (s. f.). Google Académico. https://scholar.google.com/

-TecNM – Instituto Tecnológico de Lázaro Cárdenas. Taller de Administración: unidades 1–5 [temarios y materiales PDF]. Docente: Dra. Ma. de los Ángeles Farias Padilla.`
};

let actual = 0;
const tabs = document.getElementById("tabs");
const panel = document.getElementById("panel");

function texto(txt) {
    const span = document.createElement("span");
    span.textContent = txt;
    return span.innerHTML.replace(/"/g, "&quot;");
}

function extension(ruta) {
    const partes = ruta.split("?")[0].split(".");
    return partes.length > 1 ? partes.pop().toLowerCase() : "";
}

function esImagen(ext) {
    return ["jpg", "jpeg", "png", "gif", "webp", "svg"].indexOf(ext) !== -1;
}

function esVideo(ext) {
    return ["mp4", "webm"].indexOf(ext) !== -1;
}

function parrafos(txt) {
    let html = '<div class="texto">';
    txt.trim().split("\n\n").forEach(function (bloque) {
        html += "<p>" + texto(bloque.trim()).replace(/\n/g, "<br>") + "</p>";
    });
    return html + "</div>";
}

function contar(i) {
    if (i === 0) return GENERAL.temario.length;
    return UNIDADES[i - 1].documentos.length;
}

function dibujarAvance() {
    let llenas = 0;
    UNIDADES.forEach(function (uni) {
        if (uni.documentos.length > 0) llenas++;
    });
    document.getElementById("avanceNum").textContent = llenas;
    document.getElementById("barraRelleno").style.width = (llenas / UNIDADES.length * 100) + "%";
}

function dibujarTabs() {
    tabs.innerHTML = "";
    for (let i = 0; i <= UNIDADES.length + 2; i++) {
        if (i === 1 || i === UNIDADES.length + 1) {
            const sep = document.createElement("hr");
            sep.className = "sep";
            tabs.appendChild(sep);
        }
        let titulo, sub;
        if (i === 0) {
            titulo = "Rúbrica y temario";
            sub = "Evaluación y contenido";
        } else if (i <= UNIDADES.length) {
            titulo = "Unidad " + i;
            sub = UNIDADES[i - 1].nombre;
        } else if (i === UNIDADES.length + 1) {
            titulo = "Conclusión";
            sub = "Cierre del portafolio";
        } else {
            titulo = "Fuentes";
            sub = "Referencias consultadas";
        }
        const btn = document.createElement("button");
        btn.className = "tab";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", i === actual ? "true" : "false");
        const insignia = i <= UNIDADES.length
            ? '<span class="insignia ' + (contar(i) ? "lleno" : "") + '">' + contar(i) + "</span>"
            : "";
        btn.innerHTML = "<span>" + titulo + "<small>" + texto(sub) + "</small></span>" + insignia;
        btn.addEventListener("click", function () {
            actual = i;
            dibujar();
        });
        tabs.appendChild(btn);
    }
}

function grupo(titulo, documentos) {
    let html = '<div class="lista"><h3>' + titulo + " (" + documentos.length + ")</h3>";
    if (documentos.length === 0) {
        return html + '<p class="vacio">Todavía no hay documentos en esta sección.</p></div>';
    }
    html += '<ul class="items">';
    documentos.forEach(function (doc) {
        const ext = extension(doc.archivo);
        const icono = esImagen(ext)
            ? '<img src="' + texto(doc.archivo) + '" alt="">'
            : texto(ext || "arch");
        html +=
            '<li class="archivo">' +
            '<div class="ext">' + icono + "</div>" +
            '<div class="info"><b>' + texto(doc.titulo) + "</b><span>" +
            texto(doc.descripcion || ext.toUpperCase()) + "</span></div>" +
            '<div class="acciones">' +
            '<button type="button" class="abrir" data-ruta="' + texto(doc.archivo) + '">Abrir</button>' +
            '<a href="' + texto(doc.archivo) + '" download>Descargar</a>' +
            "</div></li>";
    });
    return html + "</ul></div>";
}

function activarVisores() {
    panel.querySelectorAll(".abrir").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const fila = btn.closest(".archivo");
            const estabaAbierto = fila.querySelector(".visor") !== null;

            panel.querySelectorAll(".visor").forEach(function (v) { v.remove(); });
            panel.querySelectorAll(".abrir").forEach(function (b) { b.textContent = "Abrir"; });
            if (estabaAbierto) return;

            const ruta = btn.dataset.ruta;
            const ext = extension(ruta);
            const visor = document.createElement("div");
            visor.className = "visor";

            if (esImagen(ext)) {
                const img = document.createElement("img");
                img.src = ruta;
                img.alt = "";
                visor.appendChild(img);
            } else if (esVideo(ext)) {
                const video = document.createElement("video");
                video.src = ruta;
                video.controls = true;
                video.preload = "metadata";
                visor.appendChild(video);
            } else if (ext === "pdf" || ext === "txt") {
                const marco = document.createElement("iframe");
                marco.src = ruta;
                marco.title = "Vista del documento";
                visor.appendChild(marco);
            } else {
                const aviso = document.createElement("p");
                aviso.textContent = "Este tipo de archivo no se puede mostrar aquí. Usa el botón Descargar.";
                visor.appendChild(aviso);
            }

            fila.appendChild(visor);
            btn.textContent = "Cerrar";
            visor.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });
}

function dibujarPanel() {
    let html;
    if (actual === 0) {
        html = "<h2>Rúbrica y temario</h2>" +
            '<p class="nombre-unidad">Criterios de evaluación y contenido de la materia</p>' +
            '<div class="lista"><h3>Rúbrica de evaluación</h3>' + parrafos(TEXTOS.rubrica) + "</div>" +
            grupo("Temario", GENERAL.temario);
    } else if (actual === UNIDADES.length + 1) {
        html = "<h2>Conclusión</h2>" +
            '<p class="nombre-unidad">Cierre del portafolio</p>' +
            parrafos(TEXTOS.conclusion);
    } else if (actual === UNIDADES.length + 2) {
        html = "<h2>Fuentes</h2>" +
            '<p class="nombre-unidad">Referencias consultadas</p>' +
            parrafos(TEXTOS.fuentes);
    } else {
        const uni = UNIDADES[actual - 1];
        html = "<h2>Unidad " + actual + "</h2>" +
            '<p class="nombre-unidad">' + texto(uni.nombre) + "</p>" +
            grupo("Documentos", uni.documentos);
    }
    panel.innerHTML = html;
    activarVisores();
}

function dibujar() {
    dibujarAvance();
    dibujarTabs();
    dibujarPanel();
}

dibujar();

const menu = document.getElementById("menu");
const portafolio = document.getElementById("portafolio");

document.getElementById("entrar").addEventListener("click", function () {
    menu.classList.add("saliendo");
    setTimeout(function () {
        menu.hidden = true;
        menu.classList.remove("saliendo");
        portafolio.hidden = false;
        window.scrollTo(0, 0);
        const barra = document.getElementById("barraRelleno");
        barra.style.width = "0";
        barra.offsetWidth;
        dibujarAvance();
    }, 300);
});

document.getElementById("volver").addEventListener("click", function () {
    portafolio.hidden = true;
    menu.hidden = false;
    window.scrollTo(0, 0);
});