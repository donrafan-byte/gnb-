import React, { useEffect, useMemo } from 'react';
import L from 'leaflet';
import { useLeafletMap } from '../lib/leafletMap';
import {
  getIncidentCategory,
  type Incident,
  type IncidentCategoryGroup,
} from '../types/operations';

export type HeatmapTimeRange = '24h' | '7d' | '30d' | '90d' | 'all';

export const HEATMAP_TIME_RANGE_LABELS: Record<HeatmapTimeRange, string> = {
  '24h': 'Últimas 24h',
  '7d': '7 días',
  '30d': '30 días',
  '90d': '90 días',
  all: 'Todo el historial',
};

const TIME_RANGE_MS: Record<Exclude<HeatmapTimeRange, 'all'>, number> = {
  '24h': 24 * 60 * 60 * 1000,
  '7d': 7 * 24 * 60 * 60 * 1000,
  '30d': 30 * 24 * 60 * 60 * 1000,
  '90d': 90 * 24 * 60 * 60 * 1000,
};

export function getIncidentTimestampMs(inc: Incident): number {
  const ts = inc.createdAt as unknown as { toMillis?: () => number; seconds?: number } | undefined;
  if (ts && typeof ts.toMillis === 'function') {
    const ms = ts.toMillis();
    if (Number.isFinite(ms)) return ms;
  }
  if (ts && typeof ts.seconds === 'number' && Number.isFinite(ts.seconds)) {
    return ts.seconds * 1000;
  }
  return Date.now();
}

export function filterIncidentsForHeatmap(
  incidents: Incident[],
  timeRange: HeatmapTimeRange,
  categoryFilter: 'all' | IncidentCategoryGroup = 'all',
  timelineCutoffMs?: number | null
): Incident[] {
  const now = Date.now();
  const minMs = timeRange === 'all' ? 0 : now - TIME_RANGE_MS[timeRange];

  return incidents.filter((inc) => {
    if (!Number.isFinite(inc.lat) || !Number.isFinite(inc.lng)) return false;
    if (categoryFilter !== 'all' && getIncidentCategory(inc.tipo) !== categoryFilter) {
      return false;
    }
    const tsMs = getIncidentTimestampMs(inc);
    if (minMs > 0 && tsMs < minMs) return false;
    if (typeof timelineCutoffMs === 'number' && tsMs > timelineCutoffMs) return false;
    return true;
  });
}

function getIncidentHeatWeight(inc: Incident): number {
  let base = 0.55;
  switch (inc.severidad) {
    case 'critica':
      base = 1.0;
      break;
    case 'alta':
      base = 0.85;
      break;
    case 'media':
      base = 0.65;
      break;
    case 'baja':
      base = 0.45;
      break;
  }
  const cat = getIncidentCategory(inc.tipo);
  if (cat === 'violento') base = Math.min(1.0, base + 0.12);
  if (cat === 'orden_publico') base = Math.min(1.0, base + 0.08);
  return base;
}

/**
 * Builds a 256-entry RGBA thermal lookup table (transparent -> blue -> cyan -> emerald -> yellow -> orange -> red).
 */
function buildThermalPalette(): Uint8ClampedArray {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new Uint8ClampedArray(256 * 4);

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0.0, 'rgba(30, 64, 175, 0)');
  grad.addColorStop(0.18, 'rgba(37, 99, 235, 0.55)');
  grad.addColorStop(0.36, 'rgba(6, 182, 212, 0.72)');
  grad.addColorStop(0.54, 'rgba(34, 197, 94, 0.82)');
  grad.addColorStop(0.72, 'rgba(250, 204, 21, 0.90)');
  grad.addColorStop(0.86, 'rgba(249, 115, 22, 0.95)');
  grad.addColorStop(1.0, 'rgba(239, 68, 68, 1.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 1);
  return ctx.getImageData(0, 0, 256, 1).data;
}

interface IncidentHeatmapOverlayProps {
  incidents: Incident[];
  visible: boolean;
  radiusScale?: number;
  opacity?: number;
}

/**
 * High-performance HTML5 Canvas KDE Heatmap rendered directly into Leaflet's overlayPane.
 * Stays smoothly locked to geographic coordinates across zooms, pans, and container resizes.
 */
export const IncidentHeatmapOverlay: React.FC<IncidentHeatmapOverlayProps> = ({
  incidents,
  visible,
  radiusScale = 1,
  opacity = 0.82,
}) => {
  const map = useLeafletMap();

  const weightedPoints = useMemo(
    () =>
      incidents
        .filter((inc) => Number.isFinite(inc.lat) && Number.isFinite(inc.lng))
        .map((inc) => ({
          lat: inc.lat,
          lng: inc.lng,
          weight: getIncidentHeatWeight(inc),
        })),
    [incidents]
  );

  useEffect(() => {
    if (!map || !visible) return;

    const palette = buildThermalPalette();
    const canvas = L.DomUtil.create('canvas', 'leaflet-zoom-hide') as HTMLCanvasElement;
    canvas.style.position = 'absolute';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = String(opacity);
    canvas.style.zIndex = '250';

    const offscreen = document.createElement('canvas');
    const pane = map.getPanes().overlayPane;
    pane.appendChild(canvas);

    let rafId: number | null = null;

    const draw = () => {
      const size = map.getSize();
      const width = Math.max(1, Math.min(2048, Math.round(size.x)));
      const height = Math.max(1, Math.min(2048, Math.round(size.y)));
      if (width <= 1 || height <= 1) return;

      const topLeft = map.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(canvas, topLeft);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      if (offscreen.width !== width || offscreen.height !== height) {
        offscreen.width = width;
        offscreen.height = height;
      }

      const ctx = canvas.getContext('2d');
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!ctx || !offCtx) return;

      ctx.clearRect(0, 0, width, height);
      offCtx.clearRect(0, 0, width, height);

      if (weightedPoints.length === 0) return;

      const zoom = map.getZoom();
      const baseRadius = Math.max(24, Math.min(72, (zoom - 6) * 7.5 + 22));
      const radius = Math.round(baseRadius * radiusScale);

      // Pass 1: Accumulate radial density kernels into offscreen alpha channel
      for (const pt of weightedPoints) {
        const px = map.latLngToContainerPoint([pt.lat, pt.lng]);
        const x = px.x;
        const y = px.y;
        if (x < -radius || x > width + radius || y < -radius || y > height + radius) {
          continue;
        }

        const grad = offCtx.createRadialGradient(x, y, 0, x, y, radius);
        const peakAlpha = Math.min(0.88, Math.max(0.28, pt.weight * 0.72));
        grad.addColorStop(0, `rgba(0, 0, 0, ${peakAlpha})`);
        grad.addColorStop(0.45, `rgba(0, 0, 0, ${(peakAlpha * 0.52).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        offCtx.fillStyle = grad;
        offCtx.beginPath();
        offCtx.arc(x, y, radius, 0, Math.PI * 2);
        offCtx.fill();
      }

      // Pass 2: Colorize accumulated alpha via 256-step thermal LUT
      const imgData = offCtx.getImageData(0, 0, width, height);
      const pixels = imgData.data;
      for (let i = 0; i < pixels.length; i += 4) {
        const alpha = pixels[i + 3];
        if (alpha === 0) continue;
        const lutIdx = alpha * 4;
        pixels[i] = palette[lutIdx];
        pixels[i + 1] = palette[lutIdx + 1];
        pixels[i + 2] = palette[lutIdx + 2];
        pixels[i + 3] = Math.round((palette[lutIdx + 3] * Math.min(255, alpha * 1.15)) / 255);
      }

      ctx.putImageData(imgData, 0, 0);
    };

    const scheduleDraw = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        draw();
      });
    };

    scheduleDraw();
    map.on('move', scheduleDraw);
    map.on('moveend', scheduleDraw);
    map.on('zoomend', scheduleDraw);
    map.on('viewreset', scheduleDraw);
    map.on('resize', scheduleDraw);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      map.off('move', scheduleDraw);
      map.off('moveend', scheduleDraw);
      map.off('zoomend', scheduleDraw);
      map.off('viewreset', scheduleDraw);
      map.off('resize', scheduleDraw);
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, [map, visible, weightedPoints, radiusScale, opacity]);

  return null;
};
