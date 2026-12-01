import React, { useMemo, useState } from 'react';
import {
  Car,
  Crosshair,
  Edit3,
  FileSearch,
  Leaf,
  MapPin,
  Megaphone,
  Pill,
  Shield,
  ShieldAlert,
  Skull,
  Target,
  X,
} from 'lucide-react';
import {
  DRUG_PRESENTATION_PRESETS,
  DRUG_TYPE_PRESETS,
  ENVIRONMENTAL_INCIDENT_TYPES,
  FIREARM_BRAND_PRESETS,
  FIREARM_CALIBER_PRESETS,
  FIREARM_TYPE_PRESETS,
  INCIDENT_SEVERITY_LABELS,
  INCIDENT_STATUS_LABELS,
  INCIDENT_TYPE_LABELS,
  PUBLIC_ORDER_CAUSE_PRESETS,
  PUBLIC_ORDER_INCIDENT_TYPES,
  PUBLIC_SERVICE_PRESETS,
  ROAD_ACCESS_STATUS_LABELS,
  SECURITY_INCIDENT_TYPES,
  SECURITY_MODUS_PRESETS,
  TRAFFIC_CAUSE_PRESETS,
  TRAFFIC_INCIDENT_TYPES,
  TRUJILLO_MAIN_ROADS,
  TRUJILLO_MUNICIPALITIES,
  TRUJILLO_PARROQUIAS_BY_MUNICIPIO,
  VENEZUELA_COURT_PRESETS,
  VIOLENT_CAUSE_PRESETS,
  VIOLENT_INCIDENT_TYPES,
  getIncidentCategory,
  isEnvironmentalIncidentType,
  isPublicOrderIncidentType,
  isTrafficIncidentType,
  isViolentIncidentType,
  type Commission,
  type DrugWeightUnit,
  type Incident,
  type IncidentCategoryGroup,
  type IncidentSeverity,
  type IncidentStatus,
  type IncidentType,
  type OperationMode,
  type RoadAccessStatus,
} from '../types/operations';
import {
  CUADRANTE_TYPE_LABELS,
  TRUJILLO_CUADRANTES_PAZ,
  findNearestCuadrante,
  getCuadranteByCode,
} from '../data/trujilloCuadrantes';
import { inferOperationModeFromCoords } from '../lib/geo';
import { GeoPhotoPicker } from './GeoPhotoPicker';

export type IncidentFormPayload = Omit<
  Incident,
  'id' | 'ownerId' | 'createdAt' | 'updatedAt'
>;

interface IncidentFormModalProps {
  initialCoords: { lat: number; lng: number };
  commissions: Commission[];
  existingIncident?: Incident | null;
  defaultCommissionId?: string;
  defaultTipo?: IncidentType;
  defaultCuadrantePaz?: string;
  defaultMunicipio?: string;
  defaultSector?: string;
  onStartRelocateOnMap?: (incident: Incident) => void;
  onClose: () => void;
  onSave: (payload: IncidentFormPayload, existingIncident?: Incident | null) => Promise<void>;
}

const DEFAULT_TYPE_BY_CATEGORY: Record<IncidentCategoryGroup, IncidentType> = {
  vial: 'accidente_colision',
  violento: 'homicidio',
  orden_publico: 'cierre_via_servicios',
  seguridad: 'robo',
  ambiental: 'tala_ilegal',
};

const GOODS_CRIME_TYPES: IncidentType[] = [
  'robo',
  'hurto_generico',
  'abigeato',
  'hurto_material_estrategico',
  'contrabando_combustible',
  'trafico',
  'pirateria_lacustre',
  'estafa_delito_informatico',
];

function getGoodsFieldMeta(tipo: IncidentType): { label: string; placeholder: string } {
  switch (tipo) {
    case 'abigeato':
      return {
        label: 'Semovientes / Ganado Afectado o Recuperado',
        placeholder: 'Ej. 6 reses bovinas (hierro XX), 2 equinos...',
      };
    case 'contrabando_combustible':
      return {
        label: 'Tipo y Cantidad de Combustible Incautado',
        placeholder: 'Ej. 400 litros de gasolina en 8 envases plásticos de 50L',
      };
    case 'hurto_material_estrategico':
      return {
        label: 'Material Estratégico Afectado o Incautado',
        placeholder: 'Ej. 150m de cable de cobre CANTV / Transformador 25kVA',
      };
    case 'trafico':
      return {
        label: 'Mercancía / Rubro de Contrabando',
        placeholder: 'Ej. 40 bultos de mercancía seca / licores sin guía SENIAT',
      };
    case 'estafa_delito_informatico':
      return {
        label: 'Monto / Bien Afectado y Medio Digital',
        placeholder: 'Ej. Estafa por $350 vía pago móvil falso / cuenta WhatsApp',
      };
    default:
      return {
        label: 'Objetos / Bienes Sustraídos o Recuperados',
        placeholder: 'Ej. 2 teléfonos celulares, efectivo en divisas, mercancía...',
      };
  }
}

function getTitlePlaceholder(tipo: IncidentType): string {
  switch (tipo) {
    case 'posesion_trafico_drogas':
      return 'Ej. Incautación de 18 envoltorios de marihuana en PAC Agua Viva';
    case 'porte_ilicito_arma':
      return 'Ej. Retención de pistola 9mm con 12 cartuchos en punto de control';
    case 'persona_solicitada':
      return 'Ej. Aprehensión de ciudadano solicitado por Tribunal 2do de Control';
    case 'robo':
      return 'Ej. Robo a mano armada a comercio en casco central de Valera';
    case 'hurto_generico':
      return 'Ej. Hurto por escalamiento en vivienda sector Plata III';
    case 'hurto_vehiculo':
      return 'Ej. Robo de motocicleta Bera SBR 150 en avenida Bolívar';
    case 'extorsion':
      return 'Ej. Amenaza extorsiva contra comerciante o productor agropecuario';
    case 'violencia_genero':
      return 'Ej. Atención a denuncia por violencia física intrafamiliar';
    case 'lesiones_personales':
      return 'Ej. Riña con lesionado por arma blanca en vía pública';
    case 'estafa_delito_informatico':
      return 'Ej. Denuncia por estafa mediante comprobante de pago móvil falso';
    case 'hurto_material_estrategico':
      return 'Ej. Aprehensión por corte y hurto de cableado eléctrico / CANTV';
    case 'contrabando_combustible':
      return 'Ej. Retención de 300 litros de gasolina sin permisología en Troncal 001';
    case 'abigeato':
      return 'Ej. Hurto de ganado bovino en finca sector El Dividive';
    case 'cierre_via_servicios':
    case 'manifestacion_pacifica':
    case 'manifestacion_violenta':
    case 'cierre_via_gremial':
    case 'falla_servicio_critico':
      return 'Ej. Cierre de Troncal 001 en Sabana de Mendoza por falta de agua potable';
    case 'accidente_colision':
    case 'accidente_volcamiento':
    case 'accidente_arrollamiento':
    case 'accidente_moto':
    case 'obstruccion_vial':
    case 'infraccion_vial_grave':
      return 'Ej. Volcamiento de vehículo de carga en Troncal 001 sector Agua Santa';
    case 'homicidio':
    case 'femicidio':
    case 'lesiones_graves':
    case 'enfrentamiento':
    case 'secuestro':
      return 'Ej. Homicidio por arma de fuego en sector El Dividive';
    case 'tala_ilegal':
    case 'incendio_forestal':
    case 'mineria_ilegal':
    case 'contaminacion_hidrica':
    case 'trafico_fauna':
    case 'desechos_toxicos':
      return 'Ej. Tala ilegal de bosque protector en cuenca rural';
    default:
      return 'Ej. Procedimiento de seguridad ciudadana en cuadrante de paz';
  }
}

export const IncidentFormModal: React.FC<IncidentFormModalProps> = ({
  initialCoords,
  commissions,
  existingIncident = null,
  defaultCommissionId = '',
  defaultTipo,
  defaultCuadrantePaz,
  defaultMunicipio,
  defaultSector,
  onStartRelocateOnMap,
  onClose,
  onSave,
}) => {
  const isEditing = Boolean(existingIncident);
  const effectiveInitialCoords = existingIncident
    ? { lat: existingIncident.lat, lng: existingIncident.lng }
    : initialCoords;

  const nearest = useMemo(
    () => findNearestCuadrante(effectiveInitialCoords.lat, effectiveInitialCoords.lng),
    [effectiveInitialCoords.lat, effectiveInitialCoords.lng]
  );
  const initialCuadrante =
    getCuadranteByCode(existingIncident?.cuadrantePaz ?? defaultCuadrantePaz) ?? nearest.cuadrante;
  const inferredMode = inferOperationModeFromCoords(
    effectiveInitialCoords.lat,
    effectiveInitialCoords.lng
  );

  const [titulo, setTitulo] = useState(existingIncident?.titulo ?? '');
  const [tipo, setTipo] = useState<IncidentType>(
    existingIncident?.tipo ??
      defaultTipo ??
      (inferredMode === 'lacustre' ? 'pirateria_lacustre' : 'robo')
  );
  const [severidad, setSeveridad] = useState<IncidentSeverity>(
    existingIncident?.severidad ??
      (defaultTipo &&
      (isViolentIncidentType(defaultTipo) || defaultTipo === 'manifestacion_violenta')
        ? 'critica'
        : 'alta')
  );
  const [modalidad, setModalidad] = useState<OperationMode>(
    existingIncident?.modalidad ??
      (defaultTipo && (isTrafficIncidentType(defaultTipo) || isPublicOrderIncidentType(defaultTipo))
        ? 'terrestre'
        : inferredMode)
  );
  const [estado, setEstado] = useState<IncidentStatus>(existingIncident?.estado ?? 'abierta');
  const [cuadrantePaz, setCuadrantePaz] = useState<string>(
    existingIncident?.cuadrantePaz ?? defaultCuadrantePaz ?? initialCuadrante?.codigo ?? ''
  );
  const [sector, setSector] = useState(existingIncident?.sector ?? defaultSector ?? '');
  const [municipio, setMunicipio] = useState(
    existingIncident?.municipio ?? defaultMunicipio ?? initialCuadrante?.municipio ?? 'Valera'
  );
  const [parroquia, setParroquia] = useState(existingIncident?.parroquia ?? '');
  const [commissionId, setCommissionId] = useState(
    existingIncident?.commissionId ?? defaultCommissionId
  );
  const [reportadoPor, setReportadoPor] = useState(
    existingIncident?.reportadoPor ??
      (commissions.find((c) => c.id === defaultCommissionId)?.jefeNombre ||
        'Sala Situacional CZGNB-23 Trujillo')
  );
  const [descripcion, setDescripcion] = useState(existingIncident?.descripcion ?? '');
  const [lat, setLat] = useState(effectiveInitialCoords.lat.toFixed(6));
  const [lng, setLng] = useState(effectiveInitialCoords.lng.toFixed(6));

  // Structured Road Safety / Homicide / Public Order Fields
  const [fallecidos, setFallecidos] = useState<string>(
    existingIncident
      ? String(existingIncident.fallecidos ?? 0)
      : defaultTipo === 'homicidio' || defaultTipo === 'femicidio'
        ? '1'
        : '0'
  );
  const [lesionados, setLesionados] = useState<string>(
    existingIncident ? String(existingIncident.lesionados ?? 0) : '0'
  );
  const [vehiculosInvolucrados, setVehiculosInvolucrados] = useState<string>(
    existingIncident
      ? String(existingIncident.vehiculosInvolucrados ?? 0)
      : defaultTipo && isTrafficIncidentType(defaultTipo)
        ? '2'
        : '0'
  );
  const [causaProbable, setCausaProbable] = useState(existingIncident?.causaProbable ?? '');
  const [viaAfectada, setViaAfectada] = useState(existingIncident?.viaAfectada ?? '');
  const [placasInvolucradas, setPlacasInvolucradas] = useState(
    existingIncident?.placasInvolucradas ?? ''
  );
  const [servicioPublico, setServicioPublico] = useState<string>(
    existingIncident?.servicioPublico ??
      (defaultTipo === 'cierre_via_servicios' || defaultTipo === 'falla_servicio_critico'
        ? 'Agua Potable / Acueducto'
        : '')
  );
  const [personasConcentradas, setPersonasConcentradas] = useState<string>(
    existingIncident
      ? String(existingIncident.personasConcentradas ?? 0)
      : defaultTipo && isPublicOrderIncidentType(defaultTipo)
        ? '40'
        : '0'
  );
  const [pasoHabilitado, setPasoHabilitado] = useState<RoadAccessStatus>(
    existingIncident?.pasoHabilitado ??
      (defaultTipo === 'cierre_via_servicios' || defaultTipo === 'cierre_via_gremial'
        ? 'cerrado_total'
        : 'paso_parcial')
  );

  // Adaptive Citizen Security Fields (Drugs, Firearms, Wanted Person, Vehicles, Goods)
  const [detenidosCount, setDetenidosCount] = useState<string>(
    existingIncident ? String(existingIncident.detenidosCount ?? 0) : '0'
  );
  const [drogaTipo, setDrogaTipo] = useState<string>(
    existingIncident?.drogaTipo ?? 'Marihuana (Cannabis)'
  );
  const [drogaPresentacion, setDrogaPresentacion] = useState<string>(
    existingIncident?.drogaPresentacion ?? 'Envoltorios tipo cebollita'
  );
  const [drogaPeso, setDrogaPeso] = useState<string>(
    existingIncident?.drogaPeso !== undefined ? String(existingIncident.drogaPeso) : ''
  );
  const [drogaUnidad, setDrogaUnidad] = useState<DrugWeightUnit>(
    existingIncident?.drogaUnidad ?? 'g'
  );
  const [drogaCantidad, setDrogaCantidad] = useState<string>(
    existingIncident?.drogaCantidad !== undefined ? String(existingIncident.drogaCantidad) : '1'
  );

  const [armaTipo, setArmaTipo] = useState<string>(existingIncident?.armaTipo ?? 'Pistola');
  const [armaMarca, setArmaMarca] = useState<string>(existingIncident?.armaMarca ?? '');
  const [armaCalibre, setArmaCalibre] = useState<string>(existingIncident?.armaCalibre ?? '9mm');
  const [armaSerial, setArmaSerial] = useState<string>(existingIncident?.armaSerial ?? '');
  const [armaConMunicion, setArmaConMunicion] = useState<boolean>(
    existingIncident?.armaConMunicion ?? true
  );
  const [armaCantidadMunicion, setArmaCantidadMunicion] = useState<string>(
    existingIncident?.armaCantidadMunicion !== undefined
      ? String(existingIncident.armaCantidadMunicion)
      : ''
  );

  const [solicitadoNombre, setSolicitadoNombre] = useState<string>(
    existingIncident?.solicitadoNombre ?? ''
  );
  const [solicitadoCedula, setSolicitadoCedula] = useState<string>(
    existingIncident?.solicitadoCedula ?? ''
  );
  const [solicitadoTribunal, setSolicitadoTribunal] = useState<string>(
    existingIncident?.solicitadoTribunal ?? ''
  );
  const [solicitadoCausa, setSolicitadoCausa] = useState<string>(
    existingIncident?.solicitadoCausa ?? ''
  );
  const [solicitadoFechaOrden, setSolicitadoFechaOrden] = useState<string>(
    existingIncident?.solicitadoFechaOrden ?? ''
  );

  const [vehiculoDetalle, setVehiculoDetalle] = useState<string>(
    existingIncident?.vehiculoDetalle ?? ''
  );
  const [bienesAfectados, setBienesAfectados] = useState<string>(
    existingIncident?.bienesAfectados ?? ''
  );

  const [fotoDataUrl, setFotoDataUrl] = useState(existingIncident?.fotoDataUrl ?? '');
  const [fotoCoordenadas, setFotoCoordenadas] = useState(existingIncident?.fotoCoordenadas ?? '');
  const [locatingGps, setLocatingGps] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const category = getIncidentCategory(tipo);
  const isEnvironmental = isEnvironmentalIncidentType(tipo);
  const isTraffic = isTrafficIncidentType(tipo);
  const isViolent = isViolentIncidentType(tipo);
  const isPublicOrder = isPublicOrderIncidentType(tipo);
  const isSecurity = category === 'seguridad';
  const isDrugs = tipo === 'posesion_trafico_drogas';
  const isFirearm = tipo === 'porte_ilicito_arma';
  const isWanted = tipo === 'persona_solicitada';
  const isVehicleCrime = tipo === 'hurto_vehiculo';
  const isGoodsCrime = GOODS_CRIME_TYPES.includes(tipo);
  const isInjurySecurityCrime = tipo === 'violencia_genero' || tipo === 'lesiones_personales';

  const handleCategoryQuickSwitch = (nextCat: IncidentCategoryGroup) => {
    const nextTipo = DEFAULT_TYPE_BY_CATEGORY[nextCat];
    setTipo(nextTipo);
    if (nextCat === 'violento') {
      setSeveridad('critica');
      if (fallecidos === '0') setFallecidos('1');
    } else if (nextCat === 'vial') {
      setModalidad('terrestre');
      if (vehiculosInvolucrados === '0') setVehiculosInvolucrados('2');
    } else if (nextCat === 'orden_publico') {
      setModalidad('terrestre');
      setSeveridad('alta');
      setPasoHabilitado('cerrado_total');
      if (!servicioPublico) setServicioPublico('Agua Potable / Acueducto');
      if (personasConcentradas === '0') setPersonasConcentradas('40');
    } else if (nextCat === 'seguridad') {
      setSeveridad('alta');
    }
  };

  const handleCuadranteChange = (code: string) => {
    setCuadrantePaz(code);
    const q = getCuadranteByCode(code);
    if (q) {
      setMunicipio(q.municipio);
      if (q.modalidad === 'lacustre' && !isTraffic) {
        setModalidad('lacustre');
      }
    }
  };

  const handleUseMyGps = () => {
    if (!navigator.geolocation) {
      setError('Este navegador no soporta GPS.');
      return;
    }
    setLocatingGps(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLat = pos.coords.latitude;
        const nextLng = pos.coords.longitude;
        setLat(nextLat.toFixed(6));
        setLng(nextLng.toFixed(6));
        const closest = findNearestCuadrante(nextLat, nextLng);
        if (closest?.cuadrante) {
          setCuadrantePaz(closest.cuadrante.codigo);
          setMunicipio(closest.cuadrante.municipio);
        }
        setLocatingGps(false);
      },
      () => {
        setError('No se pudo obtener tu GPS actual. Verifica los permisos de ubicación.');
        setLocatingGps(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedLat = Number(lat);
    const parsedLng = Number(lng);
    if (
      Number.isNaN(parsedLat) ||
      Number.isNaN(parsedLng) ||
      parsedLat < -90 ||
      parsedLat > 90 ||
      parsedLng < -180 ||
      parsedLng > 180
    ) {
      setError('Coordenadas inválidas.');
      return;
    }

    const cleanFallecidos = Math.max(0, Math.min(200, Math.floor(Number(fallecidos) || 0)));
    const cleanLesionados = Math.max(0, Math.min(500, Math.floor(Number(lesionados) || 0)));
    const cleanVehiculos = Math.max(
      0,
      Math.min(50, Math.floor(Number(vehiculosInvolucrados) || 0))
    );

    const payload: IncidentFormPayload = {
      titulo: titulo.trim().slice(0, 120),
      tipo,
      severidad,
      modalidad,
      sector: sector.trim().slice(0, 100),
      municipio: municipio.trim().slice(0, 80),
      ...(parroquia.trim() ? { parroquia: parroquia.trim().slice(0, 80) } : {}),
      cuadrantePaz: cuadrantePaz.trim().slice(0, 40),
      descripcion: descripcion.trim().slice(0, 600),
      commissionId: commissionId.trim().slice(0, 128),
      reportadoPor: reportadoPor.trim().slice(0, 100),
      lat: Number(parsedLat.toFixed(6)),
      lng: Number(parsedLng.toFixed(6)),
      estado: isEditing ? estado : 'abierta',
      fotoDataUrl,
      fotoCoordenadas: fotoCoordenadas.slice(0, 140),
    };

    const cleanPersonas = Math.max(
      0,
      Math.min(50000, Math.floor(Number(personasConcentradas) || 0))
    );
    const cleanDetenidos = Math.max(
      0,
      Math.min(500, Math.floor(Number(detenidosCount) || 0))
    );

    if (isTraffic || isViolent) {
      payload.fallecidos = cleanFallecidos;
      payload.lesionados = cleanLesionados;
      payload.causaProbable = causaProbable.trim().slice(0, 140);
      payload.placasInvolucradas = placasInvolucradas.trim().slice(0, 120);
    }
    if (isTraffic) {
      payload.vehiculosInvolucrados = cleanVehiculos;
      payload.viaAfectada = viaAfectada.trim().slice(0, 120);
    }
    if (isPublicOrder) {
      payload.viaAfectada = viaAfectada.trim().slice(0, 120);
      payload.causaProbable = causaProbable.trim().slice(0, 140);
      payload.servicioPublico = servicioPublico.trim().slice(0, 80);
      payload.personasConcentradas = cleanPersonas;
      payload.pasoHabilitado = pasoHabilitado;
    }

    if (isDrugs) {
      const parsedPeso = Number(String(drogaPeso).replace(',', '.'));
      const cleanPeso =
        Number.isFinite(parsedPeso) && parsedPeso > 0
          ? Number(Math.min(1000000, parsedPeso).toFixed(2))
          : 0;
      const cleanDrogaCant = Math.max(
        0,
        Math.min(100000, Math.floor(Number(drogaCantidad) || 0))
      );
      if (drogaTipo.trim()) payload.drogaTipo = drogaTipo.trim().slice(0, 80);
      if (drogaPresentacion.trim()) {
        payload.drogaPresentacion = drogaPresentacion.trim().slice(0, 80);
      }
      if (cleanPeso > 0) {
        payload.drogaPeso = cleanPeso === 0 ? 0 : cleanPeso;
        payload.drogaUnidad = drogaUnidad;
      }
      if (cleanDrogaCant > 0) payload.drogaCantidad = cleanDrogaCant;
      if (cleanDetenidos > 0) payload.detenidosCount = cleanDetenidos;
    } else if (isFirearm) {
      const cleanMunicion = armaConMunicion
        ? Math.max(0, Math.min(50000, Math.floor(Number(armaCantidadMunicion) || 0)))
        : 0;
      if (armaTipo.trim()) payload.armaTipo = armaTipo.trim().slice(0, 60);
      if (armaMarca.trim()) payload.armaMarca = armaMarca.trim().slice(0, 60);
      if (armaCalibre.trim()) payload.armaCalibre = armaCalibre.trim().slice(0, 40);
      if (armaSerial.trim()) payload.armaSerial = armaSerial.trim().slice(0, 60);
      payload.armaConMunicion = armaConMunicion;
      payload.armaCantidadMunicion = cleanMunicion;
      if (cleanDetenidos > 0) payload.detenidosCount = cleanDetenidos;
    } else if (isWanted) {
      if (solicitadoNombre.trim()) {
        payload.solicitadoNombre = solicitadoNombre.trim().slice(0, 120);
      }
      if (solicitadoCedula.trim()) {
        payload.solicitadoCedula = solicitadoCedula.trim().slice(0, 24);
      }
      if (solicitadoTribunal.trim()) {
        payload.solicitadoTribunal = solicitadoTribunal.trim().slice(0, 140);
      }
      if (solicitadoCausa.trim()) {
        payload.solicitadoCausa = solicitadoCausa.trim().slice(0, 160);
      }
      if (solicitadoFechaOrden.trim()) {
        payload.solicitadoFechaOrden = solicitadoFechaOrden.trim().slice(0, 40);
      }
      payload.detenidosCount = Math.max(1, cleanDetenidos);
    } else if (isVehicleCrime) {
      if (vehiculoDetalle.trim()) {
        payload.vehiculoDetalle = vehiculoDetalle.trim().slice(0, 140);
      }
      if (placasInvolucradas.trim()) {
        payload.placasInvolucradas = placasInvolucradas.trim().slice(0, 120);
      }
      if (causaProbable.trim()) {
        payload.causaProbable = causaProbable.trim().slice(0, 140);
      }
      if (cleanDetenidos > 0) payload.detenidosCount = cleanDetenidos;
    } else if (isSecurity) {
      if (causaProbable.trim()) {
        payload.causaProbable = causaProbable.trim().slice(0, 140);
      }
      if (isGoodsCrime && bienesAfectados.trim()) {
        payload.bienesAfectados = bienesAfectados.trim().slice(0, 180);
      }
      if (isInjurySecurityCrime && cleanLesionados > 0) {
        payload.lesionados = cleanLesionados;
      }
      if (placasInvolucradas.trim()) {
        payload.placasInvolucradas = placasInvolucradas.trim().slice(0, 120);
      }
      if (cleanDetenidos > 0) payload.detenidosCount = cleanDetenidos;
    }

    setSaving(true);
    try {
      await onSave(payload, existingIncident);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isEditing
            ? 'No se pudo actualizar la novedad.'
            : 'No se pudo registrar la novedad.'
      );
    } finally {
      setSaving(false);
    }
  };

  const numericLat = Number(lat);
  const numericLng = Number(lng);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111822] border border-slate-700 rounded-lg max-w-2xl w-full shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {isEditing ? (
              <Edit3 className="w-5 h-5 text-amber-400" />
            ) : isPublicOrder ? (
              <Megaphone className="w-5 h-5 text-red-400" />
            ) : isTraffic ? (
              <Car className="w-5 h-5 text-sky-400" />
            ) : isViolent ? (
              <Skull className="w-5 h-5 text-red-400" />
            ) : isEnvironmental ? (
              <Leaf className="w-5 h-5 text-lime-400" />
            ) : (
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                  {isEditing
                    ? 'Modificar / Corregir Novedad Reportada'
                    : isPublicOrder
                      ? 'Registrar Alerta de Manifestación / Cierre de Vía'
                      : isTraffic
                        ? 'Registrar Accidente de Tránsito / Seguridad Vial'
                        : isViolent
                          ? 'Registrar Homicidio / Delito Grave contra las Personas'
                          : isEnvironmental
                            ? 'Registrar Delito Ambiental (Guardería Ambiental)'
                            : 'Registrar Novedad de Seguridad Ciudadana'}
                </h2>
                {isEditing && (
                  <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-amber-200">
                    Corrección
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 font-mono-tabular">
                Coordenadas: {Number.isFinite(numericLat) ? numericLat.toFixed(5) : '0'},{' '}
                {Number.isFinite(numericLng) ? numericLng.toFixed(5) : '0'}
                {cuadrantePaz ? ` · ${cuadrantePaz}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 rounded bg-red-950/70 border border-red-500/40 text-xs text-red-200">
              {error}
            </div>
          )}

          {/* Quick Category Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {(
              [
                {
                  id: 'orden_publico',
                  label: 'Protesta / Cierre',
                  Icon: Megaphone,
                  activeClass: 'bg-fuchsia-950/80 border-fuchsia-400 text-fuchsia-100',
                },
                {
                  id: 'vial',
                  label: 'Seguridad Vial',
                  Icon: Car,
                  activeClass: 'bg-sky-900/60 border-sky-400 text-sky-100',
                },
                {
                  id: 'violento',
                  label: 'Homicidio',
                  Icon: Skull,
                  activeClass: 'bg-red-950/80 border-red-400 text-red-100',
                },
                {
                  id: 'seguridad',
                  label: 'Seguridad Ciudadana',
                  Icon: ShieldAlert,
                  activeClass: 'bg-amber-950/70 border-amber-400 text-amber-100',
                },
                {
                  id: 'ambiental',
                  label: 'Ambiental',
                  Icon: Leaf,
                  activeClass: 'bg-emerald-950/70 border-lime-400 text-lime-100',
                },
              ] as const
            ).map(({ id, label, Icon, activeClass }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleCategoryQuickSwitch(id)}
                className={`flex items-center justify-center gap-1 px-2 py-2 rounded-md border text-[11px] leading-tight font-semibold transition-colors cursor-pointer text-center ${
                  category === id
                    ? activeClass
                    : 'bg-[#0B1117] border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Título del Registro</label>
            <input
              type="text"
              required
              minLength={3}
              maxLength={120}
              placeholder={getTitlePlaceholder(tipo)}
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className={`grid grid-cols-1 ${isEditing ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-3`}>
            <div className={isEditing ? 'sm:col-span-2' : ''}>
              <label className="block text-xs text-slate-400 mb-1">Tipificación Específica</label>
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value as IncidentType)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <optgroup label="Seguridad Ciudadana (Delitos Recurrentes)">
                  {SECURITY_INCIDENT_TYPES.map((key) => (
                    <option key={key} value={key}>
                      {INCIDENT_TYPE_LABELS[key]}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Orden Público, Manifestaciones y Cierres de Vías">
                  {PUBLIC_ORDER_INCIDENT_TYPES.map((key) => (
                    <option key={key} value={key}>
                      {INCIDENT_TYPE_LABELS[key]}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Seguridad Vial y Accidentes de Tránsito">
                  {TRAFFIC_INCIDENT_TYPES.map((key) => (
                    <option key={key} value={key}>
                      {INCIDENT_TYPE_LABELS[key]}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Homicidios y Delitos Graves contra las Personas">
                  {VIOLENT_INCIDENT_TYPES.map((key) => (
                    <option key={key} value={key}>
                      {INCIDENT_TYPE_LABELS[key]}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Delitos en Materia Ambiental (Guardería Ambiental)">
                  {ENVIRONMENTAL_INCIDENT_TYPES.map((key) => (
                    <option key={key} value={key}>
                      {INCIDENT_TYPE_LABELS[key]}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Severidad</label>
              <select
                value={severidad}
                onChange={(e) => setSeveridad(e.target.value as IncidentSeverity)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                {(Object.keys(INCIDENT_SEVERITY_LABELS) as IncidentSeverity[]).map((key) => (
                  <option key={key} value={key}>
                    {INCIDENT_SEVERITY_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                {isEditing ? 'Estado' : 'Vía'}
              </label>
              {isEditing ? (
                <select
                  value={estado}
                  onChange={(e) => setEstado(e.target.value as IncidentStatus)}
                  className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {(Object.keys(INCIDENT_STATUS_LABELS) as IncidentStatus[]).map((key) => (
                    <option key={key} value={key}>
                      {INCIDENT_STATUS_LABELS[key]}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  value={modalidad}
                  onChange={(e) => setModalidad(e.target.value as OperationMode)}
                  className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="terrestre">Terrestre</option>
                  <option value="lacustre">Lacustre (Lago)</option>
                </select>
              )}
            </div>
            {isEditing && (
              <div className="sm:col-span-4 flex items-center gap-3">
                <label className="text-xs text-slate-400 shrink-0">Modalidad / Vía:</label>
                <div className="inline-flex items-center gap-1.5">
                  {(['terrestre', 'lacustre'] as OperationMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setModalidad(m)}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer transition-colors ${
                        modalidad === m
                          ? 'bg-amber-900/60 border-amber-400 text-amber-100'
                          : 'bg-[#0B1117] border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {m === 'terrestre' ? 'Terrestre' : 'Lacustre (Lago)'}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contextual Road Safety / Traffic Accident Panel */}
          {isTraffic && (
            <div className="bg-sky-950/35 border border-sky-500/40 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
                <Car className="w-4 h-4 text-sky-400" />
                Ficha de Seguridad Vial y Siniestro de Tránsito
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-sky-200/80 mb-1">
                    Arteria / Troncal Vial Afectada
                  </label>
                  <input
                    list="trujillo-roads-list"
                    type="text"
                    maxLength={120}
                    placeholder="Ej. Troncal 001 — Sector Agua Viva"
                    value={viaAfectada}
                    onChange={(e) => setViaAfectada(e.target.value)}
                    className="w-full bg-[#0B1117] border border-sky-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-400"
                  />
                  <datalist id="trujillo-roads-list">
                    {TRUJILLO_MAIN_ROADS.map((road) => (
                      <option key={road} value={road} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-sky-200/80 mb-1">
                    Causa Probable del Siniestro
                  </label>
                  <input
                    list="traffic-causes-list"
                    type="text"
                    maxLength={140}
                    placeholder="Ej. Exceso de velocidad, falla de frenos..."
                    value={causaProbable}
                    onChange={(e) => setCausaProbable(e.target.value)}
                    className="w-full bg-[#0B1117] border border-sky-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sky-400"
                  />
                  <datalist id="traffic-causes-list">
                    {TRAFFIC_CAUSE_PRESETS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] text-sky-200/80 mb-1">
                    Vehículos Involucrados
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={vehiculosInvolucrados}
                    onChange={(e) => setVehiculosInvolucrados(e.target.value)}
                    className="w-full bg-[#0B1117] border border-sky-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Lesionados / Heridos
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={lesionados}
                    onChange={(e) => setLesionados(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-red-300 mb-1">Fallecidos</label>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={fallecidos}
                    onChange={(e) => setFallecidos(e.target.value)}
                    className="w-full bg-[#0B1117] border border-red-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-red-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-sky-200/80 mb-1">
                  Placas / Tipos de Vehículos Involucrados (Opcional)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  placeholder="Ej. Camión 350 placa A21BC4K y Moto Empire placa AD904M"
                  value={placasInvolucradas}
                  onChange={(e) => setPlacasInvolucradas(e.target.value)}
                  className="w-full bg-[#0B1117] border border-sky-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                />
              </div>
            </div>
          )}

          {/* Contextual Homicide / Violent Crime Panel */}
          {isViolent && (
            <div className="bg-red-950/35 border border-red-500/45 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-red-200">
                <Skull className="w-4 h-4 text-red-400" />
                Ficha de Hecho Violento / Homicidio (Enlace CICPC / Fiscalía)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div>
                  <label className="block text-[11px] text-red-300 mb-1">Fallecidos</label>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={fallecidos}
                    onChange={(e) => setFallecidos(e.target.value)}
                    className="w-full bg-[#0B1117] border border-red-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-red-200"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">Heridos</label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={lesionados}
                    onChange={(e) => setLesionados(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] text-red-200/80 mb-1">
                    Medio Utilizado / Móvil Presunto
                  </label>
                  <input
                    list="violent-causes-list"
                    type="text"
                    maxLength={140}
                    placeholder="Ej. Arma de fuego, riña, resistencia al robo..."
                    value={causaProbable}
                    onChange={(e) => setCausaProbable(e.target.value)}
                    className="w-full bg-[#0B1117] border border-red-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-red-400"
                  />
                  <datalist id="violent-causes-list">
                    {VIOLENT_CAUSE_PRESETS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-red-200/80 mb-1">
                  Vehículo / Moto o Evidencia de Interés Criminalístico (Opcional)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  placeholder="Ej. Moto negra sin placas huyó sentido Agua Santa"
                  value={placasInvolucradas}
                  onChange={(e) => setPlacasInvolucradas(e.target.value)}
                  className="w-full bg-[#0B1117] border border-red-700/60 rounded-md px-2.5 py-1.5 text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* Contextual Public Order / Manifestation / Public-Service Road Closure Panel */}
          {isPublicOrder && (
            <div className="bg-fuchsia-950/35 border border-fuchsia-500/45 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-fuchsia-200">
                <Megaphone className="w-4 h-4 text-fuchsia-400" />
                Ficha de Manifestación / Cierre de Vía por Servicios Públicos
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-fuchsia-200/85 mb-1">
                    Sentido / Arteria o Vía Afectada
                  </label>
                  <input
                    list="public-order-roads-list"
                    type="text"
                    maxLength={120}
                    placeholder="Ej. sentido Buena Vista - Sabana de Mendoza"
                    value={viaAfectada}
                    onChange={(e) => setViaAfectada(e.target.value)}
                    className="w-full bg-[#0B1117] border border-fuchsia-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-400"
                  />
                  <datalist id="public-order-roads-list">
                    {TRUJILLO_MAIN_ROADS.map((road) => (
                      <option key={road} value={road} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-fuchsia-200/85 mb-1">
                    Estado del Paso Vehicular
                  </label>
                  <select
                    value={pasoHabilitado}
                    onChange={(e) => setPasoHabilitado(e.target.value as RoadAccessStatus)}
                    className="w-full bg-[#0B1117] border border-fuchsia-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-400"
                  >
                    {(Object.keys(ROAD_ACCESS_STATUS_LABELS) as RoadAccessStatus[]).map((k) => (
                      <option key={k} value={k}>
                        {ROAD_ACCESS_STATUS_LABELS[k]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-fuchsia-200/85 mb-1">
                    Servicio Público / Motivo del Reclamo
                  </label>
                  <input
                    list="public-services-list"
                    type="text"
                    maxLength={80}
                    placeholder="Ej. Agua Potable, Energía Eléctrica, Gas Doméstico, Combustible..."
                    value={servicioPublico}
                    onChange={(e) => setServicioPublico(e.target.value)}
                    className="w-full bg-[#0B1117] border border-fuchsia-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-400"
                  />
                  <datalist id="public-services-list">
                    {PUBLIC_SERVICE_PRESETS.map((srv) => (
                      <option key={srv} value={srv} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Personas Aprox.
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50000}
                    value={personasConcentradas}
                    onChange={(e) => setPersonasConcentradas(e.target.value)}
                    className="w-full bg-[#0B1117] border border-fuchsia-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-fuchsia-200/85 mb-1">
                    Parroquia ({municipio}) — Para Reporte Oficial
                  </label>
                  <input
                    list="public-order-parroquias-list"
                    type="text"
                    maxLength={80}
                    placeholder="Ej. Granados, Sabana Grande..."
                    value={parroquia}
                    onChange={(e) => setParroquia(e.target.value)}
                    className="w-full bg-[#0B1117] border border-fuchsia-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-400"
                  />
                  <datalist id="public-order-parroquias-list">
                    {(TRUJILLO_PARROQUIAS_BY_MUNICIPIO[municipio] ?? []).map((p) => (
                      <option key={p} value={p} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-fuchsia-200/85 mb-1">
                    Exigencia Principal / Situación de Orden Público
                  </label>
                  <input
                    list="public-order-causes-list"
                    type="text"
                    maxLength={140}
                    placeholder="Ej. Exigencia de restitución de agua potable / cierre con cauchos..."
                    value={causaProbable}
                    onChange={(e) => setCausaProbable(e.target.value)}
                    className="w-full bg-[#0B1117] border border-fuchsia-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-400"
                  />
                  <datalist id="public-order-causes-list">
                    {PUBLIC_ORDER_CAUSE_PRESETS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>
              {!isEditing && (
                <p className="text-[11px] text-sky-200/90 bg-sky-950/40 border border-sky-500/30 rounded px-2.5 py-1.5">
                  Al guardar, se abrirá automáticamente el formato oficial <strong>*EN PROCESO*</strong> listo para enviar por Telegram en 1 toque.
                </p>
              )}
            </div>
          )}

          {/* Contextual Drugs Seizure Panel */}
          {isDrugs && (
            <div className="bg-emerald-950/35 border border-emerald-500/45 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-200">
                <Pill className="w-4 h-4 text-emerald-400" />
                Ficha de Incautación de Drogas / Sustancias Estupefacientes
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-emerald-200/85 mb-1">
                    Tipo de Droga / Sustancia *
                  </label>
                  <input
                    list="drug-types-list"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ej. Marihuana, Cocaína, Crack, Tusi..."
                    value={drogaTipo}
                    onChange={(e) => setDrogaTipo(e.target.value)}
                    className="w-full bg-[#0B1117] border border-emerald-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                  <datalist id="drug-types-list">
                    {DRUG_TYPE_PRESETS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-emerald-200/85 mb-1">
                    Presentación *
                  </label>
                  <input
                    list="drug-presentations-list"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ej. Envoltorios, Panelas, Pitillos, Dediles..."
                    value={drogaPresentacion}
                    onChange={(e) => setDrogaPresentacion(e.target.value)}
                    className="w-full bg-[#0B1117] border border-emerald-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                  <datalist id="drug-presentations-list">
                    {DRUG_PRESENTATION_PRESETS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div>
                  <label className="block text-[11px] text-emerald-200/85 mb-1">
                    Peso Total *
                  </label>
                  <input
                    type="number"
                    required
                    min={0.01}
                    max={1000000}
                    step="0.01"
                    placeholder="Ej. 245.5"
                    value={drogaPeso}
                    onChange={(e) => setDrogaPeso(e.target.value)}
                    className="w-full bg-[#0B1117] border border-emerald-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-emerald-200/85 mb-1">
                    Unidad de Peso
                  </label>
                  <select
                    value={drogaUnidad}
                    onChange={(e) => setDrogaUnidad(e.target.value as DrugWeightUnit)}
                    className="w-full bg-[#0B1117] border border-emerald-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-400"
                  >
                    <option value="g">Gramos (g)</option>
                    <option value="kg">Kilogramos (kg)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-emerald-200/85 mb-1">
                    Cantidad (Unid.)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    placeholder="Ej. 14"
                    value={drogaCantidad}
                    onChange={(e) => setDrogaCantidad(e.target.value)}
                    className="w-full bg-[#0B1117] border border-emerald-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Aprehendidos
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={detenidosCount}
                    onChange={(e) => setDetenidosCount(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Contextual Firearm Seizure / Unlawful Carry Panel */}
          {isFirearm && (
            <div className="bg-orange-950/35 border border-orange-500/45 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-200">
                <Target className="w-4 h-4 text-orange-400" />
                Ficha de Arma de Fuego (Porte Ilícito / Incautación)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] text-orange-200/85 mb-1">
                    Tipo de Arma *
                  </label>
                  <input
                    list="firearm-types-list"
                    type="text"
                    required
                    maxLength={60}
                    placeholder="Ej. Pistola, Revólver, Escopeta..."
                    value={armaTipo}
                    onChange={(e) => setArmaTipo(e.target.value)}
                    className="w-full bg-[#0B1117] border border-orange-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-orange-400"
                  />
                  <datalist id="firearm-types-list">
                    {FIREARM_TYPE_PRESETS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-orange-200/85 mb-1">
                    Marca *
                  </label>
                  <input
                    list="firearm-brands-list"
                    type="text"
                    required
                    maxLength={60}
                    placeholder="Ej. Glock, Beretta, Taurus, Artesanal..."
                    value={armaMarca}
                    onChange={(e) => setArmaMarca(e.target.value)}
                    className="w-full bg-[#0B1117] border border-orange-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-orange-400"
                  />
                  <datalist id="firearm-brands-list">
                    {FIREARM_BRAND_PRESETS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-orange-200/85 mb-1">
                    Calibre *
                  </label>
                  <input
                    list="firearm-calibers-list"
                    type="text"
                    required
                    maxLength={40}
                    placeholder="Ej. 9mm, .38, Cal. 12..."
                    value={armaCalibre}
                    onChange={(e) => setArmaCalibre(e.target.value)}
                    className="w-full bg-[#0B1117] border border-orange-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white focus:outline-none focus:border-orange-400"
                  />
                  <datalist id="firearm-calibers-list">
                    {FIREARM_CALIBER_PRESETS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
                <div>
                  <label className="block text-[11px] text-orange-200/85 mb-1">
                    ¿Con o Sin Munición?
                  </label>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => setArmaConMunicion(true)}
                      className={`py-1.5 px-2 rounded text-[11px] font-semibold border cursor-pointer transition-colors ${
                        armaConMunicion
                          ? 'bg-orange-600/80 border-orange-400 text-white'
                          : 'bg-[#0B1117] border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Con munición
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArmaConMunicion(false);
                        setArmaCantidadMunicion('0');
                      }}
                      className={`py-1.5 px-2 rounded text-[11px] font-semibold border cursor-pointer transition-colors ${
                        !armaConMunicion
                          ? 'bg-slate-700 border-slate-400 text-white'
                          : 'bg-[#0B1117] border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Sin munición
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-orange-200/85 mb-1">
                    Cant. Municiones {armaConMunicion ? '*' : ''}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50000}
                    required={armaConMunicion}
                    disabled={!armaConMunicion}
                    placeholder={armaConMunicion ? 'Ej. 12 cartuchos' : '0'}
                    value={armaConMunicion ? armaCantidadMunicion : '0'}
                    onChange={(e) => setArmaCantidadMunicion(e.target.value)}
                    className="w-full bg-[#0B1117] border border-orange-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white disabled:opacity-45"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-orange-200/85 mb-1">
                    Serial del Arma (Opcional)
                  </label>
                  <input
                    type="text"
                    maxLength={60}
                    placeholder="Ej. ABC1234 o Devastado"
                    value={armaSerial}
                    onChange={(e) => setArmaSerial(e.target.value)}
                    className="w-full bg-[#0B1117] border border-orange-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Aprehendidos
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={detenidosCount}
                    onChange={(e) => setDetenidosCount(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Contextual Wanted Person (SIIPOL / Court Order) Panel */}
          {isWanted && (
            <div className="bg-indigo-950/40 border border-indigo-500/45 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-200">
                <FileSearch className="w-4 h-4 text-indigo-400" />
                Ficha de Persona Solicitada (SIIPOL / Requerimiento Judicial)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-indigo-200/85 mb-1">
                    Nombre y Apellido del Solicitado *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Ej. Juan Carlos Pérez González"
                    value={solicitadoNombre}
                    onChange={(e) => setSolicitadoNombre(e.target.value)}
                    className="w-full bg-[#0B1117] border border-indigo-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-indigo-200/85 mb-1">
                    Cédula de Identidad *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={24}
                    placeholder="Ej. V-20.456.789"
                    value={solicitadoCedula}
                    onChange={(e) => setSolicitadoCedula(e.target.value)}
                    className="w-full bg-[#0B1117] border border-indigo-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-indigo-200/85 mb-1">
                    Tribunal / Juzgado Solicitante *
                  </label>
                  <input
                    list="venezuela-courts-list"
                    type="text"
                    required
                    maxLength={140}
                    placeholder="Ej. Tribunal 2do de Control — Extensión Valera"
                    value={solicitadoTribunal}
                    onChange={(e) => setSolicitadoTribunal(e.target.value)}
                    className="w-full bg-[#0B1117] border border-indigo-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                  />
                  <datalist id="venezuela-courts-list">
                    {VENEZUELA_COURT_PRESETS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-indigo-200/85 mb-1">
                    Causa / Nro. de Expediente y Delito *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    placeholder="Ej. Causa TP01-P-2024-001842 · Robo Agravado"
                    value={solicitadoCausa}
                    onChange={(e) => setSolicitadoCausa(e.target.value)}
                    className="w-full bg-[#0B1117] border border-indigo-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-indigo-200/85 mb-1">
                    Fecha de Orden / Oficio SIIPOL (Opcional)
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    placeholder="Ej. Oficio 412 · 15/06/2025"
                    value={solicitadoFechaOrden}
                    onChange={(e) => setSolicitadoFechaOrden(e.target.value)}
                    className="w-full bg-[#0B1117] border border-indigo-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Aprehendidos
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={detenidosCount === '0' ? '1' : detenidosCount}
                    onChange={(e) => setDetenidosCount(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Contextual Vehicle / Motorcycle Theft Panel */}
          {isVehicleCrime && (
            <div className="bg-amber-950/35 border border-amber-500/45 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
                <Car className="w-4 h-4 text-amber-400" />
                Ficha de Vehículo / Motocicleta (Robo, Hurto o Recuperación)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-amber-200/85 mb-1">
                    Marca, Modelo, Tipo y Color *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={140}
                    placeholder="Ej. Moto Bera SBR 150 Azul / Toyota Corolla Gris 2012"
                    value={vehiculoDetalle}
                    onChange={(e) => setVehiculoDetalle(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/85 mb-1">
                    Placa / Seriales (Carrocería / Motor)
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    placeholder="Ej. Placa AD904M · Sin placas"
                    value={placasInvolucradas}
                    onChange={(e) => setPlacasInvolucradas(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-700/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-amber-200/85 mb-1">
                    Modalidad / Modus Operandi
                  </label>
                  <input
                    list="vehicle-modus-list"
                    type="text"
                    maxLength={140}
                    placeholder="Ej. Despojo a mano armada, hurto estacionado..."
                    value={causaProbable}
                    onChange={(e) => setCausaProbable(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-700/60 rounded-md px-2.5 py-1.5 text-xs text-white"
                  />
                  <datalist id="vehicle-modus-list">
                    {(SECURITY_MODUS_PRESETS.hurto_vehiculo ?? []).map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Aprehendidos
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={detenidosCount}
                    onChange={(e) => setDetenidosCount(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Contextual Citizen Security Panel for Remaining Recurrent Crimes */}
          {isSecurity && !isDrugs && !isFirearm && !isWanted && !isVehicleCrime && (
            <div className="bg-amber-950/30 border border-amber-500/40 rounded-md p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                Ficha de Seguridad Ciudadana — {INCIDENT_TYPE_LABELS[tipo]}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className={isInjurySecurityCrime ? 'sm:col-span-1' : 'sm:col-span-2'}>
                  <label className="block text-[11px] text-amber-200/85 mb-1">
                    Modalidad / Modus Operandi
                  </label>
                  <input
                    list="security-modus-list"
                    type="text"
                    maxLength={140}
                    placeholder="Ej. Modo de ejecución, medio utilizado..."
                    value={causaProbable}
                    onChange={(e) => setCausaProbable(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <datalist id="security-modus-list">
                    {(SECURITY_MODUS_PRESETS[tipo] ?? []).map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                {isInjurySecurityCrime && (
                  <div>
                    <label className="block text-[11px] text-red-300 mb-1">
                      Lesionados / Víctimas
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={500}
                      value={lesionados}
                      onChange={(e) => setLesionados(e.target.value)}
                      className="w-full bg-[#0B1117] border border-red-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-red-200"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-[11px] text-amber-200/90 mb-1">
                    Aprehendidos
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={detenidosCount}
                    onChange={(e) => setDetenidosCount(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-600/60 rounded-md px-2.5 py-1.5 text-xs font-mono-tabular text-amber-200"
                  />
                </div>
              </div>
              {isGoodsCrime && (
                <div>
                  <label className="block text-[11px] text-amber-200/85 mb-1">
                    {getGoodsFieldMeta(tipo).label}
                  </label>
                  <input
                    type="text"
                    maxLength={180}
                    placeholder={getGoodsFieldMeta(tipo).placeholder}
                    value={bienesAfectados}
                    onChange={(e) => setBienesAfectados(e.target.value)}
                    className="w-full bg-[#0B1117] border border-amber-700/60 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] text-amber-200/85 mb-1">
                  Vehículo / Moto / Teléfono o Evidencia de Interés (Opcional)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  placeholder="Ej. Moto negra sin placas, número telefónico extorsivo, evidencia incautada..."
                  value={placasInvolucradas}
                  onChange={(e) => setPlacasInvolucradas(e.target.value)}
                  className="w-full bg-[#0B1117] border border-amber-700/60 rounded-md px-2.5 py-1.5 text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* Cuadrante de Paz + Municipality + Sector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1 flex items-center gap-1">
                <Shield className="w-3 h-3 text-teal-400" />
                Cuadrante de Paz (Trujillo)
              </label>
              <select
                value={cuadrantePaz}
                onChange={(e) => handleCuadranteChange(e.target.value)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
              >
                <option value="">Sin asignar / Externo</option>
                {TRUJILLO_CUADRANTES_PAZ.map((q) => (
                  <option key={q.codigo} value={q.codigo}>
                    {q.codigo} · {q.municipio} ({CUADRANTE_TYPE_LABELS[q.tipo]})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Municipio (Trujillo)</label>
              <select
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                {TRUJILLO_MUNICIPALITIES.map((mun) => (
                  <option key={mun} value={mun}>
                    {mun}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Sector / Referencia</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="Ej. Km 14 vía La Ceiba"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Comisión Asociada (Opcional)</label>
              <select
                value={commissionId}
                onChange={(e) => {
                  const id = e.target.value;
                  setCommissionId(id);
                  const found = commissions.find((c) => c.id === id);
                  if (found) setReportadoPor(`${found.jefeGrado} ${found.jefeNombre}`);
                }}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">Ninguna / Denuncia Directa / VEN-911</option>
                {commissions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.codigo} — {c.jefeGrado} {c.jefeNombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Reportado Por</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={reportadoPor}
                onChange={(e) => setReportadoPor(e.target.value)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs text-slate-400">Coordenadas del Sitio</label>
              <div className="flex items-center gap-3">
                {existingIncident && onStartRelocateOnMap && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartRelocateOnMap(existingIncident);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-300 hover:text-indigo-200 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Reubicar tocando el mapa
                  </button>
                )}
                <button
                  type="button"
                  disabled={locatingGps}
                  onClick={handleUseMyGps}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 cursor-pointer disabled:opacity-50"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  {locatingGps ? 'Obteniendo GPS...' : 'Capturar mi GPS actual'}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                step="0.000001"
                required
                aria-label="Latitud"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-xs font-mono-tabular text-white"
              />
              <input
                type="number"
                step="0.000001"
                required
                aria-label="Longitud"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
                className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-xs font-mono-tabular text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Detalle / Relato Operativo</label>
            <textarea
              rows={3}
              required
              minLength={3}
              maxLength={600}
              placeholder={
                isTraffic
                  ? 'Dinámica del siniestro, estado de la vía, traslado de lesionados (Protección Civil / Bomberos / Hospital), desvío de tránsito...'
                  : isViolent
                    ? 'Resguardo de la escena del suceso, notificación a CICPC / Fiscalía, datos de víctimas o posibles responsables...'
                    : isEnvironmental
                      ? 'Especie o área afectada, volumen de madera/mineral, maquinaria, fuente hídrica o posibles responsables (Ley Penal del Ambiente)...'
                      : 'Modus operandi, descripción de sujetos, vehículo o embarcación observada...'
              }
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full bg-[#0B1117] border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Geotagged Site Photo Picker */}
          <GeoPhotoPicker
            lat={numericLat}
            lng={numericLng}
            sector={sector || municipio}
            label={
              isTraffic
                ? 'Accidente Vial'
                : isViolent
                  ? 'Hecho Violento / Homicidio'
                  : isEnvironmental
                    ? 'Delito Ambiental'
                    : 'Novedad Criminal'
            }
            fotoDataUrl={fotoDataUrl}
            fotoCoordenadas={fotoCoordenadas}
            onChange={({ fotoDataUrl: url, fotoCoordenadas: coordsLabel }) => {
              setFotoDataUrl(url);
              setFotoCoordenadas(coordsLabel);
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
            <div>
              {existingIncident && onStartRelocateOnMap && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartRelocateOnMap(existingIncident);
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-100 bg-indigo-900/70 hover:bg-indigo-800 border border-indigo-500/50 rounded-md cursor-pointer"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  Reubicar en Mapa
                </button>
              )}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold text-slate-300 bg-[#192332] hover:bg-[#233145] rounded-md cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className={`min-h-[40px] px-5 py-2 text-xs font-semibold text-white disabled:opacity-50 rounded-md cursor-pointer ${
                  isEditing
                    ? 'bg-amber-600 hover:bg-amber-500'
                    : isPublicOrder
                      ? 'bg-red-700 hover:bg-red-600'
                      : isTraffic
                        ? 'bg-sky-600 hover:bg-sky-500'
                        : isViolent
                          ? 'bg-red-600 hover:bg-red-500'
                          : isEnvironmental
                            ? 'bg-emerald-600 hover:bg-emerald-500'
                            : 'bg-amber-600 hover:bg-amber-500'
                }`}
              >
                {saving
                  ? isEditing
                    ? 'Guardando cambios...'
                    : 'Registrando...'
                  : isEditing
                    ? 'Guardar Cambios'
                    : isPublicOrder
                      ? 'Guardar y Reportar por Telegram'
                      : isTraffic
                        ? 'Guardar Accidente / Seguridad Vial'
                        : isViolent
                          ? 'Guardar Hecho Grave / Homicidio'
                          : 'Guardar en Mapa de Criminalidad'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
