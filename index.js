// ---------- DATOS BÁSICOS DEL CATÁLOGO ----------
const catalogo = [
    { categoria: "clasicas", nombre: "vainilla", precios: { 4: 8, 10: 20, 20: 40 } },
    { categoria: "clasicas", nombre: "chocolate", precios: { 4: 8, 10: 20, 20: 40 } },
    { categoria: "clasicas", nombre: "oreo", precios: { 4: 10, 10: 25, 20: 50 } },
    { categoria: "clasicas", nombre: "chichin", precios: { 4: 10, 10: 25, 20: 50 } },
    { categoria: "especiales", nombre: "nutella", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "manjar", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "snickers", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "princesa", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "hersheys original", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "manjar con pecanas", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "manjar con coco", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "chocolate con maní", precios: { 4: 12, 10: 30, 20: 60 } },
    { categoria: "especiales", nombre: "chocolate con almendras", precios: { 4: 12, 10: 30, 20: 60 } }
  ];
  
  let carrito = [];
  let historialPedidos = [];
  
  
  
  // ---------- UTILITARIOS ----------
  function normalizarTexto(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  
  function canon(str) {
    return normalizarTexto(str);
  }
  
  function capitalizar(str) {
    const s = String(str).split(" ");
    for (let i = 0; i < s.length; i++) {
      const w = s[i];
      s[i] = w.charAt(0).toUpperCase() + w.slice(1);
    }
    return s.join(" ");
  }
  
  function toMoneda(n) {
    const x = Math.round(Number(n) * 100) / 100;
    return "S/" + x.toFixed(2);
  }
  
  function ingresarOpcionValida(mensaje, opcionesValidas) {
    let entrada = "";
    do {
      entrada = normalizarTexto(prompt(mensaje));
    } while (!opcionesValidas.includes(entrada));
    return entrada;
  }
  
  function ingresarNumeroEnteroPositivo(mensaje) {
    let valor = NaN;
    do {
      const entrada = prompt(mensaje);
      if (entrada === null) continue;
      valor = parseInt(entrada, 10);
    } while (isNaN(valor) || valor <= 0);
    return valor;
  }
  
  function pausa() {
    alert("Presiona Aceptar para continuar.");
  }
  
  
  
  // ---------- CATÁLOGO: LISTADO Y BÚSQUEDA ----------
  function listarCategorias() {
    alert("Categorías disponibles:\n- Clásicas\n- Especiales");
  }
  
  function listarProductosPorCategoria(categoriaElegida) {
    const cat = normalizarTexto(categoriaElegida);
    let texto = "Catálogo - " + (cat === "clasicas" ? "Clásicas" : "Especiales") + ":\n";
    for (let i = 0; i < catalogo.length; i++) {
      const p = catalogo[i];
      if (p.categoria === cat) {
        texto += `• ${capitalizar(p.nombre)}  |  4u: ${toMoneda(p.precios[4])}  |  10u: ${toMoneda(p.precios[10])}  |  20u: ${toMoneda(p.precios[20])}\n`;
      }
    }
    alert(texto);
  }
  
  function buscarProductoPorNombre(texto) {
    const t = canon(texto);
    const resultados = [];
    for (let i = 0; i < catalogo.length; i++) {
      if (canon(catalogo[i].nombre).indexOf(t) !== -1) {
        resultados.push(catalogo[i]);
      }
    }
    if (resultados.length === 0) {
      alert("No se encontraron productos.");
    } else {
      let salida = "Coincidencias:\n";
      for (let j = 0; j < resultados.length; j++) {
        const r = resultados[j];
        salida += `• ${capitalizar(r.nombre)} (${capitalizar(r.categoria)}) - 10u: ${toMoneda(r.precios[10])}\n`;
      }
      alert(salida);
    }
  }
  
  function obtenerProductoPorNombre(nombre) {
    const n = canon(nombre);
    for (let i = 0; i < catalogo.length; i++) {
      if (canon(catalogo[i].nombre) === n) return catalogo[i];
    }
    return null;
  }
  
  
  
  // ---------- CARRITO: OPERACIONES ----------
  function agregarAlCarrito(producto, presentacion, cantidad) {
    const pres = String(presentacion);
    const precio = producto.precios[pres];
    if (!precio) {
      alert("Presentación no válida.");
      return;
    }
    const cant = Number(cantidad);
    if (isNaN(cant) || cant <= 0) {
      alert("Cantidad no válida.");
      return;
    }
    const subtotal = precio * cant;
    carrito.push({
      nombre: producto.nombre,
      categoria: producto.categoria,
      presentacion: pres,
      precioUnitario: precio,
      cantidad: cant,
      subtotal: subtotal
    });
    console.log("Ítem agregado:", producto.nombre, pres + "u x" + cant, "=>", toMoneda(subtotal));
    alert("Agregado al carrito: " + capitalizar(producto.nombre) + " - " + pres + "u x " + cant);
  }
  
  function eliminarDelCarrito(indice) {
    if (carrito.length === 0) {
      alert("El carrito está vacío.");
      return;
    }
    const i = Number(indice);
    if (isNaN(i) || i < 0 || i >= carrito.length) {
      alert("Índice inválido.");
      return;
    }
    const nuevo = [];
    for (let k = 0; k < carrito.length; k++) {
      if (k !== i) nuevo.push(carrito[k]);
    }
    carrito = nuevo;
    alert("Ítem eliminado.");
  }
  
  function vaciarCarrito() {
    if (carrito.length === 0) {
      alert("El carrito ya está vacío.");
      return;
    }
    const ok = confirm("¿Seguro que deseas vaciar el carrito?");
    if (ok) {
      carrito = [];
      alert("Carrito vaciado.");
    }
  }
  
  function mostrarCarrito() {
    if (carrito.length === 0) {
      alert("Carrito vacío.");
      return;
    }
    let texto = "Tu carrito:\n";
    for (let i = 0; i < carrito.length; i++) {
      const it = carrito[i];
      texto += `[${i}] ${capitalizar(it.nombre)} (${it.presentacion}u)  x${it.cantidad}  —  Unit: ${toMoneda(it.precioUnitario)}  Subtotal: ${toMoneda(it.subtotal)}\n`;
    }
    texto += "\nSubtotal actual: " + toMoneda(calcularSubtotal(carrito));
    alert(texto);
  }
  
  
  
  // ---------- CÁLCULOS DE MONTO ----------
  function calcularSubtotal(arr) {
    let suma = 0;
    for (let i = 0; i < arr.length; i++) {
      suma += Number(arr[i].subtotal);
    }
    return Math.round(suma * 100) / 100;
  }
  
  function calcularDescuento(subtotal) {
    if (subtotal >= 60) {
      return Math.round(subtotal * 0.05 * 100) / 100;
    }
    return 0;
  }
  
  function calcularCostoEntrega(tipoEntrega) {
    if (tipoEntrega === "recojo") return 0;
    if (tipoEntrega === "delivery") return 8;
    return 0;
  }
  
  function calcularTotal(subtotal, descuento, costoEntrega) {
    const total = subtotal - descuento + costoEntrega;
    return Math.round(total * 100) / 100;
  }
  
  
  
  // ---------- ENTREGA Y PAGO ----------
  function elegirTipoEntrega() {
    const validas = ["recojo", "retiro", "local", "tienda", "r", "delivery", "envio", "d", "0", "salir"];
    let op = ingresarOpcionValida(
      "Tipo de entrega:\n- Recojo (recojo/retiro/local/tienda/r)\n- Delivery (delivery/envio/d)\n(0 o 'salir' para cancelar)",
      validas
    );
    if (op === "0" || op === "salir") return null;
    if (op === "recojo" || op === "retiro" || op === "local" || op === "tienda" || op === "r") return "recojo";
    return "delivery";
  }
  
  function solicitarDireccion() {
    let dir = "";
    do {
      dir = normalizarTexto(prompt("Ingresa tu dirección y distrito para delivery:"));
    } while (dir.length === 0);
    return dir;
  }
  
  function pedirPresentacion() {
    let pres = "";
    do {
      pres = normalizarTexto(prompt("Presentación (4 / 10 / 20 o 4u/10u/20u):"));
      if (pres === null) pres = "";
      pres = pres.replace("u", "").replace(" ", "");
    } while (pres !== "4" && pres !== "10" && pres !== "20");
    return pres;
  }
  
  function elegirMedioDePago() {
    const validas = ["efectivo", "yape", "plin", "y", "p"];
    const op = ingresarOpcionValida(
      "Medio de pago:\n- Efectivo (efectivo)\n- Yape/Plin (yape/plin)\n(atajos: y, p)",
      validas
    );
    if (op === "efectivo") return "efectivo";
    return "yape";
  }
  
  function simularPago(total, medio) {
    const intento = prompt(
      "Simulación de pago (" + medio + ")\nIngresa el monto EXACTO a pagar:\n" + toMoneda(total)
    );
    if (intento === null) return false;
    const n = Math.round(Number(intento) * 100) / 100;
    if (isNaN(n)) {
      alert("Monto inválido.");
      return false;
    }
    if (n === total) {
      alert("Pago aprobado.");
      return true;
    } else {
      alert("Monto incorrecto. Pago rechazado.");
      return false;
    }
  }
  
  
  
  // ---------- RESUMEN Y CIERRE ----------
  function generarResumen(pedido) {
    let txt = "RESUMEN DE COMPRA\n\n";
    for (let i = 0; i < pedido.items.length; i++) {
      const it = pedido.items[i];
      txt += `• ${capitalizar(it.nombre)} (${it.presentacion}u) x${it.cantidad} — ${toMoneda(it.subtotal)}\n`;
    }
    txt += "\nSubtotal: " + toMoneda(pedido.subtotal);
    txt += "\nDescuento: " + toMoneda(pedido.descuento);
    txt += "\nEntrega (" + pedido.tipoEntrega + "): " + toMoneda(pedido.costoEntrega);
    txt += "\nTOTAL: " + toMoneda(pedido.total) + "\n";
  
    if (pedido.tipoEntrega === "delivery") {
      txt += "\nDirección: " + pedido.direccion;
    }
    alert(txt);
  }
  
  function confirmarCompra() {
    return confirm("¿Confirmar compra?");
  }
  
  function guardarPedido(historial, pedido) {
    historial.push(pedido);
  }
  
  
  
  // ---------- FLUJO PRINCIPAL ----------
  function mostrarMenuPrincipal() {
    const entrada = normalizarTexto(
      prompt(
        "Las Trufas de Andrea — Menú principal\n\n" +
          "1) Ver categorías\n" +
          "2) Ver catálogo por categoría\n" +
          "3) Buscar producto por nombre\n" +
          "4) Agregar al carrito\n" +
          "5) Ver carrito\n" +
          "6) Eliminar ítem del carrito\n" +
          "7) Vaciar carrito\n" +
          "8) Finalizar compra\n" +
          "0) Salir (también puedes escribir 'salir')\n\n" +
          "Elige una opción (1–8, 0 o 'salir'):"
      )
    );
    return entrada;
  }
  
  function iniciarSimulador() {
    alert("¡Bienvenido/a a Las Trufas de Andrea!");
    let opcion = "";
  
    while (opcion !== "salir") {
      opcion = mostrarMenuPrincipal();
  
      if (opcion === "0" || opcion === "salir") {
        alert("¡Gracias por visitar Las Trufas de Andrea!");
        break;
      }
  
      switch (opcion) {
        case "1":
          listarCategorias();
          pausa();
          break;
  
        case "2": {
          const cat = ingresarOpcionValida(
            "¿Qué categoría quieres ver? (clasicas / especiales)",
            ["clasicas", "especiales"]
          );
          listarProductosPorCategoria(cat);
          pausa();
          break;
        }
  
        case "3": {
          const q = prompt("Escribe parte del nombre a buscar (ej.: 'vainilla', 'mani'):");
          if (q !== null) buscarProductoPorNombre(q);
          pausa();
          break;
        }
  
        case "4": {
          const nombre = prompt("Ingresa el nombre del producto (ej.: Vainilla, Nutella):");
          if (nombre === null) break;
          const prod = obtenerProductoPorNombre(nombre);
          if (!prod) {
            alert("Producto no encontrado.");
            break;
          }
          const pres = pedirPresentacion();
          const cant = ingresarNumeroEnteroPositivo("Cantidad (entero > 0):");
          agregarAlCarrito(prod, pres, cant);
          pausa();
          break;
        }
  
        case "5":
          mostrarCarrito();
          pausa();
          break;
  
        case "6": {
          if (carrito.length === 0) {
            alert("Carrito vacío.");
            break;
          }
          mostrarCarrito();
          const idx = prompt("Ingresa el índice [n] del ítem a eliminar:");
          if (idx !== null) eliminarDelCarrito(Number(idx));
          pausa();
          break;
        }
  
        case "7":
          vaciarCarrito();
          pausa();
          break;
  
        case "8": {
          if (carrito.length === 0) {
            alert("Tu carrito está vacío.");
            break;
          }
          const subtotal = calcularSubtotal(carrito);
          const descuento = calcularDescuento(subtotal);
  
          const tipoEntrega = elegirTipoEntrega();
          if (tipoEntrega === null) {
            alert("Proceso de compra cancelado.");
            pausa();
            break;
          }
  
          let direccion = "";
          if (tipoEntrega === "delivery") {
            direccion = solicitarDireccion();
          }
          const costoEntrega = calcularCostoEntrega(tipoEntrega);
          const total = calcularTotal(subtotal, descuento, costoEntrega);
  
          const medio = elegirMedioDePago();
          generarResumen({
            items: carrito,
            subtotal: subtotal,
            descuento: descuento,
            costoEntrega: costoEntrega,
            total: total,
            tipoEntrega: tipoEntrega,
            direccion: direccion
          });
  
          if (!confirmarCompra()) {
            alert("Compra cancelada.");
            pausa();
            break;
          }
  
          const ok = simularPago(total, medio);
          if (ok) {
            const pedido = {
              items: carrito,
              subtotal: subtotal,
              descuento: descuento,
              costoEntrega: costoEntrega,
              total: total,
              tipoEntrega: tipoEntrega,
              direccion: direccion,
              medioPago: medio
            };
            guardarPedido(historialPedidos, pedido);
            alert("¡Gracias por tu compra! Pedido registrado.");
            carrito = [];
          } else {
            alert("No se pudo completar el pago.");
          }
          pausa();
          break;
        }
  
        default:
          alert("Opción inválida. Intenta nuevamente.");
          break;
      }
    }
  }
  
  
  
  // ---------- INICIO ----------
  iniciarSimulador();
  