import type { Timestamp } from 'firebase/firestore';

export type OperationMode = 'terrestre' | 'lacustre';
export type GangOperationMode = 'terrestre' | 'lacustre' | 'mixta';

export type DestacamentoId =
  | 'CZGNB-23'
  | 'D-231'
  | 'DCR-23-1'
  | 'DESUR-23'
  | 'UESV-23';

export const EMERGENCY_CALL_CONTACTS = {
  ven911: {
    label: '911',
    fullLabel: 'VEN-911 Emergencias',
    phone: '911',
  },
  siipol: {
    label: 'SIIPOL',
    fullLabel: 'SIIPOL — Verificación Policial (CICPC Trujillo)',
    phone: '+58 272-2361540',
  },
} as const;

export type ZoneUnitLevel =
  | 'comando_zona'
  | 'destacamento'
  | 'compania'
  | 'puesto_pac';

export type ZoneUnitStatus = 'operativo' | 'alerta' | 'reforzado' | 'inactivo';

export interface ZoneUnit {
  id: string;
  ownerId: string;
  codigo: string;
  nombre: string;
  nivel: ZoneUnitLevel;
  destacamento: DestacamentoId;
  compania: string;
  municipio: string;
  sector: string;
  modalidad: GangOperationMode;
  comandante: string;
  telefono: string;
  frecuenciaRadio: string;
  efectivosGuardia: number;
  estadoOperativo: ZoneUnitStatus;
  lat: number;
  lng: number;
  notas: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface DestacamentoMeta {
  id: DestacamentoId;
  shortLabel: string;
  nombreCompleto: string;
  sede: string;
  municipioSede: string;
  mision: string;
  prefijoComision: string;
  lat: number;
  lng: number;
  badgeClass: string;
  borderClass: string;
  markerClass: string;
  dotClass: string;
  accentText: string;
}

export const DESTACAMENTO_META: Record<DestacamentoId, DestacamentoMeta> = {
  'CZGNB-23': {
    id: 'CZGNB-23',
    shortLabel: 'CZGNB-23',
    nombreCompleto: 'Comando de Zona Nro. 23 de la GNB — Estado Trujillo',
    sede: 'Sector Santa Cruz — Valera',
    municipioSede: 'Valera',
    mision: 'Estado Mayor, Comando, Control Estratégico y Despacho General del Estado Trujillo.',
    prefijoComision: 'CZ23',
    lat: 9.3368,
    lng: -70.6062,
    badgeClass: 'bg-[#7A142B] text-rose-50 border border-rose-400/75',
    borderClass: 'border-rose-500/60',
    markerClass: 'bg-[#7A142B] border-amber-300 text-white',
    dotClass: 'bg-[#9F1239]',
    accentText: 'text-rose-300',
  },
  'D-231': {
    id: 'D-231',
    shortLabel: 'D-231',
    nombreCompleto: 'Destacamento Nro. 231 (Seguridad Territorial y Vial)',
    sede: 'Antiguo Aeropuerto — La Hoyada, San Rafael de Carvajal',
    municipioSede: 'San Rafael de Carvajal',
    mision: 'Control territorial, Puntos de Atención al Ciudadano (PAC) en ejes viales, zona alta (Boconó, Carache) y Troncal 001 Norte.',
    prefijoComision: 'D231',
    lat: 9.3408,
    lng: -70.5841,
    badgeClass: 'bg-emerald-950/90 text-emerald-200 border border-emerald-500/70',
    borderClass: 'border-emerald-500/60',
    markerClass: 'bg-emerald-800 border-emerald-300 text-white',
    dotClass: 'bg-emerald-500',
    accentText: 'text-emerald-300',
  },
  'DCR-23-1': {
    id: 'DCR-23-1',
    shortLabel: 'DCR 23-1',
    nombreCompleto: 'Destacamento de Comandos Rurales Nro. 23-1 (La Ceiba)',
    sede: 'Santa Apolonia / Valle Verde — Municipio La Ceiba',
    municipioSede: 'La Ceiba',
    mision: 'Operaciones rurales agropecuarias, eje panamericano sur y vigilancia lacustre en la costa oriental del Lago de Maracaibo.',
    prefijoComision: 'DCR231',
    lat: 9.4685,
    lng: -71.0665,
    badgeClass: 'bg-sky-950/90 text-sky-200 border border-sky-500/70',
    borderClass: 'border-sky-500/60',
    markerClass: 'bg-sky-800 border-sky-300 text-white',
    dotClass: 'bg-sky-400',
    accentText: 'text-sky-300',
  },
  'DESUR-23': {
    id: 'DESUR-23',
    shortLabel: 'DESUR-23',
    nombreCompleto: 'Destacamento de Seguridad Urbana Nro. 23',
    sede: 'Sector Jalisco — Municipio Motatán',
    municipioSede: 'Motatán',
    mision: 'Seguridad urbana, patrullaje metropolitano, orden público y Cuadrantes de Paz en Valera, Motatán, Carvajal y Trujillo Capital.',
    prefijoComision: 'DESUR23',
    lat: 9.3832,
    lng: -70.5978,
    badgeClass: 'bg-amber-950/90 text-amber-200 border border-amber-500/70',
    borderClass: 'border-amber-500/60',
    markerClass: 'bg-amber-700 border-amber-200 text-white',
    dotClass: 'bg-amber-400',
    accentText: 'text-amber-300',
  },
  'UESV-23': {
    id: 'UESV-23',
    shortLabel: 'UESV-23',
    nombreCompleto: 'Unidad Especial de Seguridad Vial (UESV-23)',
    sede: 'Autopista Eje Vial Valera–Trujillo — Pampanito',
    municipioSede: 'Pampanito',
    mision: 'Patrullaje vial especializado, control de Troncal 001 (Panamericana), Troncal 007 y Eje Vial, prevención de siniestros y auxilio vial en el Estado Trujillo.',
    prefijoComision: 'UESV23',
    lat: 9.4068,
    lng: -70.4995,
    badgeClass: 'bg-yellow-400 text-slate-950 border border-yellow-200',
    borderClass: 'border-yellow-400/75',
    markerClass: 'bg-yellow-400 border-yellow-100 text-slate-950',
    dotClass: 'bg-yellow-400',
    accentText: 'text-yellow-300',
  },
};

export const OPERATIONAL_DESTACAMENTOS: DestacamentoId[] = [
  'D-231',
  'DCR-23-1',
  'DESUR-23',
  'UESV-23',
];

const DESTACAMENTO_ALIASES: Record<string, DestacamentoId> = {
  'CZGNB-23': 'CZGNB-23',
  'CZGNB23': 'CZGNB-23',
  'CZ-23': 'CZGNB-23',
  'CZ23': 'CZGNB-23',
  'D-231': 'D-231',
  'D231': 'D-231',
  'D 231': 'D-231',
  'DCR-23-1': 'DCR-23-1',
  'DCR 23-1': 'DCR-23-1',
  'DCR23-1': 'DCR-23-1',
  'DCR231': 'DCR-23-1',
  'DESUR-23': 'DESUR-23',
  'DESUR 23': 'DESUR-23',
  'DESUR23': 'DESUR-23',
  'UESV-23': 'UESV-23',
  'UESV 23': 'UESV-23',
  'UESV23': 'UESV-23',
  'UESV': 'UESV-23',
};

export function normalizeDestacamentoId(
  value: unknown,
  fallback: DestacamentoId = 'CZGNB-23'
): DestacamentoId {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  if (Object.prototype.hasOwnProperty.call(DESTACAMENTO_META, trimmed)) {
    return trimmed as DestacamentoId;
  }
  const upper = trimmed.toUpperCase().replace(/\s+/g, ' ');
  return DESTACAMENTO_ALIASES[upper] ?? fallback;
}

export function getDestacamentoMeta(
  value?: string | null,
  fallback: DestacamentoId = 'CZGNB-23'
): DestacamentoMeta {
  const id = normalizeDestacamentoId(value, fallback);
  return DESTACAMENTO_META[id] ?? DESTACAMENTO_META[fallback] ?? DESTACAMENTO_META['CZGNB-23'];
}

export const ZONE_UNIT_LEVEL_LABELS: Record<ZoneUnitLevel, string> = {
  comando_zona: 'Comando de Zona (Sede HQ)',
  destacamento: 'Destacamento (Sede)',
  compania: 'Compañía',
  puesto_pac: 'Puesto / PAC',
};

export const ZONE_UNIT_STATUS_LABELS: Record<ZoneUnitStatus, string> = {
  operativo: 'Operativo Normal',
  alerta: 'En Alerta / Novedad',
  reforzado: 'Reforzado',
  inactivo: 'Temporalmente Inactivo',
};

export type CommissionStatus =
  | 'activa'
  | 'en_curso'
  | 'apoyo_requerido'
  | 'finalizada';

export type CommissionOutcomeCategory =
  | 'sin_novedad'
  | 'con_detenidos'
  | 'incautacion_retencion'
  | 'apoyo_prestado'
  | 'novedad_reportada'
  | 'suspendida_reprogramada';

export type IncidentType =
  // Delitos Graves / Contra las Personas (Homicidios y Violentos)
  | 'homicidio'
  | 'femicidio'
  | 'lesiones_graves'
  | 'enfrentamiento'
  | 'secuestro'
  // Seguridad Ciudadana (Delitos más recurrentes en Venezuela)
  | 'posesion_trafico_drogas'
  | 'porte_ilicito_arma'
  | 'persona_solicitada'
  | 'robo'
  | 'hurto_generico'
  | 'hurto_vehiculo'
  | 'extorsion'
  | 'violencia_genero'
  | 'lesiones_personales'
  | 'estafa_delito_informatico'
  | 'hurto_material_estrategico'
  | 'contrabando_combustible'
  | 'abigeato'
  | 'trafico'
  | 'resistencia_autoridad'
  | 'usurpacion_invasion'
  | 'pirateria_lacustre'
  | 'sospechoso'
  // Seguridad Vial y Accidentes de Tránsito
  | 'accidente_colision'
  | 'accidente_volcamiento'
  | 'accidente_arrollamiento'
  | 'accidente_moto'
  | 'obstruccion_vial'
  | 'infraccion_vial_grave'
  // Delitos en Materia Ambiental
  | 'tala_ilegal'
  | 'incendio_forestal'
  | 'mineria_ilegal'
  | 'contaminacion_hidrica'
  | 'trafico_fauna'
  | 'desechos_toxicos'
  // Orden Público, Manifestaciones y Cierres de Vías por Servicios Públicos
  | 'manifestacion_pacifica'
  | 'manifestacion_violenta'
  | 'cierre_via_servicios'
  | 'cierre_via_gremial'
  | 'falla_servicio_critico';

export type DrugWeightUnit = 'g' | 'kg';

export type IncidentCategoryGroup =
  | 'violento'
  | 'vial'
  | 'orden_publico'
  | 'seguridad'
  | 'ambiental';

export type RoadAccessStatus =
  | 'cerrado_total'
  | 'paso_parcial'
  | 'paso_intermitente'
  | 'via_libre';

export type IncidentSeverity = 'baja' | 'media' | 'alta' | 'critica';
export type IncidentStatus = 'abierta' | 'en_atencion' | 'cerrada';

export type PatrolCondition =
  | 'sin_novedad'
  | 'control_vial'
  | 'manifestacion_cierre'
  | 'actividad_sospechosa'
  | 'presencia_irregular'
  | 'via_obstruida'
  | 'riesgo_alto';

export type TrafficFlow = 'nulo' | 'bajo' | 'moderado' | 'alto';
export type LightingCondition = 'diurno' | 'buena' | 'deficiente' | 'nula';

export type ThreatLevel = 'moderado' | 'alto' | 'critico';

export type FriendlyAgency =
  | 'PNB'
  | 'CICPC'
  | 'POLICIA_ESTADAL'
  | 'POLICIA_MUNICIPAL'
  | 'SEBIN'
  | 'DGCIM'
  | 'SIPET'
  | 'CONAS'
  | 'GNB'
  | 'GUARDACOSTAS'
  | 'ZODI'
  | 'EJERCITO'
  | 'MILICIA'
  | 'PROTECCION_CIVIL'
  | 'BOMBEROS'
  | 'HOSPITAL'
  | 'CENTRO_SALUD'
  | 'GOBERNACION'
  | 'ALCALDIA';

export type FriendlyAgencyGroup =
  | 'seguridad'
  | 'fanb'
  | 'emergencias'
  | 'salud'
  | 'gobierno';

export const AGENCY_GROUP_ORDER: FriendlyAgencyGroup[] = [
  'seguridad',
  'fanb',
  'emergencias',
  'salud',
  'gobierno',
];

export const AGENCY_GROUP_LABELS: Record<FriendlyAgencyGroup, string> = {
  seguridad: 'Seguridad Ciudadana e Inteligencia',
  fanb: 'FANB / ZODI / Ejército / Milicia',
  emergencias: 'Protección Civil y Bomberos',
  salud: 'Hospitales y Centros de Salud',
  gobierno: 'Gobernación y Alcaldías',
};

export const AGENCY_GROUP_SHORT_LABELS: Record<FriendlyAgencyGroup, string> = {
  seguridad: 'Seguridad',
  fanb: 'FANB / ZODI',
  emergencias: 'PC / Bomberos',
  salud: 'Salud',
  gobierno: 'Gobierno',
};

export function getFriendlyAgencyGroup(agency: FriendlyAgency): FriendlyAgencyGroup {
  switch (agency) {
    case 'ZODI':
    case 'EJERCITO':
    case 'MILICIA':
      return 'fanb';
    case 'PROTECCION_CIVIL':
    case 'BOMBEROS':
      return 'emergencias';
    case 'HOSPITAL':
    case 'CENTRO_SALUD':
      return 'salud';
    case 'GOBERNACION':
    case 'ALCALDIA':
      return 'gobierno';
    default:
      return 'seguridad';
  }
}

export interface PersonnelMember {
  grado: string;
  nombre: string;
  cedula: string;
  rol: string;
}

export interface WeaponAssignment {
  tipo: string;
  serial: string;
  municion: string;
  asignadoA: string;
}

export interface GpsTrailPoint {
  lat: number;
  lng: number;
  ts: number;
}

export interface LiveLocation {
  id: string;
  uid: string;
  ownerId: string;
  displayName: string;
  commissionId: string;
  commissionCodigo: string;
  lat: number;
  lng: number;
  accuracyMeters: number;
  speedKmh: number;
  enComision: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Commission {
  id: string;
  ownerId: string;
  codigo: string;
  nombre: string;
  modalidad: OperationMode;
  estado: CommissionStatus;
  jefeGrado: string;
  jefeNombre: string;
  jefeCedula: string;
  jefeTelefono: string;
  efectivos: PersonnelMember[];
  vehiculoTipo: string;
  vehiculoPlaca: string;
  armamento: WeaponAssignment[];
  sector: string;
  cuadrantePaz?: string;
  destacamento?: DestacamentoId;
  compania?: string;
  puesto?: string;
  lat: number;
  lng: number;
  alertaApoyo: boolean;
  motivoAlerta: string;
  notas: string;
  autorizadaPor?: string;
  resultadoCategoria?: CommissionOutcomeCategory;
  resultadoResumen?: string;
  detenidosCount?: number;
  incautacionesResumen?: string;
  finalizadaPor?: string;
  finalizadaPorUid?: string;
  finalizadaAt?: Timestamp;
  gpsTrail?: GpsTrailPoint[];
  armamentoRetornadoConforme?: boolean;
  novedadArmamentoRetorno?: string;
  vistoBuenoPor?: string;
  vistoBuenoPorUid?: string;
  vistoBuenoAt?: Timestamp;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Incident {
  id: string;
  ownerId: string;
  titulo: string;
  tipo: IncidentType;
  severidad: IncidentSeverity;
  modalidad: OperationMode;
  sector: string;
  municipio: string;
  parroquia?: string;
  cuadrantePaz?: string;
  destacamento?: DestacamentoId;
  compania?: string;
  puesto?: string;
  descripcion: string;
  commissionId: string;
  reportadoPor: string;
  lat: number;
  lng: number;
  estado: IncidentStatus;
  fallecidos?: number;
  lesionados?: number;
  vehiculosInvolucrados?: number;
  causaProbable?: string;
  viaAfectada?: string;
  placasInvolucradas?: string;
  servicioPublico?: string;
  personasConcentradas?: number;
  pasoHabilitado?: RoadAccessStatus;
  detenidosCount?: number;
  // Ficha Drogas
  drogaTipo?: string;
  drogaPresentacion?: string;
  drogaPeso?: number;
  drogaUnidad?: DrugWeightUnit;
  drogaCantidad?: number;
  // Ficha Arma de Fuego
  armaTipo?: string;
  armaMarca?: string;
  armaCalibre?: string;
  armaSerial?: string;
  armaConMunicion?: boolean;
  armaCantidadMunicion?: number;
  // Ficha Persona Solicitada
  solicitadoNombre?: string;
  solicitadoCedula?: string;
  solicitadoTribunal?: string;
  solicitadoCausa?: string;
  solicitadoFechaOrden?: string;
  // Ficha Vehículos / Bienes / Mercancía
  vehiculoDetalle?: string;
  bienesAfectados?: string;
  fotoDataUrl?: string;
  fotoCoordenadas?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface PatrolPoint {
  id: string;
  ownerId: string;
  titulo: string;
  sector: string;
  municipio: string;
  cuadrantePaz?: string;
  destacamento?: DestacamentoId;
  compania?: string;
  puesto?: string;
  modalidad: OperationMode;
  commissionId: string;
  patrulladoPor: string;
  condicionSector: PatrolCondition;
  flujoVehicular: TrafficFlow;
  iluminacion: LightingCondition;
  caracteristicasVistas: string;
  lat: number;
  lng: number;
  fotoDataUrl: string;
  fotoCoordenadas: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface GangZone {
  id: string;
  ownerId: string;
  nombre: string;
  alias: string;
  nivelAmenaza: ThreatLevel;
  modalidad: GangOperationMode;
  sector: string;
  delitos: string[];
  recomendacionTactica: string;
  lat: number;
  lng: number;
  radioKm: number;
  activa: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FriendlyForce {
  id: string;
  ownerId: string;
  nombre: string;
  organismo: FriendlyAgency;
  sector: string;
  telefono: string;
  frecuenciaRadio: string;
  capacidad: string;
  lat: number;
  lng: number;
  disponible: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type VerificationEntityType = 'persona' | 'vehiculo';
export type WantedDangerLevel = 'media' | 'alta' | 'extrema';
export type WantedStatus = 'solicitado' | 'capturado_recuperado';
export type VerificationResult =
  | 'sin_novedad'
  | 'solicitado'
  | 'observacion_tactica'
  | 'retenido';

export interface WantedRecord {
  id: string;
  ownerId: string;
  tipo: VerificationEntityType;
  identificador: string;
  nombreDescripcion: string;
  aliasOSecundario: string;
  delito: string;
  expediente: string;
  organismoSolicitante: string;
  peligrosidad: WantedDangerLevel;
  estado: WantedStatus;
  notas: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface VerificationLog {
  id: string;
  ownerId: string;
  tipo: VerificationEntityType;
  identificador: string;
  nombreDescripcion: string;
  datoSecundario: string;
  conductorAsociado: string;
  resultado: VerificationResult;
  wantedRecordId: string;
  motivoRequerimiento: string;
  commissionId: string;
  verificadoPor: string;
  sector: string;
  lat: number;
  lng: number;
  observaciones: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type ShiftTurnType = '24h' | 'diurno' | 'nocturno';

export interface ShiftHandover {
  id: string;
  ownerId: string;
  destacamento: DestacamentoId;
  turno: ShiftTurnType;
  oficialSaliente: string;
  oficialSalienteCedula: string;
  oficialEntrante: string;
  oficialEntranteCedula: string;
  comisionesActivasCount: number;
  comisionesActivasResumen: string;
  efectivosEnCampo: number;
  armasEnCampo: number;
  novedadesAbiertasCount: number;
  armamentoNovedadCount: number;
  observacionesRelevo: string;
  recibidoPor?: string;
  recibidoPorUid?: string;
  recibidoAt?: Timestamp;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export const SHIFT_TURN_LABELS: Record<ShiftTurnType, string> = {
  '24h': 'Guardia 24 Horas',
  diurno: 'Turno Diurno',
  nocturno: 'Turno Nocturno',
};

export const PHONE_REGEX = /^\+?[0-9\-\s]{7,20}$/;

export const TRUJILLO_BOUNDS = {
  minLat: 8.5,
  maxLat: 10.5,
  minLng: -72.0,
  maxLng: -69.5,
} as const;

export const TRUJILLO_MUNICIPALITIES = [
  'La Ceiba',
  'Sucre',
  'Miranda',
  'Rafael Rangel',
  'Andrés Bello',
  'Bolívar',
  'Motatán',
  'Valera',
  'San Rafael de Carvajal',
  'Escuque',
  'Trujillo',
  'Pampán',
  'Pampanito',
  'Boconó',
  'Carache',
  'Candelaria',
  'Monte Carmelo',
  'Urdaneta',
  'José Felipe Márquez Cañizales',
  'Juan Vicente Campo Elías',
];

export const TRUJILLO_PARROQUIAS_BY_MUNICIPIO: Record<string, string[]> = {
  'Andrés Bello': ['Santa Isabel', 'Araguaney', 'El Jaguito', 'La Esperanza'],
  'Boconó': [
    'Boconó',
    'El Carmen',
    'Mosquey',
    'Ayacucho',
    'Burbusay',
    'General Ribas',
    'Guaramacal',
    'Vega de Guaramacal',
    'Monseñor Jáuregui',
    'Rafael Rangel',
    'San Miguel',
    'San José',
  ],
  'Bolívar': ['Sabana Grande', 'Cheregüé', 'Granados'],
  'Candelaria': [
    'Chejendé',
    'Arnoldo Gabaldón',
    'Bolivia',
    'Carrillo',
    'Cegarra',
    'Manuel Salvador Ulloa',
    'San José',
  ],
  'Carache': ['Carache', 'La Concepción', 'Cuicas', 'Panamericana', 'Santa Cruz'],
  'Escuque': ['Escuque', 'La Unión', 'Santa Rita', 'Sabana Libre'],
  'José Felipe Márquez Cañizales': ['El Socorro', 'Los Caprichos', 'Antonio José de Sucre'],
  'Juan Vicente Campo Elías': ['Campo Elías', 'Arnoldo Gabaldón'],
  'La Ceiba': ['Santa Apolonia', 'El Progreso', 'La Ceiba', 'Tres de Febrero'],
  'Miranda': ['El Dividive', 'Agua Santa', 'Agua Caliente', 'El Cenizo', 'Valerita'],
  'Monte Carmelo': ['Monte Carmelo', 'Buena Vista', 'Santa María del Horcón'],
  'Motatán': ['Motatán', 'El Baño', 'Jalisco'],
  'Pampán': ['Pampán', 'Flor de Patria', 'La Paz', 'Santa Ana'],
  'Pampanito': ['Pampanito', 'La Concepción', 'Pampanito II'],
  'Rafael Rangel': ['Betijoque', 'José Gregorio Hernández', 'La Pueblita', 'Los Cedros'],
  'San Rafael de Carvajal': [
    'Carvajal',
    'Campo Alegre',
    'Antonio Nicolás Briceño',
    'José Leonardo Suárez',
  ],
  'Sucre': ['Sabana de Mendoza', 'Junín', 'Valmore Rodríguez', 'El Paraíso'],
  'Trujillo': [
    'Andrés Linares',
    'Chiquinquirá',
    'Cristóbal Mendoza',
    'Cruz Carrillo',
    'Matriz',
    'Monseñor Carrillo',
    'Tres Esquinas',
  ],
  'Urdaneta': [
    'La Quebrada',
    'Cabimbú',
    'Jajó',
    'La Mesa de Esnujaque',
    'Santiago',
    'Tuñame',
  ],
  'Valera': [
    'Juan Ignacio Montilla',
    'La Beatriz',
    'La Puerta',
    'Mendoza del Valle de Momboy',
    'Mercedes Díaz',
    'San Luis',
  ],
};

export const TRUJILLO_SECTORS: Array<{
  label: string;
  municipio: string;
  lat: number;
  lng: number;
  modalidad: OperationMode;
  destacamento?: DestacamentoId;
}> = [
  { label: 'Sede CZGNB-23 (Santa Cruz, Valera)', municipio: 'Valera', lat: 9.3368, lng: -70.6062, modalidad: 'terrestre', destacamento: 'CZGNB-23' },
  { label: 'Sede D-231 — Antiguo Aeropuerto Carvajal', municipio: 'San Rafael de Carvajal', lat: 9.3408, lng: -70.5841, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'Sede DESUR-23 — Sector Jalisco, Motatán', municipio: 'Motatán', lat: 9.3832, lng: -70.5978, modalidad: 'terrestre', destacamento: 'DESUR-23' },
  { label: 'Sede Unidad Especial de Seguridad Vial (UESV-23) — Eje Vial Pampanito', municipio: 'Pampanito', lat: 9.4068, lng: -70.4995, modalidad: 'terrestre', destacamento: 'UESV-23' },
  { label: 'Sede DCR 23-1 — Santa Apolonia, La Ceiba', municipio: 'La Ceiba', lat: 9.4685, lng: -71.0665, modalidad: 'terrestre', destacamento: 'DCR-23-1' },
  { label: 'Puerto La Ceiba — Costa Lacustre', municipio: 'La Ceiba', lat: 9.4662, lng: -71.0845, modalidad: 'lacustre', destacamento: 'DCR-23-1' },
  { label: 'Muelle Moporo / Tomoporo (Lago)', municipio: 'La Ceiba', lat: 9.5750, lng: -71.1050, modalidad: 'lacustre', destacamento: 'DCR-23-1' },
  { label: 'PAC Sabana de Mendoza (Eje Panamericano)', municipio: 'Sucre', lat: 9.4375, lng: -70.7745, modalidad: 'terrestre', destacamento: 'DCR-23-1' },
  { label: 'El Dividive — Miranda', municipio: 'Miranda', lat: 9.4795, lng: -70.7420, modalidad: 'terrestre', destacamento: 'DCR-23-1' },
  { label: 'PAC Agua Viva — Troncal 001 Norte', municipio: 'Miranda', lat: 9.5355, lng: -70.6650, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'PAC El Gallo — Límite Trujillo / Zulia', municipio: 'Miranda', lat: 9.6410, lng: -70.8220, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'Betijoque — Rafael Rangel', municipio: 'Rafael Rangel', lat: 9.3761, lng: -70.7336, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'PAC Chiquiao — Eje La Puerta / Valera', municipio: 'Valera', lat: 9.1930, lng: -70.6685, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'Valera — Zona Urbana Metropolitana', municipio: 'Valera', lat: 9.3178, lng: -70.6036, modalidad: 'terrestre', destacamento: 'DESUR-23' },
  { label: 'Trujillo Capital — Eje Vial', municipio: 'Trujillo', lat: 9.3667, lng: -70.4369, modalidad: 'terrestre', destacamento: 'DESUR-23' },
  { label: 'PAC El Cruce — Flor de Patria (Pampán)', municipio: 'Pampán', lat: 9.4422, lng: -70.4767, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'Candelaria / Monay — Cemento Andino', municipio: 'Candelaria', lat: 9.5470, lng: -70.4380, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'Carache — Eje Límite Lara', municipio: 'Carache', lat: 9.6312, lng: -70.2285, modalidad: 'terrestre', destacamento: 'D-231' },
  { label: 'PAC Boconó / Mosquey — Zona Alta', municipio: 'Boconó', lat: 9.2539, lng: -70.2489, modalidad: 'terrestre', destacamento: 'D-231' },
];

export const COMMISSION_STATUS_LABELS: Record<CommissionStatus, string> = {
  activa: 'Desplegada',
  en_curso: 'En Operación',
  apoyo_requerido: 'Requiere Apoyo',
  finalizada: 'Finalizada',
};

export const COMMISSION_OUTCOME_LABELS: Record<CommissionOutcomeCategory, string> = {
  sin_novedad: 'Sin Novedad (Misión Cumplida)',
  con_detenidos: 'Procedimiento con Detenidos',
  incautacion_retencion: 'Incautación / Retención',
  apoyo_prestado: 'Apoyo / Auxilio Prestado',
  novedad_reportada: 'Con Novedad Reportada',
  suspendida_reprogramada: 'Suspendida / Reprogramada',
};

export const COMMISSION_OUTCOME_STYLES: Record<CommissionOutcomeCategory, string> = {
  sin_novedad: 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40',
  con_detenidos: 'bg-red-950/80 text-red-200 border border-red-500/50',
  incautacion_retencion: 'bg-amber-950/80 text-amber-200 border border-amber-500/50',
  apoyo_prestado: 'bg-sky-950/80 text-sky-200 border border-sky-500/50',
  novedad_reportada: 'bg-orange-950/80 text-orange-200 border border-orange-500/50',
  suspendida_reprogramada: 'bg-slate-800/90 text-slate-300 border border-slate-600/50',
};

export const VIOLENT_INCIDENT_TYPES: IncidentType[] = [
  'homicidio',
  'femicidio',
  'lesiones_graves',
  'enfrentamiento',
  'secuestro',
];

export const TRAFFIC_INCIDENT_TYPES: IncidentType[] = [
  'accidente_colision',
  'accidente_volcamiento',
  'accidente_arrollamiento',
  'accidente_moto',
  'obstruccion_vial',
  'infraccion_vial_grave',
];

export const SECURITY_INCIDENT_TYPES: IncidentType[] = [
  'posesion_trafico_drogas',
  'porte_ilicito_arma',
  'persona_solicitada',
  'robo',
  'hurto_generico',
  'hurto_vehiculo',
  'extorsion',
  'violencia_genero',
  'lesiones_personales',
  'estafa_delito_informatico',
  'hurto_material_estrategico',
  'contrabando_combustible',
  'abigeato',
  'trafico',
  'resistencia_autoridad',
  'usurpacion_invasion',
  'pirateria_lacustre',
  'sospechoso',
];

export const ENVIRONMENTAL_INCIDENT_TYPES: IncidentType[] = [
  'tala_ilegal',
  'incendio_forestal',
  'mineria_ilegal',
  'contaminacion_hidrica',
  'trafico_fauna',
  'desechos_toxicos',
];

export const PUBLIC_ORDER_INCIDENT_TYPES: IncidentType[] = [
  'cierre_via_servicios',
  'manifestacion_pacifica',
  'manifestacion_violenta',
  'cierre_via_gremial',
  'falla_servicio_critico',
];

export function isEnvironmentalIncidentType(tipo: IncidentType): boolean {
  return ENVIRONMENTAL_INCIDENT_TYPES.includes(tipo);
}

export function isTrafficIncidentType(tipo: IncidentType): boolean {
  return TRAFFIC_INCIDENT_TYPES.includes(tipo);
}

export function isViolentIncidentType(tipo: IncidentType): boolean {
  return VIOLENT_INCIDENT_TYPES.includes(tipo);
}

export function isPublicOrderIncidentType(tipo: IncidentType): boolean {
  return PUBLIC_ORDER_INCIDENT_TYPES.includes(tipo);
}

export function getIncidentCategory(tipo: IncidentType): IncidentCategoryGroup {
  if (isPublicOrderIncidentType(tipo)) return 'orden_publico';
  if (isTrafficIncidentType(tipo)) return 'vial';
  if (isViolentIncidentType(tipo)) return 'violento';
  if (isEnvironmentalIncidentType(tipo)) return 'ambiental';
  return 'seguridad';
}

export const INCIDENT_TYPE_LABELS: Record<IncidentType, string> = {
  // Delitos Graves / Violentos
  homicidio: 'Homicidio / Muerte Violenta',
  femicidio: 'Femicidio / Violencia Extrema',
  lesiones_graves: 'Lesiones Graves / Herido por Arma',
  enfrentamiento: 'Enfrentamiento / Detonaciones',
  secuestro: 'Secuestro / Privación Ilegítima',
  // Seguridad Ciudadana (Delitos más recurrentes en Venezuela)
  posesion_trafico_drogas: 'Drogas: Posesión / Microtráfico / Tráfico Ilícito',
  porte_ilicito_arma: 'Arma de Fuego: Porte Ilícito / Incautación',
  persona_solicitada: 'Persona Solicitada / Orden de Aprehensión (SIIPOL)',
  robo: 'Robo Genérico / A Mano Armada',
  hurto_generico: 'Hurto Genérico (Vivienda / Comercio / Local)',
  hurto_vehiculo: 'Robo / Hurto de Vehículo o Moto',
  extorsion: 'Extorsión / Cobro de Vacuna',
  violencia_genero: 'Violencia contra la Mujer / Violencia Intrafamiliar',
  lesiones_personales: 'Lesiones Personales / Riña / Agresión Física',
  estafa_delito_informatico: 'Estafa / Fraude / Delito Informático',
  hurto_material_estrategico: 'Hurto de Material Estratégico (Cables / Transformadores)',
  contrabando_combustible: 'Contrabando / Desvío de Combustible',
  abigeato: 'Abigeato / Hurto de Ganado',
  trafico: 'Contrabando / Tráfico Ilícito de Mercancía',
  resistencia_autoridad: 'Resistencia a la Autoridad / Ultraje a Funcionario',
  usurpacion_invasion: 'Invasión / Usurpación de Propiedad o Terreno',
  pirateria_lacustre: 'Piratería Lacustre',
  sospechoso: 'Sujetos o Vehículo Sospechoso',
  // Seguridad Vial y Accidentes de Tránsito
  accidente_colision: 'Tránsito: Colisión / Choque de Vehículos',
  accidente_volcamiento: 'Tránsito: Volcamiento / Desbarrancamiento',
  accidente_arrollamiento: 'Tránsito: Arrollamiento de Peatón / Ciclista',
  accidente_moto: 'Tránsito: Accidente de Motocicleta / Derrape',
  obstruccion_vial: 'Seguridad Vial: Derrumbe / Falla de Borde / Vía Cerrada',
  infraccion_vial_grave: 'Seguridad Vial: Conducción Temeraria / Ebriedad / Fuga',
  // Materia Ambiental
  tala_ilegal: 'Ambiental: Tala / Deforestación Ilegal',
  incendio_forestal: 'Ambiental: Incendio Forestal / Quema',
  mineria_ilegal: 'Ambiental: Minería / Extracción Ilegal',
  contaminacion_hidrica: 'Ambiental: Contaminación de Aguas / Lago',
  trafico_fauna: 'Ambiental: Tráfico de Fauna / Pesca Ilegal',
  desechos_toxicos: 'Ambiental: Vertido de Desechos / Tóxicos',
  // Orden Público, Manifestaciones y Cierres de Vías por Servicios Públicos
  cierre_via_servicios: 'Orden Público: Cierre de Vía por Servicios Públicos',
  manifestacion_pacifica: 'Orden Público: Manifestación / Concentración Pacífica',
  manifestacion_violenta: 'Orden Público: Manifestación Violenta / Alteración',
  cierre_via_gremial: 'Orden Público: Tranca Gremial / Transporte / Productores',
  falla_servicio_critico: 'Servicios Públicos: Falla Crítica (Agua / Luz / Gas / Combustible)',
};

export const DRUG_TYPE_PRESETS: string[] = [
  'Marihuana (Cannabis)',
  'Cocaína (Clorhidrato)',
  'Crack / Piedra',
  'Basuco / Pasta Base',
  'Crispy (Marihuana Genética)',
  'Tusi (2C-B / Cocaína Rosada)',
  'Éxtasis / Droga Sintética',
  'Heroína',
  'Psicotrópicos / Fármacos Controlados',
];

export const DRUG_PRESENTATION_PRESETS: string[] = [
  'Envoltorios tipo cebollita',
  'Panelas / Ladrillos compactados',
  'Pitillos / Papeletas',
  'Envoltorios de material sintético',
  'Dediles (intraorgánico)',
  'Bolsa plástica / A granel',
  'Pastillas / Comprimidos',
  'Frascos / Líquido',
];

export const FIREARM_TYPE_PRESETS: string[] = [
  'Pistola',
  'Revólver',
  'Escopeta',
  'Fusil / Carabina',
  'Subametralladora',
  'Arma de fabricación artesanal (Chopo)',
  'Facsímil / Arma neumática',
  'Granada / Artefacto explosivo',
];

export const FIREARM_BRAND_PRESETS: string[] = [
  'Glock',
  'Beretta / Prieto Beretta',
  'Taurus',
  'Smith & Wesson',
  'Browning',
  'Sig Sauer',
  'Colt',
  'Ruger',
  'CZ',
  'Tanfoglio',
  'Maverick / Mossberg',
  'Covavenca',
  'Sin marca visible / Artesanal',
];

export const FIREARM_CALIBER_PRESETS: string[] = [
  '9mm',
  '.38',
  '.380',
  '.40',
  '.45',
  'Cal. 12 (Escopeta)',
  'Cal. 16 (Escopeta)',
  'Cal. 20 (Escopeta)',
  '7.62x39mm',
  '7.62x51mm',
  '5.56x45mm',
  '.22',
  '.357 Magnum',
];

export const VENEZUELA_COURT_PRESETS: string[] = [
  'Tribunal 1ro de Control — Circuito Judicial Penal Trujillo',
  'Tribunal 2do de Control — Extensión Valera',
  'Tribunal 3ro de Control — Circuito Judicial Penal Trujillo',
  'Tribunal 4to de Control — Circuito Judicial Penal Trujillo',
  'Tribunal de Juicio — Circuito Judicial Penal Trujillo',
  'Tribunal de Ejecución — Circuito Judicial Penal Trujillo',
  'Tribunal de Control con Competencia en Violencia contra la Mujer',
  'Tribunal de Responsabilidad Penal del Adolescente',
  'Juzgado Militar de Control',
  'CICPC / SIIPOL — Requerimiento Policial Activo',
];

export const SECURITY_MODUS_PRESETS: Partial<Record<IncidentType, string[]>> = {
  robo: [
    'Robo a mano armada (arma de fuego)',
    'Robo con arma blanca',
    'Arrebato en motocicleta (motochorro)',
    'Robo a transporte público / pasajeros',
    'Robo en vivienda / comercio con sometimiento',
  ],
  hurto_generico: [
    'Escalamiento / Fractura de cerradura',
    'Hurto en local comercial',
    'Hurto en residencia aprovechando ausencia',
    'Carterismo / Descuido en vía pública',
  ],
  hurto_vehiculo: [
    'Robo a mano armada / Despojo en vía',
    'Hurto de vehículo/moto estacionado',
    'Desvalijamiento / Venta de autopartes',
    'Recuperación de vehículo solicitado en procedimiento',
  ],
  extorsion: [
    'Llamada / Mensajes WhatsApp amenazantes',
    'Cobro de vacuna a comerciante o productor',
    'Amenaza con artefacto explosivo o detonaciones',
    'Entrega controlada / Aprehensión en flagrancia',
  ],
  violencia_genero: [
    'Violencia física / Agresión doméstica',
    'Violencia psicológica / Amenazas de muerte',
    'Incumplimiento de medida de protección',
    'Acoso / Hostigamiento reiterado',
  ],
  lesiones_personales: [
    'Riña con arma blanca / objeto contundente',
    'Agresión física en vía pública o local',
    'Lesiones por proyectil de arma de fuego',
  ],
  estafa_delito_informatico: [
    'Falso pago móvil / Comprobante adulterado',
    'Suplantación de identidad por WhatsApp / Redes',
    'Venta fraudulenta de divisas o vehículos',
    'Phishing / Captación indebida de datos bancarios',
  ],
  hurto_material_estrategico: [
    'Corte y hurto de cableado eléctrico / CANTV',
    'Hurto de transformador / componentes CORPOELEC',
    'Sustracción de tubería / válvulas de agua o gas',
    'Tráfico ilícito de chatarra ferrosa / cobre',
  ],
  contrabando_combustible: [
    'Almacenamiento clandestino en envases plásticos',
    'Transporte ilegal en tanque modificado / pimpinas',
    'Desvío en estación de servicio',
  ],
  abigeato: [
    'Sustracción nocturna de ganado en finca',
    'Beneficio clandestino de semovientes',
    'Transporte de carne/ganado sin guía INSAI',
  ],
  trafico: [
    'Mercancía sin documentación fiscal / SENIAT',
    'Contrabando de extracción / introducción',
    'Acopio ilegal de productos regulados',
  ],
  resistencia_autoridad: [
    'Desacato a voz de alto en punto de control (PAC)',
    'Agresión verbal o física contra comisión GNB',
    'Fuga de procedimiento policial',
  ],
  usurpacion_invasion: [
    'Ocupación ilegal de vivienda o local',
    'Invasión de predio agrícola o terreno privado',
    'Toma de instalaciones públicas o privadas',
  ],
};

export const ROAD_ACCESS_STATUS_LABELS: Record<RoadAccessStatus, string> = {
  cerrado_total: 'Cierre Total de Vía',
  paso_parcial: 'Paso Parcial (Un Canal)',
  paso_intermitente: 'Paso Intermitente',
  via_libre: 'Vía Despejada / Libre',
};

export const PUBLIC_SERVICE_PRESETS: string[] = [
  'Agua Potable / Acueducto',
  'Energía Eléctrica / CORPOELEC',
  'Gas Doméstico / Cilindros',
  'Combustible / Estación de Servicio',
  'Vialidad / Asfaltado / Puente',
  'Aseo Urbano / Aguas Servidas',
  'Telecomunicaciones / Telefonía',
  'Transporte Público / Gremial',
  'Reclamo Laboral / Productores Agrícolas',
];

export const PUBLIC_ORDER_CAUSE_PRESETS: string[] = [
  'Exigencia de restitución de agua potable por tubería',
  'Protesta por fallas eléctricas prolongadas o transformador dañado',
  'Reclamo por distribución de gas doméstico o combustible',
  'Cierre con cauchos / escombros exigiendo presencia de autoridades',
  'Tranca de transportistas o productores agrícolas en troncal',
  'Concentración comunitaria en mediación con organismos de seguridad',
];

export const TRUJILLO_MAIN_ROADS: string[] = [
  'Troncal 001 — Carretera Panamericana (Eje Sucre–Miranda–Agua Viva)',
  'Troncal 007 — Carretera Trasandina (Valera–Trujillo–Boconó)',
  'Autopista Eje Vial Valera – Pampanito – Trujillo',
  'Vía La Ceiba – Santa Apolonia – Sabana de Mendoza',
  'Corredor Vial Motatán – Jalisco – Acceso Norte Valera',
  'Vía Betijoque – Isnotú – Sabana de Mendoza',
  'Vía Escuque – Valera',
  'Vía Flor de Patria – Monay – Carache',
  'Av. Bolívar / Zona Urbana Valera',
  'Vía La Puerta – Valera / Mendoza Fría',
];

export const TRAFFIC_CAUSE_PRESETS: string[] = [
  'Exceso de velocidad',
  'Falla mecánica / pérdida de frenos',
  'Ingesta alcohólica / conductor bajo efectos del alcohol',
  'Pavimento húmedo / neblina densa',
  'Adelantamiento indebido / invasión de canal',
  'Falla de borde / deterioro de calzada / iluminación nula',
  'Imprudencia peatonal / semoviente en la vía',
  'Fuga del conductor responsable',
];

export const VIOLENT_CAUSE_PRESETS: string[] = [
  'Arma de fuego (en investigación CICPC)',
  'Arma blanca / objeto contundente',
  'Riña / altercado interpersonal',
  'Resistencia al robo / asalto',
  'Ajuste de cuentas / posible vínculo GEDO',
  'Violencia intrafamiliar / de género',
  'Hallazgo de cadáver (causa por determinar)',
];

export const WANTED_CRIME_SUGGESTIONS: string[] = [
  'Homicidio Calificado / Intencional',
  'Femicidio / Violencia Agravada',
  'Lesiones Personales Graves',
  'Homicidio Culposo en Accidente de Tránsito / Fuga',
  'Extorsión y Cobro de Vacuna',
  'Abigeato / Hurto de Ganado',
  'Robo Agravado de Vehículo / Motocicleta',
  'Piratería Lacustre',
  'Tráfico Ilícito / Contrabando',
  'Secuestro / Privación Ilegítima de Libertad',
  'Ambiental: Tala y Deforestación Ilegal (Ley Penal del Ambiente)',
  'Ambiental: Incendio Forestal Provocado',
  'Ambiental: Minería y Extracción Ilegal de Recursos',
  'Ambiental: Contaminación de Aguas / Lago de Maracaibo',
  'Ambiental: Tráfico Ilícito de Fauna Silvestre / Pesca Ilegal',
  'Ambiental: Vertido de Desechos Tóxicos o Peligrosos',
];

export const INCIDENT_SEVERITY_LABELS: Record<IncidentSeverity, string> = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
  critica: 'Crítica',
};

export const INCIDENT_STATUS_LABELS: Record<IncidentStatus, string> = {
  abierta: 'Abierta',
  en_atencion: 'En Atención',
  cerrada: 'Cerrada',
};

export const PATROL_CONDITION_LABELS: Record<PatrolCondition, string> = {
  sin_novedad: 'Sin Novedad / Despejado',
  control_vial: 'Punto de Control / Seguridad Vial',
  manifestacion_cierre: 'Manifestación / Cierre de Vía Activo',
  actividad_sospechosa: 'Actividad Sospechosa',
  presencia_irregular: 'Presencia Irregular / Alerta',
  via_obstruida: 'Vía Obstruida / Falla de Borde',
  riesgo_alto: 'Riesgo Alto / Refuerzo Sugerido',
};

export const TRAFFIC_FLOW_LABELS: Record<TrafficFlow, string> = {
  nulo: 'Nulo / Desolado',
  bajo: 'Bajo',
  moderado: 'Moderado',
  alto: 'Alto / Intenso',
};

export const LIGHTING_CONDITION_LABELS: Record<LightingCondition, string> = {
  diurno: 'Diurno / Luz Natural',
  buena: 'Buena Iluminación',
  deficiente: 'Iluminación Deficiente',
  nula: 'Oscuridad Total',
};

export const AGENCY_LABELS: Record<FriendlyAgency, string> = {
  PNB: 'PNB — Policía Nacional Bolivariana',
  CICPC: 'CICPC — Policía Científica',
  POLICIA_ESTADAL: 'CPET — Policía del Estado Trujillo',
  POLICIA_MUNICIPAL: 'Policía Municipal',
  SEBIN: 'SEBIN — Inteligencia Bolivariana',
  DGCIM: 'DGCIM — Contrainteligencia Militar',
  SIPET: 'SIPET — Investigación Penal Trujillo',
  CONAS: 'CONAS — Antiextorsión y Secuestro',
  GNB: 'GNB — Destacamento / Comando Rural',
  GUARDACOSTAS: 'Estación de Guardacostas (Lacustre)',
  ZODI: 'ZODI Nro. 23 Trujillo — Defensa Integral',
  EJERCITO: 'Ejército Bolivariano / FANB',
  MILICIA: 'MILICIA — ADI (Área de Defensa Integral)',
  PROTECCION_CIVIL: 'Protección Civil y Adm. de Desastres',
  BOMBEROS: 'Cuerpo de Bomberos del Edo. Trujillo',
  HOSPITAL: 'Hospital / Red Hospitalaria',
  CENTRO_SALUD: 'Centro de Salud / CDI / Ambulatorio',
  GOBERNACION: 'Gobernación del Estado Trujillo',
  ALCALDIA: 'Alcaldía Municipal',
};

export const AGENCY_SHORT_LABELS: Record<FriendlyAgency, string> = {
  PNB: 'PNB',
  CICPC: 'CICPC',
  POLICIA_ESTADAL: 'CPET',
  POLICIA_MUNICIPAL: 'Pol. Mun.',
  SEBIN: 'SEBIN',
  DGCIM: 'DGCIM',
  SIPET: 'SIPET',
  CONAS: 'CONAS',
  GNB: 'GNB',
  GUARDACOSTAS: 'Guardacostas',
  ZODI: 'ZODI-23',
  EJERCITO: 'Ejército',
  MILICIA: 'MILICIA',
  PROTECCION_CIVIL: 'Prot. Civil',
  BOMBEROS: 'Bomberos',
  HOSPITAL: 'Hospital',
  CENTRO_SALUD: 'CDI / Salud',
  GOBERNACION: 'Gobernación',
  ALCALDIA: 'Alcaldía',
};

export function normalizeFriendlyAgency(
  rawOrganismo: unknown,
  nombre?: string
): FriendlyAgency {
  if (typeof nombre === 'string' && /\bADI\b/i.test(nombre)) {
    return 'MILICIA';
  }
  if (typeof rawOrganismo === 'string' && rawOrganismo in AGENCY_SHORT_LABELS) {
    return rawOrganismo as FriendlyAgency;
  }
  return 'GNB';
}

export interface AgencyColorStyle {
  colorLabel: string;
  markerBg: string;
  markerIcon: string;
  dot: string;
  badge: string;
  cardBorder: string;
  popupAccent: string;
  callButton: string;
}

export const AGENCY_STYLES: Record<FriendlyAgency, AgencyColorStyle> = {
  GNB: {
    colorLabel: 'Vinotinto',
    markerBg: 'bg-[#7A142B] border-rose-300/85 text-white',
    markerIcon: 'text-rose-200',
    dot: 'bg-[#881337] border border-rose-300/75',
    badge: 'bg-[#7A142B] text-rose-50 border border-rose-400/70',
    cardBorder: 'border-[#9F1239]/80',
    popupAccent: 'bg-[#7A142B] text-white',
    callButton: 'bg-[#7A142B] hover:bg-[#941A36] text-white',
  },
  PNB: {
    colorLabel: 'Azul Oscuro',
    markerBg: 'bg-[#0F295C] border-blue-400/85 text-white',
    markerIcon: 'text-blue-200',
    dot: 'bg-[#0F295C] border border-blue-400/80',
    badge: 'bg-[#0F295C] text-blue-100 border border-blue-400/70',
    cardBorder: 'border-blue-800/90',
    popupAccent: 'bg-[#0F295C] text-white',
    callButton: 'bg-[#0F295C] hover:bg-[#173A7E] text-white',
  },
  POLICIA_ESTADAL: {
    colorLabel: 'Azul Claro',
    markerBg: 'bg-sky-400 border-white text-slate-950',
    markerIcon: 'text-slate-950',
    dot: 'bg-sky-400 border border-sky-200',
    badge: 'bg-sky-400 text-slate-950 border border-sky-200',
    cardBorder: 'border-sky-400/75',
    popupAccent: 'bg-sky-400 text-slate-950',
    callButton: 'bg-sky-400 hover:bg-sky-300 text-slate-950',
  },
  POLICIA_MUNICIPAL: {
    colorLabel: 'Amarillo',
    markerBg: 'bg-yellow-400 border-yellow-100 text-slate-950',
    markerIcon: 'text-slate-950',
    dot: 'bg-yellow-400 border border-yellow-200',
    badge: 'bg-yellow-400 text-slate-950 border border-yellow-200',
    cardBorder: 'border-yellow-400/75',
    popupAccent: 'bg-yellow-400 text-slate-950',
    callButton: 'bg-yellow-400 hover:bg-yellow-300 text-slate-950',
  },
  SEBIN: {
    colorLabel: 'Índigo Oscuro',
    markerBg: 'bg-indigo-900 border-indigo-300/90 text-white',
    markerIcon: 'text-indigo-200',
    dot: 'bg-indigo-800 border border-indigo-300/80',
    badge: 'bg-indigo-900 text-indigo-100 border border-indigo-400/70',
    cardBorder: 'border-indigo-600/80',
    popupAccent: 'bg-indigo-900 text-white',
    callButton: 'bg-indigo-800 hover:bg-indigo-700 text-white',
  },
  DGCIM: {
    colorLabel: 'Gris Pizarra',
    markerBg: 'bg-slate-800 border-slate-300/90 text-white',
    markerIcon: 'text-amber-300',
    dot: 'bg-slate-700 border border-amber-300/80',
    badge: 'bg-slate-800 text-slate-100 border border-slate-400/70',
    cardBorder: 'border-slate-500/80',
    popupAccent: 'bg-slate-800 text-white',
    callButton: 'bg-slate-800 hover:bg-slate-700 text-white',
  },
  SIPET: {
    colorLabel: 'Cian Oscuro',
    markerBg: 'bg-cyan-800 border-cyan-300/90 text-white',
    markerIcon: 'text-cyan-200',
    dot: 'bg-cyan-600 border border-cyan-200/80',
    badge: 'bg-cyan-800 text-cyan-50 border border-cyan-400/70',
    cardBorder: 'border-cyan-600/80',
    popupAccent: 'bg-cyan-800 text-white',
    callButton: 'bg-cyan-700 hover:bg-cyan-600 text-white',
  },
  CONAS: {
    colorLabel: 'Negro',
    markerBg: 'bg-[#05070A] border-slate-300 text-white',
    markerIcon: 'text-slate-200',
    dot: 'bg-black border border-slate-300',
    badge: 'bg-black text-white border border-slate-400/80',
    cardBorder: 'border-slate-500/80',
    popupAccent: 'bg-black text-white',
    callButton: 'bg-black hover:bg-slate-900 text-white border border-slate-600',
  },
  CICPC: {
    colorLabel: 'Verde',
    markerBg: 'bg-green-700 border-green-300/85 text-white',
    markerIcon: 'text-green-200',
    dot: 'bg-green-600 border border-green-300/80',
    badge: 'bg-green-700 text-white border border-green-400/70',
    cardBorder: 'border-green-600/80',
    popupAccent: 'bg-green-700 text-white',
    callButton: 'bg-green-700 hover:bg-green-600 text-white',
  },
  GUARDACOSTAS: {
    colorLabel: 'Turquesa',
    markerBg: 'bg-teal-700 border-teal-300/85 text-white',
    markerIcon: 'text-teal-200',
    dot: 'bg-teal-500 border border-teal-200/80',
    badge: 'bg-teal-700 text-white border border-teal-400/70',
    cardBorder: 'border-teal-600/80',
    popupAccent: 'bg-teal-700 text-white',
    callButton: 'bg-teal-700 hover:bg-teal-600 text-white',
  },
  ZODI: {
    colorLabel: 'Dorado Militar',
    markerBg: 'bg-amber-800 border-amber-300 text-white',
    markerIcon: 'text-amber-200',
    dot: 'bg-amber-600 border border-amber-200',
    badge: 'bg-amber-800 text-amber-50 border border-amber-400/80',
    cardBorder: 'border-amber-600/85',
    popupAccent: 'bg-amber-800 text-white',
    callButton: 'bg-amber-700 hover:bg-amber-600 text-white',
  },
  EJERCITO: {
    colorLabel: 'Verde Oliva',
    markerBg: 'bg-lime-900 border-lime-300/90 text-white',
    markerIcon: 'text-lime-200',
    dot: 'bg-lime-700 border border-lime-300/80',
    badge: 'bg-lime-900 text-lime-50 border border-lime-400/70',
    cardBorder: 'border-lime-700/85',
    popupAccent: 'bg-lime-900 text-white',
    callButton: 'bg-lime-800 hover:bg-lime-700 text-white',
  },
  MILICIA: {
    colorLabel: 'Beige',
    markerBg: 'bg-[#E6D5B8] border-[#8C6D46] text-[#291F14]',
    markerIcon: 'text-[#5C4323]',
    dot: 'bg-[#E6D5B8] border border-[#8C6D46]',
    badge: 'bg-[#E6D5B8] text-[#291F14] border border-[#A6895E]',
    cardBorder: 'border-[#C8B08A]/85',
    popupAccent: 'bg-[#E6D5B8] text-[#291F14] border border-[#A6895E]',
    callButton: 'bg-[#8C6D46] hover:bg-[#755A38] text-white',
  },
  PROTECCION_CIVIL: {
    colorLabel: 'Naranja Rescate',
    markerBg: 'bg-orange-600 border-orange-200 text-white',
    markerIcon: 'text-orange-100',
    dot: 'bg-orange-500 border border-orange-200',
    badge: 'bg-orange-600 text-white border border-orange-300/80',
    cardBorder: 'border-orange-500/80',
    popupAccent: 'bg-orange-600 text-white',
    callButton: 'bg-orange-600 hover:bg-orange-500 text-white',
  },
  BOMBEROS: {
    colorLabel: 'Rojo Bomberos',
    markerBg: 'bg-red-700 border-red-200 text-white',
    markerIcon: 'text-amber-200',
    dot: 'bg-red-600 border border-red-200',
    badge: 'bg-red-700 text-white border border-red-400/80',
    cardBorder: 'border-red-600/80',
    popupAccent: 'bg-red-700 text-white',
    callButton: 'bg-red-700 hover:bg-red-600 text-white',
  },
  HOSPITAL: {
    colorLabel: 'Blanco / Cruz Roja',
    markerBg: 'bg-rose-600 border-white text-white',
    markerIcon: 'text-white',
    dot: 'bg-rose-500 border border-white',
    badge: 'bg-rose-600 text-white border border-rose-200/90',
    cardBorder: 'border-rose-500/80',
    popupAccent: 'bg-rose-600 text-white',
    callButton: 'bg-rose-600 hover:bg-rose-500 text-white',
  },
  CENTRO_SALUD: {
    colorLabel: 'Esmeralda Salud',
    markerBg: 'bg-emerald-600 border-emerald-100 text-white',
    markerIcon: 'text-white',
    dot: 'bg-emerald-500 border border-emerald-100',
    badge: 'bg-emerald-600 text-white border border-emerald-300/80',
    cardBorder: 'border-emerald-500/80',
    popupAccent: 'bg-emerald-600 text-white',
    callButton: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  },
  GOBERNACION: {
    colorLabel: 'Púrpura Institucional',
    markerBg: 'bg-purple-800 border-purple-200 text-white',
    markerIcon: 'text-purple-200',
    dot: 'bg-purple-600 border border-purple-200',
    badge: 'bg-purple-800 text-purple-50 border border-purple-300/80',
    cardBorder: 'border-purple-600/80',
    popupAccent: 'bg-purple-800 text-white',
    callButton: 'bg-purple-700 hover:bg-purple-600 text-white',
  },
  ALCALDIA: {
    colorLabel: 'Violeta Municipal',
    markerBg: 'bg-violet-700 border-violet-200/90 text-white',
    markerIcon: 'text-violet-200',
    dot: 'bg-violet-500 border border-violet-200',
    badge: 'bg-violet-700 text-violet-50 border border-violet-300/80',
    cardBorder: 'border-violet-600/80',
    popupAccent: 'bg-violet-700 text-white',
    callButton: 'bg-violet-700 hover:bg-violet-600 text-white',
  },
};

export const VEHICLE_PRESETS: Record<OperationMode, string[]> = {
  terrestre: [
    'Toyota Land Cruiser 4x4 (Patrulla Rural)',
    'Camioneta Toyota Hilux 4x4 Táctica',
    'Unidad Motorizada Doble Propósito (2 Motos)',
    'Vehículo Táctico Blindado VN-4',
    'Camión Transporte de Tropa Beiben',
  ],
  lacustre: [
    'Lancha Patrullera Lacustre Doble Motor 200HP',
    'Embarcación Táctica Interceptora (Peñero)',
    'Bote Semirrígido (RIB) de Patrullaje Costero',
    'Lancha Comando Fluvial / Lacustre',
  ],
};

export const WEAPON_PRESETS = [
  'Fusil de Asalto AK-103 Cal. 7.62x39mm',
  'Pistola PGP Cal. 9mm',
  'Pistola Glock 17 Cal. 9mm',
  'Escopeta Táctica Cal. 12',
  'Subametralladora MP5 Cal. 9mm',
  'Fusil FAL Cal. 7.62x51mm',
];

export const WANTED_DANGER_LABELS: Record<WantedDangerLevel, string> = {
  media: 'Peligrosidad Media',
  alta: 'Peligrosidad Alta',
  extrema: 'Peligrosidad Extrema',
};

export const WANTED_STATUS_LABELS: Record<WantedStatus, string> = {
  solicitado: 'Solicitado Activo',
  capturado_recuperado: 'Capturado / Recuperado',
};

export const VERIFICATION_RESULT_LABELS: Record<VerificationResult, string> = {
  sin_novedad: 'Sin Novedad',
  observacion_tactica: 'Observación Táctica',
  solicitado: 'Solicitado por la Justicia',
  retenido: 'Retenido / A la Orden',
};

export type OfficerAccessStatus = 'pendiente' | 'autorizado' | 'expulsado';

export type OfficerPrivilege =
  | 'consulta'
  | 'operador'
  | 'supervisor'
  | 'administrador';

export interface OfficerProfile {
  id: string;
  uid: string;
  displayName: string;
  email: string;
  unit: string;
  destacamento?: DestacamentoId;
  compania?: string;
  puesto?: string;
  grado?: string;
  cedula?: string;
  telefono?: string;
  cargo?: string;
  perfilCompleto?: boolean;
  accessStatus?: OfficerAccessStatus;
  privilegio?: OfficerPrivilege;
  privilegioActualizadoPor?: string;
  privilegioActualizadoAt?: Timestamp;
  authorizedBy?: string;
  authorizedCodeHash?: string;
  authorizedAt?: Timestamp;
  expulsadoMotivo?: string;
  expulsadoPor?: string;
  expulsadoAt?: Timestamp;
  solicitudNota?: string;
  lastLoginAt?: Timestamp;
  loginCount?: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AccessCodeRecord {
  id: string;
  codeHash: string;
  label: string;
  codeHint: string;
  active: boolean;
  maxUses: number;
  usedCount: number;
  createdByUid: string;
  createdByEmail: string;
  lastUsedByUid: string;
  lastUsedByEmail: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type AuditAction =
  | 'sesion_inicio'
  | 'sesion_cierre'
  | 'perfil_registrado'
  | 'crear'
  | 'editar'
  | 'eliminar'
  | 'alerta_sos'
  | 'gps_estado'
  | 'cambio_estado'
  | 'acceso_aprobado'
  | 'acceso_expulsado'
  | 'acceso_rehabilitado'
  | 'acceso_por_codigo'
  | 'codigo_secreto_creado'
  | 'codigo_secreto_revocado'
  | 'cambio_privilegio';

export type AuditEntity =
  | 'sesion'
  | 'perfil'
  | 'commission'
  | 'incident'
  | 'patrolPoint'
  | 'gangZone'
  | 'friendlyForce'
  | 'zoneUnit'
  | 'wantedRecord'
  | 'verificationLog'
  | 'shiftHandover'
  | 'ovsWeeklyReport'
  | 'acceso'
  | 'codigo_secreto';

export type AuditSeverity = 'normal' | 'sensible' | 'alerta_mal_uso';

export interface AuditLog {
  id: string;
  ownerId: string;
  actorUid: string;
  actorEmail: string;
  actorNombre: string;
  actorGrado: string;
  actorCedula: string;
  accion: AuditAction;
  entidad: AuditEntity;
  entidadId: string;
  resumen: string;
  severidad: AuditSeverity;
  dispositivo: string;
  createdAt?: Timestamp;
}

export const OFFICER_RANK_OPTIONS: string[] = [
  'G/B',
  'Cnel.',
  'T/Cnel.',
  'May.',
  'Cap.',
  '1er Tte.',
  'Tte.',
  'S/Sup.',
  'S/A',
  'S/M1',
  'S/M2',
  'S/M3',
  'S/1ro',
  'S/2do',
  'Oficial Jefe',
  'Oficial Agregado',
  'Oficial',
  'Personal Civil / Analista',
];

export const ACCESS_STATUS_LABELS: Record<OfficerAccessStatus, string> = {
  pendiente: 'Pendiente de Aprobación',
  autorizado: 'Autorizado',
  expulsado: 'Expulsado / Restringido',
};

export const OFFICER_PRIVILEGE_LABELS: Record<OfficerPrivilege, string> = {
  consulta: 'Solo Consulta (Lectura)',
  operador: 'Usuario Operador',
  supervisor: 'Supervisor Operativo',
  administrador: 'Administrador',
};

export const OFFICER_PRIVILEGE_DESCRIPTIONS: Record<OfficerPrivilege, string> = {
  consulta:
    'Solo lectura del mapa, comisiones, cuadrantes, bandas (GEDO) y fuerzas amigas. No puede crear, editar ni eliminar datos. Funciones de IA / Gemini ocultas y bloqueadas.',
  operador:
    'Modo usuario estándar: registra comisiones, GPS, patrullaje, novedades, SOS, verificaciones y aporta bandas (GEDO) y fuerzas amigas compartidas. Sin acceso a eliminación, estructura ni funciones de IA / Gemini.',
  supervisor:
    'Operación completa más moderación de bandas (GEDO), fuerzas amigas y registro de solicitados. Sin acceso a gestión de usuarios, privilegios ni funciones de IA / Gemini.',
  administrador:
    'Control total de comando: ve cantidad de usuarios, cambia privilegios, aprueba/expulsa accesos, gestiona códigos secretos, audita la bitácora y tiene acceso exclusivo a funciones de IA / API de Gemini.',
};

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  sesion_inicio: 'Inicio de Sesión',
  sesion_cierre: 'Cierre de Sesión',
  perfil_registrado: 'Registro / Perfil',
  crear: 'Creación de Registro',
  editar: 'Edición de Datos',
  eliminar: 'Eliminación de Registro',
  alerta_sos: 'Alerta SOS / Apoyo',
  gps_estado: 'GPS en Tiempo Real',
  cambio_estado: 'Cambio de Estado',
  acceso_aprobado: 'Acceso Aprobado',
  acceso_expulsado: 'Usuario Expulsado',
  acceso_rehabilitado: 'Acceso Rehabilitado',
  acceso_por_codigo: 'Ingreso por Código Secreto',
  codigo_secreto_creado: 'Código Secreto Generado',
  codigo_secreto_revocado: 'Código Secreto Revocado',
  cambio_privilegio: 'Cambio de Privilegio',
};

export const AUDIT_ENTITY_LABELS: Record<AuditEntity, string> = {
  sesion: 'Sesión de Acceso',
  perfil: 'Perfil de Usuario',
  commission: 'Comisión',
  incident: 'Novedad / Delito',
  patrolPoint: 'Punto Patrullado',
  gangZone: 'Zona de Amenaza',
  friendlyForce: 'Fuerza Amiga',
  zoneUnit: 'Unidad / Puesto CZ-23',
  wantedRecord: 'Orden de Solicitado',
  verificationLog: 'Verificación',
  shiftHandover: 'Entrega de Guardia',
  ovsWeeklyReport: 'Boletín Semanal OVS',
  acceso: 'Control de Acceso',
  codigo_secreto: 'Código Secreto',
};

export const AUDIT_SEVERITY_LABELS: Record<AuditSeverity, string> = {
  normal: 'Normal',
  sensible: 'Acción Sensible',
  alerta_mal_uso: 'Alerta / Posible Mal Uso',
};

// =============================================================================
// Observatorio Venezolano de Seguridad Ciudadana (OVS) — Weekly Statistics
// Partitioned strictly by year (e.g. 2026 vs 2027) and weekNumber (1..53)
// =============================================================================

export type OvsCrimeKey =
  | 'homicidio'
  | 'lesionesPersonales'
  | 'hurto'
  | 'hurtoVehiculo'
  | 'robo'
  | 'roboVehiculo'
  | 'secuestro'
  | 'violacion'
  | 'violenciaFisica'
  | 'extorsion'
  | 'delitosInformaticos';

export type OvsMetricFilterKey = 'total' | OvsCrimeKey;

export const OVS_CRIME_LABELS: Record<OvsCrimeKey, string> = {
  homicidio: 'Víctima de Homicidio',
  lesionesPersonales: 'Lesiones Personales',
  hurto: 'Hurto',
  hurtoVehiculo: 'Hurto de Vehículo',
  robo: 'Robo',
  roboVehiculo: 'Robo de Vehículo',
  secuestro: 'Secuestro',
  violacion: 'Violación',
  violenciaFisica: 'Violencia Física',
  extorsion: 'Extorsión',
  delitosInformaticos: 'Delitos Informáticos',
};

export const OVS_CRIME_ORDER: OvsCrimeKey[] = [
  'homicidio',
  'lesionesPersonales',
  'hurto',
  'hurtoVehiculo',
  'robo',
  'roboVehiculo',
  'secuestro',
  'violacion',
  'violenciaFisica',
  'extorsion',
  'delitosInformaticos',
];

export interface OvsNationalRank {
  rank: number;
  count: number;
  pct: number;
  nationalTotal: number;
}

export interface OvsMultiYearRow {
  key: OvsCrimeKey;
  label: string;
  y0: number;
  y1: number;
  y2: number;
  varY0vsY2: number;
  varY1vsY2: number;
}

export interface OvsMultiYearTotal {
  y0: number;
  y1: number;
  y2: number;
  varY0vsY2: number;
  varY1vsY2: number;
}

export interface OvsMunicipalityRow {
  municipioId: string;
  municipio: string;
  homicidio: number;
  lesionesPersonales: number;
  hurto: number;
  hurtoVehiculo: number;
  robo: number;
  roboVehiculo: number;
  secuestro: number;
  violacion: number;
  violenciaFisica: number;
  extorsion: number;
  delitosInformaticos: number;
  total: number;
}

export interface OvsWeeklyComparisonRow {
  key: OvsCrimeKey;
  label: string;
  prev: number;
  curr: number;
  varPct: number;
  diffAbs: number;
}

export interface OvsWeeklyComparisonBlock {
  prevLabel: string;
  currLabel: string;
  caption: string;
  rows: OvsWeeklyComparisonRow[];
  total: {
    prev: number;
    curr: number;
    varPct: number;
    diffAbs: number;
  };
}

export interface OvsCharacterizationGroup {
  category: string;
  title: string;
  items: Array<{ label: string; pct: number }>;
}

export interface OvsCuadranteRow {
  rank: number;
  municipio: string;
  parroquia: string;
  cuadrante: string;
  prevYear: number;
  currYear: number;
  varPct: number;
}

export interface OvsCuadranteTable {
  crimeKey: OvsMetricFilterKey;
  crimeLabel: string;
  highlight: string;
  rows: OvsCuadranteRow[];
}

export interface OvsWeeklyReport {
  id: string; // e.g., "2026_SEM_47" or "2027_SEM_01"
  ownerId: string;
  uploadedBy: string;
  year: number;
  weekNumber: number;
  weekLabel: string; // e.g., "SEM_47_2026"
  dateRange: string; // e.g., "LUN 16NOV26 AL DOM 22NOV26"
  accumulatedRange: string; // e.g., "01ENE26 HASTA 22NOV26"
  sourceFileName: string;
  nationalGeneral: OvsNationalRank;
  nationalHomicide: OvsNationalRank;
  comparisonYears: [number, number, number];
  multiYearIndicators: OvsMultiYearRow[];
  multiYearTotal: OvsMultiYearTotal;
  municipalities: OvsMunicipalityRow[];
  weeklyYoY: OvsWeeklyComparisonBlock;
  weeklyWoW: OvsWeeklyComparisonBlock;
  characterization: OvsCharacterizationGroup[];
  cuadrantePrevYear: number;
  cuadranteCurrYear: number;
  cuadranteTables: OvsCuadranteTable[];
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type OvsWeeklyReportPayload = Omit<OvsWeeklyReport, 'id' | 'ownerId' | 'uploadedBy' | 'createdAt' | 'updatedAt'> & {
  id: string;
};


