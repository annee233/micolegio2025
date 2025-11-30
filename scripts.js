document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicialización del Carrusel Básico
    const carouselModule = document.querySelector('.basic-carousel'); 
    const track = document.querySelector('.carousel-track');
    const images = Array.from(track.querySelectorAll('.carousel-img'));
    const prevButton = document.querySelector('.prev-btn');
    const nextButton = document.querySelector('.next-btn');
    
    // Si no hay elementos o el carrusel no existe, salimos
    if (!track || images.length === 0) return;

    let index = 0;
    const totalImages = images.length;
    
    // Función para obtener el ancho de un solo slide
    const getSlideWidth = () => carouselModule.clientWidth;
    
    // Función para mover el carrusel
    const moveCarousel = () => {
        const slideWidth = getSlideWidth();
        // Aplicamos la traducción al track (contenedor de todas las imágenes)
        track.style.transform = `translateX(-${index * slideWidth}px)`;
    };
    
    // Función para navegar al siguiente slide
    const nextImage = () => {
        index = (index + 1) % totalImages;
        moveCarousel();
    };

    // Función para navegar al slide anterior
    const prevImage = () => {
        index = (index - 1 + totalImages) % totalImages;
        moveCarousel();
    };

    // 2. Ejecución Automática (Cada 4 segundos)
    const transitionInterval = 4000;
    setInterval(nextImage, transitionInterval);
    
    // 3. Controles Manuales
    if (nextButton) {
        nextButton.addEventListener('click', nextImage);
    }
    if (prevButton) {
        prevButton.addEventListener('click', prevImage);
    }

    // 4. Gestión de Redimensionamiento
    // Esto asegura que si el usuario cambia el tamaño de la ventana, el carrusel se recalcule
    const handleResize = () => {
        moveCarousel();
    };
    
    window.addEventListener('resize', handleResize);
    
    // Inicializar el ancho de los slides y la posición inicial después de la carga
    setTimeout(handleResize, 100); 
});