import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import L from 'leaflet';

export type TacticalBaseMapStyle = 'hybrid' | 'terrain' | 'roadmap' | 'dark';

export interface BaseMapTileConfig {
  id: TacticalBaseMapStyle;
  label: string;
  url: string;
  attribution: string;
  maxZoom: number;
  subdomains?: string | string[];
  labelsOverlayUrl?: string;
}

export const BASE_MAP_TILES: Record<TacticalBaseMapStyle, BaseMapTileConfig> = {
  hybrid: {
    id: 'hybrid',
    label: 'Satélite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
    maxZoom: 19,
    labelsOverlayUrl:
      'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
  },
  terrain: {
    id: 'terrain',
    label: 'Relieve',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Style: &copy; OpenTopoMap',
    maxZoom: 17,
    subdomains: 'abc',
  },
  roadmap: {
    id: 'roadmap',
    label: 'Vial',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
    subdomains: 'abc',
  },
  dark: {
    id: 'dark',
    label: 'Oscuro',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 19,
    subdomains: 'abcd',
  },
};

const LeafletMapContext = createContext<L.Map | null>(null);

export function useLeafletMap(): L.Map | null {
  return useContext(LeafletMapContext);
}

interface LeafletMapContainerProps {
  defaultCenter: { lat: number; lng: number };
  defaultZoom: number;
  baseMapStyle: TacticalBaseMapStyle;
  onClick?: (coords: { lat: number; lng: number }) => void;
  className?: string;
  children?: React.ReactNode;
}

export const LeafletMapContainer: React.FC<LeafletMapContainerProps> = ({
  defaultCenter,
  defaultZoom,
  baseMapStyle,
  onClick,
  className,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  // Initialize Leaflet map once
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [defaultCenter.lat, defaultCenter.lng],
      zoom: defaultZoom,
      minZoom: 5,
      maxZoom: 19,
      zoomControl: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);
    map.attributionControl.setPrefix('Leaflet');

    const handleClick = (ev: L.LeafletMouseEvent) => {
      onClickRef.current?.({
        lat: ev.latlng.lat,
        lng: ev.latlng.lng,
      });
    };
    map.on('click', handleClick);

    setMapInstance(map);

    // Ensure tiles repaint cleanly whenever the container resizes or tab becomes visible
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (el.offsetWidth > 0 && el.offsetHeight > 0) {
          map.invalidateSize({ animate: false });
        }
      });
    });
    ro.observe(el);

    return () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      map.off('click', handleClick);
      map.remove();
      setMapInstance(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap free tile layers smoothly when baseMapStyle changes
  useEffect(() => {
    if (!mapInstance) return;
    const cfg = BASE_MAP_TILES[baseMapStyle] ?? BASE_MAP_TILES.hybrid;

    const baseLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
      ...(cfg.subdomains ? { subdomains: cfg.subdomains } : {}),
      crossOrigin: true,
    }).addTo(mapInstance);

    let labelsLayer: L.TileLayer | null = null;
    if (cfg.labelsOverlayUrl) {
      labelsLayer = L.tileLayer(cfg.labelsOverlayUrl, {
        maxZoom: cfg.maxZoom,
        opacity: 0.92,
        crossOrigin: true,
      }).addTo(mapInstance);
    }

    return () => {
      mapInstance.removeLayer(baseLayer);
      if (labelsLayer) {
        mapInstance.removeLayer(labelsLayer);
      }
    };
  }, [mapInstance, baseMapStyle]);

  return (
    <LeafletMapContext.Provider value={mapInstance}>
      <div
        ref={containerRef}
        className={className}
        style={{ width: '100%', height: '100%' }}
      />
      {mapInstance && children}
    </LeafletMapContext.Provider>
  );
};

interface LeafletMarkerProps {
  position: { lat: number; lng: number };
  zIndex?: number;
  clickable?: boolean;
  title?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export const LeafletMarker: React.FC<LeafletMarkerProps> = ({
  position,
  zIndex = 0,
  clickable = true,
  title,
  onClick,
  children,
}) => {
  const map = useLeafletMap();
  const markerRef = useRef<L.Marker | null>(null);
  const [markerEl, setMarkerEl] = useState<HTMLElement | null>(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  useEffect(() => {
    if (!map) return;

    const icon = L.divIcon({
      className: 'cz-div-icon',
      html: '',
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    const marker = L.marker([position.lat, position.lng], {
      icon,
      interactive: clickable,
      keyboard: clickable,
      title: title || '',
      zIndexOffset: zIndex * 10,
      riseOnHover: clickable,
      riseOffset: 2000,
    }).addTo(map);

    const handleClick = (ev: L.LeafletMouseEvent) => {
      L.DomEvent.stopPropagation(ev);
      onClickRef.current?.();
    };

    if (clickable) {
      marker.on('click', handleClick);
    }

    markerRef.current = marker;
    setMarkerEl(marker.getElement() ?? null);

    return () => {
      if (clickable) {
        marker.off('click', handleClick);
      }
      map.removeLayer(marker);
      markerRef.current = null;
      setMarkerEl(null);
    };
    // Only recreate marker when map or interactivity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, clickable]);

  // Smoothly update position without tearing down DOM/portal
  useEffect(() => {
    if (!markerRef.current) return;
    markerRef.current.setLatLng([position.lat, position.lng]);
  }, [position.lat, position.lng]);

  // Update z-index offset
  useEffect(() => {
    if (!markerRef.current) return;
    markerRef.current.setZIndexOffset(zIndex * 10);
  }, [zIndex]);

  // Update tooltip title attribute
  useEffect(() => {
    const el = markerRef.current?.getElement();
    if (!el) return;
    if (title) {
      el.setAttribute('title', title);
    } else {
      el.removeAttribute('title');
    }
  }, [title, markerEl]);

  if (!markerEl) return null;

  return createPortal(
    <div
      className={`relative -translate-x-1/2 -translate-y-1/2 w-max ${
        clickable ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
      }`}
    >
      {children}
    </div>,
    markerEl
  );
};

interface LeafletPopupProps {
  position: { lat: number; lng: number };
  maxWidth?: number;
  onCloseClick: () => void;
  children: React.ReactNode;
}

export const LeafletPopup: React.FC<LeafletPopupProps> = ({
  position,
  maxWidth = 320,
  onCloseClick,
  children,
}) => {
  const map = useLeafletMap();
  const contentContainer = useMemo(() => {
    const div = document.createElement('div');
    return div;
  }, []);
  const popupRef = useRef<L.Popup | null>(null);
  const onCloseRef = useRef(onCloseClick);
  onCloseRef.current = onCloseClick;

  useEffect(() => {
    if (!map) return;

    let closingFromCleanup = false;
    const popup = L.popup({
      maxWidth,
      minWidth: 220,
      closeButton: true,
      autoClose: false,
      closeOnClick: false,
      autoPan: true,
      autoPanPaddingTopLeft: L.point(24, 68),
      autoPanPaddingBottomRight: L.point(24, 32),
      offset: L.point(0, -14),
      className: 'cz-leaflet-popup',
    })
      .setLatLng([position.lat, position.lng])
      .setContent(contentContainer)
      .openOn(map);

    const handleRemove = () => {
      if (!closingFromCleanup) {
        onCloseRef.current();
      }
    };
    popup.on('remove', handleRemove);
    popupRef.current = popup;

    const ro = new ResizeObserver(() => {
      if (!closingFromCleanup && popupRef.current && map.hasLayer(popupRef.current)) {
        popupRef.current.update();
      }
    });
    ro.observe(contentContainer);

    return () => {
      closingFromCleanup = true;
      ro.disconnect();
      popup.off('remove', handleRemove);
      if (map.hasLayer(popup)) {
        map.closePopup(popup);
      }
      popupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, maxWidth]);

  useEffect(() => {
    if (!popupRef.current) return;
    popupRef.current.setLatLng([position.lat, position.lng]);
    popupRef.current.update();
  }, [position.lat, position.lng]);

  return createPortal(children, contentContainer);
};
