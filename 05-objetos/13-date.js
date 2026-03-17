// ============================================
// 🗓️ TRABAJANDO CON FECHAS EN JAVASCRIPT
// ============================================

console.log("--- FORMA 1: Fecha actual ---");
const ahora = new Date();
console.log(ahora); 
// Resultado: La fecha y hora AHORA MISMO

console.log("\n--- FORMA 2: Fecha con STRING ---");
// Puedes escribir la fecha como texto
const fecha = new Date("December 11 1986 14:15");
console.log(fecha);
// Resultado: 11 de Diciembre de 1986 a las 14:15

console.log("\n--- FORMA 3: Fecha con NÚMEROS (Año, Mes, Día, Hora, Minuto) ---");
// ⚠️ IMPORTANTE: Los meses empiezan en 0 (0=Enero, 11=Diciembre)
const fecha2 = new Date(1986, 11, 25, 14, 15);
console.log("Fecha 2:", fecha2);
// Resultado: 25 de Diciembre de 1986 a las 14:15

console.log("\n--- FORMA 4: Sumando horas ---");
const fecha3 = new Date(1986, 11, 25, 14 + 17, 15);
console.log("Fecha 3:", fecha3);
// Resultado: 25 de Diciembre de 1986 a las 31:15 (se convierte a 7:15 del día siguiente)

console.log("\n--- MÉTODOS ÚTILES PARA EXTRAER INFORMACIÓN ---");
console.log("Año:", ahora.getFullYear());           // 2026
console.log("Mes:", ahora.getMonth());              // 0-11 (0=Enero)
console.log("Día:", ahora.getDate());               // 1-31
console.log("Hora:", ahora.getHours());             // 0-23
console.log("Minuto:", ahora.getMinutes());         // 0-59
console.log("Segundo:", ahora.getSeconds());        // 0-59
console.log("Día de la semana:", ahora.getDay());   // 0=Domingo, 1=Lunes, etc
console.log("Milisegundos (timestamp):", ahora.getTime()); // Milisegundos desde 1970

console.log("\n--- MÉTODOS PARA ESTABLECER/CAMBIAR VALORES ---");
const fechaMutable = new Date();
fechaMutable.setFullYear(2030);
console.log("Después de cambiar año:", fechaMutable);
fechaMutable.setMonth(0);  // Cambia a Enero
console.log("Después de cambiar mes a Enero:", fechaMutable);
fechaMutable.setDate(1);   // Cambia a día 1
console.log("Después de cambiar día a 1:", fechaMutable);

console.log("\n--- DIFERENCIA ENTRE DOS FECHAS ---");
const fechaInicio = new Date(2026, 0, 1);  // 1 Enero 2026
const fechaFin = new Date(2026, 0, 15);    // 15 Enero 2026
const diferencia = fechaFin - fechaInicio; // Milisegundos
const diasDiferencia = diferencia / (1000 * 60 * 60 * 24); // Convertir a días
console.log("Diferencia en milisegundos:", diferencia);
console.log("Diferencia en días:", diasDiferencia);

console.log("\n--- CONVERTIR FECHA A STRING LEGIBLE ---");
console.log("toString():", ahora.toString());          // Formato completo
console.log("toDateString():", ahora.toDateString()); // Solo la fecha
console.log("toTimeString():", ahora.toTimeString()); // Solo la hora
console.log("toLocaleString():", ahora.toLocaleString()); // Formato local (ES)
console.log("toLocaleDateString():", ahora.toLocaleDateString()); // Fecha en español

console.log("\n--- CASOS DE USO COMUNES ---");
// Validar si una fecha es válida
const fechaInvalida = new Date("fecha loca");
console.log("¿Fecha válida?:", !isNaN(fechaInvalida.getTime()));

// Obtener solo la fecha (sin hora)
const soloFecha = new Date();
soloFecha.setHours(0, 0, 0, 0);
console.log("Fecha sin hora:", soloFecha);

// Comparar fechas
const fecha1 = new Date(2026, 0, 1);
const fecha2Comparacion = new Date(2026, 0, 15);
console.log("¿fecha1 es antes que fecha2?:", fecha1 < fecha2Comparacion);
console.log("¿fecha1 es igual a fecha2?:", fecha1.getTime() === fecha2Comparacion.getTime());