// 1. IMPORTACIONES: Traemos las funciones y el estilo de otros archivos.
// El '@' usa el alias que configuramos en vite.config para no escribir rutas largas.
import { footer } from '@/components/footer/footer';
import { home } from '@/pages/home/home';
import './style.css';

// 2. FUNCIÓN DE PLANTILLA (Template): Define el "esqueleto" HTML de la web.
const setTemplate = () => {
    // El comentario /*html*/ sirve para que el editor coloree el código (si tienes la extensión).
    return /*html*/ `
        <header>
           <nav>
                <a href="/">Home</a>
                <a href="/products">Products</a>
                <a href="/about">About</a>
            </nav>
        </header>
        <main></main> <!-- Aquí se inyectará el contenido de cada página (como Home) -->
        <app-footer></app-footer> <!-- Aquí se inyectará el contenido del footer -->
    `;
};

// 3. SELECCIÓN DEL CONTENEDOR: Buscamos el div con id "app" del index.html.
const target = document.querySelector('#app');
// 4. INYECCIÓN INICIAL: Si existe el contenedor, le metemos el esqueleto.
if (target) {
    target.innerHTML = setTemplate();
}

// 5. EJECUCIÓN DE LÓGICA: Llamamos a las funciones que "rellenan" los huecos.
// Estas funciones buscarán <app-footer> y <main> para meterles su HTML.
footer();
home();
