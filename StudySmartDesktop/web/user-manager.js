// Sistema de Gestión de Usuarios - VERSIÓN PARA ESCRITORIO
class UserManager {
    constructor() {
        this.currentUser = null;
        // NOTA: 'users' y 'notifications' ahora se cargan desde archivos, no desde localStorage.
        // Se inicializan como vacíos y se llenarán con la función global 'cargarDatosDesdeArchivos'.
        this.users = {};
        this.notifications = {};
        this.init();
    }

    init() {
        // Ya no cargamos desde localStorage.
        // La inicialización de datos ahora ocurre de forma asíncrona cuando C# llama a 'cargarDatosDesdeArchivos'.
        // Por ahora, solo configuramos los listeners de la UI.
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Switch entre login y registro
        document.getElementById('showRegister').addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterForm();
        });
        document.getElementById('showLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });
        // Formularios
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });
        // Menú de usuario
        const userMenuButton = document.getElementById('userMenuButton');
        if (userMenuButton) {
            userMenuButton.addEventListener('click', () => {
                this.toggleUserMenu();
            });
        }
        // Items del menú
        document.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const action = e.currentTarget.getAttribute('data-action');
                this.handleUserAction(action);
            });
        });
        // Cerrar menú al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-menu-container')) {
                this.hideUserMenu();
            }
        });
        // Cerrar modal de notificaciones
        const closeNotificationsModal = document.getElementById('closeNotificationsModal');
        if (closeNotificationsModal) {
            closeNotificationsModal.addEventListener('click', () => {
                this.hideNotificationsModal();
            });
        }
        // Botón borrar todas las notificaciones
        const clearAllNotifications = document.getElementById('clearAllNotifications');
        if (clearAllNotifications) {
            clearAllNotifications.addEventListener('click', (e) => {
                e.stopPropagation();
                this.clearAllNotifications();
            });
        }
        // Cerrar modal al hacer click fuera
        const notificationsModal = document.getElementById('notificationsModal');
        if (notificationsModal) {
            notificationsModal.addEventListener('click', (e) => {
                if (e.target.id === 'notificationsModal') {
                    this.hideNotificationsModal();
                }
            });
        }
    }

    showRegisterForm() {
        document.getElementById('loginForm').classList.remove('active');
        document.getElementById('registerForm').classList.add('active');
    }

    showLoginForm() {
        document.getElementById('registerForm').classList.remove('active');
        document.getElementById('loginForm').classList.add('active');
    }

    checkRememberedUser() {
        // Esta función ahora es llamada por 'cargarDatosDesdeArchivos' después de cargar los datos.
        const remembered = localStorage.getItem('rememberedUser'); // Mantenemos este en localStorage por si la app lo soporta.
        if (remembered && this.users[remembered]) {
            document.getElementById('loginUsername').value = remembered;
            document.getElementById('rememberMe').checked = true;
        }
    }

    handleLogin() {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        if (!username || !password) {
            this.showFeedback('Por favor, completa todos los campos', 'error');
            return;
        }

        const user = this.users[username.toLowerCase()];
        if (!user) {
            this.showFeedback('Usuario no encontrado', 'error');
            return;
        }

        if (user.password !== password) {
            this.showFeedback('Contraseña incorrecta', 'error');
            return;
        }

        // Login exitoso
        this.currentUser = username.toLowerCase();
        if (rememberMe) {
            localStorage.setItem('rememberedUser', this.currentUser);
        } else {
            localStorage.removeItem('rememberedUser');
        }
        this.showFeedback(`¡Bienvenido de nuevo, ${user.name}!`, 'success');
        setTimeout(() => {
            this.enterApp(user);
        }, 1000);
    }

    handleRegister() {
        const username = document.getElementById('registerUsername').value.trim().toLowerCase();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;

        if (!username || !email || !password) {
            this.showFeedback('Por favor, completa todos los campos', 'error');
            return;
        }
        if (!this.isValidEmail(email)) {
            this.showFeedback('Por favor ingresa un email válido', 'error');
            return;
        }
        if (username.length < 3) {
            this.showFeedback('El usuario debe tener al menos 3 caracteres', 'error');
            return;
        }
        if (password.length < 6) {
            this.showFeedback('La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }
        if (!acceptTerms) {
            this.showFeedback('Debes aceptar los términos y condiciones', 'error');
            return;
        }
        if (this.users[username]) {
            this.showFeedback('Este usuario ya existe', 'error');
            return;
        }

        // Crear nuevo usuario
        this.users[username] = {
            name: username,
            email: email,
            password: password,
            progress: {
                cursos: {},
                tiempoEstudiado: 0,
                fechaRegistro: new Date().toISOString()
            }
        };

        // Guardar en archivo a través de C#
        this.saveUserData();

        this.showFeedback('¡Cuenta creada exitosamente!', 'success');
        this.currentUser = username;
        setTimeout(() => {
            this.enterApp(this.users[username]);
        }, 1000);
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    enterApp(user) {
        const loginScreen = document.getElementById('loginScreen');
        if (loginScreen) {
            loginScreen.classList.remove('active');
            loginScreen.classList.add('hidden');
        }
        const appContainer = document.getElementById('appContainer');
        if (appContainer) {
            appContainer.style.display = 'flex';
        }
        this.updateUserInterface(user);
        this.initializeUserProgress();
        this.initializeNotifications();
        setTimeout(() => {
            if (window.cursosManager) {
                window.cursosManager.cargarCursos();
            }
            this.actualizarEstadisticas();
            this.addNotification(
                '¡Bienvenido a StudySmart! 🎉',
                'Comienza tu viaje de aprendizaje explorando nuestros cursos de programación.',
                'success'
            );
        }, 500);
    }

    updateUserInterface(user) {
        const welcomeElement = document.getElementById('welcomeUserName');
        if (welcomeElement) {
            welcomeElement.textContent = user.name;
        }
        const displayNameElement = document.getElementById('userDisplayName');
        const emailElement = document.getElementById('userEmail');
        const initialElement = document.getElementById('userInitial');
        if (displayNameElement) displayNameElement.textContent = user.name;
        if (emailElement) emailElement.textContent = user.email;
        if (initialElement) initialElement.textContent = user.name.charAt(0).toUpperCase();
    }

    initializeUserProgress() {
        const user = this.users[this.currentUser];
        if (!user) return;
        if (!user.progress.cursos) {
            user.progress.cursos = {};
        }
        if (window.cursosManager && window.cursosManager.cursos) {
            window.cursosManager.cursos.forEach(curso => {
                if (!user.progress.cursos[curso.id]) {
                    user.progress.cursos[curso.id] = {
                        progreso: 0,
                        leccionesCompletadas: 0,
                        tiempoEstudiado: 0,
                        ultimaAccion: null,
                        examenAprobado: false
                    };
                } else {
                    const progreso = user.progress.cursos[curso.id];
                    if (progreso.progreso >= 100 && !progreso.examenAprobado) {
                        progreso.progreso = 99;
                    }
                }
            });
        }
        this.saveUserData();
    }

    initializeNotifications() {
        const user = this.users[this.currentUser];
        if (!user) return;
        if (!this.notifications[this.currentUser]) {
            this.notifications[this.currentUser] = [];
        }
        this.saveNotifications();
        this.updateNotificationBadge();
    }

    addNotification(title, message, type = 'info') {
        if (!this.currentUser) return;
        if (!this.notifications[this.currentUser]) {
            this.notifications[this.currentUser] = [];
        }
        const notification = {
            id: Date.now(),
            title,
            message,
            type,
            timestamp: new Date().toISOString(),
            read: false
        };
        this.notifications[this.currentUser].unshift(notification);
        this.saveNotifications();
        this.updateNotificationBadge();
        this.showNotificationToast(notification);
    }

    showNotificationToast(notification) {
        if (!document.body) {
            console.warn('DOM no está listo para mostrar notificación');
            return;
        }
        const toast = document.createElement('div');
        toast.className = `notification-toast ${notification.type}`;
        toast.innerHTML = `
            <div class="toast-header">
                <strong>${notification.title}</strong>
                <button class="toast-close">&times;</button>
            </div>
            <div class="toast-body">${notification.message}</div>
        `;
        toast.style.cssText = `
            position: fixed; top: 20px; right: 20px; background: white !important;
            border-left: 4px solid ${this.getNotificationColor(notification.type)};
            border-radius: 8px; padding: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000; max-width: 300px; animation: slideInRight 0.3s ease;
        `;
        document.body.appendChild(toast);
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 300);
        });
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (toast.parentNode) toast.parentNode.removeChild(toast);
                }, 300);
            }
        }, 5000);
    }

    getNotificationColor(type) {
        const colors = { info: '#3b82f6', success: '#10b981', warning: '#f59e0b', error: '#ef4444' };
        return colors[type] || colors.info;
    }

    // --- FUNCIONES DE GUARDADO (MODIFICADAS PARA ESCRITORIO) ---

    async saveUserData() {
        const datosParaGuardar = { tipo: 'guardarUsuarios', data: this.users };
        if (window.chrome && window.chrome.webview) {
            window.chrome.webview.postMessage(JSON.stringify(datosParaGuardar));
        } else {
            console.warn("WebView2 no está disponible. Los datos no se guardarán en el escritorio.");
        }
    }

    async saveNotifications() {
        const datosParaGuardar = { tipo: 'guardarNotificaciones', data: this.notifications };
        if (window.chrome && window.chrome.webview) {
            window.chrome.webview.postMessage(JSON.stringify(datosParaGuardar));
        } else {
            console.warn("WebView2 no está disponible. Las notificaciones no se guardarán en el escritorio.");
        }
    }

    // --- RESTO DE LAS FUNCIONES (SIN CAMBIOS) ---

    markNotificationAsRead(notificationId) { /* ... sin cambios ... */ }
    deleteNotification(notificationId) { /* ... sin cambios ... */ }
    clearAllNotifications() { /* ... sin cambios ... */ }
    markAllNotificationsAsRead() { /* ... sin cambios ... */ }
    getUnreadNotificationsCount() { /* ... sin cambios ... */ }
    updateNotificationBadge() { /* ... sin cambios ... */ }
    showNotificationsModal() { /* ... sin cambios ... */ }
    hideNotificationsModal() { /* ... sin cambios ... */ }
    formatTime(timestamp) { /* ... sin cambios ... */ }
    getTypeLabel(type) { /* ... sin cambios ... */ }
    toggleUserMenu() { /* ... sin cambios ... */ }
    hideUserMenu() { /* ... sin cambios ... */ }
    handleUserAction(action) { /* ... sin cambios ... */ }
    logout() { /* ... sin cambios ... */ }
    deleteAccount() { /* ... sin cambios ... */ }
    incrementarCursosIniciados() { /* ... sin cambios ... */ }
    updateCourseProgress(courseId, progress, lessonsCompleted, examPassed = false) { /* ... sin cambios ... */ }
    actualizarEstadisticas() { /* ... sin cambios ... */ }
    actualizarElemento(id, valor) { /* ... sin cambios ... */ }
    calcularProgresoTotal() { /* ... sin cambios ... */ }
    formatearTiempo(minutos) { /* ... sin cambios ... */ }
    contarConceptosDominados() { /* ... sin cambios ... */ }
    showFeedback(mensaje, tipo) { /* ... sin cambios ... */ }
}

// --- FUNCIÓN GLOBAL PARA CARGAR DATOS ---
// Esta función será llamada desde C# para inicializar los datos de la aplicación.
function cargarDatosDesdeArchivos(datosUsuarios, datosNotificaciones) {
    console.log("Cargando datos desde archivos de escritorio...");
    
    // Asignamos los datos cargados a las variables de la instancia de UserManager.
    if (window.userManager) {
        window.userManager.users = datosUsuarios ? JSON.parse(datosUsuarios) : {};
        window.userManager.notifications = datosNotificaciones ? JSON.parse(datosNotificaciones) : {};
        
        // Una vez cargados, podemos realizar la inicialización que dependía de estos datos.
        window.userManager.checkRememberedUser();
        console.log("Datos cargados exitosamente.");
    } else {
        console.error("Error: UserManager no está inicializado.");
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.userManager = new UserManager();
});