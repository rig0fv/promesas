/**
 * ACTIVIDAD: Manejo de Promesas en JavaScript
 *
 * Objetivo docente:
 * - Aprender a crear Promises
 * - Resolver (resolve) o rechazar (reject)
 * - Entender el orden de logs en consola
 * - Ver qué pasa cuando hay un "proceso pesado" que bloquea el hilo principal
 *
 * Referencia del PDF:
 * 1) Promesa con setTimeout simulando petición a BD y devolviendo Persona.  [oai_citation:6‡Manejo de Promesas en JavaScript.pdf](sediment://file_00000000072071f5b3bd4eec6e262b5f)
 * 2) Promesa que depende de segundos actuales y par/impar.  [oai_citation:7‡Manejo de Promesas en JavaScript.pdf](sediment://file_00000000072071f5b3bd4eec6e262b5f)
 * 3) Promesa con proceso pesado y explicar delay en consola.  [oai_citation:8‡Manejo de Promesas en JavaScript.pdf](sediment://file_00000000072071f5b3bd4eec6e262b5f)
 */

/* ========= helpers UI ========= */
const out = document.querySelector("#out");

function print(msg) {
  out.textContent += (out.textContent.endsWith("\n") || out.textContent === "" ? "" : "\n") + msg;
  console.log(msg);
}

document.querySelector("#btnLimpiar").addEventListener("click", () => {
  out.textContent = "";
  console.clear();
});

/* =========================================================
   (1) PROMESA CON setTimeout - "simula BD"
   ========================================================= */

/** Clase Persona (el PDF menciona objeto Persona con todos sus datos) */
class Persona {
  constructor(nombre, apellido, edad, lugar) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
    this.lugar = lugar;
  }
}

/**
 * Crea una promesa que simula una consulta a BD.
 * setTimeout representa el “tiempo de respuesta”.
 */
function promesaBDPersona() {
  console.log("Creando promesa");       // como en el ejemplo visual del PDF
  const p = new Promise((resolve, reject) => {
    // Simulamos demora de BD
    setTimeout(() => {
      // Si quisieras simular error, podrías usar reject(...)
      const persona = new Persona("Mario", "Ross", 55, "Mushroom Kingdom");
      resolve(persona);
    }, 3000);
  });

  return p;
}

async function ejecutarPromesaBD() {
  console.log("Registrando promesa");
  console.log("Esperando respuesta");

  try {
    const persona = await promesaBDPersona();
    console.log("Respuesta:", persona);
    print(`✅ Respuesta BD: ${JSON.stringify(persona, null, 2)}`);
  } catch (err) {
    console.error("Error:", err);
    print(`❌ Error BD: ${err}`);
  }
}

/* =========================================================
   (2) PROMESA DEPENDIENDO DE LOS SEGUNDOS
   ========================================================= */

/**
 * Reglas del PDF:  [oai_citation:9‡Manejo de Promesas en JavaScript.pdf](sediment://file_00000000072071f5b3bd4eec6e262b5f)
 * - Si segundos > 30:
 *    - si es PAR => resolve con hora actual
 *    - si es IMPAR => reject con error
 * - Si segundos <= 30:
 *    - si es IMPAR => resolve con hora actual
 *    - si es PAR => reject con error
 */
function promesaSegundos() {
  return new Promise((resolve, reject) => {
    const fecha = new Date();
    const segundos = fecha.getSeconds();
    const hora = fecha.toLocaleTimeString();

    const esPar = segundos % 2 === 0;
    const mayor30 = segundos > 30;

    // Armamos un mensaje de depuración (para el estudiante)
    console.log(`Segundos actuales: ${segundos} (${esPar ? "PAR" : "IMPAR"}), condición: ${mayor30 ? ">30" : "<=30"}`);

    if (mayor30) {
      if (esPar) resolve(hora);
      else reject(new Error(`Rechazado: segundos > 30 e IMPAR (${segundos})`));
    } else {
      if (!esPar) resolve(hora);
      else reject(new Error(`Rechazado: segundos <= 30 y PAR (${segundos})`));
    }
  });
}

function ejecutarPromesaSegundos() {
  print("== Probando promesaSegundos() ==");
  promesaSegundos()
    .then((hora) => {
      console.log("✅ Resuelta con hora:", hora);
      print(`✅ Resuelta: hora actual = ${hora}`);
    })
    .catch((err) => {
      console.error("❌ Rechazada:", err.message);
      print(`❌ Rechazada: ${err.message}`);
    });
}

/* =========================================================
   (3) PROMESA CON PROCESO PESADO
   ========================================================= */

/**
 * IMPORTANTE (explicación del delay):
 * JS en el navegador corre principalmente en 1 hilo (main thread).
 * Si ejecutas un bucle gigante, bloqueas ese hilo:
 * - el navegador se “congela”
 * - los logs y repintados del DOM se retrasan
 * - incluso setTimeout “se atrasa” porque no puede ejecutarse mientras el hilo está ocupado
 *
 * Esto es EXACTAMENTE lo que el PDF pide observar y comentar.  [oai_citation:10‡Manejo de Promesas en JavaScript.pdf](sediment://file_00000000072071f5b3bd4eec6e262b5f)
 */
function promesaProcesoPesado() {
  return new Promise((resolve) => {
    console.log("Creando promesa (proceso pesado)");
    console.log("Antes del proceso pesado...");

    // Este setTimeout NO ayuda a que el bucle sea no-bloqueante;
    // sólo posterga el inicio del bucle un instante.
    setTimeout(() => {
      console.log("Durante el proceso pesado (inicio)");

      // Ajusta ITERACIONES si se congela demasiado.
      const ITERACIONES = 60_000_000;

      // “Trabajo” inútil pero pesado: sumas y operaciones
      let acumulador = 0;
      for (let i = 0; i < ITERACIONES; i++) {
        acumulador += (i % 10);
      }

      console.log("Durante el proceso pesado (fin)");
      console.log("Después del proceso pesado...");

      resolve(acumulador);
    }, 0);
  });
}

async function ejecutarProcesoPesado() {
  print("== Ejecutando proceso pesado ==");
  print("Mira la consola: notarás que el navegador se enlentece unos segundos.");

  const inicio = performance.now();

  const resultado = await promesaProcesoPesado();

  const fin = performance.now();
  const ms = Math.round(fin - inicio);

  console.log(`✅ Resultado pesado: ${resultado} (tardó ~${ms} ms)`);
  print(`✅ Proceso pesado terminado. Resultado=${resultado}. Duración aprox=${ms} ms`);
}

/* ========= botones ========= */
document.querySelector("#btnBD").addEventListener("click", ejecutarPromesaBD);
document.querySelector("#btnSegundos").addEventListener("click", ejecutarPromesaSegundos);
document.querySelector("#btnPesado").addEventListener("click", ejecutarProcesoPesado);