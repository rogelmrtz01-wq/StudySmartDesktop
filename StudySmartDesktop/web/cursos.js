
// Sistema de Gestión de cursos
class CursosManager {
    constructor() {
        this.cursos = [
            {
                id: 'variables',
                titulo: 'Variables y Tipos de Datos',
                descripcion: 'Aprende a almacenar y manipular información en tu código como un programador profesional',
                descripcionCompleta: 'En este curso aprenderás los fundamentos de las variables y los diferentes tipos de datos que puedes usar en programación. Comenzarás con conceptos básicos y avanzarás hasta técnicas más complejas para manejar información en tus programas.',
                icono: '📦',
                dificultad: 'Principiante',
                lecciones: 8,
                progreso: 0,
                leccionesCompletadas: 0,
                contenido: this.generarContenidoVariables(),
                examen: this.generarExamenVariables(),
                objetivos: [
                    'Entender qué son las variables y para qué sirven',
                    'Conocer los diferentes tipos de datos básicos',
                    'Aprender a declarar y usar variables correctamente',
                    'Comprender el ámbito de las variables',
                    'Manejar conversiones entre tipos de datos'
                ]
            },
            {
                id: 'condicionales',
                titulo: 'Estructuras Condicionales',
                descripcion: 'Domina la toma de decisiones en tus programas con if, else y switch',
                descripcionCompleta: 'Las estructuras condicionales son fundamentales para crear programas inteligentes que tomen decisiones. En este curso aprenderás a usar if, else, else if y switch para controlar el flujo de tu código según diferentes condiciones.',
                icono: '🔀',
                dificultad: 'Principiante',
                lecciones: 6,
                progreso: 0,
                leccionesCompletadas: 0,
                contenido: this.generarContenidoCondicionales(),
                examen: this.generarExamenCondicionales(),
                objetivos: [
                    'Comprender cómo funcionan las decisiones en programación',
                    'Aprender a usar operadores de comparación',
                    'Dominar las estructuras if, else y else if',
                    'Utilizar operadores lógicos para condiciones complejas',
                    'Implementar estructuras switch para múltiples casos'
                ]
            },
            {
                id: 'bucles',
                titulo: 'Bucles y Ciclos',
                descripcion: 'Automatiza tareas repetitivas eficientemente con while, for y do-while',
                descripcionCompleta: 'Los bucles te permiten repetir código sin tener que escribirlo múltiples veces. Aprenderás diferentes tipos de bucles y cuándo usar cada uno para hacer tu código más eficiente y fácil de mantener.',
                icono: '🔄',
                dificultad: 'Intermedio',
                lecciones: 6,
                progreso: 0,
                leccionesCompletadas: 0,
                contenido: this.generarContenidoBucles(),
                examen: this.generarExamenBucles(),
                objetivos: [
                    'Entender el concepto de repetición en programación',
                    'Aprender a usar bucles for para iteraciones controladas',
                    'Dominar bucles while y do-while para condiciones dinámicas',
                    'Controlar bucles con break y continue',
                    'Aplicar bucles para trabajar con arrays y colecciones'
                ]
            },
            {
                id: 'funciones',
                titulo: 'Funciones y Métodos',
                descripcion: 'Organiza tu código en bloques reutilizables y mantenibles',
                descripcionCompleta: 'Las funciones son bloques de código que puedes reutilizar en diferentes partes de tu programa. Aprenderás a crear funciones, pasar parámetros, retornar valores y organizar tu código de manera profesional.',
                icono: '🧩',
                dificultad: 'Intermedio',
                lecciones: 6,
                progreso: 0,
                leccionesCompletadas: 0,
                contenido: this.generarContenidoFunciones(),
                examen: this.generarExamenFunciones(),
                objetivos: [
                    'Comprender el concepto de funciones y su importancia',
                    'Aprender a declarar y llamar funciones',
                    'Trabajar con parámetros y valores de retorno',
                    'Conocer funciones flecha y su sintaxis',
                    'Entender el ámbito de las funciones y el hoisting'
                ]
            }
        ];
        
        // Estas propiedades ya no se usarán como estado global, pero las dejo por si acaso
        this.cursoActual = null;
        this.leccionActual = 0;
        this.examenActivo = false;
        this.respuestasExamen = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.cargarCursos();
    }

    setupEventListeners() {
        // Cerrar modal
        const closeModal = document.getElementById('closeModal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.cerrarModal();
            });
        }

        // Cerrar modal al hacer click fuera
        const cursoModal = document.getElementById('cursoModal');
        if (cursoModal) {
            cursoModal.addEventListener('click', (e) => {
                if (e.target.id === 'cursoModal') {
                    this.cerrarModal();
                }
            });
        }
    }

    cargarCursos() {
        const grid = document.getElementById('cursosGrid');
        if (!grid) return;

        grid.innerHTML = '';

        this.cursos.forEach(curso => {
            const cursoElement = this.crearElementoCurso(curso);
            grid.appendChild(cursoElement);
        });

        this.actualizarProgresoCursos();
    }

    crearElementoCurso(curso) {
        const div = document.createElement('div');
        div.className = 'curso-card';
        
        // Obtener el estado real del usuario desde UserManager
        const user = window.userManager.users[window.userManager.currentUser];
        const userProgress = user?.progress?.cursos[curso.id];
        const examenAprobado = userProgress?.examenAprobado || false;
        const progresoReal = userProgress?.progreso || 0;
        const esCompletado = examenAprobado;
        const textoBoton = esCompletado ? '✅ Completado' : (progresoReal === 0 ? '🚀 Comenzar' : '📖 Continuar');

        div.innerHTML = `
            <div class="curso-header">
                <div class="curso-icon">${curso.icono}</div>
                <div class="curso-info">
                    <h3 class="curso-title">${curso.titulo}</h3>
                </div>
            </div>
            
            <div class="curso-meta">
                <span class="difficulty ${curso.dificultad.toLowerCase()}">${curso.dificultad}</span>
                <div class="curso-stats">
                    <span class="curso-stat">📚 ${curso.lecciones} lecciones</span>
                </div>
            </div>

            <!-- Información adicional del curso -->
            <div class="curso-detalles">
                <p class="curso-desc-completa">${curso.descripcionCompleta}</p>
            </div>

            <div class="curso-progress">
                <div class="progress-info">
                    <span>Progreso</span>
                    <span class="progress-percent">${progresoReal}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progresoReal}%"></div>
                </div>
            </div>

            <button class="curso-action ${esCompletado ? 'completed' : ''}" data-curso-id="${curso.id}">
                ${textoBoton}
            </button>
        `;

        const actionBtn = div.querySelector('.curso-action');
        actionBtn.addEventListener('click', () => {
            // Se uso una función flecha para mantener el 'this' correcto del CursosManager
            window.cursosManager.abrirCurso(curso.id);
        });

        return div;
    }

    abrirCurso(cursoId) {
        console.log("--- Iniciando abrirCurso para:", cursoId);

        if (!window.cursosManager) {
            console.error("ERROR CRÍTICO: window.cursosManager no está definido cuando se llamó a abrirCurso.");
            alert("Ocurrió un error al cargar el curso. Por favor, recarga la página e intenta de nuevo.");
            return;
        }

        const manager = window.cursosManager;

        // 1. Encontrar la plantilla del curso
        const cursoPlantilla = manager.cursos.find(c => c.id === cursoId);
        if (!cursoPlantilla) {
            console.error("ERROR: La plantilla del curso no se encontró:", cursoId);
            alert("El curso seleccionado no existe.");
            return;
        }

        // 2. Obtener el estado REAL del progreso del usuario desde UserManager
        if (!window.userManager || !window.userManager.currentUser) {
            console.error("ERROR: No hay un usuario activo.");
            alert("Debes iniciar sesión para acceder a los cursos.");
            return;
        }

        const user = window.userManager.users[window.userManager.currentUser];
        const userProgress = user?.progress?.cursos[cursoId];

        if (!userProgress) {
            console.error("ERROR: No se encontró progreso para el curso:", cursoId, ". Inicializando...");
            window.userManager.initializeUserProgress(); 
            console.log("Progreso inicializado. Reintentando abrir curso.");
            return manager.abrirCurso(cursoId); // Reintentar después de inicializar
        }

        // 3. Crear un objeto de curso "híbrido" con los datos actualizados del usuario
        //    ESTA VEZ, NO LO GUARDAMOS EN this.cursoActual. Lo usamos de forma local.
        const cursoActivo = {
            ...cursoPlantilla,
            leccionesCompletadas: userProgress.leccionesCompletadas,
            progreso: userProgress.progreso
        };
        
        // 4. Determinar el estado de la lección y el examen de forma local
        const leccionActual = cursoActivo.leccionesCompletadas;
        const examenActivo = false; // El examen nunca se activa al entrar, solo al hacer clic.

        // 5. Actualizar la interfaz del modal con las variables locales
        const tituloElement = document.getElementById('modalCursoTitulo');
        const contenidoElement = document.getElementById('modalCursoContenido');

        if (!tituloElement || !contenidoElement) {
            console.error("ERROR: No se encontraron los elementos del modal en el DOM.");
            return;
        }
        
        tituloElement.textContent = cursoActivo.titulo;
        
        console.log("Llamando a generarInterfazCursoConEstado con:", cursoActivo);
        contenidoElement.innerHTML = manager.generarInterfazCursoConEstado(cursoActivo, leccionActual, examenActivo);

        // 6. Mostrar el modal
        const modal = document.getElementById('cursoModal');
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        } else {
            console.error("ERROR: No se encontró el modal del curso en el DOM.");
        }
        
        console.log("--- abrirCurso finalizado con éxito ---");
    }
    
    generarInterfazCursoConEstado(curso, leccionActual, examenActivo) {
        // Si el curso no se pasó correctamente, mostrar un error
        if (!curso || !curso.titulo) {
            console.error("generarInterfazCursoConEstado: El objeto 'curso' es inválido o no tiene título.", curso);
            return `<div class="error-message">Error: No se pudo cargar el contenido del curso.</div>`;
        }

        if (examenActivo) {
            return this.generarInterfazExamenConEstado(curso);
        }

        // CORRECCIÓN CLAVE: Asegurarse de que el índice de la lección no se pase del array.
        const indiceLeccion = Math.min(leccionActual, curso.contenido.length - 1);
        const leccion = curso.contenido[indiceLeccion];
        
        const esUltimaLeccion = indiceLeccion >= curso.contenido.length - 1;
        const textoBoton = esUltimaLeccion ? '🎯 Ir al Examen Final' : '➡️ Siguiente Lección';
        const claseBoton = esUltimaLeccion ? 'btn-examen' : 'btn-siguiente';
  
        const mostrarBotonAnterior = indiceLeccion > 0;

        // Generamos el HTML sin onclick
        const html = `
            <div class="curso-layout">
                <div class="lecciones-sidebar">
                    <h3>Lecciones del Curso</h3>
                    <div class="lecciones-lista-mini">
                        ${curso.contenido.map((leccionItem, index) => `
                            <div class="leccion-mini-item ${index < curso.leccionesCompletadas ? 'completada' : ''} ${index === indiceLeccion ? 'actual' : ''}" data-indice="${index}">
                                <span class="leccion-mini-numero">${index + 1}</span>
                                <span class="leccion-mini-titulo">${leccionItem.titulo}</span>
                                <span class="leccion-mini-estado">
                                    ${index < curso.leccionesCompletadas ? '✅' : index === indiceLeccion ? '🎯' : '⏳'}
                                </span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="leccion-contenido-principal">
                    <div class="leccion-header-principal">
                        <h2>${leccion.titulo}</h2>
                        <div class="leccion-meta">
                            <span class="leccion-numero-principal">Lección ${indiceLeccion + 1} de ${curso.contenido.length}</span>
                            <span class="leccion-estado-principal">
                                ${indiceLeccion < curso.leccionesCompletadas ? '✅ Completada' : '📖 En progreso'}
                            </span>
                        </div>
                    </div>
                    <div class="leccion-contenido-detallado">
                        ${leccion.contenido}
                    </div>
                    <div class="leccion-actions-principal">
                        <button class="btn-secondary" id="btnAnterior" ${!mostrarBotonAnterior ? 'style="visibility: hidden;"' : ''}>
                            ⬅️ Lección Anterior
                        </button>
                        <button class="${claseBoton}" id="btnPrincipal">
                            ${textoBoton}
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Devolvemos el HTML y luego adjuntamos los eventos
        // Se uso un pequeño truco con setTimeout para asegurse de que el HTML está en el DOM antes de adjuntar los eventos.
        setTimeout(() => {
            this.adjuntarEventosInterfazConEstado(curso, indiceLeccion, examenActivo);
        }, 0);

        return html;
    }
    
    // Función actualizada para adjuntar eventos con estado explícito
    adjuntarEventosInterfazConEstado(curso, leccionActual, examenActivo) {
        // Se uso la referencia global para evitar CUALQUIER problema con 'this'
        const manager = window.cursosManager;
        const btnPrincipal = document.getElementById('btnPrincipal');
        if (btnPrincipal) {
            btnPrincipal.replaceWith(btnPrincipal.cloneNode(true));
            const nuevoBtnPrincipal = document.getElementById('btnPrincipal');
            nuevoBtnPrincipal.addEventListener('click', () => {
                console.log("Clic en btnPrincipal detectado. Llamando a manager.completarLeccionConEstado()");
                manager.completarLeccionConEstado(curso, leccionActual, examenActivo);
            });
        } else {
            console.error("No se encontró el botón #btnPrincipal para adjuntar el evento.");
        }

        // Evento para el botón anterior
        const btnAnterior = document.getElementById('btnAnterior');
        if (btnAnterior) {
            btnAnterior.replaceWith(btnAnterior.cloneNode(true));
            const nuevoBtnAnterior = document.getElementById('btnAnterior');
            nuevoBtnAnterior.addEventListener('click', () => {
                console.log("Clic en btnAnterior detectado. Llamando a manager.anteriorLeccionConEstado()");
                manager.anteriorLeccionConEstado(curso, leccionActual, examenActivo);
            });
        }

        // Eventos para las lecciones en la barra lateral
        const leccionesItems = document.querySelectorAll('.leccion-mini-item');
        leccionesItems.forEach(item => {
            item.replaceWith(item.cloneNode(true));
        });
        const nuevosLeccionesItems = document.querySelectorAll('.leccion-mini-item');
        nuevosLeccionesItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const indice = parseInt(e.currentTarget.getAttribute('data-indice'));
                console.log(`Clic en lección lateral detectado. Llamando a manager.cambiarLeccionConEstado(${indice})`);
                manager.cambiarLeccionConEstado(curso, indice);
            });
        });
    }

    completarLeccionConEstado(curso, leccionActual, examenActivo) {
        console.log(`Función completarLeccionConEstado llamada. Lección actual: ${leccionActual}, Completadas: ${curso.leccionesCompletadas}`);
        
        // Permite avanzar, independientemente de si la lección está completada o no
        // Esto permite navegar libremente por el contenido
        
        const esUltimaLeccion = leccionActual >= curso.contenido.length - 1;
        if (esUltimaLeccion) {
            console.log("Es la última lección. Iniciando examen.");
            this.iniciarExamenConEstado(curso);
        } else {
            console.log(`Avanzando a la lección ${leccionActual + 1}`);
            this.cambiarLeccionConEstado(curso, leccionActual + 1);
        }
    }
    
    cambiarLeccionConEstado(curso, nuevoIndice) {
        if (!curso || !curso.contenido || !Array.isArray(curso.contenido)) {
            console.error("Error: El curso o su contenido no son válidos");
            return;
        }
      
        if (nuevoIndice < 0 || nuevoIndice >= curso.contenido.length) {
            console.error("Índice de lección inválido:", nuevoIndice);
            return;
        }
        
        console.log(`Actualizando interfaz a la lección ${nuevoIndice}`);
        
        const contenidoElement = document.getElementById('modalCursoContenido');
        if (contenidoElement) {
            contenidoElement.innerHTML = this.generarInterfazCursoConEstado(curso, nuevoIndice, false);
        }
    }

    anteriorLeccionConEstado(curso, leccionActual, examenActivo) {
        if (!curso || !curso.contenido || !Array.isArray(curso.contenido)) {
            console.error("Error: El curso o su contenido no son válidos");
            return;
        }
     
        let indiceValido = Math.min(leccionActual, curso.contenido.length - 1);
        
        if (indiceValido > 0) {
            const nuevoIndice = indiceValido - 1;
            console.log(`Retrocediendo a la lección anterior: ${nuevoIndice}`);
            this.cambiarLeccionConEstado(curso, nuevoIndice);
        } else {
            console.log("Ya estás en la primera lección.");
            if (window.userManager) {
                window.userManager.showFeedback("Ya estás en la primera lección", "info");
            }
        }
    }

    iniciarExamenConEstado(curso) {
        this.respuestasExamen = []; 
        const contenidoElement = document.getElementById('modalCursoContenido');
        if (contenidoElement) {
            contenidoElement.innerHTML = this.generarInterfazExamenConEstado(curso);
        }
    }
    
    generarInterfazExamenConEstado(curso) {
        const preguntaActual = this.respuestasExamen.length;
        const totalPreguntas = curso.examen.length;
        const pregunta = curso.examen[preguntaActual];

        if (!pregunta) {
            return this.mostrarResultadosExamen(curso);
        }

        // se genero el HTML sin onclick
        const html = `
            <div class="examen-container">
                <div class="examen-header">
                    <h3>🎯 Examen Final</h3>
                </div>
                <div class="examen-progreso">
                    <span class="progreso-pregunta">Pregunta: ${preguntaActual + 1}/${totalPreguntas}</span>
                    <div class="progreso-barra">
                        <div class="progreso-barra-fill" style="width: ${((preguntaActual + 1) / totalPreguntas) * 100}%"></div>
                    </div>
                </div>
                <div class="examen-pregunta">
                    <h4>${pregunta.pregunta}</h4>
                    <div class="examen-opciones">
                        ${pregunta.opciones.map((opcion, index) => `
                            <div class="examen-opcion" data-opcion-indice="${index}">
                                ${opcion}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="examen-navegacion">
                    <button class="btn-examen-secondary" id="btnVolverCurso">
                        ↩️ Volver al Curso
                    </button>
                    <button class="btn-examen" id="btnSiguientePregunta" disabled>
                        ${preguntaActual === totalPreguntas - 1 ? '🏁 Finalizar Examen' : '➡️ Siguiente Pregunta'}
                    </button>
                </div>
            </div>
        `;

        setTimeout(() => {
            this.adjuntarEventosExamen(curso);
        }, 0);

        return html;
    }

    // Función actualizada para adjuntar eventos del examen
    adjuntarEventosExamen(curso) {
        const manager = window.cursosManager;

        // Evento para opciones de respuesta
        const opciones = document.querySelectorAll('.examen-opcion');
        opciones.forEach(opcion => {
            opcion.addEventListener('click', (e) => {
                const indice = parseInt(e.currentTarget.getAttribute('data-opcion-indice'));
                manager.seleccionarRespuesta(indice);
            });
        });

        // Evento para botón de volver
        const btnVolver = document.getElementById('btnVolverCurso');
        if (btnVolver) {
            btnVolver.addEventListener('click', () => {
                // Pasamos el objeto 'curso' explícitamente para evitar errores
                manager.abrirCurso(curso.id); 
            });
        }

        // Evento para botón siguiente/finalizar
        const btnSiguiente = document.getElementById('btnSiguientePregunta');
        if (btnSiguiente) {
            btnSiguiente.addEventListener('click', () => {
                manager.siguientePregunta(curso); // <-- PASAMOS 'curso' AQUÍ
            });
        }
    }

    seleccionarRespuesta(indice) {
        const opciones = document.querySelectorAll('.examen-opcion');
        opciones.forEach(op => op.classList.remove('selected'));
        opciones[indice].classList.add('selected');
        
        this.respuestasExamen[this.respuestasExamen.length] = indice;
        
        const siguienteBtn = document.querySelector('#btnSiguientePregunta');
        if (siguienteBtn) siguienteBtn.disabled = false;
    }

    siguientePregunta(curso) { // <-- RECIBE 'curso'
        if (this.respuestasExamen[this.respuestasExamen.length - 1] === undefined) return;
        
        const contenidoElement = document.getElementById('modalCursoContenido');
        if (contenidoElement) {
            contenidoElement.innerHTML = this.generarInterfazExamenConEstado(curso);
        }
    }

    reintentarExamen(curso) { // <-- RECIBE 'curso'
        this.respuestasExamen = []; // se reinician las respuestas
        const contenidoElement = document.getElementById('modalCursoContenido');
        if (contenidoElement) {
            contenidoElement.innerHTML = this.generarInterfazExamenConEstado(curso);
        }
    }

    mostrarResultadosExamen(curso) {
        const respuestasCorrectas = this.respuestasExamen.map((respuesta, index) => 
            respuesta === curso.examen[index].respuestaCorrecta
        );
        
        const puntajeDecimal = (respuestasCorrectas.filter(correcta => correcta).length / curso.examen.length) * 100;
        const puntajeEntero = Math.round(puntajeDecimal);
        const aprobado = puntajeEntero >= 80;
        
        const areasDebiles = [];
        this.respuestasExamen.forEach((respuesta, index) => {
            if (respuesta !== curso.examen[index].respuestaCorrecta) {
                areasDebiles.push(curso.examen[index].area);
            }
        });
        const areasUnicas = [...new Set(areasDebiles)];
        
        return `
            <div class="examen-container" style="height: calc(90vh - 20px); overflow-y: auto; padding-right: 15px;">
                <div class="examen-resultado">
                    <h3 class="${aprobado ? 'aprobado' : 'reprobado'}">${aprobado ? '🎉 ¡Felicidades!' : ''}</h3>
                    
                    <!-- Contenedor del círculo y etiqueta juntos -->
                    <div class="resultado-contenedor">
                        <!-- Círculo de resultado -->
                        <div class="examen-resultado-circulo ${aprobado ? 'verde' : 'rojo'}">
                            <div class="circle-border"></div>
                            <div class="circle-inner">${puntajeEntero}%</div>
                        </div>
                        
                        <!-- Etiqueta de resultado -->
                        <div class="examen-resultado-label ${aprobado ? 'aprobado' : 'reprobado'}">
                            ${aprobado ? 'APROBADO' : 'REPROBADO'}
                        </div>
                    </div>
                    
                    ${!aprobado ? `
                        <div class="areas-debiles">
                            <h4>📝Áreas que necesitas repasar:</h4>
                            <ul>
                                ${areasUnicas.map(area => `<li>• ${area}</li>`).join('')}
                            </ul>
                            <p style="margin-top: 1rem; color: #6b7280;">💡 Te recomendamos revisar estas secciones del curso antes de intentar nuevamente.</p>
                        </div>
                    ` : `
                        <div class="success-message">
                            <p>¡Excelente trabajo! Has dominado los conceptos principales de este curso.</p>
                        </div>
                    `}
                    <div class="examen-navegacion">
                        <button class="btn-examen-secondary" onclick="cursosManager.reintentarExamen('${curso.id}')">
                            🔄 ${aprobado ? 'Repetir Examen' : 'Intentar Nuevamente'}
                        </button>
                        <button class="btn-examen" onclick="cursosManager.finalizarExamen('${curso.id}', ${aprobado})">
                            ${aprobado ? '🏆 Finalizar Curso' : '📚 Volver al Curso'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    finalizarExamen(cursoId, aprobado) {
        const curso = this.cursos.find(c => c.id === cursoId);
        if (!curso) return;

        if (aprobado) {
            // Actualizar progreso del usuario
            if (window.userManager && window.userManager.currentUser) {
                window.userManager.updateCourseProgress(
                    curso.id,
                    100,
                    curso.contenido.length,
                    true 
                );
                
                window.userManager.addNotification(
                    '🏆 ¡Curso Completado!',
                    `Has completado exitosamente el curso ${curso.titulo}`,
                    'success'
                );
            }
        } else {
            if (window.userManager && window.userManager.currentUser) {
                window.userManager.updateCourseProgress(
                    curso.id,
                    99,
                    curso.leccionesCompletadas,
                    false 
                );
            }
        }
 
        this.abrirCurso(cursoId);
    }

    cerrarModal() {
        document.getElementById('cursoModal').classList.remove('show');
        this.cursoActual = null;
        this.leccionActual = 0;
        this.examenActivo = false;
        document.body.style.overflow = 'auto';
    }
    
    actualizarProgresoCursos() {
        const cursoElements = document.querySelectorAll('.curso-card');
        this.cursos.forEach((curso, index) => {
            if (cursoElements[index]) {
                // Obtener el estado real del usuario desde UserManager
                const user = window.userManager.users[window.userManager.currentUser];
                const userProgress = user?.progress?.cursos[curso.id];
                const examenAprobado = userProgress?.examenAprobado || false;
                const progresoReal = userProgress?.progreso || 0;

                const progressFill = cursoElements[index].querySelector('.progress-fill');
                const progressPercent = cursoElements[index].querySelector('.progress-percent');
                const actionBtn = cursoElements[index].querySelector('.curso-action');
                
                // PROGRESO REAL mostrado
                if (progressFill) progressFill.style.width = `${progresoReal}%`;
                if (progressPercent) progressPercent.textContent = `${progresoReal}%`;
                
                if (actionBtn) {
                    const esCompletado = examenAprobado;
                    actionBtn.textContent = esCompletado ? '✅ Completado' : 
                                          (progresoReal === 0 ? '🚀 Comenzar' : '📖 Continuar');
                    actionBtn.className = `curso-action ${esCompletado ? 'completed' : ''}`;
                }
            }
        });
    }

// CONTENIDO DE LAS LECCIONES 
    generarContenidoVariables() {
        return [
            {
                titulo: "¿Qué son las Variables?",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Las variables son como <strong>cajas de almacenamiento</strong> en la memoria de la computadora donde puedes guardar información temporalmente.</p>
                            
                            <div class="analogia">
                                <div class="analogia-titulo">💡 Piensa en las variables como...</div>
                                <p>Etiquetas pegadas en cajas de almacenamiento. La etiqueta es el nombre de la variable y la caja contiene el valor.</p>
                            </div>

                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">nombreUsuario</span> = <span class="string">"María"</span>;
<span class="keyword">let</span> <span class="variable">edad</span> = <span class="number">25</span>;
<span class="keyword">let</span> <span class="variable">esEstudiante</span> = <span class="keyword">true</span>;</pre>
                            </div>
                            
                            <p><strong>¿Por qué son importantes?</strong></p>
                            <p>Sin variables, tendrías que escribir los mismos valores una y otra vez. Con variables, puedes guardar un valor una vez y usarlo muchas veces.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>📚 Ejemplo práctico:</h4>
                                <p>Imagina que estás creando un perfil de usuario. En lugar de escribir "María" cada vez que necesitas el nombre, lo guardas en una variable y simplemente la llamas cuando la necesitas.</p>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Sin variables - ineficiente</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Bienvenida, María"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"María, tienes 5 mensajes nuevos"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"María, tu última visita fue ayer"</span>);

<span class="comment">// Con variables - eficiente</span>
<span class="keyword">let</span> <span class="variable">nombre</span> = <span class="string">"María"</span>;
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Bienvenida, "</span> + <span class="variable">nombre</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">nombre</span> + <span class="string">", tienes 5 mensajes nuevos"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">nombre</span> + <span class="string">", tu última visita fue ayer"</span>);

<span class="comment">// Si el nombre cambia, solo lo modificamos en un lugar</span>
<span class="variable">nombre</span> = <span class="string">"Ana"</span>;
<span class="comment">// Ahora todos los mensajes mostrarán "Ana" sin cambiar cada línea</span></pre>
                                </div>
                            </div>
                            
                            <div class="tip-box">
                                <h4>💡 Tip profesional:</h4>
                                <p>Usa nombres descriptivos para tus variables. En lugar de "x" o "n", usa "edadUsuario" o "cantidadProductos". Esto hace que tu código sea más fácil de entender para ti y para otros programadores.</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Tipos de Datos Fundamentales",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>En programación, los datos pueden ser de diferentes tipos. Es como en la vida real: tenemos números, texto, y valores verdadero/falso.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// String - Texto (siempre entre comillas)</span>
<span class="keyword">let</span> <span class="variable">mensaje</span> = <span class="string">"¡Hola Mundo!"</span>;
<span class="keyword">let</span> <span class="variable">nombre</span> = <span class="string">"Ana"</span>;

<span class="comment">// Number - Números (sin comillas)</span>
<span class="keyword">let</span> <span class="variable">precio</span> = <span class="number">19.99</span>;
<span class="keyword">let</span> <span class="variable">cantidad</span> = <span class="number">5</span>;

<span class="comment">// Boolean - Verdadero o Falso</span>
<span class="keyword">let</span> <span class="variable">disponible</span> = <span class="keyword">true</span>;
<span class="keyword">let</span> <span class="variable">completado</span> = <span class="keyword">false</span>;</pre>
                            </div>
                            
                            <p><strong>Consejo práctico:</strong> Piensa en los tipos de datos como diferentes tipos de contenedores. No pondrías líquido en una caja de cartón, igual que no mezclarías texto con números sin convertirlos primero.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Cuándo usar cada tipo:</h4>
                                <ul>
                                    <li><strong>String:</strong> Para nombres, mensajes, direcciones, cualquier texto</li>
                                    <li><strong>Number:</strong> Para edades, precios, cantidades, cálculos matemáticos</li>
                                    <li><strong>Boolean:</strong> Para estados (activo/inactivo), condiciones, interruptores</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Declaración de Variables",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>En JavaScript, declaramos variables usando <code>let</code>, <code>const</code> o <code>var</code>. Cada una tiene su propósito específico.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// let (puede cambiar) - como una pizarra</span>
<span class="keyword">let</span> <span class="variable">contador</span> = <span class="number">0</span>;
<span class="variable">contador</span> = <span class="number">1</span>; <span class="comment">// ✅ Permitido - puedes cambiar el valor</span>

<span class="comment">// const (no puede cambiar) - como una placa grabada</span>
<span class="keyword">const</span> <span class="variable">PI</span> = <span class="number">3.1416</span>;
<span class="comment">// PI = 3.15; ❌ Error - no puedes cambiar valores constantes</span>

<span class="comment">// var (antigua, evita usarla)</span>
<span class="keyword">var</span> <span class="variable">viejaVariable</span> = <span class="string">"no recomendado"</span>;</pre>
                            </div>
                            
                            <p><strong>Regla simple:</strong> Usa <code>const</code> por defecto, y solo usa <code>let</code> cuando sepas que el valor va a cambiar.</p>
                            
                            <div class="tip-box">
                                <h4>🚀 Mejores prácticas:</h4>
                                <ul>
                                    <li>Usa <code>const</code> para valores que no cambiarán (API URLs, configuración)</li>
                                    <li>Usa <code>let</code> para contadores, acumuladores, valores que se actualizan</li>
                                    <li>Evita <code>var</code> - puede causar problemas de ámbito</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Ámbito de Variables",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>El ámbito (scope) determina dónde una variable es accesible. Es como las habitaciones en una casa: lo que está en tu habitación solo tú puedes verlo.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">function</span> <span class="function">ejemploScope</span>() {
    <span class="keyword">let</span> <span class="variable">variableLocal</span> = <span class="string">"Solo visible aquí"</span>;
    
    <span class="keyword">if</span> (<span class="keyword">true</span>) {
        <span class="keyword">let</span> <span class="variable">variableBloque</span> = <span class="string">"Solo en este if"</span>;
    }
    <span class="comment">// console.log(variableBloque); ❌ Error - no existe fuera del if</span>
}</pre>
                            </div>
                            
                            <p><strong>Tipos de ámbito:</strong></p>
                            <ul>
                                <li><strong>Global:</strong> Accesible en todo el programa (como muebles en la sala)</li>
                                <li><strong>Local:</strong> Solo accesible dentro de una función (como objetos en tu habitación)</li>
                                <li><strong>De bloque:</strong> Solo accesible dentro de llaves { } (como objetos en un cajón)</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🏗️ Ejemplo práctico:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Variable global - accesible en todas partes</span>
<span class="keyword">let</span> <span class="variable">usuarioGlobal</span> = <span class="string">"Admin"</span>;

<span class="keyword">function</span> <span class="function">mostrarUsuario</span>() {
    <span class="comment">// Variable local - solo dentro de esta función</span>
    <span class="keyword">let</span> <span class="variable">mensaje</span> = <span class="string">"Bienvenido"</span>;
    
    <span class="keyword">if</span> (<span class="keyword">true</span>) {
        <span class="comment">// Variable de bloque - solo dentro del if</span>
        <span class="keyword">const</span> <span class="variable">saludoCompleto</span> = <span class="variable">mensaje</span> + <span class="string">", "</span> + <span class="variable">usuarioGlobal</span>;
        <span class="function">console</span>.<span class="function">log</span>(<span class="variable">saludoCompleto</span>);
    }
    
    <span class="comment">// console.log(saludoCompleto); ❌ Error - no existe aquí</span>
}

<span class="function">mostrarUsuario</span>();
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">usuarioGlobal</span>); <span class="comment">// ✅ Funciona</span>
<span class="comment">// console.log(mensaje); ❌ Error - no existe fuera de la función</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Tipos de Datos Especiales",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>JavaScript tiene tipos especiales que representan situaciones particulares.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// undefined - variable declarada pero sin valor</span>
<span class="keyword">let</span> <span class="variable">sinValor</span>;
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">sinValor</span>); <span class="comment">// undefined</span>

<span class="comment">// null - valor vacío intencional</span>
<span class="keyword">let</span> <span class="variable">valorNulo</span> = <span class="keyword">null</span>;

<span class="comment">// NaN - Not a Number (resultado de operaciones inválidas)</span>
<span class="keyword">let</span> <span class="variable">resultado</span> = <span class="string">"texto"</span> / <span class="number">2</span>; <span class="comment">// NaN</span></pre>
                            </div>
                            
                            <p><strong>Diferencia entre undefined y null:</strong></p>
                            <ul>
                                <li><strong>undefined:</strong> La computadora no sabe qué valor tiene (no le diste valor)</li>
                                <li><strong>null:</strong> Tú decidiste que no tenga valor (lo estableciste intencionalmente)</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Cuándo usar cada uno:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// undefined - JavaScript lo asigna automáticamente</span>
<span class="keyword">let</span> <span class="variable">usuario</span>; <span class="comment">// undefined - aún no tiene valor</span>

<span class="comment">// null - tú lo asignas intencionalmente</span>
<span class="keyword">let</span> <span class="variable">busqueda</span> = <span class="keyword">null</span>; <span class="comment">// null - búsqueda vacía</span>

<span class="comment">// NaN - resultado de operaciones matemáticas inválidas</span>
<span class="keyword">let</span> <span class="variable">operacion</span> = <span class="string">"abc"</span> * <span class="number">5</span>; <span class="comment">// NaN</span>

<span class="comment">// Comprobaciones útiles</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="keyword">typeof</span> <span class="variable">usuario</span>); <span class="comment">// "undefined"</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="keyword">typeof</span> <span class="variable">busqueda</span>); <span class="comment">// "object" (¡es un error histórico de JS!)</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">isNaN</span>(<span class="variable">operacion</span>)); <span class="comment">// true</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Conversión entre Tipos",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>A veces necesitas convertir un tipo de dato en otro. JavaScript puede hacer esto automáticamente o tú puedes hacerlo explícitamente.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Conversión implícita (JavaScript lo hace solo)</span>
<span class="keyword">let</span> <span class="variable">resultado</span> = <span class="number">5</span> + <span class="string">"10"</span>; <span class="comment">// "510" - convierte número a texto</span>
<span class="keyword">let</span> <span class="variable">suma</span> = <span class="string">"5"</span> * <span class="number">2</span>; <span class="comment">// 10 - convierte texto a número</span>

<span class="comment">// Conversión explícita (tú decides)</span>
<span class="keyword">let</span> <span class="variable">numero</span> = <span class="type">Number</span>(<span class="string">"42"</span>); <span class="comment">// Convierte texto a número</span>
<span class="keyword">let</span> <span class="variable">texto</span> = <span class="type">String</span>(<span class="number">123</span>); <span class="comment">// Convierte número a texto</span>
<span class="keyword">let</span> <span class="variable">booleano</span> = <span class="type">Boolean</span>(<span class="number">1</span>); <span class="comment">// Convierte a verdadero/falso</span></pre>
                            </div>
                            
                            <p><strong>Consejo:</strong> Es mejor hacer conversiones explícitas para evitar sorpresas. Así siempre sabes exactamente qué está pasando.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🔄 Ejemplos prácticos:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Problema común: entrada de formulario</span>
<span class="keyword">let</span> <span class="variable">edadInput</span> = <span class="string">"25"</span>; <span class="comment">// Viene de un input HTML</span>
<span class="keyword">let</span> <span class="variable">edad</span> = <span class="type">Number</span>(<span class="variable">edadInput</span>); <span class="comment">// Convertir a número</span>

<span class="comment">// Validar que la conversión funcionó</span>
<span class="keyword">if</span> (<span class="function">isNaN</span>(<span class="variable">edad</span>)) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Por favor, ingresa un número válido"</span>);
} <span class="keyword">else</span> {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Tienes "</span> + <span class="variable">edad</span> + <span class="string">" años"</span>);
}

<span class="comment">// Otras conversiones útiles</span>
<span class="keyword">let</span> <span class="variable">activo</span> = <span class="type">Boolean</span>(<span class="string">"true"</span>); <span class="comment">// true</span>
<span class="keyword">let</span> <span class="variable">vacio</span> = <span class="type">Boolean</span>(<span class="string">""</span>); <span class="comment">// false</span>
<span class="keyword">let</span> <span class="variable">cero</span> = <span class="type">Boolean</span>(<span class="number">0</span>); <span class="comment">// false</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Operadores con Variables",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Los operadores te permiten realizar operaciones con variables. Son como las herramientas que usas para trabajar con los valores.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Operadores aritméticos (matemáticas básicas)</span>
<span class="keyword">let</span> <span class="variable">suma</span> = <span class="number">5</span> + <span class="number">3</span>; <span class="comment">// 8</span>
<span class="keyword">let</span> <span class="variable">resta</span> = <span class="number">10</span> - <span class="number">4</span>; <span class="comment">// 6</span>
<span class="keyword">let</span> <span class="variable">multiplicacion</span> = <span class="number">3</span> * <span class="number">4</span>; <span class="comment">// 12</span>
<span class="keyword">let</span> <span class="variable">division</span> = <span class="number">15</span> / <span class="number">3</span>; <span class="comment">// 5</span>

<span class="comment">// Operadores de asignación</span>
<span class="keyword">let</span> <span class="variable">x</span> = <span class="number">10</span>;
<span class="variable">x</span> += <span class="number">5</span>; <span class="comment">// x = x + 5 → 15</span>
<span class="variable">x</span> -= <span class="number">3</span>; <span class="comment">// x = x - 3 → 12</span>

<span class="comment">// Operadores de comparación</span>
<span class="keyword">let</span> <span class="variable">esIgual</span> = (<span class="number">5</span> == <span class="string">"5"</span>); <span class="comment">// true - compara solo valor</span>
<span class="keyword">let</span> <span class="variable">esEstrictamenteIgual</span> = (<span class="number">5</span> === <span class="string">"5"</span>); <span class="comment">// false - compara valor Y tipo</span></pre>
                            </div>
                            
                            <p><strong>Regla importante:</strong> Siempre usa <code>===</code> y <code>!==</code> en lugar de <code>==</code> y <code>!=</code> para evitar conversiones automáticas que puedan causar errores.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>⚠️ Errores comunes y cómo evitarlos:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// ❌ Error común</span>
<span class="keyword">if</span> (<span class="variable">edad</span> == <span class="string">"0"</span>) { <span class="comment">// Podría dar resultados inesperados</span>
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Recién nacido"</span>);
}

<span class="comment">// ✅ Forma correcta</span>
<span class="keyword">if</span> (<span class="variable">edad</span> === <span class="number">0</span>) { <span class="comment">// Compara valor y tipo</span>
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Recién nacido"</span>);
}

<span class="comment">// Operadores útiles para strings</span>
<span class="keyword">let</span> <span class="variable">nombre</span> = <span class="string">"Ana"</span>;
<span class="keyword">let</span> <span class="variable">apellido</span> = <span class="string">"García"</span>;
<span class="keyword">let</span> <span class="variable">nombreCompleto</span> = <span class="variable">nombre</span> + <span class="string">" "</span> + <span class="variable">apellido</span>; <span class="comment">// "Ana García"</span>

<span class="comment">// Template literals (forma moderna de concatenar)</span>
<span class="keyword">let</span> <span class="variable">saludo</span> = <span class="string">\`Hola \${nombre} \${apellido}\`</span>; <span class="comment">// "Hola Ana García"</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Buenas Prácticas",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Escribir código limpio es crucial para que tú y otros puedan entenderlo fácilmente.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// ✅ Nombres descriptivos (fácil de entender)</span>
<span class="keyword">let</span> <span class="variable">userAge</span> = <span class="number">25</span>; <span class="comment">// Bien - claro qué significa</span>
<span class="keyword">let</span> <span class="variable">ua</span> = <span class="number">25</span>; <span class="comment">// Mal - ¿qué significa "ua"?</span>

<span class="comment">// ✅ Usar const por defecto (más seguro)</span>
<span class="keyword">const</span> <span class="variable">MAX_USERS</span> = <span class="number">100</span>;
<span class="keyword">const</span> <span class="variable">API_URL</span> = <span class="string">"https://api.ejemplo.com"</span>;

<span class="comment">// ✅ Inicializar variables (evitar undefined)</span>
<span class="keyword">let</span> <span class="variable">isLoading</span> = <span class="keyword">false</span>;
<span class="keyword">let</span> <span class="variable">userName</span> = <span class="string">""</span>;

<span class="comment">// ✅ camelCase para nombres de variables</span>
<span class="keyword">let</span> <span class="variable">firstName</span> = <span class="string">"Ana"</span>; <span class="comment">// Bien</span>
<span class="keyword">let</span> <span class="variable">first_name</span> = <span class="string">"Ana"</span>; <span class="comment">// Mal en JavaScript</span></pre>
                            </div>
                            
                            <p><strong>Consejos finales:</strong></p>
                            <ul>
                                <li>Elige nombres que describan claramente qué contiene la variable</li>
                                <li>Usa <code>const</code> siempre que el valor no vaya a cambiar</li>
                                <li>Inicializa siempre tus variables con un valor</li>
                                <li>Mantén tus variables en el ámbito más pequeño posible</li>
                            </ul>
                            
                            <div class="tip-box">
                                <h4>🏆 Regla de oro:</h4>
                                <p>Escribe código como si la persona que lo va a mantener mañana fuera un psicópata violento que sabe dónde vives. Sé claro, sé específico, no dejes lugar para interpretaciones.</p>
                            </div>
                        </div>
                    </div>
                `
            }
        ];
    }

    generarContenidoCondicionales() {
        return [
            {
                titulo: "Introducción a las Condicionales",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Las estructuras condicionales permiten que tu programa tome decisiones basadas en condiciones. Es como decir "SI llueve, ENTONCES lleva paraguas".</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">edad</span> = <span class="number">18</span>;

<span class="keyword">if</span> (<span class="variable">edad</span> >= <span class="number">18</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Eres mayor de edad"</span>);
} <span class="keyword">else</span> {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Eres menor de edad"</span>);
}</pre>
                            </div>
                            
                            <p><strong>¿Por qué son importantes?</strong></p>
                            <p>Sin condicionales, todos los programas harían exactamente lo mismo siempre. Con condicionales, tus programas pueden adaptarse a diferentes situaciones y tomar decisiones inteligentes.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo del mundo real:</h4>
                                <p>Imagina una aplicación de clima. Dependiendo de la temperatura, muestra diferentes recomendaciones:</p>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">let</span> <span class="variable">temperatura</span> = <span class="number">25</span>;

<span class="keyword">if</span> (<span class="variable">temperatura</span> > <span class="number">30</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Mucho calor! Usa protector solar y mantente hidratado"</span>);
} <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">temperatura</span> > <span class="number">20</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Clima agradable. Perfecto para actividades al aire libre"</span>);
} <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">temperatura</span> > <span class="number">10</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Temperatura fresca. Considera llevar una chaqueta ligera"</span>);
} <span class="keyword">else</span> {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Frío! Abrígate bien"</span>);
}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Operadores de Comparación",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Los operadores de comparación te permiten comparar valores y obtener un resultado verdadero o falso.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">a</span> = <span class="number">5</span>, <span class="variable">b</span> = <span class="number">10</span>;

<span class="function">console</span>.<span class="function">log</span>(<span class="variable">a</span> == <span class="variable">b</span>);   <span class="comment">// false - ¿son iguales?</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">a</span> != <span class="variable">b</span>);  <span class="comment">// true - ¿son diferentes?</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">a</span> > <span class="variable">b</span>);    <span class="comment">// false - ¿a es mayor que b?</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">a</span> < <span class="variable">b</span>);     <span class="comment">// true - ¿a es menor que b?</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">a</span> >= <span class="number">5</span>);  <span class="comment">// true - ¿a es mayor o igual a 5?</span></pre>
                            </div>
                            
                            <p><strong>Tipos de comparación:</strong></p>
                            <ul>
                                <li><code>==</code> igualdad (compara solo valor)</li>
                                <li><code>===</code> igualdad estricta (compara valor y tipo)</li>
                                <li><code>!=</code> desigualdad</li>
                                <li><code>!==</code> desigualdad estricta</li>
                                <li><code>></code> mayor que</li>
                                <li><code><</code> menor que</li>
                                <li><code>>=</code> mayor o igual que</li>
                                <li><code><=</code> menor o igual que</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>⚠️ Diferencia crucial entre == y ===:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// == (igualdad flexible) - puede dar resultados inesperados</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="number">5</span> == <span class="string">"5"</span>);   <span class="comment">// true - convierte string a number</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="number">0</span> == <span class="keyword">false</span>); <span class="comment">// true - convierte false a 0</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="string">""</span> == <span class="keyword">false</span>); <span class="comment">// true - convierte ambos a false</span>

<span class="comment">// === (igualdad estricta) - más seguro y predecible</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="number">5</span> === <span class="string">"5"</span>);   <span class="comment">// false - tipos diferentes</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="number">0</span> === <span class="keyword">false</span>); <span class="comment">// false - tipos diferentes</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="string">""</span> === <span class="keyword">false</span>); <span class="comment">// false - tipos diferentes</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Operadores Lógicos",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Los operadores lógicos te permiten combinar múltiples condiciones. Son como las palabras "Y", "O" y "NO" en español.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">edad</span> = <span class="number">25</span>;
<span class="keyword">let</span> <span class="variable">tieneLicencia</span> = <span class="keyword">true</span>;

<span class="comment">// AND (&&) - TODAS las condiciones deben ser verdaderas</span>
<span class="keyword">if</span> (<span class="variable">edad</span> >= <span class="number">18</span> && <span class="variable">tieneLicencia</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Puede conducir"</span>);
}

<span class="comment">// OR (||) - AL MENOS UNA condición debe ser verdadera</span>
<span class="keyword">if</span> (<span class="variable">edad</span> < <span class="number">18</span> || <span class="variable">edad</span> > <span class="number">65</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Descuento especial"</span>);
}

<span class="comment">// NOT (!) - invierte el valor</span>
<span class="keyword">let</span> <span class="variable">esFinDeSemana</span> = <span class="keyword">false</span>;
<span class="keyword">if</span> (!<span class="variable">esFinDeSemana</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Es día laboral"</span>);
}</pre>
                            </div>
                            
                            <p><strong>Tabla de verdad:</strong></p>
                            <ul>
                                <li><code>true && true</code> = true</li>
                                <li><code>true && false</code> = false</li>
                                <li><code>false || true</code> = true</li>
                                <li><code>false || false</code> = false</li>
                                <li><code>!true</code> = false</li>
                                <li><code>!false</code> = true</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico - Sistema de validación:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">function</span> <span class="function">validarUsuario</span>(<span class="variable">email</span>, <span class="variable">password</span>, <span class="variable">edad</span>) {
    <span class="keyword">let</span> <span class="variable">errores</span> = [];
    
    <span class="comment">// Validar email</span>
    <span class="keyword">if</span> (!<span class="variable">email</span> || !<span class="variable">email</span>.<span class="function">includes</span>(<span class="string">"@"</span>)) {
        <span class="variable">errores</span>.<span class="function">push</span>(<span class="string">"Email inválido"</span>);
    }
    
    <span class="comment">// Validar password</span>
    <span class="keyword">if</span> (!<span class="variable">password</span> || <span class="variable">password</span>.<span class="property">length</span> < <span class="number">8</span>) {
        <span class="variable">errores</span>.<span class="function">push</span>(<span class="string">"Password debe tener al menos 8 caracteres"</span>);
    }
    
    <span class="comment">// Validar edad</span>
    <span class="keyword">if</span> (<span class="variable">edad</span> < <span class="number">18</span> || <span class="variable">edad</span> > <span class="number">120</span>) {
        <span class="variable">errores</span>.<span class="function">push</span>(<span class="string">"Edad debe estar entre 18 y 120 años"</span>);
    }
    
    <span class="comment">// Todo válido si no hay errores</span>
    <span class="keyword">if</span> (<span class="variable">errores</span>.<span class="property">length</span> === <span class="number">0</span>) {
        <span class="keyword">return</span> { <span class="property">valido</span>: <span class="keyword">true</span>, <span class="property">mensaje</span>: <span class="string">"Usuario válido"</span> };
    } <span class="keyword">else</span> {
        <span class="keyword">return</span> { <span class="property">valido</span>: <span class="keyword">false</span>, <span class="property">errores</span>: <span class="variable">errores</span> };
    }
}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Estructuras if-else if-else",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Usa <code>else if</code> cuando tienes múltiples condiciones que verificar. Es como una escalera de decisiones.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">puntaje</span> = <span class="number">85</span>;

<span class="keyword">if</span> (<span class="variable">puntaje</span> >= <span class="number">90</span>) {
    <span class="variable">calificacion</span> = <span class="string">"A"</span>;
} <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">puntaje</span> >= <span class="number">80</span>) {
    <span class="variable">calificacion</span> = <span class="string">"B"</span>;
} <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">puntaje</span> >= <span class="number">70</span>) {
    <span class="variable">calificacion</span> = <span class="string">"C"</span>;
} <span class="keyword">else</span> {
    <span class="variable">calificacion</span> = <span class="string">"D"</span>;
}</pre>
                            </div>
                            
                            <p><strong>Flujo de ejecución:</strong></p>
                            <ol>
                                <li>Se verifica la primera condición (<code>if</code>)</li>
                                <li>Si es falsa, se verifica la siguiente (<code>else if</code>)</li>
                                <li>Se repite hasta encontrar una condición verdadera</li>
                                <li>Si ninguna es verdadera, se ejecuta el <code>else</code></li>
                            </ol>
                            
                            <p><strong>Consejo:</strong> Ordena las condiciones de más restrictiva a menos restrictiva para mayor eficiencia.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo - Sistema de niveles de usuario:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">function</span> <span class="function">obtenerNivelUsuario</span>(<span class="variable">puntos</span>) {
    <span class="keyword">if</span> (<span class="variable">puntos</span> >= <span class="number">1000</span>) {
        <span class="keyword">return</span> <span class="string">"Diamante"</span>;
    } <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">puntos</span> >= <span class="number">500</span>) {
        <span class="keyword">return</span> <span class="string">"Oro"</span>;
    } <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">puntos</span> >= <span class="number">200</span>) {
        <span class="keyword">return</span> <span class="string">"Plata"</span>;
    } <span class="keyword">else</span> <span class="keyword">if</span> (<span class="variable">puntos</span> >= <span class="number">50</span>) {
        <span class="keyword">return</span> <span class="string">"Bronce"</span>;
    } <span class="keyword">else</span> {
        <span class="keyword">return</span> <span class="string">"Principiante"</span>;
    }
}

<span class="comment">// Uso</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">obtenerNivelUsuario</span>(<span class="number">1200</span>)); <span class="comment">// "Diamante"</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">obtenerNivelUsuario</span>(<span class="number">300</span>));  <span class="comment">// "Plata"</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">obtenerNivelUsuario</span>(<span class="number">25</span>));   <span class="comment">// "Principiante"</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Operador Ternario",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>El operador ternario es una forma abreviada de escribir condicionales simples. Es perfecto para asignaciones rápidas.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Sintaxis: condición ? valorSiTrue : valorSiFalse</span>

<span class="keyword">let</span> <span class="variable">edad</span> = <span class="number">20</span>;
<span class="keyword">let</span> <span class="variable">mensaje</span> = <span class="variable">edad</span> >= <span class="number">18</span> ? <span class="string">"Mayor de edad"</span> : <span class="string">"Menor de edad"</span>;

<span class="comment">// Equivale a:</span>
<span class="keyword">if</span> (<span class="variable">edad</span> >= <span class="number">18</span>) {
    <span class="variable">mensaje</span> = <span class="string">"Mayor de edad"</span>;
} <span class="keyword">else</span> {
    <span class="variable">mensaje</span> = <span class="string">"Menor de edad"</span>;
}</pre>
                            </div>
                            
                            <p><strong>Casos de uso comunes:</strong></p>
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Asignar valor por defecto</span>
<span class="keyword">let</span> <span class="variable">nombre</span> = <span class="variable">nombreUsuario</span> ? <span class="variable">nombreUsuario</span> : <span class="string">"Invitado"</span>;

<span class="comment">// Mostrar mensajes condicionales</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">esError</span> ? <span class="string">"❌ Error"</span> : <span class="string">"✅ Éxito"</span>);

<span class="comment">// Calcular descuentos</span>
<span class="keyword">let</span> <span class="variable">precioFinal</span> = <span class="variable">esEstudiante</span> ? <span class="variable">precio</span> * <span class="number">0.8</span> : <span class="variable">precio</span>;</pre>
                            </div>
                            
                            <p><strong>Consejo:</strong> Úsalo solo para condiciones simples. Si necesitas múltiples líneas de código, es mejor usar <code>if/else</code> tradicional.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplos avanzados:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Ternarios anidados (¡úselos con moderación!)</span>
<span class="keyword">let</span> <span class="variable">calificacion</span> = <span class="variable">puntaje</span> >= <span class="number">90</span> ? <span class="string">"A"</span> : 
                    <span class="variable">puntaje</span> >= <span class="number">80</span> ? <span class="string">"B"</span> : 
                    <span class="variable">puntaje</span> >= <span class="number">70</span> ? <span class="string">"C"</span> : <span class="string">"D"</span>;

<span class="comment">// En funciones</span>
<span class="keyword">const</span> <span class="function">esPar</span> = (<span class="variable">numero</span>) => <span class="variable">numero</span> % <span class="number">2</span> === <span class="number">0</span> ? <span class="string">"par"</span> : <span class="string">"impar"</span>;

<span class="comment">// En JSX (React)</span>
<span class="keyword">const</span> <span class="variable">Componente</span> = ({ <span class="variable">isVisible</span> }) => (
    <span class="variable">isVisible</span> ? <span class="tag">&lt;div&gt;Visible&lt;/div&gt;</span> : <span class="keyword">null</span>
);</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Estructura Switch",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>La estructura <code>switch</code> es útil cuando tienes una variable que puede tener múltiples valores específicos.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">dia</span> = <span class="string">"Lunes"</span>;

<span class="keyword">switch</span> (<span class="variable">dia</span>) {
    <span class="keyword">case</span> <span class="string">"Lunes"</span>:
        <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Inicio de semana"</span>);
        <span class="keyword">break</span>;
    <span class="keyword">case</span> <span class="string">"Viernes"</span>:
        <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Fin de semana!"</span>);
        <span class="keyword">break</span>;
    <span class="keyword">case</span> <span class="string">"Sábado"</span>:
    <span class="keyword">case</span> <span class="string">"Domingo"</span>:
        <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Descanso"</span>);
        <span class="keyword">break</span>;
    <span class="keyword">default</span>:
        <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Día normal"</span>);
}</pre>
                            </div>
                            
                            <p><strong>Partes importantes:</strong></p>
                            <ul>
                                <li><code>switch(variable)</code> - la variable a evaluar</li>
                                <li><code>case valor:</code> - cada posible valor</li>
                                <li><code>break</code> - termina el case (¡no lo olvides!)</li>
                                <li><code>default:</code> - se ejecuta si ningún case coincide</li>
                            </ul>
                            
                            <p><strong>¿Cuándo usar switch vs if/else?</strong></p>
                            <ul>
                                <li><strong>Switch:</strong> Cuando comparas la misma variable con valores específicos</li>
                                <li><strong>If/else:</strong> Cuando tienes condiciones más complejas o diferentes variables</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo - Calculadora simple:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">function</span> <span class="function">calcular</span>(<span class="variable">a</span>, <span class="variable">b</span>, <span class="variable">operacion</span>) {
    <span class="keyword">switch</span> (<span class="variable">operacion</span>) {
        <span class="keyword">case</span> <span class="string">"sumar"</span>:
            <span class="keyword">return</span> <span class="variable">a</span> + <span class="variable">b</span>;
        <span class="keyword">case</span> <span class="string">"restar"</span>:
            <span class="keyword">return</span> <span class="variable">a</span> - <span class="variable">b</span>;
        <span class="keyword">case</span> <span class="string">"multiplicar"</span>:
            <span class="keyword">return</span> <span class="variable">a</span> * <span class="variable">b</span>;
        <span class="keyword">case</span> <span class="string">"dividir"</span>:
            <span class="keyword">return</span> <span class="variable">b</span> !== <span class="number">0</span> ? <span class="variable">a</span> / <span class="variable">b</span> : <span class="string">"Error: división por cero"</span>;
        <span class="keyword">default</span>:
            <span class="keyword">return</span> <span class="string">"Operación no válida"</span>;
    }
}

<span class="comment">// Uso</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">calcular</span>(<span class="number">10</span>, <span class="number">5</span>, <span class="string">"sumar"</span>));       <span class="comment">// 15</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">calcular</span>(<span class="number">10</span>, <span class="number">5</span>, <span class="string">"multiplicar"</span>)); <span class="comment">// 50</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">calcular</span>(<span class="number">10</span>, <span class="number">5</span>, <span class="string">"potencia"</span>));    <span class="comment">// "Operación no válida"</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            }
        ];
    }

    generarContenidoBucles() {
        return [
            {
                titulo: "Introducción a los Bucles",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Los bucles te permiten repetir código múltiples veces sin tener que escribirlo una y otra vez. Son como una playlist que se repite.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Bucle for básico - repite 5 veces</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="number">5</span>; <span class="variable">i</span>++) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Iteración:"</span>, <span class="variable">i</span>);
}</pre>
                            </div>
                            
                            <p><strong>¿Por qué usar bucles?</strong></p>
                            <ul>
                                <li><strong>Eficiencia:</strong> Escribes el código una vez, se ejecuta muchas veces</li>
                                <li><strong>Mantenimiento:</strong> Cambias en un solo lugar</li>
                                <li><strong>Flexibilidad:</strong> Puedes repetir según condiciones dinámicas</li>
                            </ul>
                            
                            <p><strong>Casos comunes:</strong></p>
                            <ul>
                                <li>Procesar listas de elementos</li>
                                <li>Repetir acciones un número específico de veces</li>
                                <li>Esperar hasta que se cumpla una condición</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo del mundo real:</h4>
                                <p>Imagina que tienes que enviar invitaciones a 100 personas. Sin bucles, escribirías 100 líneas de código. Con un bucle, solo necesitas unas pocas líneas:</p>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">const</span> <span class="variable">invitados</span> = [
    <span class="string">"Ana"</span>, <span class="string">"Carlos"</span>, <span class="string">"María"</span>, <span class="string">"Pedro"</span>, <span class="string">"Laura"</span>
];

<span class="comment">// Sin bucle - tedioso</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Enviando invitación a"</span>, <span class="variable">invitados</span>[<span class="number">0</span>]);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Enviando invitación a"</span>, <span class="variable">invitados</span>[<span class="number">1</span>]);
<span class="comment">// ... y así 100 veces más</span>

<span class="comment">// Con bucle - elegante y eficiente</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="variable">invitados</span>.<span class="property">length</span>; <span class="variable">i</span>++) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Enviando invitación a"</span>, <span class="variable">invitados</span>[<span class="variable">i</span>]);
}

<span class="comment">// Aún mejor con for...of</span>
<span class="keyword">for</span> (<span class="keyword">const</span> <span class="variable">invitado</span> <span class="keyword">of</span> <span class="variable">invitados</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Enviando invitación a"</span>, <span class="variable">invitado</span>);
}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Bucle For - Fundamentos",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>El bucle <code>for</code> es el más común y tiene tres partes esenciales.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// inicialización; condición; actualización</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="number">3</span>; <span class="variable">i</span>++) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">i</span>);
}
<span class="comment">// Resultado: 0, 1, 2</span></pre>
                            </div>
                            
                            <p><strong>Las tres partes:</strong></p>
                            <ol>
                                <li><strong>Inicialización:</strong> <code>let i = 0</code> - Se ejecuta una vez al inicio</li>
                                <li><strong>Condición:</strong> <code>i < 3</code> - Se verifica antes de cada iteración</li>
                                <li><strong>Actualización:</strong> <code>i++</code> - Se ejecuta después de cada iteración</li>
                            </ol>
                            
                            <p><strong>Flujo de ejecución:</strong></p>
                            <ol>
                                <li>Inicializa <code>i = 0</code></li>
                                <li>Verifica <code>i < 3</code> (0 < 3 → true)</li>
                                <li>Ejecuta el código dentro del bucle</li>
                                <li>Incrementa <code>i++</code> (i = 1)</li>
                                <li>Repite desde el paso 2 hasta que la condición sea false</li>
                            </ol>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Diferentes tipos de bucles for:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// 1. For tradicional - control total</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="number">5</span>; <span class="variable">i</span>++) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Iteración"</span>, <span class="variable">i</span>);
}

<span class="comment">// 2. For...of - para valores de arrays</span>
<span class="keyword">const</span> <span class="variable">frutas</span> = [<span class="string">"manzana"</span>, <span class="string">"banana"</span>, <span class="string">"naranja"</span>];
<span class="keyword">for</span> (<span class="keyword">const</span> <span class="variable">fruta</span> <span class="keyword">of</span> <span class="variable">frutas</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Me gusta la"</span>, <span class="variable">fruta</span>);
}

<span class="comment">// 3. For...in - para propiedades de objetos</span>
<span class="keyword">const</span> <span class="variable">persona</span> = {
    <span class="property">nombre</span>: <span class="string">"Ana"</span>,
    <span class="property">edad</span>: <span class="number">25</span>,
    <span class="property">ciudad</span>: <span class="string">"Madrid"</span>
};

<span class="keyword">for</span> (<span class="keyword">const</span> <span class="variable">propiedad</span> <span class="keyword">in</span> <span class="variable">persona</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">propiedad</span> + <span class="string">":"</span>, <span class="variable">persona</span>[<span class="variable">propiedad</span>]);
}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Bucle While",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>El bucle <code>while</code> se ejecuta mientras la condición sea verdadera. Es útil cuando no sabes cuántas veces se repetirá.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>;
<span class="keyword">while</span> (<span class="variable">i</span> < <span class="number">3</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">i</span>);
    <span class="variable">i</span>++;
}</pre>
                            </div>
                            
                            <p><strong>¿Cuándo usar while?</strong></p>
                            <ul>
                                <li>Cuando no sabes cuántas iteraciones necesitas</li>
                                <li>Cuando dependes de condiciones externas</li>
                                <li>Para esperar hasta que algo ocurra</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Ejemplo práctico: esperar hasta que el usuario ingrese un valor válido</span>
<span class="keyword">let</span> <span class="variable">respuesta</span>;
<span class="keyword">while</span> (<span class="variable">respuesta</span> !== <span class="string">"salir"</span>) {
    <span class="variable">respuesta</span> = <span class="function">prompt</span>(<span class="string">"Escribe 'salir' para terminar"</span>);
}</pre>
                                </div>
                            </div>
                            
                            <p><strong>¡Cuidado con los bucles infinitos!</strong> Asegúrate de que la condición eventualmente sea falsa.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>⚠️ Bucle infinito común y cómo evitarlo:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// ❌ Bucle infinito</span>
<span class="keyword">let</span> <span class="variable">contador</span> = <span class="number">0</span>;
<span class="keyword">while</span> (<span class="variable">contador</span> < <span class="number">5</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">contador</span>);
    <span class="comment">// ¡Olvidé incrementar el contador!</span>
}

<span class="comment">// ✅ Bucle correcto</span>
<span class="keyword">let</span> <span class="variable">contador</span> = <span class="number">0</span>;
<span class="keyword">while</span> (<span class="variable">contador</span> < <span class="number">5</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">contador</span>);
    <span class="variable">contador</span>++; <span class="comment">// Importante: incrementar el contador</span>
}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Bucle Do-While",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>El bucle <code>do-while</code> es similar al while, pero garantiza que el código se ejecute al menos una vez.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>;
<span class="keyword">do</span> {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">i</span>);
    <span class="variable">i</span>++;
} <span class="keyword">while</span> (<span class="variable">i</span> < <span class="number">3</span>);</pre>
                            </div>
                            
                            <p><strong>Diferencia clave con while:</strong></p>
                            <ul>
                                <li><strong>While:</strong> Verifica la condición ANTES de ejecutar</li>
                                <li><strong>Do-While:</strong> Ejecuta PRIMERO, luego verifica la condición</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Ejemplo práctico: menú que se muestra al menos una vez</span>
<span class="keyword">let</span> <span class="variable">opcion</span>;
<span class="keyword">do</span> {
    <span class="variable">opcion</span> = <span class="function">prompt</span>(<span class="string">"1. Continuar\\n2. Salir"</span>);
    <span class="comment">// procesar opción...</span>
} <span class="keyword">while</span> (<span class="variable">opcion</span> !== <span class="string">"2"</span>);</pre>
                                </div>
                            </div>
                            
                            <p><strong>¿Cuándo usar do-while?</strong></p>
                            <ul>
                                <li>Cuando necesitas ejecutar el código al menos una vez</li>
                                <li>Para menús interactivos</li>
                                <li>Cuando la condición depende del resultado de la primera ejecución</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Comparación while vs do-while:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Ejemplo con while - podría no ejecutarse nunca</span>
<span class="keyword">let</span> <span class="variable">numero</span> = <span class="number">10</span>;
<span class="keyword">while</span> (<span class="variable">numero</span> < <span class="number">5</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Esto nunca se ejecuta"</span>);
    <span class="variable">numero</span>++;
}

<span class="comment">// Ejemplo con do-while - se ejecuta al menos una vez</span>
<span class="keyword">let</span> <span class="variable">numero</span> = <span class="number">10</span>;
<span class="keyword">do</span> {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Esto se ejecuta una vez"</span>);
    <span class="variable">numero</span>++;
} <span class="keyword">while</span> (<span class="variable">numero</span> < <span class="number">5</span>);</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Control de Bucles",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>JavaScript te da control sobre los bucles con <code>break</code> y <code>continue</code>.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// break - termina el bucle completamente</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="number">10</span>; <span class="variable">i</span>++) {
    <span class="keyword">if</span> (<span class="variable">i</span> === <span class="number">5</span>) {
        <span class="keyword">break</span>; <span class="comment">// termina el bucle cuando i es 5</span>
    }
        <span class="function">console</span>.<span class="function">log</span>(<span class="variable">i</span>);
}
<span class="comment">// Resultado: 0, 1, 3, 4</span></pre>
                            </div>
                            
                            <p><strong>Casos de uso prácticos:</strong></p>
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// break: buscar elemento y terminar cuando se encuentra</span>
<span class="keyword">let</span> <span class="variable">numeros</span> = [<span class="number">1</span>, <span class="number">3</span>, <span class="number">5</span>, <span class="number">7</span>, <span class="number">9</span>];
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">num</span> <span class="keyword">of</span> <span class="variable">numeros</span>) {
    <span class="keyword">if</span> (<span class="variable">num</span> === <span class="number">5</span>) {
        <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Encontrado!"</span>);
        <span class="keyword">break</span>;
    }
}

<span class="comment">// continue: procesar solo números pares</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="number">10</span>; <span class="variable">i</span>++) {
    <span class="keyword">if</span> (<span class="variable">i</span> % <span class="number">2</span> !== <span class="number">0</span>) {
        <span class="keyword">continue</span>; <span class="comment">// saltar números impares</span>
    }
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">i</span>); <span class="comment">// solo números pares</span>
}</pre>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Bucles con Arrays",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Los bucles son especialmente útiles para trabajar con arrays (listas de elementos).</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">frutas</span> = [<span class="string">"manzana"</span>, <span class="string">"banana"</span>, <span class="string">"naranja"</span>];

<span class="comment">// Recorrer array con for tradicional</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">i</span> = <span class="number">0</span>; <span class="variable">i</span> < <span class="variable">frutas</span>.<span class="property">length</span>; <span class="variable">i</span>++) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">frutas</span>[<span class="variable">i</span>]);
}

<span class="comment">// for...of (más moderno y legible)</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">fruta</span> <span class="keyword">of</span> <span class="variable">frutas</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">fruta</span>);
}</pre>
                            </div>
                            
                            <p><strong>Diferentes formas de recorrer arrays:</strong></p>
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// for...of - para valores</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">valor</span> <span class="keyword">of</span> <span class="variable">array</span>) {
    <span class="comment">// usar valor</span>
}

<span class="comment">// for...in - para índices (no recomendado para arrays)</span>
<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">indice</span> <span class="keyword">in</span> <span class="variable">array</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">array</span>[<span class="variable">indice</span>]);
}

<span class="comment">// forEach - método moderno</span>
<span class="variable">array</span>.<span class="function">forEach</span>(<span class="function">function</span>(<span class="variable">elemento</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">elemento</span>);
});</pre>
                            </div>
                            
                            <p><strong>Recomendación:</strong> Usa <code>for...of</code> para arrays simples y <code>forEach</code> cuando necesites métodos funcionales.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Ejemplo práctico: procesar lista de usuarios</span>
<span class="keyword">let</span> <span class="variable">usuarios</span> = [<span class="string">"Ana"</span>, <span class="string">"Carlos"</span>, <span class="string">"María"</span>];

<span class="keyword">for</span> (<span class="keyword">let</span> <span class="variable">usuario</span> <span class="keyword">of</span> <span class="variable">usuarios</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Bienvenido: "</span> + <span class="variable">usuario</span>);
}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            }
        ];
    }

    generarContenidoFunciones() {
        return [
            {
                titulo: "¿Qué son las Funciones?",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Las funciones son bloques de código reutilizables que realizan una tarea específica. Son como recetas de cocina: defines los pasos una vez y los usas muchas veces.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Definir función</span>
<span class="keyword">function</span> <span class="function">saludar</span>() {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Hola!"</span>);
}

<span class="comment">// Llamar función</span>
<span class="function">saludar</span>(); <span class="comment">// ¡Hola!</span>
<span class="function">saludar</span>(); <span class="comment">// ¡Hola!</span></pre>
                            </div>
                            
                            <p><strong>Beneficios de usar funciones:</strong></p>
                            <ul>
                                <li><strong>Reutilización:</strong> Escribe una vez, usa muchas veces</li>
                                <li><strong>Organización:</strong> Divide problemas complejos en partes pequeñas</li>
                                <li><strong>Mantenimiento:</strong> Cambios en un solo lugar</li>
                                <li><strong>Legibilidad:</strong> Código más claro y comprensible</li>
                            </ul>
                            
                            <p><strong>Partes de una función:</strong></p>
                            <ul>
                                <li><strong>Nombre:</strong> Identificador único</li>
                                <li><strong>Parámetros:</strong> Datos que recibe (opcional)</li>
                                <li><strong>Cuerpo:</strong> Código que ejecuta</li>
                                <li><strong>Return:</strong> Valor que devuelve (opcional)</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo del mundo real:</h4>
                                <p>Imagina una cafetería. En lugar de explicar cómo hacer un café cada vez que alguien lo pide, tienes una "función" que sabe cómo hacerlo:</p>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Sin funciones - repetitivo</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Tomar café"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Agregar leche"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Agregar azúcar"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Servir"</span>);

<span class="comment">// Otra vez...</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Tomar café"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Agregar leche"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Agregar azúcar"</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="string">"Servir"</span>);

<span class="comment">// Con función - eficiente</span>
<span class="keyword">function</span> <span class="function">prepararCafe</span>() {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Tomar café"</span>);
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Agregar leche"</span>);
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Agregar azúcar"</span>);
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Servir"</span>);
}

<span class="function">prepararCafe</span>();
<span class="function">prepararCafe</span>();</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Parámetros y Argumentos",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Las funciones pueden recibir datos mediante parámetros, lo que las hace más flexibles y reutilizables.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">function</span> <span class="function">saludar</span>(<span class="variable">nombre</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Hola "</span> + <span class="variable">nombre</span> + <span class="string">"!"</span>);
}

<span class="function">saludar</span>(<span class="string">"Ana"</span>); <span class="comment">// ¡Hola Ana!</span>
<span class="function">saludar</span>(<span class="string">"Carlos"</span>); <span class="comment">// ¡Hola Carlos!</span></pre>
                            </div>
                            
                            <p><strong>Diferencia entre parámetros y argumentos:</strong></p>
                            <ul>
                                <li><strong>Parámetros:</strong> Son las variables en la definición de la función</li>
                                <li><strong>Argumentos:</strong> Son los valores reales que se pasan cuando se llama la función</li>
                            </ul>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Múltiples parámetros</span>
<span class="keyword">function</span> <span class="function">presentar</span>(<span class="variable">nombre</span>, <span class="variable">edad</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Hola, me llamo "</span> + <span class="variable">nombre</span> + <span class="string">" y tengo "</span> + <span class="variable">edad</span> + <span class="string">" años"</span>);
}

<span class="function">presentar</span>(<span class="string">"María"</span>, <span class="number">25</span>);</pre>
                            </div>
                            
                            <p><strong>Parámetros por defecto:</strong></p>
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">function</span> <span class="function">saludar</span>(<span class="variable">nombre</span> = <span class="string">"amigo"</span>) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Hola "</span> + <span class="variable">nombre</span> + <span class="string">"!"</span>);
}

<span class="function">saludar</span>(<span class="string">"Ana"</span>); <span class="comment">// ¡Hola Ana!</span>
<span class="function">saludar</span>(); <span class="comment">// ¡Hola amigo!</span></pre>
                            </div>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico - Calculadora:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">function</span> <span class="function">calcular</span>(<span class="variable">operacion</span>, <span class="variable">a</span>, <span class="variable">b</span>) {
    <span class="keyword">switch</span> (<span class="variable">operacion</span>) {
        <span class="keyword">case</span> <span class="string">"sumar"</span>:
            <span class="keyword">return</span> <span class="variable">a</span> + <span class="variable">b</span>;
        <span class="keyword">case</span> <span class="string">"restar"</span>:
            <span class="keyword">return</span> <span class="variable">a</span> - <span class="variable">b</span>;
        <span class="keyword">case</span> <span class="string">"multiplicar"</span>:
            <span class="keyword">return</span> <span class="variable">a</span> * <span class="variable">b</span>;
        <span class="keyword">case</span> <span class="string">"dividir"</span>:
            <span class="keyword">return</span> <span class="variable">b</span> !== <span class="number">0</span> ? <span class="variable">a</span> / <span class="variable">b</span> : <span class="string">"Error: división por cero"</span>;
        <span class="keyword">default</span>:
            <span class="keyword">return</span> <span class="string">"Operación no válida"</span>;
    }
}

<span class="comment">// Uso con diferentes argumentos</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">calcular</span>(<span class="string">"sumar"</span>, <span class="number">10</span>, <span class="number">5</span>));       <span class="comment">// 15</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">calcular</span>(<span class="string">"multiplicar"</span>, <span class="number">10</span>, <span class="number">5</span>)); <span class="comment">// 50</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">calcular</span>(<span class="string">"restar"</span>, <span class="number">10</span>, <span class="number">5</span>));      <span class="comment">// 5</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Valores de Retorno",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Las funciones pueden devolver valores usando la palabra clave <code>return</code>. Esto permite usar el resultado en otras partes del código.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">function</span> <span class="function">sumar</span>(<span class="variable">a</span>, <span class="variable">b</span>) {
    <span class="keyword">return</span> <span class="variable">a</span> + <span class="variable">b</span>;
}

<span class="keyword">let</span> <span class="variable">resultado</span> = <span class="function">sumar</span>(<span class="number">5</span>, <span class="number">3</span>);
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">resultado</span>); <span class="comment">// 8</span></pre>
                            </div>
                            
                            <p><strong>Características de return:</strong></p>
                            <ul>
                                <li>Termina la ejecución de la función inmediatamente</li>
                                <li>Puede devolver cualquier tipo de dato</li>
                                <li>Si no hay return, la función devuelve <code>undefined</code></li>
                                <li>Puede devolver solo un valor (pero puede ser un objeto o array)</li>
                            </ul>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Devolver diferentes tipos de datos</span>
<span class="keyword">function</span> <span class="function">esMayorDeEdad</span>(<span class="variable">edad</span>) {
    <span class="keyword">return</span> <span class="variable">edad</span> >= <span class="number">18</span>; <span class="comment">// devuelve boolean</span>
}

<span class="keyword">function</span> <span class="function">crearSaludo</span>(<span class="variable">nombre</span>) {
    <span class="keyword">return</span> <span class="string">"Hola "</span> + <span class="variable">nombre</span>; <span class="comment">// devuelve string</span>
}

<span class="comment">// Usar el resultado directamente</span>
<span class="keyword">if</span> (<span class="function">esMayorDeEdad</span>(<span class="number">20</span>)) {
    <span class="function">console</span>.<span class="function">log</span>(<span class="string">"Puede entrar"</span>);
}</pre>
                            </div>
                            
                            <p><strong>Consejo:</strong> Una función debería hacer una sola cosa y hacerla bien. Si necesitas devolver múltiples valores relacionados, usa un objeto.</p>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo - Función que devuelve objeto:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">function</span> <span class="function">analizarTexto</span>(<span class="variable">texto</span>) {
    <span class="keyword">return</span> {
        <span class="property">longitud</span>: <span class="variable">texto</span>.<span class="property">length</span>,
        <span class="property">palabras</span>: <span class="variable">texto</span>.<span class="function">split</span>(<span class="string">" "</span>).<span class="property">length</span>,
        <span class="property">mayusculas</span>: <span class="variable">texto</span>.<span class="function">toUpperCase</span>(),
        <span class="property">minusculas</span>: <span class="variable">texto.toLowerCase()
    };
}

const analisis = analizarTexto("Hola Mundo");
console.log(analisis.longitud);   // 10
console.log(analisis.palabras);    // 2
console.log(analisis.mayusculas); // "HOLA MUNDO"</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Funciones Flecha",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>Las funciones flecha son una sintaxis más moderna y concisa introducida en ES6. Son ideales para funciones simples.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Función tradicional</span>
<span class="keyword">function</span> <span class="function">sumar</span>(<span class="variable">a</span>, <span class="variable">b</span>) {
    <span class="keyword">return</span> <span class="variable">a</span> + <span class="variable">b</span>;
}

<span class="comment">// Función flecha equivalente</span>
<span class="keyword">const</span> <span class="function">sumarFlecha</span> = (<span class="variable">a</span>, <span class="variable">b</span>) => {
    <span class="keyword">return</span> <span class="variable">a</span> + <span class="variable">b</span>;
};

<span class="comment">// Si es simple, se puede acortar (return implícito)</span>
<span class="keyword">const</span> <span class="function">sumarSimple</span> = (<span class="variable">a</span>, <span class="variable">b</span>) => <span class="variable">a</span> + <span class="variable">b</span>;</pre>
                            </div>
                            
                            <p><strong>Ventajas de las funciones flecha:</strong></p>
                            <ul>
                                <li>Sintaxis más corta y legible</li>
                                <li>No tienen su propio <code>this</code> (útil en ciertos contextos)</li>
                                <li>Ideales para callbacks y funciones simples</li>
                            </ul>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Ejemplos de sintaxis abreviada</span>
<span class="keyword">const</span> <span class="function">cuadrado</span> = <span class="variable">x</span> => <span class="variable">x</span> * <span class="variable">x</span>; <span class="comment">// un parámetro, sin paréntesis</span>

<span class="keyword">const</span> <span class="function">saludar</span> = () => <span class="function">console</span>.<span class="function">log</span>(<span class="string">"¡Hola!"</span>); <span class="comment">// sin parámetros</span>

<span class="comment">// Con arrays</span>
<span class="keyword">let</span> <span class="variable">numeros</span> = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>];
<span class="keyword">let</span> <span class="variable">doblados</span> = <span class="variable">numeros</span>.<span class="function">map</span>(<span class="variable">num</span> => <span class="variable">num</span> * <span class="number">2</span>);</pre>
                            </div>
                            
                            <p><strong>¿Cuándo NO usar funciones flecha?</strong></p>
                            <ul>
                                <li>En métodos de objetos (cuando necesitas <code>this</code>)</li>
                                <li>En constructores</li>
                                <li>En funciones muy complejas (mejor usar función tradicional)</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico - Uso con métodos de array:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="keyword">const</span> <span class="variable">usuarios</span> = [
    { <span class="property">nombre</span>: <span class="string">"Ana"</span>, <span class="property">edad</span>: <span class="number">25</span> },    { <span class="property">nombre</span>: <span class="string">"Carlos"</span>, <span class="property">edad</span>: <span class="number">30</span> },
    { <span class="property">nombre</span>: <span class="string">"María"</span>, <span class="property">edad</span>: <span class="number">20</span> }
];

<span class="comment">// Filtrar usuarios mayores de 22</span>
<span class="keyword">const</span> <span class="variable">mayores</span> = <span class="variable">usuarios</span>.<span class="function">filter</span>(<span class="variable">usuario</span> => <span class="variable">usuario</span>.<span class="property">edad</span> > <span class="number">22</span>);

<span class="comment">// Obtener solo los nombres</span>
<span class="keyword">const</span> <span class="variable">nombres</span> = <span class="variable">usuarios</span>.<span class="function">map</span>(<span class="variable">usuario</span> => <span class="variable">usuario</span>.<span class="property">nombre</span>);

<span class="comment">// Sumar todas las edades</span>
<span class="keyword">const</span> <span class="variable">sumaEdades</span> = <span class="variable">usuarios</span>.<span class="function">reduce</span>((<span class="variable">total</span>, <span class="variable">usuario</span>) => <span class="variable">total</span> + <span class="variable">usuario</span>.<span class="property">edad</span>, <span class="number">0</span>);

<span class="function">console</span>.<span class="function">log</span>(<span class="variable">mayores</span>);     <span class="comment">// [{nombre: "Ana", edad: 25}, {nombre: "Carlos", edad: 30}]</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">nombres</span>);      <span class="comment">// ["Ana", "Carlos", "María"]</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">sumaEdades</span>); <span class="comment">// 75</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Ámbito de Funciones",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>El ámbito (scope) de las funciones determina dónde las variables son accesibles. Las variables dentro de funciones tienen ámbito local.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">function</span> <span class="function">ejemplo</span>() {
    <span class="keyword">let</span> <span class="variable">local</span> = <span class="string">"Solo visible aquí"</span>;
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">local</span>); <span class="comment">// ✅ funciona</span>
}

<span class="function">ejemplo</span>(); <span class="comment">// "Solo visible aquí"</span>
<span class="comment">// console.log(local); ❌ Error: local no está definida</span></pre>
                            </div>
                            
                            <p><strong>Tipos de ámbito:</strong></p>
                            <ul>
                                <li><strong>Global:</strong> Variables accesibles en todo el programa</li>
                                <li><strong>Local (de función):</strong> Variables accesibles solo dentro de la función</li>
                                <li><strong>De bloque:</strong> Variables accesibles solo dentro de { } (con let/const)</li>
                            </ul>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="keyword">let</span> <span class="variable">global</span> = <span class="string">"Soy global"</span>;

<span class="keyword">function</span> <span class="function">miFuncion</span>() {
    <span class="keyword">let</span> <span class="variable">local</span> = <span class="string">"Soy local"</span>;
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">global</span>); <span class="comment">// ✅ puede acceder a global</span>
    <span class="function">console</span>.<span class="function">log</span>(<span class="variable">local</span>); <span class="comment">// ✅ puede acceder a local</span>
}

<span class="function">miFuncion</span>();
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">global</span>); <span class="comment">// ✅ puede acceder a global</span>
<span class="comment">// console.log(local); ❌ Error: no puede acceder a local</span></pre>
                            </div>
                            
                            <p><strong>Consejos de buen uso del ámbito:</strong></p>
                            <ul>
                                <li>Usa <code>const</code> y <code>let</code> en lugar de <code>var</code></li>
                                <li>Mantén las variables en el ámbito más pequeño posible</li>
                                <li>Evita variables globales cuando sea posible</li>
                                <li>Usa parámetros de función en lugar de variables globales</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo - Closure:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Closure: función que recuerda su ámbito</span>
<span class="keyword">function</span> <span class="function">crearContador</span>() {
    <span class="keyword">let</span> <span class="variable">contador</span> = <span class="number">0</span>;
    
    <span class="keyword">return</span> <span class="keyword">function</span>() {
        <span class="variable">contador</span>++;
        <span class="keyword">return</span> <span class="variable">contador</span>;
    };
}

<span class="keyword">const</span> <span class="variable">contador1</span> = <span class="function">crearContador</span>();
<span class="keyword">const</span> <span class="variable">contador2</span> = <span class="function">crearContador</span>();

<span class="function">console</span>.<span class="function">log</span>(<span class="function">contador1</span>()); <span class="comment">// 1</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">contador1</span>()); <span class="comment">// 2</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">contador2</span>()); <span class="comment">// 1 (independiente)</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">contador1</span>()); <span class="comment">// 3</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                titulo: "Funciones como Valores",
                contenido: `
                    <div class="contenido-educativo">
                        <div class="explicacion">
                            <p>En JavaScript, las funciones son "ciudadanos de primera clase", lo que significa que pueden ser tratadas como cualquier otro valor.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Asignar función a variable</span>
<span class="keyword">const</span> <span class="variable">multiplicar</span> = <span class="keyword">function</span>(<span class="variable">a</span>, <span class="variable">b</span>) {
    <span class="keyword">return</span> <span class="variable">a</span> * <span class="variable">b</span>;
};

<span class="function">console</span>.<span class="function">log</span>(<span class="function">multiplicar</span>(<span class="number">4</span>, <span class="number">5</span>)); <span class="comment">// 20</span>

<span class="comment">// Pasar función como argumento</span>
<span class="keyword">function</span> <span class="function">operar</span>(<span class="variable">a</span>, <span class="variable">b</span>, <span class="variable">operacion</span>) {
    <span class="keyword">return</span> <span class="function">operacion</span>(<span class="variable">a</span>, <span class="variable">b</span>);
}

<span class="keyword">let</span> <span class="variable">resultado</span> = <span class="function">operar</span>(<span class="number">10</span>, <span class="number">2</span>, <span class="variable">multiplicar</span>);</pre>
                            </div>
                            
                            <p><strong>Funciones anónimas:</strong> Funciones sin nombre, comúnmente usadas como callbacks.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Función anónima como callback</span>
<span class="keyword">let</span> <span class="variable">numeros</span> = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>];
<span class="keyword">let</span> <span class="variable">doblados</span> = <span class="variable">numeros</span>.<span class="function">map</span>(<span class="keyword">function</span>(<span class="variable">num</span>) {
    <span class="keyword">return</span> <span class="variable">num</span> * <span class="number">2</span>;
});</pre>
                            </div>
                            
                            <p><strong>Funciones de orden superior:</strong> Funciones que reciben otras funciones como argumentos o devuelven funciones.</p>
                            
                            <div class="ejemplo-codigo">
                                <pre><span class="comment">// Función que devuelve otra función</span>
<span class="keyword">function</span> <span class="function">crearMultiplicador</span>(<span class="variable">factor</span>) {
    <span class="keyword">return</span> <span class="keyword">function</span>(<span class="variable">numero</span>) {
        <span class="keyword">return</span> <span class="variable">numero</span> * <span class="variable">factor</span>;
    };
}

<span class="keyword">const</span> <span class="variable">duplicar</span> = <span class="function">crearMultiplicador</span>(<span class="number">2</span>);
<span class="keyword">const</span> <span class="variable">triplicar</span> = <span class="function">crearMultiplicador</span>(<span class="number">3</span>);

<span class="function">console</span>.<span class="function">log</span>(<span class="function">duplicar</span>(<span class="number">5</span>)); <span class="comment">// 10</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="function">triplicar</span>(<span class="number">5</span>)); <span class="comment">// 15</span></pre>
                            </div>
                            
                            <p><strong>Ventajas de tratar funciones como valores:</strong></p>
                            <ul>
                                <li>Mayor flexibilidad y reutilización</li>
                                <li>Código más modular y mantenible</li>
                                <li>Permite patrones avanzados como callbacks y promesas</li>
                                <li>Facilita la programación funcional</li>
                            </ul>
                            
                            <div class="ejemplo-practico">
                                <h4>🎯 Ejemplo práctico - Sistema de validación:</h4>
                                <div class="ejemplo-codigo">
                                    <pre><span class="comment">// Funciones de validación</span>
<span class="keyword">const</span> <span class="function">validarEmail</span> = (<span class="variable">email</span>) => <span class="variable">email</span>.<span class="function">includes</span>(<span class="string">"@"</span>);
<span class="keyword">const</span> <span class="function">validarPassword</span> = (<span class="variable">pass</span>) => <span class="variable">pass</span>.<span class="property">length</span> >= <span class="number">8</span>;
<span class="keyword">const</span> <span class="function">validarEdad</span> = (<span class="variable">edad</span>) => <span class="variable">edad</span> >= <span class="number">18</span>;

<span class="comment">// Función que acepta otras funciones</span>
<span class="keyword">function</span> <span class="function">validarCampo</span>(<span class="variable">valor</span>, <span class="variable">funcionValidacion</span>, <span class="variable">mensajeError</span>) {
    <span class="keyword">if</span> (<span class="function">funcionValidacion</span>(<span class="variable">valor</span>)) {
        <span class="keyword">return</span> { <span class="property">valido</span>: <span class="keyword">true</span> };
    } <span class="keyword">else</span> {
        <span class="keyword">return</span> { <span class="property">valido</span>: <span class="keyword">false</span>, <span class="property">error</span>: <span class="variable">mensajeError</span> };
    }
}

<span class="comment">// Uso</span>
<span class="keyword">const</span> <span class="variable">resultadoEmail</span> = <span class="function">validarCampo</span>(<span class="string">"user@example.com"</span>, <span class="function">validarEmail</span>, <span class="string">"Email inválido"</span>);
<span class="keyword">const</span> <span class="variable">resultadoPassword</span> = <span class="function">validarCampo</span>(<span class="string">"123"</span>, <span class="function">validarPassword</span>, <span class="string">"Password muy corto"</span>);

<span class="function">console</span>.<span class="function">log</span>(<span class="variable">resultadoEmail</span>);     <span class="comment">// {valido: true}</span>
<span class="function">console</span>.<span class="function">log</span>(<span class="variable">resultadoPassword</span>); <span class="comment">// {valido: false, error: "Password muy corto"}</span></pre>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            }
        ];
    }

    // GENERADORES DE EXÁMENES (15 preguntas cada uno)
    generarExamenVariables() {
        return [
            {
                pregunta: "¿Qué es una variable en programación?",
                opciones: [
                    "Un valor que nunca cambia",
                    "Un contenedor para almacenar datos",
                    "Un tipo de bucle",
                    "Una función matemática"
                ],
                respuestaCorrecta: 1,
                area: "Conceptos básicos"
            },
            {
                pregunta: "¿Cuál de estos es un tipo de dato string?",
                opciones: [
                    "42",
                    "true",
                    "'Hola Mundo'",
                    "3.14"
                ],
                respuestaCorrecta: 2,
                area: "Tipos de datos"
            },
            {
                pregunta: "¿Qué palabra clave se usa para declarar una variable constante?",
                opciones: [
                    "let",
                    "var",
                    "const",
                    "static"
                ],
                respuestaCorrecta: 2,
                area: "Declaración"
            },
            {
                pregunta: "¿Cuál es el resultado de: console.log(typeof null)?",
                opciones: [
                    "'null'",
                    "'undefined'",
                    "'object'",
                    "'boolean'"
                ],
                respuestaCorrecta: 2,
                area: "Tipos especiales"
            },
            {
                pregunta: "¿Qué operador se usa para la igualdad estricta?",
                opciones: [
                    "==",
                    "===",
                    "=",
                    "!=="
                ],
                respuestaCorrecta: 1,
                area: "Operadores"
            },
            {
                pregunta: "¿Cuál es el ámbito de una variable declarada con let dentro de un bloque {}?",
                opciones: [
                    "Global",
                    "Solo dentro del bloque",
                    "En toda la función",
                    "En todo el archivo"
                ],
                respuestaCorrecta: 1,
                area: "Ámbito"
            },
            {
                pregunta: "¿Qué valor representa la ausencia intencional de valor?",
                opciones: [
                    "undefined",
                    "null",
                    "NaN",
                    "0"
                ],
                respuestaCorrecta: 1,
                area: "Valores especiales"
            },
            {
                pregunta: "¿Cuál es el resultado de: '5' + 2?",
                opciones: [
                    "7",
                    "'52'",
                    "Error",
                    "NaN"
                ],
                respuestaCorrecta: 1,
                area: "Conversión"
            },
            {
                pregunta: "¿Qué palabra clave se considera obsoleta en JavaScript moderno?",
                opciones: [
                    "let",
                    "const",
                    "var",
                    "def"
                ],
                respuestaCorrecta: 2,
                area: "Buenas prácticas"
            },
            {
                pregunta: "¿Cuál es la forma correcta de incrementar una variable x en 1?",
                opciones: [
                    "x =+ 1",
                    "x == 1",
                    "x += 1",
                    "x = 1+"
                ],
                respuestaCorrecta: 2,
                area: "Operadores"
            },
            {
                pregunta: "¿Qué tipo de dato representa verdadero o falso?",
                opciones: [
                    "String",
                    "Number",
                    "Boolean",
                    "Array"
                ],
                respuestaCorrecta: 2,
                area: "Tipos de datos"
            },
            {
                pregunta: "¿Cuál es el resultado de: Boolean('')?",
                opciones: [
                    "true",
                    "false",
                    "undefined",
                    "null"
                ],
                respuestaCorrecta: 1,
                area: "Conversión"
            },
            {
                pregunta: "¿Qué convención de nomenclatura se recomienda para variables?",
                opciones: [
                    "PascalCase",
                    "camelCase",
                    "snake_case",
                    "kebab-case"
                ],
                respuestaCorrecta: 1,
                area: "Buenas prácticas"
            },
            {
                pregunta: "¿Cuál es el propósito de usar const?",
                opciones: [
                    "Hacer la variable más rápida",
                    "Declarar variables que no cambian",
                    "Crear variables globales",
                    "Hacer la variable privada"
                ],
                respuestaCorrecta: 1,
                area: "Declaración"
            },
            {
                pregunta: "¿Qué representa NaN?",
                opciones: [
                    "Not a Number",
                    "Null and None",
                    "New a Number",
                    "Number and Null"
                ],
                respuestaCorrecta: 0,
                area: "Valores especiales"
            }
        ];
    }

    generarExamenCondicionales() {
        return [
            {
                pregunta: "¿Qué estructura se usa para tomar decisiones?",
                opciones: [
                    "Bucles",
                    "Funciones",
                    "Condicionales",
                    "Variables"
                ],
                respuestaCorrecta: 2,
                area: "Conceptos"
            },
            {
                pregunta: "¿Cuál es la sintaxis correcta para if?",
                opciones: [
                    "if (condición) entonces { código }",
                    "if condición { código }",
                    "if (condición) { código }",
                    "if { condición } entonces [ código ]"
                ],
                respuestaCorrecta: 2,
                area: "Sintaxis"
            },
            {
                pregunta: "¿Qué operador lógico significa 'Y'?",
                opciones: [
                    "||",
                    "&&",
                    "!",
                    "??"
                ],
                respuestaCorrecta: 1,
                area: "Operadores"
            },
            {
                pregunta: "¿Cuándo se ejecuta el bloque else?",
                opciones: [
                    "Siempre",
                    "Cuando la condición es verdadera",
                    "Cuando la condición es falsa",
                    "Nunca"
                ],
                respuestaCorrecta: 2,
                area: "If-else"
            },
            {
                pregunta: "¿Qué estructura es mejor para múltiples condiciones?",
                opciones: [
                    "if anidados",
                    "switch",
                    "while",
                    "for"
                ],
                respuestaCorrecta: 1,
                area: "Estructuras"
            },
            {
                pregunta: "¿Cuál es el resultado de: !true?",
                opciones: [
                    "true",
                    "false",
                    "undefined",
                    "Error"
                ],
                respuestaCorrecta: 1,
                area: "Operadores"
            },
            {
                pregunta: "¿Qué hace el operador ternario?",
                opciones: [
                    "Crea tres variables",
                    "Es una forma abreviada de if-else",
                    "Divide un número entre tres",
                    "Compara tres valores"
                ],
                respuestaCorrecta: 1,
                area: "Operador ternario"
            },
            {
                pregunta: "¿Cuál es la sintaxis del operador ternario?",
                opciones: [
                    "condición ? valorSiVerdadero : valorSiFalso",
                    "condición : valorSiVerdadero ? valorSiFalso",
                    "condición ? valorSiFalso : valorSiVerdadero",
                    "valorSiVerdadero ? condición : valorSiFalso"
                ],
                respuestaCorrecta: 0,
                area: "Sintaxis"
            },
            {
                pregunta: "¿Qué significa el operador || (OR)?",
                opciones: [
                    "Ambas condiciones verdaderas",
                    "Al menos una condición verdadera",
                    "Ninguna condición verdadera",
                    "Invierte el valor"
                ],
                respuestaCorrecta: 1,
                area: "Operadores"
            },
            {
                pregunta: "¿Cuándo se usa else if?",
                opciones: [
                    "Para reemplazar switch",
                    "Para múltiples condiciones exclusivas",
                    "Siempre después de if",
                    "Para crear bucles"
                ],
                respuestaCorrecta: 1,
                area: "Estructuras"
            },
            {
                pregunta: "¿Qué valor se considera 'falsy'?",
                opciones: [
                    "1",
                    "'texto'",
                    "[]",
                    "0"
                ],
                respuestaCorrecta: 3,
                area: "Valores"
            },
            {
                pregunta: "¿Diferencia entre == y ===?",
                opciones: [
                    "=== es más rápido",
                    "== compara valor, === compara valor y tipo",
                    "== es más moderno",
                    "No hay diferencia"
                ],
                respuestaCorrecta: 1,
                area: "Operadores"
            },
            {
                pregunta: "¿Qué hace break en switch?",
                opciones: [
                    "Termina el programa",
                    "Sale del bloque switch",
                    "Continúa al siguiente case",
                    "Reinicia el switch"
                ],
                respuestaCorrecta: 1,
                area: "Switch"
            },
            {
                pregunta: "¿Cuál es el resultado de: true && false?",
                opciones: [
                    "true",
                    "false",
                    "undefined",
                    "null"
                ],
                respuestaCorrecta: 1,
                area: "Operadores"
            },
            {
                pregunta: "¿Cuál estructura es más legible para muchas condiciones?",
                opciones: [
                    "Múltiples if anidados",
                    "switch con cases",
                    "Operadores ternarios anidados",
                    "if con muchos else if"
                ],
                respuestaCorrecta: 1,
                area: "Legibilidad"
            }
        ];
    }

    generarExamenBucles() {
        return [
            {
                pregunta: "¿Qué es un bucle?",
                opciones: [
                    "Una estructura que repite código",
                    "Un tipo de variable",
                    "Una función especial",
                    "Un error común"
                ],
                respuestaCorrecta: 0,
                area: "Conceptos"
            },
            {
                pregunta: "¿Sintaxis correcta de for?",
                opciones: [
                    "for (i = 0; i < 5; i++)",
                    "for i = 0 to 5",
                    "for (i < 5; i++)",
                    "for (let i = 0; i < 5)"
                ],
                respuestaCorrecta: 0,
                area: "Sintaxis"
            },
            {
                pregunta: "¿Qué bucle se ejecuta al menos una vez?",
                opciones: [
                    "for",
                    "while",
                    "do-while",
                    "forEach"
                ],
                respuestaCorrecta: 2,
                area: "Tipos"
            },
            {
                pregunta: "¿Qué hace break?",
                opciones: [
                    "Pausa temporalmente",
                    "Termina el bucle",
                    "Salta a siguiente iteración",
                    "Reinicia el bucle"
                ],
                respuestaCorrecta: 1,
                area: "Control"
            },
            {
                pregunta: "¿Qué hace continue?",
                opciones: [
                    "Termina el bucle",
                    "Salta a siguiente iteración",
                    "Reinicia el bucle",
                    "Pausa el bucle"
                ],
                respuestaCorrecta: 1,
                area: "Control"
            },
            {
                pregunta: "¿Cuál bucle es mejor cuando no sabes las iteraciones?",
                opciones: [
                    "for",
                    "while",
                    "do-while",
                    "for...of"
                ],
                respuestaCorrecta: 1,
                area: "Selección"
            },
            {
                pregunta: "¿Qué imprime: for (let i = 0; i < 3; i++) { console.log(i); }?",
                opciones: [
                    "0, 1, 2",
                    "1, 2, 3",
                    "0, 1, 2, 3",
                    "1, 2"
                ],
                respuestaCorrecta: 0,
                area: "Ejecución"
            },
            {
                pregunta: "¿Riesgo de bucles infinitos?",
                opciones: [
                    "Consumen memoria",
                    "Pueden bloquear el programa",
                    "Son difíciles de escribir",
                    "No tienen riesgos"
                ],
                respuestaCorrecta: 1,
                area: "Infinitos"
            },
            {
                pregunta: "¿Qué bucle para arrays?",
                opciones: [
                    "for...in",
                    "for...of",
                    "while",
                    "do-while"
                ],
                respuestaCorrecta: 1,
                area: "Arrays"
            },
            {
                pregunta: "¿Diferencia entre for...in and for...of?",
                opciones: [
                    "for...in recorre valores, for...of índices",
                    "for...in recorre índices, for...of valores",
                    "No hay diferencia",
                    "for...in es más rápido"
                ],
                respuestaCorrecta: 1,
                area: "Comparación"
            },
            {
                pregunta: "¿Qué imprime: let i = 5; while (i > 0) { console.log(i); i--; }?",
                opciones: [
                    "5, 4, 3, 2, 1",
                    "5, 4, 3, 2, 1, 0",
                    "4, 3, 2, 1, 0",
                    "5, 4, 3, 2"
                ],
                respuestaCorrecta: 0,
                area: "While"
            },
            {
                pregunta: "¿Cuándo verifica condición en do-while?",
                opciones: [
                    "Al inicio",
                    "Al final",
                    "Solo al inicio",
                    "Solo al final"
                ],
                respuestaCorrecta: 1,
                area: "Do-while"
            },
            {
                pregunta: "¿Qué método ejecuta función para cada elemento?",
                opciones: [
                    "map()",
                    "filter()",
                    "forEach()",
                    "find()"
                ],
                respuestaCorrecta: 2,
                area: "Métodos"
            },
            {
                pregunta: "¿Ventaja de forEach sobre for?",
                opciones: [
                    "Es más rápido",
                    "Es más legible",
                    "Permite break y continue",
                    "No tiene ventajas"
                ],
                respuestaCorrecta: 1,
                area: "Comparación"
            },
            {
                pregunta: "¿Qué imprime: for (let i = 0; i < 5; i++) { if (i === 2) continue; console.log(i); }?",
                opciones: [
                    "0, 1, 3, 4",
                    "0, 1, 2, 3, 4",
                    "0, 1, 2",
                    "3, 4"
                ],
                respuestaCorrecta: 0,
                area: "Continue"
            }
        ];
    }

    generarExamenFunciones() {
        return [
            {
                pregunta: "¿Qué es una función?",
                opciones: [
                    "Un valor que cambia",
                    "Un bloque de código reutilizable",
                    "Un tipo de bucle",
                    "Una condición"
                ],
                respuestaCorrecta: 1,
                area: "Conceptos"
            },
            {
                pregunta: "¿Palabra clave para definir función?",
                opciones: [
                    "function",
                    "def",
                    "func",
                    "method"
                ],
                respuestaCorrecta: 0,
                area: "Definición"
            },
            {
                pregunta: "¿Qué son los parámetros?",
                opciones: [
                    "Valores que devuelve",
                    "Variables locales",
                    "Valores que recibe",
                    "Tipos de datos"
                ],
                respuestaCorrecta: 2,
                area: "Parámetros"
            },
            {
                pregunta: "¿Qué hace return?",
                opciones: [
                    "Termina y devuelve valor",
                    "Imprime en consola",
                    "Declara variable",
                    "Ejecuta bucle"
                ],
                respuestaCorrecta: 0,
                area: "Return"
            },
            {
                pregunta: "¿Qué es función flecha?",
                opciones: [
                    "Función más rápida",
                    "Sintaxis más corta",
                    "Solo para arrays",
                    "Tipo de bucle"
                ],
                respuestaCorrecta: 1,
                area: "Funciones flecha"
            },
            {
                pregunta: "¿Diferencia parámetros vs argumentos?",
                opciones: [
                    "Parámetros son variables en definición, argumentos valores pasados",
                    "Argumentos son variables en definición, parámetros valores pasados",
                    "No hay diferencia",
                    "Parámetros para funciones, argumentos para métodos"
                ],
                respuestaCorrecta: 0,
                area: "Parámetros"
            },
            {
                pregunta: "¿Qué es el ámbito de función?",
                opciones: [
                    "Tipo de valor devuelto",
                    "Dónde variables son accesibles",
                    "Cantidad de parámetros",
                    "Velocidad"
                ],
                respuestaCorrecta: 1,
                area: "Ámbito"
            },
            {
                pregunta: "¿Qué es callback?",
                opciones: [
                    "Función pasada como argumento",
                    "Función que siempre devuelve true",
                    "Función automática",
                    "Función sin parámetros"
                ],
                respuestaCorrecta: 0,
                area: "Callbacks"
            },
            {
                pregunta: "¿Qué son funciones puras?",
                opciones: [
                    "Sin parámetros",
                    "Mismo resultado para mismos argumentos",
                    "Sin variables",
                    "Ejecución rápida"
                ],
                respuestaCorrecta: 1,
                area: "Funciones puras"
            },
            {
                pregunta: "¿Qué es recursión?",
                opciones: [
                    "Función que llama otras",
                    "Función que se llama a sí misma",
                    "Función que repite bucle",
                    "Función que devuelve función"
                ],
                respuestaCorrecta: 1,
                area: "Recursión"
            },
            {
                pregunta: "¿Ventaja de funciones?",
                opciones: [
                    "Código más rápido",
                    "Reutilizar y organizar código",
                    "Siempre mejor rendimiento",
                    "Elimina errores"
                ],
                respuestaCorrecta: 1,
                area: "Ventajas"
            },
            {
                pregunta: "¿Qué es función anónima?",
                opciones: [
                    "Sin nombre",
                    "Sin valor de retorno",
                    "Muchos parámetros",
                    "No se puede llamar"
                ],
                respuestaCorrecta: 0,
                area: "Anónimas"
            },
            {
                pregunta: "¿Qué son parámetros por defecto?",
                opciones: [
                    "Siempre cero",
                    "Valores predefinidos",
                    "No se pueden cambiar",
                    "Opcionales"
                ],
                respuestaCorrecta: 1,
                area: "Parámetros"
            },
            {
                pregunta: "¿Qué es hoisting?",
                opciones: [
                    "Llamar funciones antes de definirlas",
                    "Optimizar funciones",
                    "Valor alto",
                    "Error común"
                ],
                respuestaCorrecta: 0,
                area: "Hoisting"
            },
            {
                pregunta: "¿Sintaxis función flecha?",
                opciones: [
                    "function() => {}",
                    "() => {}",
                    "=> function() {}",
                    "function => ()"
                ],
                respuestaCorrecta: 1,
                area: "Sintaxis"
            }
        ];
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.cursosManager = new CursosManager();
});