/**
 * @file TransactionsChart.jsx
 * @component TransactionsChart
 * @description Gráfico SVG interactivo de flujo mensual (abonos vs. cargos) con área sombreada de superávit/déficit.
 */

import React, { useMemo, useState } from 'react';
import { tableCardStyle, sectionTitleStyle } from '../styles/styles';

const MONTH_NAMES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const formatMonthLabel = (yyyyMm) => {
  const [year, month] = yyyyMm.split('-');
  const idx = parseInt(month, 10) - 1;
  if (isNaN(idx) || idx < 0 || idx > 11) return yyyyMm;
  return `${MONTH_NAMES[idx]} ${year.slice(2)}`;
};

const formatCurrency = (n) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const formatCompactAxis = (n) => {
  if (n === 0) return '$0';
  if (Math.abs(n) >= 1000) return `$${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return `$${Math.round(n)}`;
};

/**
 * Genera todos los meses YYYY-MM entre el primero y el último para evitar saltos en el eje X.
 */
const generateMonthRange = (startYm, endYm) => {
  const [startY, startM] = startYm.split('-').map(Number);
  const [endY, endM] = endYm.split('-').map(Number);
  const months = [];
  let y = startY;
  let m = startM;

  while (y < endY || (y === endY && m <= endM)) {
    months.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return months;
};

export default function TransactionsChart({ data = [], isMobile = false }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const chartData = useMemo(() => {
    const monthlyMap = {};

    data.forEach((t) => {
      const dateStr = String(t.date || '');
      const match = dateStr.match(/^(\d{4}-\d{2})/);
      if (!match) return;
      const monthKey = match[1];

      if (!monthlyMap[monthKey]) {
        monthlyMap[monthKey] = { month: monthKey, positivos: 0, negativos: 0 };
      }

      const amount = Number(t.amount) || 0;
      if (amount >= 0) {
        monthlyMap[monthKey].positivos += amount;
      } else {
        monthlyMap[monthKey].negativos += Math.abs(amount);
      }
    });

    const keys = Object.keys(monthlyMap).sort();
    if (keys.length === 0) return [];

    const fullRange = generateMonthRange(keys[0], keys[keys.length - 1]);

    return fullRange.map((month) => {
      const item = monthlyMap[month] || { month, positivos: 0, negativos: 0 };
      return {
        ...item,
        balance: item.positivos - item.negativos,
      };
    });
  }, [data]);

  if (chartData.length < 2) {
    return null;
  }

  // Dimensiones del SVG
  const width = isMobile ? 360 : 860;
  const height = isMobile ? 220 : 250;
  const padLeft = isMobile ? 48 : 60;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;

  const graphWidth = width - padLeft - padRight;
  const graphHeight = height - padTop - padBottom;

  const maxVal = Math.max(...chartData.flatMap((d) => [d.positivos, d.negativos]), 10);
  // Redondea ligeramente hacia arriba para que la línea más alta no pegue al borde
  const yMax = maxVal * 1.1;

  const getX = (index) => padLeft + (index / (chartData.length - 1)) * graphWidth;
  const getY = (val) => padTop + graphHeight - (val / yMax) * graphHeight;

  // Ticks del eje Y (4 divisiones)
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    val: yMax * ratio,
    y: getY(yMax * ratio),
  }));

  // Segmentos de área entre ambas líneas (con cálculo exacto de cruces)
  const areaPolygons = [];
  for (let i = 0; i < chartData.length - 1; i++) {
    const d1 = chartData[i];
    const d2 = chartData[i + 1];
    const x1 = getX(i);
    const x2 = getX(i + 1);
    const yP1 = getY(d1.positivos);
    const yP2 = getY(d2.positivos);
    const yN1 = getY(d1.negativos);
    const yN2 = getY(d2.negativos);

    const diff1 = d1.positivos - d1.negativos;
    const diff2 = d2.positivos - d2.negativos;

    if ((diff1 >= 0 && diff2 >= 0) || (diff1 <= 0 && diff2 <= 0)) {
      const isSurplus = diff1 >= 0 && diff2 >= 0;
      areaPolygons.push({
        key: `seg-${i}`,
        points: `${x1},${yP1} ${x2},${yP2} ${x2},${yN2} ${x1},${yN1}`,
        fill: isSurplus ? 'rgba(58, 90, 64, 0.22)' : 'rgba(145, 78, 57, 0.22)',
      });
    } else {
      // Las líneas se cruzan entre i e i+1
      const t = Math.abs(diff1) / (Math.abs(diff1) + Math.abs(diff2));
      const xCross = x1 + t * (x2 - x1);
      const yCross = getY(d1.positivos + t * (d2.positivos - d1.positivos));

      areaPolygons.push({
        key: `seg-${i}-a`,
        points: `${x1},${yP1} ${xCross},${yCross} ${x1},${yN1}`,
        fill: diff1 >= 0 ? 'rgba(58, 90, 64, 0.22)' : 'rgba(145, 78, 57, 0.22)',
      });
      areaPolygons.push({
        key: `seg-${i}-b`,
        points: `${xCross},${yCross} ${x2},${yP2} ${x2},${yN2}`,
        fill: diff2 >= 0 ? 'rgba(58, 90, 64, 0.22)' : 'rgba(145, 78, 57, 0.22)',
      });
    }
  }

  const positiveLine = chartData.map((d, i) => `${getX(i)},${getY(d.positivos)}`).join(' ');
  const negativeLine = chartData.map((d, i) => `${getX(i)},${getY(d.negativos)}`).join(' ');

  // Evita encimar etiquetas en el eje X
  const maxLabels = isMobile ? 4 : 10;
  const labelStep = Math.max(1, Math.ceil(chartData.length / maxLabels));

  const hoveredItem = hoveredIdx !== null ? chartData[hoveredIdx] : null;
  const colWidth = graphWidth / (chartData.length - 1);

  return (
    <div style={{ ...tableCardStyle, padding: isMobile ? '16px' : '24px', marginBottom: '20px' }}>
      {/* Cabecera y leyenda */}
      <div
        style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <span style={sectionTitleStyle}>HISTÓRICO MENSUAL: ABONOS VS. CARGOS</span>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '12px', color: '#475569' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3a5a40' }} />
            Abonos (Positivos)
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#914e39' }} />
            Cargos / Requerido
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '12px',
                height: '10px',
                borderRadius: '2px',
                background: 'linear-gradient(90deg, rgba(58,90,64,0.35) 50%, rgba(145,78,57,0.35) 50%)',
              }}
            />
            Área: Superávit / Déficit
          </span>
        </div>
      </div>

      {/* Contenedor del gráfico + Tooltip flotante */}
      <div style={{ position: 'relative', width: '100%' }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Cuadrícula y eje Y */}
          {yTicks.map((tick, idx) => (
            <g key={idx}>
              <line
                x1={padLeft}
                y1={tick.y}
                x2={width - padRight}
                y2={tick.y}
                stroke={idx === 0 ? '#cbd5e1' : '#f1f5f9'}
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={tick.y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#64748b"
              >
                {formatCompactAxis(tick.val)}
              </text>
            </g>
          ))}

          {/* Áreas sombreadas entre líneas */}
          {areaPolygons.map((poly) => (
            <polygon key={poly.key} points={poly.points} fill={poly.fill} />
          ))}

          {/* Líneas principales */}
          <polyline
            fill="none"
            stroke="#914e39"
            strokeWidth="2.2"
            strokeLinejoin="round"
            points={negativeLine}
          />
          <polyline
            fill="none"
            stroke="#3a5a40"
            strokeWidth="2.5"
            strokeLinejoin="round"
            points={positiveLine}
          />

          {/* Línea guía vertical al hacer hover */}
          {hoveredIdx !== null && (
            <line
              x1={getX(hoveredIdx)}
              y1={padTop}
              x2={getX(hoveredIdx)}
              y2={padTop + graphHeight}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          )}

          {/* Puntos, etiquetas X y zonas interactivas de hover */}
          {chartData.map((d, i) => {
            const x = getX(i);
            const isHovered = hoveredIdx === i;
            const showLabel = i % labelStep === 0 || i === chartData.length - 1;

            return (
              <g key={d.month}>
                <circle
                  cx={x}
                  cy={getY(d.negativos)}
                  r={isHovered ? 5 : 3}
                  fill="#914e39"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle
                  cx={x}
                  cy={getY(d.positivos)}
                  r={isHovered ? 5 : 3}
                  fill="#3a5a40"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />

                {showLabel && (
                  <text
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fill={isHovered ? '#0f172a' : '#64748b'}
                    fontWeight={isHovered ? '700' : '400'}
                  >
                    {formatMonthLabel(d.month)}
                  </text>
                )}

                {/* Zona invisible para facilitar el hover */}
                <rect
                  x={x - colWidth / 2}
                  y={padTop}
                  width={colWidth}
                  height={graphHeight}
                  fill="transparent"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredIdx(i)}
                />
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredItem && (
          <div
            style={{
              position: 'absolute',
              top: '8px',
              left: hoveredIdx > chartData.length / 2 ? '16px' : 'auto',
              right: hoveredIdx > chartData.length / 2 ? 'auto' : '16px',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '10px 14px',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
              fontSize: '12px',
              pointerEvents: 'none',
              zIndex: 10,
              minWidth: '170px',
            }}
          >
            <div style={{ fontWeight: '700', color: '#0f172a', marginBottom: '6px', borderBottom: '1px solid #f1f5f9', paddingBottom: '4px' }}>
              {formatMonthLabel(hoveredItem.month)} ({hoveredItem.month})
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#3a5a40', marginBottom: '3px' }}>
              <span>Abonos:</span>
              <strong>+${formatCurrency(hoveredItem.positivos)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#914e39', marginBottom: '5px' }}>
              <span>Cargos:</span>
              <strong>-${formatCurrency(hoveredItem.negativos)}</strong>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderTop: '1px solid #f1f5f9',
                paddingTop: '4px',
                color: hoveredItem.balance >= 0 ? '#11532a' : '#8d402a',
                fontWeight: '700',
              }}
            >
              <span>{hoveredItem.balance >= 0 ? 'De más:' : 'Faltante:'}</span>
              <span>
                {hoveredItem.balance >= 0 ? '+' : '-'}${formatCurrency(Math.abs(hoveredItem.balance))}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}