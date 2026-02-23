// Importamos los paquetes
const chalk = require('chalk');
const dayjs = require('dayjs');

// Obtenemos la fecha actual
const fechaActual = dayjs().format('DD/MM/YYYY HH:mm:ss');

// Mostramos mensajes en consola
console.log(chalk.green('¡Bienvenida a tu aplicación Node.js! 🚀'));
console.log(chalk.yellow(`La fecha y hora actual es: ${fechaActual}`));