// Navegación entre secciones
function cambiarSeccion(seccionId) {
    // Validar que la sección existe
    const seccion = document.getElementById(seccionId);
    if (!seccion) {
        console.error(`Sección ${seccionId} no encontrada`);
        return;
    }
    
    // Ocultar todas las secciones con animación
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
    });
    
    // Mostrar sección seleccionada con animación
    setTimeout(() => {
        if (seccion) {
            seccion.classList.add('active');
            setTimeout(() => {
                seccion.style.opacity = '1';
                seccion.style.transform = 'translateY(0)';
            }, 50);
        }
        
        // Actualizar botones de navegación
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-section') === seccionId) {
                btn.classList.add('active');
            }
        });
        
        // Si vamos a la sección de progreso, actualizar estadísticas
        if (seccionId === 'progreso' && window.userManager) {
            window.userManager.actualizarEstadisticas();
        }
    }, 350);
}

// Sistema de evaluación de respuestas (esta función no se usa, pero la dejo por si acaso)
function evaluarRespuesta(boton, esCorrecta) {
    const todasOpciones = boton.parentElement.querySelectorAll('.option-btn');
    
    // Resetear todas las opciones
    todasOpciones.forEach(opcion => {
        opcion.classList.remove('correct', 'incorrect');
        opcion.style.pointerEvents = 'none';
    });
    
    // Mostrar resultado
    if (esCorrecta) {
        boton.classList.add('correct');
        mostrarFeedback('¡Correcto! 🎉', 'success');
    } else {
        boton.classList.add('incorrect');
        const respuestaCorrecta = Array.from(todasOpciones).find(btn => 
            btn.getAttribute('data-correct') === 'true'
        );
        if (respuestaCorrecta) {
            respuestaCorrecta.classList.add('correct');
        }
        mostrarFeedback('¡Intenta de nuevo! 💪', 'error');
    }
}

// Mostrar feedback al usuario (esta función no se usa, pero la dejo por si acaso)
function mostrarFeedback(mensaje, tipo) {
    // Crear elemento de feedback
    const feedback = document.createElement('div');
    feedback.className = `feedback-message ${tipo}`;
    feedback.textContent = mensaje;
    feedback.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 12px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.5s ease;
        ${tipo === 'success' ? 'background: var(--success-500);' : 'background: var(--secondary-500);'}
    `;
    
    document.body.appendChild(feedback);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        feedback.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.parentNode.removeChild(feedback);
            }
        }, 300);
    }, 3000);
}

// Inicializar la aplicación
function inicializarApp() {
    console.log('🚀 StudySmart Adaptivo - Inicializando interfaz...');

    // Configurar botones de navegación
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        // Evitar agregar múltiples listeners
        btn.replaceWith(btn.cloneNode(true));
    });

    // Asignar listeners a los botones clonados
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const seccion = e.target.getAttribute('data-section');
            console.log(`Navegando a la sección: ${seccion}`);
            cambiarSeccion(seccion);
        });
    });
    
    // Configurar botón CTA de la página de inicio
    const comenzarBtn = document.getElementById('comenzarBtn');
    if (comenzarBtn) {
        comenzarBtn.addEventListener('click', () => {
            cambiarSeccion('cursos');
        });
    }
    
    console.log('✅ Interfaz de StudySmart Adaptivo cargada correctamente');
}

// Asegurarse de que la función cambiarSeccion esté disponible globalmente
window.cambiarSeccion = cambiarSeccion;

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializarApp);

// Manejo global de errores
window.addEventListener('error', function(e) {
    console.error('Error global capturado:', e.error);
    if (window.userManager) {
        window.userManager.showFeedback('Ha ocurrido un error inesperado', 'error');
    }
});

// Manejo de promesas rechazadas
window.addEventListener('unhandledrejection', function(e) {
    console.error('Promesa rechazada:', e.reason);
    e.preventDefault();
});

// Debouncing para eventos de resize

let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        
        console.log("Evento de resize procesado."); 
    }, 250);
});