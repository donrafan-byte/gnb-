import type { OvsWeeklyReportPayload } from '../types/operations';

/**
 * Boletines oficiales del Observatorio Venezolano de Seguridad Ciudadana (OVS) — Estado Trujillo.
 * Generados directamente desde los reportes PDF oficiales SEM_47_2026 (más actualizado) y SEM_42_2026.
 * Cada boletín se almacena estrictamente particionado por año estadístico ({year}_SEM_{week}).
 */
export const INITIAL_OVS_REPORTS: OvsWeeklyReportPayload[] = [
  {
    "id": "2026_SEM_47",
    "year": 2026,
    "weekNumber": 47,
    "weekLabel": "SEM_47_2026",
    "dateRange": "LUN 16NOV26 AL DOM 22NOV26",
    "accumulatedRange": "01ENE26 HASTA 22NOV26",
    "sourceFileName": "TRUJILLO_SEM_47_2026.pdf",
    "nationalGeneral": {
      "rank": 16,
      "count": 508,
      "pct": 1.7,
      "nationalTotal": 29515
    },
    "nationalHomicide": {
      "rank": 23,
      "count": 11,
      "pct": 1.3,
      "nationalTotal": 849
    },
    "comparisonYears": [
      2024,
      2025,
      2026
    ],
    "multiYearIndicators": [
      {
        "key": "homicidio",
        "label": "Víctima de Homicidio",
        "y0": 21,
        "y1": 15,
        "y2": 11,
        "varY0vsY2": -47.6,
        "varY1vsY2": -26.7
      },
      {
        "key": "lesionesPersonales",
        "label": "Lesiones Personales",
        "y0": 257,
        "y1": 275,
        "y2": 215,
        "varY0vsY2": -16.3,
        "varY1vsY2": -21.8
      },
      {
        "key": "hurto",
        "label": "Hurto",
        "y0": 153,
        "y1": 113,
        "y2": 68,
        "varY0vsY2": -55.6,
        "varY1vsY2": -39.8
      },
      {
        "key": "hurtoVehiculo",
        "label": "Hurto de Vehículo",
        "y0": 35,
        "y1": 28,
        "y2": 37,
        "varY0vsY2": 5.7,
        "varY1vsY2": 32.1
      },
      {
        "key": "robo",
        "label": "Robo",
        "y0": 29,
        "y1": 14,
        "y2": 10,
        "varY0vsY2": -65.5,
        "varY1vsY2": -28.6
      },
      {
        "key": "roboVehiculo",
        "label": "Robo de Vehículo",
        "y0": 5,
        "y1": 1,
        "y2": 6,
        "varY0vsY2": 20,
        "varY1vsY2": 100
      },
      {
        "key": "secuestro",
        "label": "Secuestro",
        "y0": 0,
        "y1": 0,
        "y2": 0,
        "varY0vsY2": 0,
        "varY1vsY2": 0
      },
      {
        "key": "violacion",
        "label": "Violación",
        "y0": 0,
        "y1": 0,
        "y2": 0,
        "varY0vsY2": 0,
        "varY1vsY2": 0
      },
      {
        "key": "violenciaFisica",
        "label": "Violencia Física",
        "y0": 128,
        "y1": 98,
        "y2": 93,
        "varY0vsY2": -27.3,
        "varY1vsY2": -5.1
      },
      {
        "key": "extorsion",
        "label": "Extorsión",
        "y0": 5,
        "y1": 12,
        "y2": 9,
        "varY0vsY2": 80,
        "varY1vsY2": -25
      },
      {
        "key": "delitosInformaticos",
        "label": "Delitos Informáticos",
        "y0": 129,
        "y1": 99,
        "y2": 59,
        "varY0vsY2": -54.3,
        "varY1vsY2": -40.4
      }
    ],
    "multiYearTotal": {
      "y0": 762,
      "y1": 655,
      "y2": 508,
      "varY0vsY2": -33.3,
      "varY1vsY2": -22.4
    },
    "municipalities": [
      {
        "municipioId": "bocono",
        "municipio": "Boconó",
        "homicidio": 0,
        "lesionesPersonales": 74,
        "hurto": 21,
        "hurtoVehiculo": 11,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 20,
        "extorsion": 0,
        "delitosInformaticos": 19,
        "total": 145
      },
      {
        "municipioId": "valera",
        "municipio": "Valera",
        "homicidio": 0,
        "lesionesPersonales": 38,
        "hurto": 15,
        "hurtoVehiculo": 15,
        "robo": 4,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 13,
        "extorsion": 4,
        "delitosInformaticos": 15,
        "total": 105
      },
      {
        "municipioId": "trujillo",
        "municipio": "Trujillo",
        "homicidio": 3,
        "lesionesPersonales": 13,
        "hurto": 6,
        "hurtoVehiculo": 1,
        "robo": 1,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 14,
        "extorsion": 0,
        "delitosInformaticos": 5,
        "total": 43
      },
      {
        "municipioId": "pampanito",
        "municipio": "Pampanito",
        "homicidio": 0,
        "lesionesPersonales": 11,
        "hurto": 10,
        "hurtoVehiculo": 4,
        "robo": 1,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 6,
        "extorsion": 0,
        "delitosInformaticos": 2,
        "total": 35
      },
      {
        "municipioId": "san_rafael_de_carvajal",
        "municipio": "San Rafael de Carvajal",
        "homicidio": 1,
        "lesionesPersonales": 8,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 1,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 11,
        "extorsion": 0,
        "delitosInformaticos": 5,
        "total": 28
      },
      {
        "municipioId": "pampan",
        "municipio": "Pampán",
        "homicidio": 1,
        "lesionesPersonales": 13,
        "hurto": 4,
        "hurtoVehiculo": 4,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 3,
        "extorsion": 0,
        "delitosInformaticos": 1,
        "total": 26
      },
      {
        "municipioId": "sucre",
        "municipio": "Sucre",
        "homicidio": 1,
        "lesionesPersonales": 11,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 7,
        "extorsion": 1,
        "delitosInformaticos": 0,
        "total": 21
      },
      {
        "municipioId": "candelaria",
        "municipio": "Candelaria",
        "homicidio": 0,
        "lesionesPersonales": 8,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 4,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 13
      },
      {
        "municipioId": "miranda",
        "municipio": "Miranda",
        "homicidio": 0,
        "lesionesPersonales": 6,
        "hurto": 2,
        "hurtoVehiculo": 0,
        "robo": 1,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 3,
        "total": 13
      },
      {
        "municipioId": "la_ceiba",
        "municipio": "La Ceiba",
        "homicidio": 1,
        "lesionesPersonales": 6,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 4,
        "delitosInformaticos": 1,
        "total": 12
      },
      {
        "municipioId": "urdaneta",
        "municipio": "Urdaneta",
        "homicidio": 0,
        "lesionesPersonales": 5,
        "hurto": 0,
        "hurtoVehiculo": 1,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 2,
        "extorsion": 0,
        "delitosInformaticos": 4,
        "total": 12
      },
      {
        "municipioId": "escuque",
        "municipio": "Escuque",
        "homicidio": 1,
        "lesionesPersonales": 4,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 4,
        "extorsion": 0,
        "delitosInformaticos": 1,
        "total": 11
      },
      {
        "municipioId": "monte_carmelo",
        "municipio": "Monte Carmelo",
        "homicidio": 0,
        "lesionesPersonales": 3,
        "hurto": 1,
        "hurtoVehiculo": 1,
        "robo": 1,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 4,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 10
      },
      {
        "municipioId": "andres_bello",
        "municipio": "Andrés Bello",
        "homicidio": 2,
        "lesionesPersonales": 5,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 9
      },
      {
        "municipioId": "bolivar",
        "municipio": "Bolívar",
        "homicidio": 0,
        "lesionesPersonales": 3,
        "hurto": 2,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 3,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 8
      },
      {
        "municipioId": "juan_vicente_campos_elias",
        "municipio": "Juan Vicente Campos Elías",
        "homicidio": 0,
        "lesionesPersonales": 2,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 1,
        "extorsion": 0,
        "delitosInformaticos": 2,
        "total": 5
      },
      {
        "municipioId": "motatan",
        "municipio": "Motatán",
        "homicidio": 0,
        "lesionesPersonales": 2,
        "hurto": 2,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 1,
        "total": 5
      },
      {
        "municipioId": "carache",
        "municipio": "Carache",
        "homicidio": 1,
        "lesionesPersonales": 1,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 1,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 4
      },
      {
        "municipioId": "jose_felipe_marquez_canizales",
        "municipio": "José Felipe Márquez Cañizales",
        "homicidio": 0,
        "lesionesPersonales": 1,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 1,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 2
      },
      {
        "municipioId": "rafael_rangel",
        "municipio": "Rafael Rangel",
        "homicidio": 0,
        "lesionesPersonales": 1,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 1
      }
    ],
    "weeklyYoY": {
      "prevLabel": "SEM_47_2025",
      "currLabel": "SEM_47_2026",
      "caption": "SEM_47_2025 (17NOV25 AL 23NOV25) VS. SEM_47_2026 (16NOV26 AL 22NOV26)",
      "rows": [
        {
          "key": "homicidio",
          "label": "Víctima de Homicidio",
          "prev": 1,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -1
        },
        {
          "key": "lesionesPersonales",
          "label": "Lesiones Personales",
          "prev": 7,
          "curr": 4,
          "varPct": -42.9,
          "diffAbs": -3
        },
        {
          "key": "hurto",
          "label": "Hurto",
          "prev": 2,
          "curr": 2,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "hurtoVehiculo",
          "label": "Hurto de Vehículo",
          "prev": 0,
          "curr": 2,
          "varPct": 100,
          "diffAbs": 2
        },
        {
          "key": "robo",
          "label": "Robo",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "roboVehiculo",
          "label": "Robo de Vehículo",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "secuestro",
          "label": "Secuestro",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violacion",
          "label": "Violación",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violenciaFisica",
          "label": "Violencia Física",
          "prev": 1,
          "curr": 2,
          "varPct": 100,
          "diffAbs": 1
        },
        {
          "key": "extorsion",
          "label": "Extorsión",
          "prev": 1,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -1
        },
        {
          "key": "delitosInformaticos",
          "label": "Delitos Informáticos",
          "prev": 1,
          "curr": 1,
          "varPct": 0,
          "diffAbs": 0
        }
      ],
      "total": {
        "prev": 13,
        "curr": 11,
        "varPct": -15.4,
        "diffAbs": -2
      }
    },
    "weeklyWoW": {
      "prevLabel": "SEM_46_2026",
      "currLabel": "SEM_47_2026",
      "caption": "SEM_46_2026 (09NOV26 AL 15NOV26) VS. SEM_47_2026 (16NOV26 AL 22NOV26)",
      "rows": [
        {
          "key": "homicidio",
          "label": "Víctima de Homicidio",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "lesionesPersonales",
          "label": "Lesiones Personales",
          "prev": 3,
          "curr": 4,
          "varPct": 33.3,
          "diffAbs": 1
        },
        {
          "key": "hurto",
          "label": "Hurto",
          "prev": 0,
          "curr": 2,
          "varPct": 100,
          "diffAbs": 2
        },
        {
          "key": "hurtoVehiculo",
          "label": "Hurto de Vehículo",
          "prev": 0,
          "curr": 2,
          "varPct": 100,
          "diffAbs": 2
        },
        {
          "key": "robo",
          "label": "Robo",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "roboVehiculo",
          "label": "Robo de Vehículo",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "secuestro",
          "label": "Secuestro",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violacion",
          "label": "Violación",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violenciaFisica",
          "label": "Violencia Física",
          "prev": 2,
          "curr": 2,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "extorsion",
          "label": "Extorsión",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "delitosInformaticos",
          "label": "Delitos Informáticos",
          "prev": 1,
          "curr": 1,
          "varPct": 0,
          "diffAbs": 0
        }
      ],
      "total": {
        "prev": 6,
        "curr": 11,
        "varPct": 83.3,
        "diffAbs": 5
      }
    },
    "characterization": [],
    "cuadrantePrevYear": 2025,
    "cuadranteCurrYear": 2026,
    "cuadranteTables": [
      {
        "crimeKey": "total",
        "crimeLabel": "Incidencia Delictiva General",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto a los delitos es: P-03 parroquia Boconó.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 19,
            "currYear": 18,
            "varPct": -5.3
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 31,
            "currYear": 16,
            "varPct": -48.4
          },
          {
            "rank": 3,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 20,
            "currYear": 13,
            "varPct": -35
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 10,
            "currYear": 11,
            "varPct": 10
          },
          {
            "rank": 5,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 18,
            "currYear": 8,
            "varPct": -55.6
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 10,
            "currYear": 8,
            "varPct": -20
          },
          {
            "rank": 7,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 7,
            "currYear": 7,
            "varPct": 0
          },
          {
            "rank": 8,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 7,
            "currYear": 7,
            "varPct": 0
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 4,
            "currYear": 7,
            "varPct": 75
          },
          {
            "rank": 10,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 10,
            "currYear": 7,
            "varPct": -30
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 7,
            "currYear": 6,
            "varPct": -14.3
          },
          {
            "rank": 13,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 15,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "P-01",
            "prevYear": 5,
            "currYear": 6,
            "varPct": 20
          },
          {
            "rank": 16,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 7,
            "currYear": 5,
            "varPct": -28.6
          },
          {
            "rank": 17,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 5,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 5,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "P-01",
            "prevYear": 9,
            "currYear": 5,
            "varPct": -44.4
          },
          {
            "rank": 20,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 4,
            "currYear": 5,
            "varPct": 25
          },
          {
            "rank": 21,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 7,
            "currYear": 5,
            "varPct": -28.6
          },
          {
            "rank": 22,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-02",
            "prevYear": 8,
            "currYear": 5,
            "varPct": -37.5
          },
          {
            "rank": 23,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 5,
            "currYear": 5,
            "varPct": 0
          },
          {
            "rank": 24,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Boconó",
            "parroquia": "Ayacucho",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 3,
            "currYear": 4,
            "varPct": 33.3
          }
        ]
      },
      {
        "crimeKey": "homicidio",
        "crimeLabel": "Homicidio",
        "highlight": "En TRUJILLO los cuadrantes con incidencia delictiva respecto al delito HOMICIDIO son los mencionados en la presente tabla.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Andrés Bello",
            "parroquia": "El Jagüito",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Carache",
            "parroquia": "Carache",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "La Ceiba",
            "parroquia": "Tres de Febrero",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Sucre",
            "parroquia": "El Paraíso",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Trujillo",
            "parroquia": "Chiquinquirá",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 11,
            "municipio": "Trujillo",
            "parroquia": "Tres Esquinas",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "PR-03",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 14,
            "municipio": "Carache",
            "parroquia": "Cuicas",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 15,
            "municipio": "Escuque",
            "parroquia": "Sabana Libre",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 16,
            "municipio": "La Ceiba",
            "parroquia": "El Progreso",
            "cuadrante": "P-05",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 17,
            "municipio": "Miranda",
            "parroquia": "Agua Santa",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 18,
            "municipio": "Pampán",
            "parroquia": "Pampán",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 19,
            "municipio": "Rafael Rangel",
            "parroquia": "La Pueblita",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 20,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Campo Alegre",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 21,
            "municipio": "Sucre",
            "parroquia": "Junín",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 22,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 23,
            "municipio": "Trujillo",
            "parroquia": "Monseñor Carrillo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 24,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "lesionesPersonales",
        "crimeLabel": "Lesiones Personales",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito LESIONES PERSONALES es: P-03 parroquia Boconó.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 8,
            "currYear": 16,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 15,
            "currYear": 8,
            "varPct": -46.7
          },
          {
            "rank": 3,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 17,
            "currYear": 8,
            "varPct": -52.9
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 5,
            "currYear": 7,
            "varPct": 40
          },
          {
            "rank": 5,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 14,
            "currYear": 6,
            "varPct": -57.1
          },
          {
            "rank": 7,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 7,
            "currYear": 5,
            "varPct": -28.6
          },
          {
            "rank": 8,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 5,
            "currYear": 5,
            "varPct": 0
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "Ayacucho",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 7,
            "currYear": 4,
            "varPct": -42.9
          },
          {
            "rank": 11,
            "municipio": "La Ceiba",
            "parroquia": "Santa Apolonia",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 13,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 7,
            "currYear": 4,
            "varPct": -42.9
          },
          {
            "rank": 14,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 15,
            "municipio": "Sucre",
            "parroquia": "Valmore Rodríguez",
            "cuadrante": "P-03",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 6,
            "currYear": 4,
            "varPct": -33.3
          },
          {
            "rank": 17,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Candelaria",
            "parroquia": "Chejendé",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 21,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Pampán",
            "parroquia": "Santa Ana",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 23,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Urdaneta",
            "parroquia": "Jajó",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "hurto",
        "crimeLabel": "Hurto",
        "highlight": "En TRUJILLO los cuadrantes con mayor incidencia delictiva respecto al delito HURTO son: P-02 parroquia Boconó, P-05 parroquia Mercedes Díaz y Zona Periurbana parroquia San Luis.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 9,
            "currYear": 4,
            "varPct": -55.6
          },
          {
            "rank": 3,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 5,
            "currYear": 3,
            "varPct": -40
          },
          {
            "rank": 5,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 6,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 9,
            "currYear": 2,
            "varPct": -77.8
          },
          {
            "rank": 7,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "PR-06",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "PR-06",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "Mosquey",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 13,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 14,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 3,
            "currYear": 2,
            "varPct": -33.3
          },
          {
            "rank": 15,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 3,
            "currYear": 2,
            "varPct": -33.3
          },
          {
            "rank": 17,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 18,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Bolívar",
            "parroquia": "Cheregüé",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 21,
            "municipio": "Bolívar",
            "parroquia": "Sabana Grande",
            "cuadrante": "PR-02",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 22,
            "municipio": "Candelaria",
            "parroquia": "Manuel Salvador Ulloa",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Carache",
            "parroquia": "Carache",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Monte Carmelo",
            "parroquia": "Monte Carmelo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 25,
            "municipio": "Motatán",
            "parroquia": "El Baño",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "hurtoVehiculo",
        "crimeLabel": "Hurto de Vehículo",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito HURTO DE VEHÍCULO es: P-01 parroquia La Paz.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 3,
            "currYear": 3,
            "varPct": 0
          },
          {
            "rank": 3,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "PR-06",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "Mosquey",
            "cuadrante": "P-09",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 15,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Monte Carmelo",
            "parroquia": "Buena Vista",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 18,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Urdaneta",
            "parroquia": "Cabimbú",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 21,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-10",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 22,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "robo",
        "crimeLabel": "Robo",
        "highlight": "En TRUJILLO los cuadrantes con incidencia delictiva respecto al delito ROBO son los mencionados en la presente tabla.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Carache",
            "parroquia": "Santa Cruz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Miranda",
            "parroquia": "Agua Santa",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Monte Carmelo",
            "parroquia": "Monte Carmelo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Campo Alegre",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-07",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 2,
            "currYear": 1,
            "varPct": -50
          },
          {
            "rank": 10,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 12,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 15,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 16,
            "municipio": "Escuque",
            "parroquia": "Sabana Libre",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 17,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 18,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 19,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 20,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 21,
            "municipio": "Sucre",
            "parroquia": "Valmore Rodríguez",
            "cuadrante": "P-03",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 22,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "roboVehiculo",
        "crimeLabel": "Robo de Vehículo",
        "highlight": "En TRUJILLO los cuadrantes con incidencia delictiva respecto al delito ROBO DE VEHÍCULO son los mencionados en la presente tabla.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Miranda",
            "parroquia": "Agua Santa",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "P-06",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "violenciaFisica",
        "crimeLabel": "Violencia Física",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito VIOLENCIA FÍSICA es: P-04 parroquia El Carmen.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 5,
            "currYear": 6,
            "varPct": 20
          },
          {
            "rank": 2,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Escuque",
            "parroquia": "Sabana Libre",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "P-06",
            "prevYear": 3,
            "currYear": 3,
            "varPct": 0
          },
          {
            "rank": 6,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "P-08",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 5,
            "currYear": 3,
            "varPct": -40
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 3,
            "currYear": 2,
            "varPct": -33.3
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "Monseñor Jáuregui",
            "cuadrante": "P-05",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "Mosquey",
            "cuadrante": "P-08",
            "prevYear": 4,
            "currYear": 2,
            "varPct": -50
          },
          {
            "rank": 15,
            "municipio": "Bolívar",
            "parroquia": "Sabana Grande",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Monte Carmelo",
            "parroquia": "Buena Vista",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Monte Carmelo",
            "parroquia": "Monte Carmelo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 20,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 21,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Trujillo",
            "parroquia": "Monseñor Carrillo",
            "cuadrante": "P-06",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Trujillo",
            "parroquia": "Monseñor Carrillo",
            "cuadrante": "P-08",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 24,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          }
        ]
      },
      {
        "crimeKey": "extorsion",
        "crimeLabel": "Extorsión",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito EXTORSIÓN es: Zona Periurbana parroquia Tres de Febrero.",
        "rows": [
          {
            "rank": 1,
            "municipio": "La Ceiba",
            "parroquia": "Tres de Febrero",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "La Ceiba",
            "parroquia": "La Ceiba",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Sucre",
            "parroquia": "Junín",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 5,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 4,
            "currYear": 1,
            "varPct": -75
          },
          {
            "rank": 7,
            "municipio": "Andrés Bello",
            "parroquia": "La Esperanza",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 8,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 9,
            "municipio": "Candelaria",
            "parroquia": "Chejendé",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 10,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 11,
            "municipio": "Motatán",
            "parroquia": "Motatán",
            "cuadrante": "P-02",
            "prevYear": 2,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 12,
            "municipio": "Pampán",
            "parroquia": "Santa Ana",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 13,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "delitosInformaticos",
        "crimeLabel": "Delitos Informáticos",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito DELITOS INFORMÁTICOS es: P-04 parroquia El Carmen.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 6,
            "currYear": 6,
            "varPct": 0
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-06",
            "prevYear": 4,
            "currYear": 3,
            "varPct": -25
          },
          {
            "rank": 3,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 17,
            "currYear": 3,
            "varPct": -82.4
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "Ayacucho",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 6,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-02",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 7,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Juan Vicente Campos Elías",
            "parroquia": "Campo Elías",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 10,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Urdaneta",
            "parroquia": "La Mesa",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 3,
            "currYear": 1,
            "varPct": -66.7
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 2,
            "currYear": 1,
            "varPct": -50
          },
          {
            "rank": 15,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 3,
            "currYear": 1,
            "varPct": -66.7
          },
          {
            "rank": 19,
            "municipio": "La Ceiba",
            "parroquia": "El Progreso",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Miranda",
            "parroquia": "El Cenizo",
            "cuadrante": "PR-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 21,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Miranda",
            "parroquia": "Valerita",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Motatán",
            "parroquia": "Motatán",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 25,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          }
        ]
      }
    ]
  },
  {
    "id": "2026_SEM_42",
    "year": 2026,
    "weekNumber": 42,
    "weekLabel": "SEM_42_2026",
    "dateRange": "LUN 12OCT26 AL DOM 18OCT26",
    "accumulatedRange": "01ENE26 HASTA 18OCT26",
    "sourceFileName": "TRUJILLO_SEM_42_2026.pdf",
    "nationalGeneral": {
      "rank": 13,
      "count": 456,
      "pct": 1.8,
      "nationalTotal": 25982
    },
    "nationalHomicide": {
      "rank": 23,
      "count": 11,
      "pct": 1.5,
      "nationalTotal": 754
    },
    "comparisonYears": [
      2024,
      2025,
      2026
    ],
    "multiYearIndicators": [
      {
        "key": "homicidio",
        "label": "Víctima de Homicidio",
        "y0": 20,
        "y1": 15,
        "y2": 11,
        "varY0vsY2": -45,
        "varY1vsY2": -26.7
      },
      {
        "key": "lesionesPersonales",
        "label": "Lesiones Personales",
        "y0": 229,
        "y1": 243,
        "y2": 191,
        "varY0vsY2": -16.6,
        "varY1vsY2": -21.4
      },
      {
        "key": "hurto",
        "label": "Hurto",
        "y0": 124,
        "y1": 95,
        "y2": 62,
        "varY0vsY2": -50,
        "varY1vsY2": -34.7
      },
      {
        "key": "hurtoVehiculo",
        "label": "Hurto de Vehículo",
        "y0": 30,
        "y1": 26,
        "y2": 34,
        "varY0vsY2": 13.3,
        "varY1vsY2": 30.8
      },
      {
        "key": "robo",
        "label": "Robo",
        "y0": 28,
        "y1": 13,
        "y2": 9,
        "varY0vsY2": -67.9,
        "varY1vsY2": -30.8
      },
      {
        "key": "roboVehiculo",
        "label": "Robo de Vehículo",
        "y0": 4,
        "y1": 1,
        "y2": 6,
        "varY0vsY2": 50,
        "varY1vsY2": 100
      },
      {
        "key": "secuestro",
        "label": "Secuestro",
        "y0": 0,
        "y1": 0,
        "y2": 0,
        "varY0vsY2": 0,
        "varY1vsY2": 0
      },
      {
        "key": "violacion",
        "label": "Violación",
        "y0": 0,
        "y1": 0,
        "y2": 0,
        "varY0vsY2": 0,
        "varY1vsY2": 0
      },
      {
        "key": "violenciaFisica",
        "label": "Violencia Física",
        "y0": 111,
        "y1": 88,
        "y2": 83,
        "varY0vsY2": -25.2,
        "varY1vsY2": -5.7
      },
      {
        "key": "extorsion",
        "label": "Extorsión",
        "y0": 5,
        "y1": 9,
        "y2": 6,
        "varY0vsY2": 20,
        "varY1vsY2": -33.3
      },
      {
        "key": "delitosInformaticos",
        "label": "Delitos Informáticos",
        "y0": 108,
        "y1": 90,
        "y2": 54,
        "varY0vsY2": -50,
        "varY1vsY2": -40
      }
    ],
    "multiYearTotal": {
      "y0": 659,
      "y1": 580,
      "y2": 456,
      "varY0vsY2": -30.8,
      "varY1vsY2": -21.4
    },
    "municipalities": [
      {
        "municipioId": "bocono",
        "municipio": "Boconó",
        "homicidio": 0,
        "lesionesPersonales": 67,
        "hurto": 20,
        "hurtoVehiculo": 11,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 19,
        "extorsion": 0,
        "delitosInformaticos": 19,
        "total": 136
      },
      {
        "municipioId": "valera",
        "municipio": "Valera",
        "homicidio": 0,
        "lesionesPersonales": 32,
        "hurto": 15,
        "hurtoVehiculo": 13,
        "robo": 4,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 12,
        "extorsion": 1,
        "delitosInformaticos": 12,
        "total": 90
      },
      {
        "municipioId": "trujillo",
        "municipio": "Trujillo",
        "homicidio": 3,
        "lesionesPersonales": 13,
        "hurto": 5,
        "hurtoVehiculo": 1,
        "robo": 1,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 11,
        "extorsion": 0,
        "delitosInformaticos": 5,
        "total": 39
      },
      {
        "municipioId": "pampanito",
        "municipio": "Pampanito",
        "homicidio": 0,
        "lesionesPersonales": 10,
        "hurto": 8,
        "hurtoVehiculo": 4,
        "robo": 1,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 3,
        "extorsion": 0,
        "delitosInformaticos": 2,
        "total": 29
      },
      {
        "municipioId": "san_rafael_de_carvajal",
        "municipio": "San Rafael de Carvajal",
        "homicidio": 1,
        "lesionesPersonales": 7,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 1,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 11,
        "extorsion": 0,
        "delitosInformaticos": 5,
        "total": 27
      },
      {
        "municipioId": "pampan",
        "municipio": "Pampán",
        "homicidio": 1,
        "lesionesPersonales": 13,
        "hurto": 4,
        "hurtoVehiculo": 4,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 3,
        "extorsion": 0,
        "delitosInformaticos": 1,
        "total": 26
      },
      {
        "municipioId": "sucre",
        "municipio": "Sucre",
        "homicidio": 1,
        "lesionesPersonales": 9,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 6,
        "extorsion": 1,
        "delitosInformaticos": 0,
        "total": 18
      },
      {
        "municipioId": "la_ceiba",
        "municipio": "La Ceiba",
        "homicidio": 1,
        "lesionesPersonales": 6,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 4,
        "delitosInformaticos": 1,
        "total": 12
      },
      {
        "municipioId": "candelaria",
        "municipio": "Candelaria",
        "homicidio": 0,
        "lesionesPersonales": 7,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 4,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 11
      },
      {
        "municipioId": "urdaneta",
        "municipio": "Urdaneta",
        "homicidio": 0,
        "lesionesPersonales": 4,
        "hurto": 0,
        "hurtoVehiculo": 1,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 2,
        "extorsion": 0,
        "delitosInformaticos": 4,
        "total": 11
      },
      {
        "municipioId": "escuque",
        "municipio": "Escuque",
        "homicidio": 1,
        "lesionesPersonales": 3,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 4,
        "extorsion": 0,
        "delitosInformaticos": 1,
        "total": 10
      },
      {
        "municipioId": "miranda",
        "municipio": "Miranda",
        "homicidio": 0,
        "lesionesPersonales": 4,
        "hurto": 2,
        "hurtoVehiculo": 0,
        "robo": 1,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 2,
        "total": 10
      },
      {
        "municipioId": "andres_bello",
        "municipio": "Andrés Bello",
        "homicidio": 2,
        "lesionesPersonales": 4,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 1,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 8
      },
      {
        "municipioId": "monte_carmelo",
        "municipio": "Monte Carmelo",
        "homicidio": 0,
        "lesionesPersonales": 3,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 1,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 4,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 8
      },
      {
        "municipioId": "bolivar",
        "municipio": "Bolívar",
        "homicidio": 0,
        "lesionesPersonales": 3,
        "hurto": 2,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 2,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 7
      },
      {
        "municipioId": "juan_vicente_campos_elias",
        "municipio": "Juan Vicente Campos Elías",
        "homicidio": 0,
        "lesionesPersonales": 1,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 1,
        "extorsion": 0,
        "delitosInformaticos": 2,
        "total": 4
      },
      {
        "municipioId": "motatan",
        "municipio": "Motatán",
        "homicidio": 0,
        "lesionesPersonales": 2,
        "hurto": 2,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 4
      },
      {
        "municipioId": "carache",
        "municipio": "Carache",
        "homicidio": 1,
        "lesionesPersonales": 1,
        "hurto": 1,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 3
      },
      {
        "municipioId": "jose_felipe_marquez_canizales",
        "municipio": "José Felipe Márquez Cañizales",
        "homicidio": 0,
        "lesionesPersonales": 1,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 1,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 2
      },
      {
        "municipioId": "rafael_rangel",
        "municipio": "Rafael Rangel",
        "homicidio": 0,
        "lesionesPersonales": 1,
        "hurto": 0,
        "hurtoVehiculo": 0,
        "robo": 0,
        "roboVehiculo": 0,
        "secuestro": 0,
        "violacion": 0,
        "violenciaFisica": 0,
        "extorsion": 0,
        "delitosInformaticos": 0,
        "total": 1
      }
    ],
    "weeklyYoY": {
      "prevLabel": "SEM_42_2025",
      "currLabel": "SEM_42_2026",
      "caption": "SEM_42_2025 (13OCT25 AL 19OCT25) VS. SEM_42_2026 (12OCT26 AL 18OCT26)",
      "rows": [
        {
          "key": "homicidio",
          "label": "Víctima de Homicidio",
          "prev": 0,
          "curr": 1,
          "varPct": 100,
          "diffAbs": 1
        },
        {
          "key": "lesionesPersonales",
          "label": "Lesiones Personales",
          "prev": 11,
          "curr": 6,
          "varPct": -45.5,
          "diffAbs": -5
        },
        {
          "key": "hurto",
          "label": "Hurto",
          "prev": 1,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -1
        },
        {
          "key": "hurtoVehiculo",
          "label": "Hurto de Vehículo",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "robo",
          "label": "Robo",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "roboVehiculo",
          "label": "Robo de Vehículo",
          "prev": 0,
          "curr": 1,
          "varPct": 100,
          "diffAbs": 1
        },
        {
          "key": "secuestro",
          "label": "Secuestro",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violacion",
          "label": "Violación",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violenciaFisica",
          "label": "Violencia Física",
          "prev": 1,
          "curr": 2,
          "varPct": 100,
          "diffAbs": 1
        },
        {
          "key": "extorsion",
          "label": "Extorsión",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "delitosInformaticos",
          "label": "Delitos Informáticos",
          "prev": 2,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -2
        }
      ],
      "total": {
        "prev": 15,
        "curr": 10,
        "varPct": -33.3,
        "diffAbs": -5
      }
    },
    "weeklyWoW": {
      "prevLabel": "SEM_41_2026",
      "currLabel": "SEM_42_2026",
      "caption": "SEM_41_2026 (05OCT26 AL 11OCT26) VS. SEM_42_2026 (12OCT26 AL 18OCT26)",
      "rows": [
        {
          "key": "homicidio",
          "label": "Víctima de Homicidio",
          "prev": 0,
          "curr": 1,
          "varPct": 100,
          "diffAbs": 1
        },
        {
          "key": "lesionesPersonales",
          "label": "Lesiones Personales",
          "prev": 1,
          "curr": 6,
          "varPct": 100,
          "diffAbs": 5
        },
        {
          "key": "hurto",
          "label": "Hurto",
          "prev": 2,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -2
        },
        {
          "key": "hurtoVehiculo",
          "label": "Hurto de Vehículo",
          "prev": 2,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -2
        },
        {
          "key": "robo",
          "label": "Robo",
          "prev": 1,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -1
        },
        {
          "key": "roboVehiculo",
          "label": "Robo de Vehículo",
          "prev": 0,
          "curr": 1,
          "varPct": 100,
          "diffAbs": 1
        },
        {
          "key": "secuestro",
          "label": "Secuestro",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violacion",
          "label": "Violación",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "violenciaFisica",
          "label": "Violencia Física",
          "prev": 3,
          "curr": 2,
          "varPct": -33.3,
          "diffAbs": -1
        },
        {
          "key": "extorsion",
          "label": "Extorsión",
          "prev": 0,
          "curr": 0,
          "varPct": 0,
          "diffAbs": 0
        },
        {
          "key": "delitosInformaticos",
          "label": "Delitos Informáticos",
          "prev": 1,
          "curr": 0,
          "varPct": -100,
          "diffAbs": -1
        }
      ],
      "total": {
        "prev": 10,
        "curr": 10,
        "varPct": 0,
        "diffAbs": 0
      }
    },
    "characterization": [
      {
        "category": "Homicidio",
        "title": "Caracterización del Delito de Homicidio",
        "items": [
          {
            "label": "06:01 A 12:00",
            "pct": 100
          },
          {
            "label": "Domingo",
            "pct": 100
          },
          {
            "label": "Arma Blanca",
            "pct": 100
          },
          {
            "label": "Pasional",
            "pct": 100
          }
        ]
      },
      {
        "category": "Rangos de Hora (Vehículo)",
        "title": "Caracterización de Delitos - Rangos de Hora",
        "items": [
          {
            "label": "12:01 A 18:00",
            "pct": 100
          }
        ]
      },
      {
        "category": "Sitio del Suceso",
        "title": "Caracterización de Delitos - Homicidios, Robo, Robo de Vehículo, Secuestro y Violación",
        "items": [
          {
            "label": "Vía Pública",
            "pct": 50
          },
          {
            "label": "Barrio o Caserío",
            "pct": 50
          }
        ]
      }
    ],
    "cuadrantePrevYear": 2025,
    "cuadranteCurrYear": 2026,
    "cuadranteTables": [
      {
        "crimeKey": "total",
        "crimeLabel": "Incidencia Delictiva General",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto a los delitos es: P-03 parroquia Boconó.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 14,
            "currYear": 16,
            "varPct": 14.3
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 27,
            "currYear": 14,
            "varPct": -48.1
          },
          {
            "rank": 3,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 15,
            "currYear": 13,
            "varPct": -13.3
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 8,
            "currYear": 11,
            "varPct": 37.5
          },
          {
            "rank": 5,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 15,
            "currYear": 8,
            "varPct": -46.7
          },
          {
            "rank": 6,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 7,
            "currYear": 7,
            "varPct": 0
          },
          {
            "rank": 7,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 8,
            "currYear": 7,
            "varPct": -12.5
          },
          {
            "rank": 8,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 10,
            "currYear": 7,
            "varPct": -30
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 3,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 6,
            "currYear": 6,
            "varPct": 0
          },
          {
            "rank": 12,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 13,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "P-01",
            "prevYear": 3,
            "currYear": 6,
            "varPct": 100
          },
          {
            "rank": 15,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 6,
            "currYear": 5,
            "varPct": -16.7
          },
          {
            "rank": 16,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 4,
            "currYear": 5,
            "varPct": 25
          },
          {
            "rank": 17,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 5,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "P-01",
            "prevYear": 8,
            "currYear": 5,
            "varPct": -37.5
          },
          {
            "rank": 19,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 3,
            "currYear": 5,
            "varPct": 66.7
          },
          {
            "rank": 20,
            "municipio": "Boconó",
            "parroquia": "Ayacucho",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 3,
            "currYear": 4,
            "varPct": 33.3
          },
          {
            "rank": 21,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "La Ceiba",
            "parroquia": "Santa Apolonia",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Pampán",
            "parroquia": "Santa Ana",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 3,
            "currYear": 4,
            "varPct": 33.3
          },
          {
            "rank": 25,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 7,
            "currYear": 4,
            "varPct": -42.9
          }
        ]
      },
      {
        "crimeKey": "homicidio",
        "crimeLabel": "Homicidio",
        "highlight": "En TRUJILLO los cuadrantes con incidencia delictiva respecto al delito HOMICIDIO son los mencionados en la presente tabla.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Andrés Bello",
            "parroquia": "El Jagüito",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Carache",
            "parroquia": "Carache",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "La Ceiba",
            "parroquia": "Tres de Febrero",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Sucre",
            "parroquia": "El Paraíso",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Trujillo",
            "parroquia": "Chiquinquirá",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 11,
            "municipio": "Trujillo",
            "parroquia": "Tres Esquinas",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "PR-03",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 14,
            "municipio": "Carache",
            "parroquia": "Cuicas",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 15,
            "municipio": "Escuque",
            "parroquia": "Sabana Libre",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 16,
            "municipio": "La Ceiba",
            "parroquia": "El Progreso",
            "cuadrante": "P-05",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 17,
            "municipio": "Miranda",
            "parroquia": "Agua Santa",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 18,
            "municipio": "Pampán",
            "parroquia": "Pampán",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 19,
            "municipio": "Rafael Rangel",
            "parroquia": "La Pueblita",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 20,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Campo Alegre",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 21,
            "municipio": "Sucre",
            "parroquia": "Junín",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 22,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 23,
            "municipio": "Trujillo",
            "parroquia": "Monseñor Carrillo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 24,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "lesionesPersonales",
        "crimeLabel": "Lesiones Personales",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito LESIONES PERSONALES es: P-03 parroquia Boconó.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 7,
            "currYear": 14,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 11,
            "currYear": 8,
            "varPct": -27.3
          },
          {
            "rank": 3,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 5,
            "currYear": 7,
            "varPct": 40
          },
          {
            "rank": 4,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 15,
            "currYear": 7,
            "varPct": -53.3
          },
          {
            "rank": 5,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 11,
            "currYear": 6,
            "varPct": -45.5
          },
          {
            "rank": 6,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 6,
            "currYear": 5,
            "varPct": -16.7
          },
          {
            "rank": 7,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 3,
            "currYear": 5,
            "varPct": 66.7
          },
          {
            "rank": 8,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 5,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "Ayacucho",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "La Ceiba",
            "parroquia": "Santa Apolonia",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 6,
            "currYear": 4,
            "varPct": -33.3
          },
          {
            "rank": 13,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 6,
            "currYear": 4,
            "varPct": -33.3
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 6,
            "currYear": 3,
            "varPct": -50
          },
          {
            "rank": 15,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Pampán",
            "parroquia": "Santa Ana",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 18,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Sucre",
            "parroquia": "Valmore Rodríguez",
            "cuadrante": "P-03",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 21,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 23,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "hurto",
        "crimeLabel": "Hurto",
        "highlight": "En TRUJILLO los cuadrantes con mayor incidencia delictiva respecto al delito HURTO son: P-02 parroquia Boconó, P-05 parroquia Mercedes Díaz y Zona Periurbana parroquia San Luis.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 7,
            "currYear": 4,
            "varPct": -42.9
          },
          {
            "rank": 3,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 4,
            "currYear": 3,
            "varPct": -25
          },
          {
            "rank": 5,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 2,
            "currYear": 3,
            "varPct": 50
          },
          {
            "rank": 6,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 5,
            "currYear": 2,
            "varPct": -60
          },
          {
            "rank": 7,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "PR-06",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "PR-06",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "Mosquey",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 13,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 3,
            "currYear": 2,
            "varPct": -33.3
          },
          {
            "rank": 15,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Bolívar",
            "parroquia": "Cheregüé",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Bolívar",
            "parroquia": "Sabana Grande",
            "cuadrante": "PR-02",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 21,
            "municipio": "Carache",
            "parroquia": "Carache",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Motatán",
            "parroquia": "El Baño",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Motatán",
            "parroquia": "Jalisco",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "hurtoVehiculo",
        "crimeLabel": "Hurto de Vehículo",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito HURTO DE VEHÍCULO es: P-01 parroquia L a Paz.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Pampán",
            "parroquia": "La Paz",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 4,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 3,
            "currYear": 2,
            "varPct": -33.3
          },
          {
            "rank": 8,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "PR-06",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 12,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "Mosquey",
            "cuadrante": "P-09",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 15,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 16,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Urdaneta",
            "parroquia": "Cabimbú",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-10",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 21,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Valera",
            "parroquia": "La Puerta",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 24,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "robo",
        "crimeLabel": "Robo",
        "highlight": "En TRUJILLO los cuadrantes con incidencia delictiva respecto al delito ROBO son los mencionados en la presente tabla.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Miranda",
            "parroquia": "Agua Santa",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Monte Carmelo",
            "parroquia": "Monte Carmelo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Campo Alegre",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-07",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 2,
            "currYear": 1,
            "varPct": -50
          },
          {
            "rank": 9,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 12,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 14,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 15,
            "municipio": "Escuque",
            "parroquia": "Sabana Libre",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 16,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 17,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 18,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 19,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 20,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "roboVehiculo",
        "crimeLabel": "Robo de Vehículo",
        "highlight": "En TRUJILLO los cuadrantes con incidencia delictiva respecto al delito ROBO DE VEHÍCULO son los mencionados en la presente tabla.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Miranda",
            "parroquia": "Agua Santa",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "P-06",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "violenciaFisica",
        "crimeLabel": "Violencia Física",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito VIOLENCIA FÍSICA es: P-04 parroquia El Carmen.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 5,
            "currYear": 6,
            "varPct": 20
          },
          {
            "rank": 2,
            "municipio": "Escuque",
            "parroquia": "Sabana Libre",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 4,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "P-06",
            "prevYear": 3,
            "currYear": 3,
            "varPct": 0
          },
          {
            "rank": 5,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Trujillo",
            "parroquia": "Matriz",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "P-08",
            "prevYear": 1,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 8,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-04",
            "prevYear": 5,
            "currYear": 3,
            "varPct": -40
          },
          {
            "rank": 9,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 3,
            "currYear": 2,
            "varPct": -33.3
          },
          {
            "rank": 10,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 11,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Boconó",
            "parroquia": "Mosquey",
            "cuadrante": "P-08",
            "prevYear": 4,
            "currYear": 2,
            "varPct": -50
          },
          {
            "rank": 13,
            "municipio": "Monte Carmelo",
            "parroquia": "Buena Vista",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 14,
            "municipio": "Monte Carmelo",
            "parroquia": "Monte Carmelo",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 15,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "José Leonardo Suárez",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 17,
            "municipio": "Sucre",
            "parroquia": "Sabana de Mendoza",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Trujillo",
            "parroquia": "Cristóbal Mendoza",
            "cuadrante": "P-03",
            "prevYear": 1,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 19,
            "municipio": "Trujillo",
            "parroquia": "Monseñor Carrillo",
            "cuadrante": "P-06",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 21,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Boconó",
            "parroquia": "Monseñor Jáuregui",
            "cuadrante": "P-05",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 23,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 4,
            "currYear": 1,
            "varPct": -75
          },
          {
            "rank": 24,
            "municipio": "Boconó",
            "parroquia": "San Miguel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 25,
            "municipio": "Bolívar",
            "parroquia": "Cheregüé",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          }
        ]
      },
      {
        "crimeKey": "extorsion",
        "crimeLabel": "Extorsión",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito EXTORSIÓN es: Zona Periurbana parroquia Tres de Febrero.",
        "rows": [
          {
            "rank": 1,
            "municipio": "La Ceiba",
            "parroquia": "Tres de Febrero",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 3,
            "varPct": 100
          },
          {
            "rank": 2,
            "municipio": "La Ceiba",
            "parroquia": "La Ceiba",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Sucre",
            "parroquia": "Junín",
            "cuadrante": "P-04",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 4,
            "municipio": "Valera",
            "parroquia": "La Beatriz",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 5,
            "municipio": "Andrés Bello",
            "parroquia": "La Esperanza",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 6,
            "municipio": "Andrés Bello",
            "parroquia": "Santa Isabel",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 7,
            "municipio": "Candelaria",
            "parroquia": "Chejendé",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 8,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 9,
            "municipio": "Motatán",
            "parroquia": "Motatán",
            "cuadrante": "P-02",
            "prevYear": 2,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 10,
            "municipio": "Pampán",
            "parroquia": "Santa Ana",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 11,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "P-01",
            "prevYear": 1,
            "currYear": 0,
            "varPct": -100
          },
          {
            "rank": 12,
            "municipio": "Valera",
            "parroquia": "San Luis",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 4,
            "currYear": 0,
            "varPct": -100
          }
        ]
      },
      {
        "crimeKey": "delitosInformaticos",
        "crimeLabel": "Delitos Informáticos",
        "highlight": "En TRUJILLO el cuadrante con mayor incidencia delictiva respecto al delito DELITOS INFORMÁTICOS es: P-04 parroquia El Carmen.",
        "rows": [
          {
            "rank": 1,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-04",
            "prevYear": 6,
            "currYear": 6,
            "varPct": 0
          },
          {
            "rank": 2,
            "municipio": "Boconó",
            "parroquia": "Ayacucho",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 3,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-02",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 4,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-02",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 5,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 6,
            "municipio": "Juan Vicente Campos Elías",
            "parroquia": "Campo Elías",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 7,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "P-01",
            "prevYear": 2,
            "currYear": 2,
            "varPct": 0
          },
          {
            "rank": 8,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Carvajal",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 9,
            "municipio": "Urdaneta",
            "parroquia": "La Mesa",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 10,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-06",
            "prevYear": 4,
            "currYear": 2,
            "varPct": -50
          },
          {
            "rank": 11,
            "municipio": "Valera",
            "parroquia": "Juan Ignacio Montilla",
            "cuadrante": "P-10",
            "prevYear": 0,
            "currYear": 2,
            "varPct": 100
          },
          {
            "rank": 12,
            "municipio": "Valera",
            "parroquia": "Mercedes Díaz",
            "cuadrante": "P-05",
            "prevYear": 17,
            "currYear": 2,
            "varPct": -88.2
          },
          {
            "rank": 13,
            "municipio": "Boconó",
            "parroquia": "Boconó",
            "cuadrante": "P-03",
            "prevYear": 3,
            "currYear": 1,
            "varPct": -66.7
          },
          {
            "rank": 14,
            "municipio": "Boconó",
            "parroquia": "Burbusay",
            "cuadrante": "P-07",
            "prevYear": 2,
            "currYear": 1,
            "varPct": -50
          },
          {
            "rank": 15,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-03",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 16,
            "municipio": "Boconó",
            "parroquia": "El Carmen",
            "cuadrante": "P-08",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 17,
            "municipio": "Boconó",
            "parroquia": "Rafael Rangel",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 18,
            "municipio": "Escuque",
            "parroquia": "Escuque",
            "cuadrante": "P-01",
            "prevYear": 3,
            "currYear": 1,
            "varPct": -66.7
          },
          {
            "rank": 19,
            "municipio": "La Ceiba",
            "parroquia": "El Progreso",
            "cuadrante": "P-04",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 20,
            "municipio": "Miranda",
            "parroquia": "El Cenizo",
            "cuadrante": "PR-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 21,
            "municipio": "Miranda",
            "parroquia": "El Dividive",
            "cuadrante": "P-01",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          },
          {
            "rank": 22,
            "municipio": "Pampán",
            "parroquia": "Flor de Patria",
            "cuadrante": "P-02",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 23,
            "municipio": "Pampanito",
            "parroquia": "La Concepción",
            "cuadrante": "ZONA PERIURBANA",
            "prevYear": 1,
            "currYear": 1,
            "varPct": 0
          },
          {
            "rank": 24,
            "municipio": "Pampanito",
            "parroquia": "Pampanito",
            "cuadrante": "P-03",
            "prevYear": 3,
            "currYear": 1,
            "varPct": -66.7
          },
          {
            "rank": 25,
            "municipio": "San Rafael de Carvajal",
            "parroquia": "Campo Alegre",
            "cuadrante": "P-02",
            "prevYear": 0,
            "currYear": 1,
            "varPct": 100
          }
        ]
      }
    ]
  }
];
