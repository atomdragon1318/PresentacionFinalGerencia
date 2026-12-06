export interface SlideMeta {
  id: number;
  slug: string;
  eyebrow: string;
  title: string;
  theme: 'dark' | 'light';
}

export const SLIDES_META: SlideMeta[] = [
  { id: 1, slug: 'sprint-cronograma-presupuesto', eyebrow: '01 · @OKAMI (ITALO) · SPRINT, CRONOGRAMA Y PRESUPUESTO TOTAL', title: 'Sprint, Cronograma (91 + 39 d) y Presupuesto', theme: 'light' },
  { id: 2, slug: 'costos-guillermo', eyebrow: '02 · @GUILLERMO · COSTOS, HORAS DEL EQUIPO Y EVM', title: 'Costos Detallados (S/ 51,246.72) y EVM', theme: 'light' },
  { id: 3, slug: 'riesgos-leonardo', eyebrow: '03 · @LEONARDO · GESTIÓN DE RIESGOS', title: 'Riesgos del Proyecto y Mitigaciones', theme: 'light' },
  { id: 4, slug: 'tiempos-demanda-okami', eyebrow: '04 · @OKAMI (ITALO) · TIEMPOS SQLITE, 45% Y HORARIOS', title: 'Tiempos por Platillo, 45% y Horarios Lima', theme: 'light' },
  { id: 5, slug: 'limites-leonardo', eyebrow: '05 · @LEONARDO · LÍMITES DE LA REDUCCIÓN (≤ 45%)', title: '¿Por qué no supera el 45%? Sustentación', theme: 'light' },
  { id: 6, slug: 'ml-fjssp-guillermo', eyebrow: '06 · @GUILLERMO · DATASET, FJSSP Y MACHINE LEARNING', title: 'Algoritmo FJSSP y ML (Simulador Interactivo)', theme: 'light' },
  { id: 7, slug: 'flujo-venta-okami', eyebrow: '07 · @OKAMI (ITALO) · FLUJO POR ROLES Y PROPUESTA DE COMPRA', title: 'Flujo por Roles/Turnos y Por qué Comprarla', theme: 'dark' },
];

export const PROJECT_INFO = {
  courseCode: '1ASI0727',
  group: 'Grupo 04',
  university: 'UPC · Gerencia de Proyectos de Computación',
  cycle: '2026-2',
  location: 'Distrito de San Miguel, Lima',
  fullTitle: 'Aplicación Móvil Basada en Factorization Machines y FJSSP en la Gestión de Tareas de Cocina para los Restaurantes Familiares',
  productName: 'Cocina Flujo (KDS Móvil)',
  team: [
    {
      name: 'Italo Sebastian Verona Flores',
      role: 'Project Manager & Integrador / Product Owner',
      hours: 560,
      rate: 25,
      subtotal: 14000,
    },
    {
      name: 'Guillermo Arturo Howard Robles',
      role: 'Backend Developer, ML Lead & Scrum Master',
      hours: 600,
      rate: 20,
      subtotal: 12000,
    },
    {
      name: 'Leonardo Gamboa',
      role: 'Frontend Developer, UX & Campo Lead',
      hours: 580,
      rate: 20,
      subtotal: 11600,
    },
  ],
  professors: [
    { name: 'Alvaro Arez', role: 'Profesor Gerente' },
    { name: 'Carlos Díaz Sánchez', role: 'Profesor Cliente' },
  ],
};

export const DIAGNOSTIC_LEVELS = {
  macro: {
    label: 'Contexto Macro (Sector & Perú)',
    stats: [
      { value: '276,478', label: 'Empresas gastronómicas en Perú (8.4% formal; +4.61% crec.)', source: 'INEI, 2024–2026' },
      { value: '96,290', label: 'Locales en Lima y Callao (95.2% son microempresas)', source: 'INEI, Estructura Empresarial' },
      { value: '30,136', label: 'Unidades económicas en San Miguel (161.2 / mil hab.)', source: 'INEI / TF Cap. 3.2' },
      { value: '39% / 30%', label: 'Madurez digital en Procesos (30% en micro; 18.2% usa papel)', source: 'PRODUCE, Madurez Digital' },
    ],
    barriers: [
      'Complejidad técnica percibida (37.7%)',
      'Falta de información de procesos (36.4%)',
      'Escasez de recursos financieros (35.1%)',
      'Ausencia de capacitación del personal (32.5%)',
    ],
  },
  meso: {
    label: 'Contexto Meso (Impacto Operativo)',
    stats: [
      { value: 'USD 42,048', label: 'Pérdida anual promedio por ineficiencia en cocinas de Lima', source: 'Arce Guzmán et al., 2025' },
      { value: '53.48–54.65m', label: 'Permanencia promedio de órdenes en sistema convencional', source: 'Arce Guzmán et al., 2025' },
      { value: '56.8%', label: 'Operadores globales que ya usan KDS (82.2% mejora prod.)', source: 'National Restaurant Assoc., 2026' },
      { value: '-30% a -40%', label: 'Reducción de ticket time y >70% menos anulaciones (voids)', source: 'Toast POS, 2026' },
    ],
    barriers: [
      'Rotación de mesas cae 25%–30% en horas punta por atrasos',
      '14.42–14.88 min promedio de preparación sin balanceo',
      '64.4% de operadores señala reducción de demoras como reto #1',
      '77% de adultos decide retorno según rapidez y exactitud',
    ],
  },
  micro: {
    label: 'Contexto Micro (Restaurante Familiar)',
    stats: [
      { value: '3–6 pers.', label: 'Grupos familiares que piden platos heterogéneos juntos', source: 'Kimura et al., 2018' },
      { value: '200–250', label: 'Platos en ráfagas pico (1:00–3:30 p.m. y 7:30–10:00 p.m.)', source: 'TF Cap. 3.2' },
      { value: '7–15 min', label: 'Brecha entre primer y último plato servido en misma mesa', source: 'Kimura et al., 2018' },
      { value: '-56.8%', label: 'Reducción teórica de desfase por mesa con SLACK + WT', source: 'Kimura et al., 2018' },
    ],
    barriers: [
      'Comandas físicas ("papelito en el ganchito") ilegibles o extraviadas',
      'Regla rígida FCFS/FIFO satura parrilla/freidora y deja otras ociosas',
      'Sin agrupación de ingredientes comunes (batching) ni precedencias DAG',
      'Platos rápidos (4 min) se enfrían esperando cortes lentos (18 min)',
    ],
  },
};

export const OBJECTIVES_DATA = {
  general: 'Desarrollar una aplicación móvil basada en Flexible Job-Shop Scheduling (FJSSP) y Factorization Machines (FM) para planificar, secuenciar y predecir el tiempo de preparación de pedidos en restaurantes familiares del distrito de San Miguel.',
  specifics: [
    {
      id: 'OE1',
      title: 'Análisis y Diagnóstico Operativo',
      desc: 'Analizar flujos actuales de preparación y despacho, cuellos de botella y tiempos base de cocción en San Miguel.',
      kpis: ['100% flujos BPMN validados', '100% aprobación ERS y catálogo', '≥ 100 registros cronometrados (DE ≤ 15%)'],
    },
    {
      id: 'OE2',
      title: 'Diseño y Modelado Algorítmico',
      desc: 'Diseñar arquitectura cliente-servidor, modelo de datos, formulación matemática FJSSP y pipeline predictivo FM de 2.º orden.',
      kpis: ['Reducción teórica ≥ 15% makespan (FJSSP)', 'Meta FM: R² ≥ 0.85 y MAPE < 15%', '100% artefactos C4/UML/SQL aprobados'],
    },
    {
      id: 'OE3',
      title: 'Desarrollo del Prototipo KDS',
      desc: 'Construir el prototipo funcional móvil KDS y servicios backend para batching, secuenciación y sincronización en tiempo real.',
      kpis: ['100% HUs prioridad Alta verificadas', 'Latencia backend < 2.0 s (budget FJSSP 120 ms)', 'Error de sincronización WebSocket < 1.0%'],
    },
    {
      id: 'OE4',
      title: 'Evaluación y Validación en Campo',
      desc: 'Evaluar desempeño operativo, precisión ETA y usabilidad mediante prueba piloto en restaurante familiar de San Miguel.',
      kpis: ['Satisfacción ≥ 90% y SUS > 80 pts', 'MAPE en vivo < 15% (MAE en min)', 'Reducción ≥ 20% dispersión por mesa'],
    },
  ],
  stations: ['Parrilla', 'Freidora', 'Plancha', 'Fríos / Emplatado'],
  stationsNote: 'Copia SQLite entregada: 4 estaciones (el diseño teórico separa Emplatado como 5.ª estación).',
  inScope: [
    'Módulo de acceso ligero por PIN/perfil y roles (Mozo, Cocinero, Jefe de Cocina, Admin)',
    'Recepción e ingesta de comandas en tiempo real vía WebSockets (< 2.0 s)',
    'Agrupamiento inteligente por ingredientes/lotes (batching)',
    'Motor FJSSP disyuntivo con bloqueo de tareas en curso',
    'Inferencia predictiva ETA con Factorization Machines de 2.º orden',
    'Sincronización temporal por mesa con semaforización y telemetría UTC',
  ],
  outOfScope: [
    'Sistema de Punto de Venta (POS), caja o pasarelas de pago',
    'Facturación electrónica e integración tributaria (SUNAT)',
    'Gestión integral de almacén, compras o Kardex de insumos',
    'App móvil para comensales, delivery o reservas web',
    'Adquisición/donación permanente de hardware industrial',
    'Contratos SLA, mantenimiento evolutivo o soporte poscierre',
  ],
};

export const BASELINE_REFERENCE = {
  fmModel: {
    version: 'fm-v1.0',
    trainingRowsCount: 240,
    maeMin: 0.724,
    baselineMaeMin: 1.524,
    mapePct: 13.31,
    r2: 0.9021,
    epochsTrained: 85,
    config: {
      latentDimK: 6,
      maxEpochs: 85,
      earlyStopPatience: 8,
      learningRate: 0.018,
      regW: 0.008,
      regV: 0.012,
      minR2Threshold: 0.45,
    },
  },
  fmSqliteCopy: {
    version: 'SQLite entregada',
    internalSyntheticRows: 240,
    externalRows: 716,
    r2: 0.8065,
    mapePct: 14.21,
    maeMin: 1.003,
    note: 'Datos sintéticos (240) + externos (716); no equivalen a cronometrajes propios en San Miguel. R² = 0.8065 aún no alcanza meta 0.85.',
  },
  rushHourDemo: {
    scenarioId: 'demo_turno_hora_punta',
    activeTables: 4,
    operationsCount: 43,
    fjsspMakespanMin: 77.01,
    fifoMakespanMin: 71.06,
    fjsspTableDispersionMin: 16.39,
    fifoTableDispersionMin: 41.19,
  },
  schedulerConfig: {
    batchTieBreakerBonusMin: -0.05,
    fjsspBatchScoreBonus: -1.5,
    fallbackStationPenalty: 1.2,
    targetWaveGapMinutes: 5,
    peakSaturationThreshold: 0.55,
    defaultReplanBudgetMs: 120,
  },
};

export interface EvaluationScenarioRow {
  scenario: string;
  label: string;
  groupsCount: number;
  variants: {
    receta_fifo: { makespan: number; medianWait: number; p90Wait: number; computeMs: number };
    receta_fjssp: { makespan: number; medianWait: number; p90Wait: number; computeMs: number };
    fm_fifo: { makespan: number; medianWait: number; p90Wait: number; computeMs: number };
    fm_fjssp: { makespan: number; medianWait: number; p90Wait: number; computeMs: number };
  };
}

// Datos exactos de app/docs/evaluation-report.md (30 semillas reservadas 3000..3029 = 840 corridas, 840/840 válidas)
export const EVALUATION_REPORT: EvaluationScenarioRow[] = [
  {
    scenario: 'valle_completo',
    label: 'Valle completo',
    groupsCount: 108,
    variants: {
      receta_fifo: { makespan: 37.48, medianWait: 17.60, p90Wait: 18.95, computeMs: 1.11 },
      receta_fjssp: { makespan: 40.12, medianWait: 18.72, p90Wait: 21.80, computeMs: 0.58 },
      fm_fifo: { makespan: 37.50, medianWait: 17.71, p90Wait: 18.97, computeMs: 0.65 },
      fm_fjssp: { makespan: 40.81, medianWait: 19.77, p90Wait: 21.91, computeMs: 0.63 },
    },
  },
  {
    scenario: 'hora_punta_carta_menu',
    label: 'Hora punta carta/menú',
    groupsCount: 210,
    variants: {
      receta_fifo: { makespan: 131.45, medianWait: 63.66, p90Wait: 97.73, computeMs: 9.72 },
      receta_fjssp: { makespan: 126.71, medianWait: 74.80, p90Wait: 103.52, computeMs: 9.45 },
      fm_fifo: { makespan: 131.31, medianWait: 63.60, p90Wait: 97.88, computeMs: 10.58 },
      fm_fjssp: { makespan: 119.92, medianWait: 77.06, p90Wait: 99.13, computeMs: 10.60 },
    },
  },
  {
    scenario: 'ausencia_y_emplatado_compartido',
    label: 'Ausencia y emplatado comp.',
    groupsCount: 210,
    variants: {
      receta_fifo: { makespan: 76.33, medianWait: 38.32, p90Wait: 52.47, computeMs: 4.63 },
      receta_fjssp: { makespan: 89.44, medianWait: 54.28, p90Wait: 66.98, computeMs: 4.26 },
      fm_fifo: { makespan: 76.02, medianWait: 37.67, p90Wait: 52.46, computeMs: 6.31 },
      fm_fjssp: { makespan: 84.72, medianWait: 52.12, p90Wait: 66.14, computeMs: 6.29 },
    },
  },
  {
    scenario: 'averia_con_y_sin_respaldo',
    label: 'Avería con/sin respaldo',
    groupsCount: 207,
    variants: {
      receta_fifo: { makespan: 85.49, medianWait: 40.35, p90Wait: 60.39, computeMs: 2.74 },
      receta_fjssp: { makespan: 92.20, medianWait: 54.40, p90Wait: 71.28, computeMs: 2.73 },
      fm_fifo: { makespan: 85.51, medianWait: 40.51, p90Wait: 60.29, computeMs: 3.79 },
      fm_fjssp: { makespan: 90.75, medianWait: 52.72, p90Wait: 69.18, computeMs: 3.73 },
    },
  },
  {
    scenario: 'mesa_parcial_tardia_urgencia',
    label: 'Mesa parcial tardía / urg.',
    groupsCount: 241,
    variants: {
      receta_fifo: { makespan: 73.51, medianWait: 36.91, p90Wait: 52.28, computeMs: 4.04 },
      receta_fjssp: { makespan: 96.47, medianWait: 64.89, p90Wait: 80.06, computeMs: 4.28 },
      fm_fifo: { makespan: 73.69, medianWait: 36.94, p90Wait: 52.18, computeMs: 6.35 },
      fm_fjssp: { makespan: 84.91, medianWait: 48.98, p90Wait: 65.35, computeMs: 6.39 },
    },
  },
  {
    scenario: 'preparaciones_paralelas_y_lotes',
    label: 'Prep. paralelas y lotes',
    groupsCount: 210,
    variants: {
      receta_fifo: { makespan: 127.23, medianWait: 63.52, p90Wait: 94.73, computeMs: 7.93 },
      receta_fjssp: { makespan: 122.80, medianWait: 70.66, p90Wait: 99.42, computeMs: 7.88 },
      fm_fifo: { makespan: 127.22, medianWait: 63.53, p90Wait: 94.99, computeMs: 9.55 },
      fm_fjssp: { makespan: 114.95, medianWait: 73.85, p90Wait: 94.18, computeMs: 9.72 },
    },
  },
  {
    scenario: 'incidencias_ejecucion_y_reconexion',
    label: 'Incidencias y reconexión',
    groupsCount: 214,
    variants: {
      receta_fifo: { makespan: 70.11, medianWait: 35.01, p90Wait: 47.58, computeMs: 3.92 },
      receta_fjssp: { makespan: 82.24, medianWait: 49.35, p90Wait: 61.99, computeMs: 3.80 },
      fm_fifo: { makespan: 70.02, medianWait: 34.67, p90Wait: 47.48, computeMs: 5.61 },
      fm_fjssp: { makespan: 75.70, medianWait: 44.21, p90Wait: 55.33, computeMs: 5.60 },
    },
  },
];

export const MILESTONES_10 = [
  { id: 'H1', week: 'Sem 2', date: '04/09/2026', phase: 'Inicio y Gestión', title: 'Project Charter y Registro de Interesados aprobados', gate: 'Gate 1', gateRule: 'Sin aprobación del Comité Directivo no inician gestiones de campo.' },
  { id: 'H2', week: 'Sem 3', date: '11/09/2026', phase: 'Estudio de Campo', title: 'Diagnóstico BPMN, cuellos de botella y línea base (≥100 reg.)', gate: null, gateRule: '' },
  { id: 'H3', week: 'Sem 4', date: '18/09/2026', phase: 'Inicio y Gestión', title: 'Plan de Dirección, EDT, MS Project, RBS y RACI aprobados', gate: 'Gate 2', gateRule: 'Valida línea base de tiempos y procesos en San Miguel.' },
  { id: 'H4', week: 'Sem 5', date: '25/09/2026', phase: 'Campo y Requisitos', title: 'ERS (18 HUs, 5 RNF) y Matriz de Trazabilidad aprobados', gate: null, gateRule: '' },
  { id: 'H5', week: 'Sem 6', date: '02/10/2026', phase: 'Diseño y Modelado', title: 'Arquitectura C4/UML, DDL y formulación FJSSP/FM aprobados', gate: 'Gate 3', gateRule: 'Congela Línea Base del Alcance antes de iniciar Sprint 1.' },
  { id: 'H6', week: 'Sem 8', date: '16/10/2026', phase: 'Construcción (S1)', title: 'Backend, solvers FJSSP y pipeline FM verificados localmente', gate: null, gateRule: '' },
  { id: 'H7', week: 'Sem 10', date: '30/10/2026', phase: 'Construcción (S2)', title: 'App KDS por estaciones y sincronización WebSocket completadas', gate: null, gateRule: '' },
  { id: 'H8', week: 'Sem 12', date: '13/11/2026', phase: 'Pruebas e Integración', title: 'Pruebas de integración, latencia < 2.0 s y error WS < 1.0%', gate: 'Gate 4', gateRule: 'Prohíbe despliegue en tablets del local si falla latencia o estabilidad WS.' },
  { id: 'H9', week: 'Sem 14', date: '20/11/2026', phase: 'Validación Piloto', title: 'Prueba piloto en restaurante familiar de San Miguel (meta)', gate: 'Gate 5', gateRule: 'Meta: SUS > 80, satisfacción ≥ 90%, MAPE < 15% y makespan -15% (piloto pendiente).' },
  { id: 'H10', week: 'Sem 15', date: '27/11 → 30/11', phase: 'Cierre', title: 'Acta de Cierre, memoria técnica y transferencia formal', gate: 'Gate Cierre', gateRule: 'Desplazamiento acordado de 3 días (30/11/2026); piloto y firmas finales pendientes.' },
];

export const BURNDOWN_SPRINT1 = [
  { day: 'Día 0', date: '29/10', ideal: 30, actual: 30, note: 'Sprint Planning (30 pts comprometidos)' },
  { day: 'Día 1', date: '30/10', ideal: 27, actual: 27, note: 'Configuración entorno + avance HU005' },
  { day: 'Día 2', date: '02/11', ideal: 24, actual: 23, note: 'Cierre HU005 (5 pts); inicio HU002' },
  { day: 'Día 3', date: '03/11', ideal: 21, actual: 19, note: 'Cierre HU002 (4 pts); maquetación HU001' },
  { day: 'Día 4', date: '04/11', ideal: 18, actual: 15, note: 'UI HU001 + validaciones avanzadas' },
  { day: 'Día 5', date: '05/11', ideal: 15, actual: 13, note: 'Cierre HU001 (8 pts); mitad de sprint' },
  { day: 'Día 6', date: '06/11', ideal: 12, actual: 13, note: 'Estancamiento: ajustes motor FJSSP y WS' },
  { day: 'Día 7', date: '09/11', ideal: 9, actual: 10, note: 'Desbloqueo backend; cierre HU003 (5 pts)' },
  { day: 'Día 8', date: '10/11', ideal: 6, actual: 6, note: 'Avance reloj de simulación (HU006 demo)' },
  { day: 'Día 9', date: '11/11', ideal: 3, actual: 3, note: 'Cierre lógica Modo Demo; resta vista HU004' },
  { day: 'Día 10', date: '12/11', ideal: 0, actual: 0, note: 'Sprint Review: cierre HU004 (8 pts) — 100%' },
];

export const USM_EPICS = [
  { id: 'E1', name: 'Acceder', stories: 'HU005 / US01 (PIN y multi-rol + selector estación)', mvp: true },
  { id: 'E2', name: 'Gestionar comandas', stories: 'HU001, HU009 / US02, US04, US05 (toma mesa, WS, tablero, excepciones)', mvp: true },
  { id: 'E3', name: 'Preparar por estación', stories: 'HU002, HU003 / US03, US06, US07, US09–US12 (colas, batching, FJSSP)', mvp: true },
  { id: 'E4', name: 'Sincronizar y despachar', stories: 'HU004, HU008 / US08, US13–US15 (ETA FM, cronómetros, salida por mesa)', mvp: true },
  { id: 'E5', name: 'Registrar y evaluar', stories: 'HU006, HU007 / US16–US18 (telemetría, modo demo, reporte impacto)', mvp: false },
];

export const BUDGET_DATA = {
  totalPlanned: 51246.72,
  directCost: 38130.00,
  contingency12: 4575.60,
  subtotalWithReserve: 42705.60,
  admin10: 4270.56,
  profit10: 4270.56,
  breakdown: [
    { name: 'Mano de obra (1,740 h)', value: 37600.00, color: '#0F172A' },
    { name: 'Servicios (VPS/red)', value: 530.00, color: '#0F766E' },
    { name: 'Contingencia (12%)', value: 4575.60, color: '#F59E0B' },
    { name: 'Admin + Utilidad (20%)', value: 8541.12, color: '#64748B' },
  ],
  byPhase: [
    { phase: 'F1 Campo y Análisis', labor: 3600, svc: 0 },
    { phase: 'F2 Requisitos y Diseño', labor: 4400, svc: 0 },
    { phase: 'F3 Desarrollo Prototipo', labor: 11000, svc: 0 },
    { phase: 'F4 Integración y Pruebas', labor: 2600, svc: 0 },
    { phase: 'F5 Piloto y Validación', labor: 2000, svc: 530 },
    { phase: 'Gestión Transversal', labor: 14000, svc: 0 },
  ],
  reconciliationNote: 'Presupuesto Fase 1 sin hardware (91 días: 01/09–30/11/2026). Las 1,740 h-h son estimación presupuestal; Fase 2 (+39 días, total 130 días) pendiente de estimación.',
};

export interface FmInspectorItem {
  id: string;
  group: 'metric' | 'hyperparam';
  label: string;
  value: string;
  meaning: string;
  formulaOrRole: string;
  projectContext: string;
}

export const FM_INSPECTOR_ITEMS: FmInspectorItem[] = [
  {
    id: 'r2',
    group: 'metric',
    label: 'Coeficiente R²',
    value: '0.9021',
    meaning: 'Mide qué porcentaje de la variabilidad real de los tiempos de cocción logra explicar el modelo frente a usar solo la media.',
    formulaOrRole: 'R² = 1 − (Σ(y − ŷ)² / Σ(y − ȳ)²). Meta TF: R² ≥ 0.85.',
    projectContext: 'fm-v1.0 alcanza 0.9021 en validación interna (superando 0.85) y habilita el modelo frente a la compuerta mínima 0.45.',
  },
  {
    id: 'mape',
    group: 'metric',
    label: 'MAPE (Error Porcentual)',
    value: '13.31%',
    meaning: 'Error porcentual promedio entre el ETA predicho y el tiempo real, sin importar si el plato dura 5 o 20 minutos.',
    formulaOrRole: 'MAPE = promedio(|ETA − real| / real) × 100. Meta TF: < 15%.',
    projectContext: '13.31% cumple < 15% en dataset fm-v1.0. Corregido en CT02 (LA3) para no confundirlo con MAE en minutos.',
  },
  {
    id: 'mae',
    group: 'metric',
    label: 'MAE FM (Error Absoluto)',
    value: '0.724 min',
    meaning: 'Desviación promedio en minutos reales por operación: el modelo se equivoca en promedio ~43 segundos.',
    formulaOrRole: 'MAE = promedio(|ETA − real|) en minutos. Tolerancia op.: ±2 min.',
    projectContext: 'Frente al promedio base (1.524 min ≈ 91 s), el modelo FM reduce la incertidumbre a menos de la mitad.',
  },
  {
    id: 'mae_red',
    group: 'metric',
    label: 'Reducción de MAE vs. Base',
    value: '-52.5%',
    meaning: 'Ganancia directa de precisión al incluir carga concurrente, saturación y hora punta frente a un tiempo fijo de receta.',
    formulaOrRole: '(1.524 − 0.724) / 1.524 = 52.5% de reducción de error.',
    projectContext: 'Evita que el planificador FJSSP asigne ventanas irreales en horas pico de almuerzo y cena.',
  },
  {
    id: 'latentDimK',
    group: 'hyperparam',
    label: 'latentDimK',
    value: '6',
    meaning: 'Cantidad de dimensiones ocultas (factores latentes vᵢ ∈ ℝ⁶) por cada variable de entrada (plato, estación, oleada, carga).',
    formulaOrRole: 'Controla la capacidad de factorizar interacciones ⟨vᵢ, vⱼ⟩ en tiempo O(k · n).',
    projectContext: 'k = 6 equilibra expresividad (capturar saturación × plato) sin sobreajustar ni frenar la inferencia (< 2 s).',
  },
  {
    id: 'maxEpochs',
    group: 'hyperparam',
    label: 'maxEpochs',
    value: '85',
    meaning: 'Número máximo de pasadas completas sobre el dataset de entrenamiento usando descenso de gradiente estocástico (lr = 0.018).',
    formulaOrRole: 'Acompañado de earlyStopPatience = 8 y minImprovementDelta = 0.001.',
    projectContext: 'Permite reentrenar fm-v1.0 en segundos al incorporar registros nuevos de cocina sin bloquear el backend.',
  },
  {
    id: 'regWV',
    group: 'hyperparam',
    label: 'regW / regV (L2)',
    value: '0.008 / 0.012',
    meaning: 'Penalización L2 sobre los pesos lineales (w) y los vectores latentes (v) para evitar memorizar ruido.',
    formulaOrRole: 'Agrega λw‖w‖² + λv‖V‖² a la función de pérdida durante el entrenamiento.',
    projectContext: 'Crucial en cocinas con 240 registros iniciales para que un turno atípico no distorsione las predicciones.',
  },
  {
    id: 'minR2Threshold',
    group: 'hyperparam',
    label: 'minR2Threshold',
    value: '0.45',
    meaning: 'Compuerta mínima de confianza (CONSTRAINTS.md §5): si el modelo cae por debajo de 0.45 tras reentrenar, se desactiva automáticamente.',
    formulaOrRole: 'Si R² < 0.45 → fallback obligatorio a baseDurationMinutes (source: "base").',
    projectContext: 'Garantiza que una mala calidad de datos en campo nunca rompa la planificación FJSSP en producción.',
  },
];

export const EVM_DATA = {
  bacDirect: 38130.00,
  bacTotal: 51246.72,
  plannedByStage: [
    { stage: 'F1 Campo', pvCum: 3600, pvSharePct: 9.4 },
    { stage: 'F2 Diseño', pvCum: 8000, pvSharePct: 21.0 },
    { stage: 'F3 Prototipo', pvCum: 19000, pvSharePct: 49.8 },
    { stage: 'F4 Pruebas', pvCum: 21600, pvSharePct: 56.6 },
    { stage: 'Gestión (Transv.)', pvCum: 35600, pvSharePct: 93.4 },
    { stage: 'F5 Piloto (Pend.)', pvCum: 38130.00, pvSharePct: 100.0 },
  ],
  definitions: [
    {
      code: 'PV',
      name: 'Valor Planificado (Planned Value)',
      formula: 'Presupuesto autorizado al corte (BAC Directo = S/ 38,130.00)',
      projectLink: 'Hasta F4 + Gestión acumula S/ 35,600.00 (93.4%); F5 Piloto suma S/ 2,530.00 (MOD + servicios, sin hardware).',
    },
    {
      code: 'EV',
      name: 'Valor Ganado (Earned Value)',
      formula: 'EV = % Avance Físico Aprobado × BAC',
      projectLink: 'Entregables operativos (KDS, Backend/WS, FJSSP+FM, Manuales) aprobados; piloto de campo en San Miguel pendiente.',
    },
    {
      code: 'AC',
      name: 'Costo Real (Actual Cost)',
      formula: 'Desembolso real contabilizado al corte',
      projectLink: 'Cap. 15.4: sin gastos reales registrados; se usa proyección a costo planificado (AC = PV referencial).',
    },
    {
      code: 'SPI',
      name: 'Índice de Desempeño del Cronograma',
      formula: 'SPI = EV / PV (Meta Cap. 8: ≥ 1.00)',
      projectLink: 'Refleja eficiencia temporal: el proyecto registró +3 días en cierre (27/11 → 30/11) y +270 min en el 3er avance.',
    },
    {
      code: 'CPI',
      name: 'Índice de Desempeño de Costos',
      formula: 'CPI = EV / AC (Reporte Cap. 9 · Meta ≥ 1.00)',
      projectLink: 'Mide eficiencia financiera y proyecta EAC = BAC / CPI frente a la reserva de contingencia del 12% (S/ 5,886.36).',
    },
  ],
};

export const RACI_ROWS = [
  { edt: '1.1', deliverable: 'Project Charter y Plan de Proyecto', italo: 'R', guillermo: 'C', leonardo: 'C', cliente: 'A' },
  { edt: '2.1', deliverable: 'Entrevistas y levantamiento de campo', italo: 'A', guillermo: 'C', leonardo: 'R', cliente: 'C' },
  { edt: '2.4', deliverable: 'Base de tiempos empíricos (≥100 reg.)', italo: 'A', guillermo: 'C', leonardo: 'R', cliente: 'I' },
  { edt: '3.1', deliverable: 'ERS y casos de uso del KDS', italo: 'A', guillermo: 'R', leonardo: 'C', cliente: 'C' },
  { edt: '3.5', deliverable: 'Mockups en Figma de pantallas KDS', italo: 'A', guillermo: 'I', leonardo: 'R', cliente: 'C' },
  { edt: '5.2', deliverable: 'Motor algorítmico FJSSP (Scheduling)', italo: 'A', guillermo: 'R', leonardo: 'I', cliente: 'I' },
  { edt: '5.3', deliverable: 'Modelo de inferencia predictiva ETA (FM)', italo: 'A', guillermo: 'R', leonardo: 'I', cliente: 'I' },
  { edt: '4.0', deliverable: 'Integración Backend – Móvil KDS', italo: 'A', guillermo: 'R', leonardo: 'C', cliente: 'I' },
  { edt: '7.1', deliverable: 'Despliegue de prueba piloto en local', italo: 'A', guillermo: 'C', leonardo: 'C', cliente: 'C' },
  { edt: '7.3', deliverable: 'Informe de validación y aceptación final', italo: 'R', guillermo: 'C', leonardo: 'C', cliente: 'A' },
];

export const RISKS_DATA = [
  { id: 'R01', title: 'Resistencia al cambio en cocina', prob: 'Media', impact: 'Alto', owner: 'Leonardo Gamboa', mitigation: 'UI single-tap de alto contraste, involucrar al chef desde prototipos, inducción in situ de 30 min.' },
  { id: 'R02', title: 'Latencia > 2.0 s en motor FJSSP', prob: 'Media', impact: 'Alto', owner: 'Guillermo Howard', mitigation: 'Presupuesto estricto 120 ms, bloqueo de operaciones en curso y fallback heurístico determinista.' },
  { id: 'R03', title: 'Insuficiencia/dispersión de datos FM', prob: 'Media', impact: 'Alto', owner: 'Guillermo Howard', mitigation: '≥100 registros base + datos sintéticos calibrados (240 filas), regularización L2 y fallback R² < 0.45.' },
  { id: 'R04', title: 'Inestabilidad Wi-Fi y sincronía WS', prob: 'Media', impact: 'Medio', owner: 'Guillermo Howard', mitigation: 'Reconexión exponencial, cola offline TTL 5 min, ACK idempotente y respaldo hotspot 4G.' },
  { id: 'R05', title: 'Scope Creep por pedidos emergentes', prob: 'Media', impact: 'Medio', owner: 'Italo Verona', mitigation: 'Línea base congelada en Gate 3; Comité de Control de Cambios (swap o trabajo futuro).' },
  { id: 'R06', title: 'Sobrecarga académica del equipo', prob: 'Media', impact: 'Medio', owner: 'Italo Verona', mitigation: 'Capacidad planificada al 75–80% en exámenes, contratos OpenAPI en GitHub y suplencias.' },
  { id: 'R07', title: 'Reprogramación de acceso al local', prob: 'Baja', impact: 'Alto', owner: 'Leonardo Gamboa', mitigation: 'Carta de compromiso, trabajo en horas valle y restaurante respaldo en San Miguel.' },
];

export const OKRS_DATA = [
  {
    objId: 'O1',
    objective: 'Optimizar la preparación y el despacho coordinado de pedidos en restaurantes familiares',
    leader: 'Guillermo Arturo Howard Robles',
    krs: [
      {
        id: 'KR1',
        target: 'Reducir ≥ 15% el makespan con FJSSP frente a FIFO',
        formula: '(Makespan FIFO − Makespan FJSSP) / Makespan FIFO × 100',
        initiatives: ['Modelar operaciones, precedencias y estaciones', 'Implementar FJSSP + batching compatible', 'Comparativa reproducible FIFO/FJSSP'],
        status: 'Validado en hora punta/lotes sim. (piloto pendiente)',
      },
      {
        id: 'KR2',
        target: 'Reducir ≥ 20% la dispersión temporal promedio por mesa',
        formula: '(Dispersión manual − Dispersión KDS) / Dispersión manual × 100',
        initiatives: ['Construir línea base de horas de entrega', 'Integrar ETA, temporizadores y avisos de oleada', 'Comparar antes/después en turnos piloto'],
        status: 'Demo 4 mesas: 41.19 → 16.39 min (-60.2%; piloto pendiente)',
      },
    ],
  },
  {
    objId: 'O2',
    objective: 'Conseguir que el personal adopte una solución KDS confiable y útil para su trabajo diario',
    leader: 'Leonardo Gamboa',
    krs: [
      {
        id: 'KR3',
        target: 'Alcanzar ≥ 90% de satisfacción general (+ SUS > 80 pts separado)',
        formula: 'Respuestas favorables (4–5 en escala 1–5) / Respuestas válidas × 100',
        initiatives: ['Validar recepción y cambio de estado con chef', 'Capacitar con guía breve y comanda completa', 'Aplicar encuesta Likert y cuestionario SUS por separado'],
        status: 'Pendiente de piloto en campo',
      },
      {
        id: 'KR4',
        target: 'Obtener MAPE < 15% en predicciones ETA frente a tiempos reales',
        formula: 'Promedio(|ETA − tiempo real| / tiempo real) × 100 (t > 0)',
        initiatives: ['Depurar tiempos y separar train/eval', 'Ajustar FM 2.º orden y contrastar con base', 'Auditar desviaciones mayores en vivo'],
        status: 'fm-v1.0 train/test: MAPE 13.31%, R² 0.9021 (piloto pendiente)',
      },
    ],
  },
];

export const LESSONS_LEARNED = [
  {
    id: 'LA1',
    owner: 'Italo Verona',
    category: 'Cronograma y Comunicaciones',
    title: 'Estimación de consolidación de entrevistas',
    detail: 'El 3er avance (13/11/2026 12:00) se entregó a las 16:30 (+270 min) por subestimar la consolidación de entrevistas del Cap. 10. Se incorporó revisión interna ≥ 1 día antes.',
  },
  {
    id: 'LA2',
    owner: 'Italo Verona',
    category: 'Integración y Cronograma',
    title: 'Control de versiones del cronograma maestro',
    detail: 'Se detectaron 3 fechas de cierre (20/11 restricción inicial, 27/11 Hito 10, 30/11 acordada vigente: +3 días). Se estableció versionado formal conservando línea base.',
  },
  {
    id: 'LA3',
    owner: 'Guillermo Howard',
    category: 'Calidad y Alcance',
    title: 'Diferenciación precisa de MAE (min) vs. MAPE (%)',
    detail: 'Actualización CT02: se corrigió el umbral porcentual asignado erróneamente a MAE, fijando MAPE < 15%, MAE en minutos y R² ≥ 0.85 como criterio de evaluación.',
  },
  {
    id: 'LA4',
    owner: 'Guillermo Howard',
    category: 'Costos e Integración',
    title: 'Conciliación de consolidados presupuestales',
    detail: 'Se identificaron diferencias documentales entre detalle MOD (S/ 37,750 vs. S/ 37,600) y RBS (S/ 41,028 vs. S/ 39,028), adoptando una fuente única de cálculo.',
  },
  {
    id: 'LA5',
    owner: 'Leonardo Gamboa',
    category: 'Interesados y Campo',
    title: 'Dependencias críticas de información de campo',
    detail: 'Consolidar cada entrevista inmediatamente tras su realización, confirmar disponibilidad previa y mantener evidencias trazables antes de redactar entregas.',
  },
  {
    id: 'LA6',
    owner: 'Leonardo Gamboa',
    category: 'Calidad y Validación UX',
    title: 'Separar metas de resultados y satisfacción vs. SUS',
    detail: 'El puntaje SUS (> 80) mide usabilidad percibida y no equivale a % de satisfacción (≥ 90%). Se aplican instrumentos separados y no se declaran logros antes del piloto.',
  },
];

export const TRANSFER_ASSETS = [
  { asset: 'Código móvil y backend', delivery: 'Repositorio privado / ZIP etiquetado con README y lockfile', verification: 'Clonado y ejecución reproducible' },
  { asset: 'APK Android', delivery: 'Archivo versionado con checksum SHA-256', verification: 'Instalación y prueba por rol/estación' },
  { asset: 'BD y migraciones', delivery: 'Esquema SQLite/PostgreSQL y respaldo anonimizado', verification: 'Restauración e integridad verificada' },
  { asset: 'Modelo FM y solver FJSSP', delivery: 'Pesos serializados, configuración y scripts', verification: 'Inferencia y plan con entradas conocidas' },
  { asset: 'Manuales y evidencias', delivery: 'Manual usuario, despliegue, OpenAPI y reportes PDF', verification: 'Acta de verificación de entrega' },
  { asset: 'Credenciales y servicios', delivery: 'Entrega por canal separado y rotación de secretos', verification: 'Confirmación de acceso y limpieza' },
];

export const SQLITE_DISHES = [
  { dish: 'Causa limeña', ops: 'Armado (4 min) + Emplatado (2 min)', totalWorkMin: 6.0, stations: 'Fríos / Emplatado' },
  { dish: 'Ceviche clásico', ops: 'Corte y marinado (5 min) + Emplatado (2 min)', totalWorkMin: 7.0, stations: 'Fríos / Emplatado' },
  { dish: 'Lomo saltado', ops: 'Salteado (6 min) + Papas (5.5 min) + Integración/Emplatado (2 min)', totalWorkMin: 13.5, stations: 'Plancha + Freidora + Empl.' },
  { dish: 'Milanesa con papas', ops: 'Dorado (6.5 min) + Papas (5.5 min) + Emplatado (1.5 min)', totalWorkMin: 13.5, stations: 'Freidora + Plancha + Empl.' },
  { dish: 'Parrillada familiar', ops: 'Asado (12 min) + Papas (7 min) + Corte/Emplatado (3 min)', totalWorkMin: 22.0, stations: 'Parrilla + Freidora + Empl.' },
  { dish: 'Suspiro limeño', ops: 'Servido (2.5 min)', totalWorkMin: 2.5, stations: 'Fríos / Emplatado' },
];

export const REDUCTION_LIMITS = [
  {
    id: 'fisico',
    title: 'Tiempo físico e inocuidad alimentaria',
    owner: 'Guillermo',
    detail: 'El software organiza colas, pero no acelera la cocción térmica ni el sellado de carnes (ej. ~20 min físicos irreductibles en una orden compleja de 40 min).',
  },
  {
    id: 'capacidad',
    title: 'Capacidad física y equipos',
    owner: 'Guillermo',
    detail: 'Cocina Flujo no aumenta el número de hornillas de una parrilla ni reemplaza un equipo averiado durante el turno.',
  },
  {
    id: 'insumos',
    title: 'Disponibilidad de insumos (Mise en place)',
    owner: 'Guillermo',
    detail: 'Si faltan ingredientes pre-cortados o materia prima en cocina, el sistema no puede compensar el desabastecimiento.',
  },
  {
    id: 'layout',
    title: 'Distribución física y dotación de personal',
    owner: 'Guillermo',
    detail: 'Una vez eliminadas las esperas evitables, seguir bajando el tiempo requiere más personal, mejor mise en place o rediseño de cocina.',
  },
  {
    id: 'registro',
    title: 'Disciplina de registro táctil oportuno',
    owner: 'Leonardo',
    detail: 'Si el cocinero marca «Iniciar» o «Completar» mucho después de lo real, FJSSP y FM trabajan con estado desactualizado.',
  },
];
