const express = require('express');
const router = express.Router();

/**
 * MOCK temporal
 * Cada objeto representa una fila de la tabla CELESTE (un PPL).
 * Luego el ingeniero Oracle mapeará estos campos a columnas reales.
 */

let registros = [
  {
    // Campos básicos
    id: 1,
    numeroIdentificacion: "80032285",
    nombre: "Pablo Colorado Riaño",
    establecimientoReclusion: "CDT CHIA",
    autoridadCargo: "JUZGADO SEGUNDO MUNICIPAL DE CHIA",
    defensorVisionWeb: "Defensor Público Ejemplo",
    numeroProceso: "1100160000346220240006",

    // ===== BLOQUE 1 =====
    tipoIdentificacion: "CC",
    sigueEnCDT: "-",
    nacionalidad: "",
    genero: "",
    edad: null,
    requiereAtencionMedica: "-",
    estadoGestacion: "-",
    mujerCabezaFamilia: "-",
    cdt: "",
    municipio: "",
    departamento: "",
    procedenciaTrasladoEron: "-",

    // ===== BLOQUE 2 =====
    autoridadJudicial: "",
    numeroProcesoJudicial: "",
    delitos: "",
    situacionJuridicaActualizada: "-",
    fechaCaptura: null,
    tiempoPrivacionMeses: null,
    fechaAnalisisJuridico: null,
    procedenciaVencimientoTerminos: "-",

    // ===== BLOQUE 3 =====
    fechaEntrevista: null,
    decisionUsuario: "-",
    poderAvanzarSolicitud: "-",
    defensorAsignadoVisionWeb: "",
    resumenAnalisisJuridico: "",

    // ===== BLOQUE 4 =====
    fechaRevisionExpediente: null,
    confirmacionProcedenciaVencimiento: "-",
    fechaSolicitudAudiencia: null,
    fechaRealizacionAudiencia: null,
    sentidoDecision: "-",
    motivoDecisionNegativa: "-",
    seRecurrióDecisionNegativa: "-",
    sentidoDecisionRecurso: "-",

    // ===== BLOQUE 5 =====
    fechaSolicitudTrasladoEron: null
  },

  // Puedes añadir más mocks:
  {
    id: 2,
    numeroIdentificacion: "1033772389",
    nombre: "Diego Armando Ortiz Marín",
    establecimientoReclusion: "E1 / USAQUÉN",
    autoridadCargo: "JUZGADO 03 MUNICIPAL CON FUNCIÓN CONTROL DE GARANTÍAS",
    defensorVisionWeb: "Defensor Público 2",
    numeroProceso: "110016000023202405543",
    // El resto de campos en blanco inicialmente:
    tipoIdentificacion: "CC",
    sigueEnCDT: "-",
    nacionalidad: "",
    genero: "",
    edad: null,
    requiereAtencionMedica: "-",
    estadoGestacion: "-",
    mujerCabezaFamilia: "-",
    cdt: "",
    municipio: "",
    departamento: "",
    procedenciaTrasladoEron: "-",
    autoridadJudicial: "",
    numeroProcesoJudicial: "",
    delitos: "",
    situacionJuridicaActualizada: "-",
    fechaCaptura: null,
    tiempoPrivacionMeses: null,
    fechaAnalisisJuridico: null,
    procedenciaVencimientoTerminos: "-",
    fechaEntrevista: null,
    decisionUsuario: "-",
    poderAvanzarSolicitud: "-",
    defensorAsignadoVisionWeb: "",
    resumenAnalisisJuridico: "",
    fechaRevisionExpediente: null,
    confirmacionProcedenciaVencimiento: "-",
    fechaSolicitudAudiencia: null,
    fechaRealizacionAudiencia: null,
    sentidoDecision: "-",
    motivoDecisionNegativa: "-",
    seRecurrióDecisionNegativa: "-",
    sentidoDecisionRecurso: "-",
    fechaSolicitudTrasladoEron: null
  }
];

/**
 * GET /api/registros
 * Devuelve el listado para la vista "Usuarios asignados"
 * (solo algunas columnas para la tabla).
 */
router.get('/', (req, res) => {
  const listado = registros.map(r => ({
    numeroIdentificacion: r.numeroIdentificacion,
    nombre: r.nombre,
    establecimientoReclusion: r.establecimientoReclusion,
    autoridadCargo: r.autoridadCargo,
    defensorVisionWeb: r.defensorVisionWeb,
    numeroProceso: r.numeroProceso
  }));

  res.json({ ok: true, data: listado });
});

/**
 * GET /api/registros/:numeroIdentificacion
 * Devuelve TODOS los campos de un registro para llenar el formulario.
 */
router.get('/:numeroIdentificacion', (req, res) => {
  const numeroIdentificacion = req.params.numeroIdentificacion;
  const registro = registros.find(r => r.numeroIdentificacion === numeroIdentificacion);

  if (!registro) {
    return res.status(404).json({ ok: false, message: 'Registro no encontrado' });
  }

  res.json({ ok: true, data: registro });
});

/**
 * PUT /api/registros/:numeroIdentificacion
 * Actualiza los campos del registro.
 * Lo usamos para "GUARDAR ENTREVISTA".
 */
router.put('/:numeroIdentificacion', (req, res) => {
  const numeroIdentificacion = req.params.numeroIdentificacion;
  const index = registros.findIndex(r => r.numeroIdentificacion === numeroIdentificacion);

  if (index === -1) {
    return res.status(404).json({ ok: false, message: 'Registro no encontrado' });
  }

  // Mezclamos el registro actual con los datos que llegan del frontend
  registros[index] = {
    ...registros[index],
    ...req.body
  };

  res.json({
    ok: true,
    message: 'Registro actualizado (mock en memoria)',
    data: registros[index]
  });
});

module.exports = router;
