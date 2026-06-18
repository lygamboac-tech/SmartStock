
var seccionLogin = document.getElementById("seccion-login");
var inventarioPrincipal = document.getElementById("inventario-principal");
var formularioLogin = document.getElementById("formulario-login");
var entradaUsuario = document.getElementById("usuario");
var entradaClave = document.getElementById("clave");
var mensajeError = document.getElementById("error-login");

var entradaNombre = document.getElementById("nombre");
var entradaTipo = document.getElementById("tipo");
var entradaPrecio = document.getElementById("precio");
var entradaStock = document.getElementById("stock");
var tablaProductos = document.getElementById("tablaProductos");
var tablaVentas = document.getElementById("tablaVentas");
var formularioInventario = document.getElementById("formulario-inventario");
var textoTotalGanancias = document.getElementById("total-ganancias");


var inventario = [];
var historialVentas = [];
var gananciasTotales = 0;


function actualizarTablasUI() {
    textoTotalGanancias.innerHTML = "$" + gananciasTotales;

    
    var contenidoProductos = "";
    
    for (let i = 0; i < inventario.length; i = i + 1) {
        var producto = inventario[i];
        
        var textoStock = producto.stock + " uds";
        var botonVender = '<button class="btn-vender" onclick="ejecutarTransaccionVenta(' + i + ')">Vender 1</button>';
        
        if (producto.stock === 0) {
            textoStock = "AGOTADO";
            botonVender = '<button class="btn-vender" disabled style="opacity:0.4; cursor:not-allowed;">Vender 1</button>';
        }

        contenidoProductos = contenidoProductos + 
            '<tr>' +
                '<td><strong>' + producto.nombre + '</strong></td>' +
                '<td>' + producto.tipo + '</td>' +
                '<td>$' + producto.costoBase + '</td>' +
                '<td>$' + producto.ivaCalculado + '</td>' +
                '<td><strong>$' + producto.precioVentaPublico + '</strong></td>' +
                '<td>' + textoStock + '</td>' +
                '<td>' +
                    botonVender +
                    '<button class="btn-eliminar" onclick="eliminarFilaItem(' + i + ')">✕</button>' +
                '</td>' +
            '</tr>';
    }
    
    tablaProductos.innerHTML = contenidoProductos;

    
    var contenidoVentas = "";
    
    if (historialVentas.length === 0) {
        contenidoVentas = '<tr><td colspan="3" style="text-align:center; color:grey;">No hay ventas hoy.</td></tr>';
    } else {
        for (let j = historialVentas.length - 1; j >= 0; j = j - 1) {
            var venta = historialVentas[j];
            contenidoVentas = contenidoVentas + 
                '<tr>' +
                    '<td>' + venta.hora + '</td>' +
                    '<td>' + venta.articulo + '</td>' +
                    '<td><strong>$' + venta.monto + '</strong></td>' +
                '</tr>';
        }
    }
    
    tablaVentas.innerHTML = contenidoVentas;
}


if (formularioInventario) {
    formularioInventario.addEventListener("submit", function(e) {
        e.preventDefault(); 

        var costoBaseNumerico = parseFloat(entradaPrecio.value);
        
        var iva = costoBaseNumerico * 0.19;               
        var costoConIva = costoBaseNumerico + iva;         
        var precioPublico = costoConIva * 1.20;            

        var nuevoProducto = {
            nombre: entradaNombre.value,
            tipo: entradaTipo.value,
            costoBase: Math.round(costoBaseNumerico),
            ivaCalculado: Math.round(iva),
            precioVentaPublico: Math.round(precioPublico), 
            stock: parseInt(entradaStock.value)
        };

        inventario.push(nuevoProducto);
        actualizarTablasUI();
        
        entradaNombre.value = "";
        entradaTipo.value = "";
        entradaPrecio.value = "";
        entradaStock.value = "";
    });
}


window.ejecutarTransaccionVenta = function(posicion) {
    if (inventario[posicion].stock > 0) {
        inventario[posicion].stock = inventario[posicion].stock - 1;
        
        var valorDeVenta = inventario[posicion].precioVentaPublico;
        gananciasTotales = gananciasTotales + valorDeVenta;

        var tiempoActual = new Date();
        var horaFormateada = tiempoActual.toLocaleTimeString();
        
        var registroNuevaVenta = {
            hora: horaFormateada,
            articulo: inventario[posicion].nombre,
            monto: valorDeVenta
        };
        historialVentas.push(registroNuevaVenta);

        actualizarTablasUI();
    }
};


window.eliminarFilaItem = function(posicion) {
    if (confirm("¿Remover este producto de SmartStock?")) {
        inventario.splice(posicion, 1);
        actualizarTablasUI();
    }
};


if (formularioLogin) {
    formularioLogin.addEventListener("submit", function(e) {
        e.preventDefault();
        if (entradaUsuario.value === "admin" && entradaClave.value === "1234") {
            seccionLogin.style.display = "none";
            inventarioPrincipal.style.display = "block"; 
            mensajeError.style.display = "none";
        } else {
            mensajeError.style.display = "block";
        }
    });
}

var botonSalir = document.getElementById("btn-salir");
if (botonSalir) {
    botonSalir.addEventListener("click", function() {
        seccionLogin.style.display = "block";
        inventarioPrincipal.style.display = "none";
        entradaUsuario.value = "";
        entradaClave.value = "";
    });
}

actualizarTablasUI();
