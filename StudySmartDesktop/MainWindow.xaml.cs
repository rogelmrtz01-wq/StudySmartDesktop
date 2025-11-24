using System;
using Microsoft.Web.WebView2.Core;
using Newtonsoft.Json;
using System.IO;
using System.Text;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;
using System.Threading.Tasks;





namespace StudySmartDesktop
{
    public partial class MainWindow : Window
    {
        // Ruta donde se guardarán los archivos de datos del usuario
        private readonly string dataPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments),"StudySmartData");
        private object webView;

        public MainWindow()
        {
            InitializeComponent();

            // Crear la carpeta de datos si no existe
            Directory.CreateDirectory(dataPath);
            // Nos suscribimos al evento que se dispara cuando WebView2 está listo para usarse
            webView.CoreWebView2InitializationCompleted +=WebView_CoreWebView2InitializationCompleted;
        }
        private async void WebView_CoreWebView2InitializationCompleted(object sender,
       CoreWebView2InitializationCompletedEventArgs e)
        {
            if (e.IsSuccess)
            {
                // 1. Cargar los datos desde los archivos y enviarlos a JavaScript ANTES de mostrar la web
                await CargarYEnviarDatosAJavaScript();
                // 2. Suscribirse a los mensajes de JavaScript para guardar datos
                webView.CoreWebView2.WebMessageReceived += OnWebMessageReceived;
                // 3. Ahora sí, cargar la página web
                string appPath = System.AppDomain.CurrentDomain.BaseDirectory;
                string htmlPath = Path.Combine(appPath, "web", "index.html");
                webView.CoreWebView2.Navigate(htmlPath);
            }
        }
        /// <summary>
        /// Lee los archivos JSON de datos y los inyecta en el JavaScript de la web.
        /// </summary>
        private async Task CargarYEnviarDatosAJavaScript()
        {
            string usuariosPath = Path.Combine(dataPath, "usuarios.json");
            string notificacionesPath = Path.Combine(dataPath, "notificaciones.json");
            string datosUsuarios = "{}";
            string datosNotificaciones = "{}";
            if (File.Exists(usuariosPath))
            {
                datosUsuarios = await File.ReadAllTextAsync(usuariosPath);
            }
            if (File.Exists(notificacionesPath))
            {
                datosNotificaciones = await File.ReadAllTextAsync(notificacionesPath);
            }
            // CORRECCIÓN CLAVE: Usamos HttpUtility.JavaScriptStringEncode para escapar las comillas correctamente.
            // Esto evita que el JSON se rompa al pasarlo como una cadena a JavaScript.
            string usuariosEscapados = System.Web.HttpUtility.JavaScriptStringEncode(datosUsuarios);
            string notificacionesEscapadas =
            System.Web.HttpUtility.JavaScriptStringEncode(datosNotificaciones);
            // Llamamos a la función global en JavaScript para que cargue los datos.
            string script = $"cargarDatosDesdeArchivos('{usuariosEscapados}','{notificacionesEscapadas}')";
        await webView.CoreWebView2.ExecuteScriptAsync(script);
        }
        /// <summary>
        /// Se ejecuta cada vez que JavaScript envía un mensaje a través de postMessage.
        /// </summary>
        private async void OnWebMessageReceived(object sender,
       CoreWebView2WebMessageReceivedEventArgs args)
        {
            string message = args.TryGetWebMessageAsString();
            try
            {
                dynamic mensajeObj = JsonConvert.DeserializeObject(message);
                if (mensajeObj.tipo == "guardarUsuarios")
                {
                    string usuariosPath = Path.Combine(dataPath, "usuarios.json");
                    await File.WriteAllTextAsync(usuariosPath,
                   JsonConvert.SerializeObject(mensajeObj.data, Formatting.Indented));
                    Console.WriteLine("Datos de usuarios guardados.");
                }
                else if (mensajeObj.tipo == "guardarNotificaciones")
                {
                    string notificacionesPath = Path.Combine(dataPath, "notificaciones.json");
                    await File.WriteAllTextAsync(notificacionesPath,
                   JsonConvert.SerializeObject(mensajeObj.data, Formatting.Indented));
                    Console.WriteLine("Datos de notificaciones guardados.");
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al procesar mensaje de JavaScript: {ex.Message}", "Error",
               MessageBoxButton.OK, MessageBoxImage.Error);
            }
        }
    }
}