// Fecha de inicio: 18 de noviembre de 2025
// ¡Asegúrate de cambiar el año si es necesario!
const startDate = new Date("November 18, 2025 00:00:00").getTime();

// Función para actualizar el contador
function updateCountdown() {
    const now = new Date().getTime();
    const distance = now - startDate;

    // Si la fecha es futura (antes del 18 de Nov), muestra un mensaje
    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "Esperando el 18 de Nov...";
        return;
    }

    // Cálculos de tiempo en milisegundos
    const seconds = Math.floor(distance / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    // Días, horas, minutos y segundos a mostrar
    const displayDays = days;
    const displayHours = hours % 24;
    const displayMinutes = minutes % 60;
    const displaySeconds = seconds % 60;

    // Mostrar los resultados en los elementos HTML
    document.getElementById("days").innerHTML = displayDays;
    document.getElementById("hours").innerHTML = displayHours;
    document.getElementById("minutes").innerHTML = displayMinutes;
    document.getElementById("seconds").innerHTML = displaySeconds;
}

// Llama a la función al cargar y luego cada segundo (1000ms)
updateCountdown();
setInterval(updateCountdown, 1000);