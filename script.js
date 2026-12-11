const API = "http://localhost:3000/api";

async function enviar(metodo, ruta, body, idResultado) {
  const resultado = document.getElementById(idResultado);
  try {
    const respuesta = await fetch(API + ruta, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const datos = await respuesta.json();
    resultado.textContent = "Status: " + respuesta.status + "\n" + JSON.stringify(datos, null, 2);
  } catch (error) {
    resultado.textContent = "No se pudo conectar con la API";
  }
}

function valor(id) {
  return document.getElementById(id).value;
}

function crearCorrida() {
  enviar("POST", "/corridas", {
    nombre_corrida: valor("e1_nombre"),
    fecha_salida: valor("e1_salida"),
    fecha_llegada: valor("e1_llegada"),
    tipoServicio: valor("e1_tipo"),
    id_ruta: Number(valor("e1_ruta"))
  }, "res1");
}

function cancelarCorrida() {
  enviar("PATCH", "/corridas/" + valor("e2_id") + "/cancelar", {}, "res2");
}

function asignarConductor() {
  enviar("POST", "/corridas/" + valor("e3_id") + "/asignar-conductor", {
    id_conductor: Number(valor("e3_conductor")),
    rol: valor("e3_rol")
  }, "res3");
}

function asignarAnden() {
  enviar("POST", "/corridas/" + valor("e4_id") + "/asignar-anden", {
    id_anden: Number(valor("e4_anden")),
    hora_inicio_programada: valor("e4_inicio"),
    hora_fin_programada: valor("e4_fin")
  }, "res4");
}

function crearBoleto() {
  enviar("POST", "/boletos", {
    nombre_pasajero: valor("e5_nombre"),
    asiento: Number(valor("e5_asiento")),
    orden_origen: Number(valor("e5_origen")),
    orden_destino: Number(valor("e5_destino")),
    descuento: valor("e5_descuento"),
    costo_boleto: Number(valor("e5_costo")),
    id_corrida: Number(valor("e5_corrida"))
  }, "res5");
}

function cambiarAsiento() {
  const body = { asiento: Number(valor("e6_asiento")) };
  if (valor("e6_origen") !== "") body.orden_origen = Number(valor("e6_origen"));
  if (valor("e6_destino") !== "") body.orden_destino = Number(valor("e6_destino"));
  enviar("PATCH", "/boletos/" + valor("e6_id") + "/cambiar-asiento", body, "res6");
}

function crearEquipaje() {
  enviar("POST", "/boletos/" + valor("e7_id") + "/equipaje", {
    codigo_talon: valor("e7_talon"),
    peso: Number(valor("e7_peso")),
    descripcion: valor("e7_descripcion")
  }, "res7");
}

function cambiarEstadoEquipaje() {
  const body = { estado: valor("e8_estado") };
  if (document.getElementById("e8_validado").checked) body.validado_por_talon = true;
  if (valor("e8_fecha") !== "") body.fecha_entrega = valor("e8_fecha");
  enviar("PATCH", "/equipaje/" + valor("e8_id") + "/estado", body, "res8");
}