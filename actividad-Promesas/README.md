# Actividad - Manejo de Promesas en JavaScript

Proyecto web (HTML + CSS + JS) para practicar Promises:
- resolve / reject
- then / catch
- async / await
- asincronía con setTimeout
- efecto de procesos pesados en el hilo principal

## ✅ Ejercicios

### 1) Promesa con setTimeout (simula BD)
- Simula una petición a BD con setTimeout.
- resolve retorna un objeto Persona con datos.
- En consola deben verse mensajes tipo:
  - "Creando promesa"
  - "Registrando promesa"
  - "Esperando respuesta"
  - "Respuesta: { ... }"

### 2) Promesa según segundos actuales
- Obtiene segundos del sistema.
- Si segundos > 30:
  - PAR => resolve(hora actual)
  - IMPAR => reject(error)
- Si segundos <= 30:
  - IMPAR => resolve(hora actual)
  - PAR => reject(error)

### 3) Promesa con proceso pesado
- Ejecuta un bucle grande para enlentecer el navegador.
- Registrar mensajes antes/durante/después.
- Comentar por qué ocurre el delay (bloqueo del main thread).

## ▶️ Cómo ejecutar
1. Abrir `index.html` en el navegador
2. Abrir consola (F12 → Console)
3. Presionar los botones y observar los mensajes

## 🧠 Tip de aprendizaje
- Promise = “promesa de un resultado futuro”
- resolve = “todo salió bien”
- reject = “hubo un problema”
- Un bucle gigante bloquea el hilo principal => el navegador se congela