'use client';

import { useState, useMemo, useCallback } from 'react';
import { skeletographia } from '../../data/portfolio';
import styles from './Skeletographia.module.css';

// Map node groups to CSS accent colors
const GROUP_COLORS = {
  root: 'var(--blue)',
  level1: 'var(--cyan)',
  branch: 'var(--purple)',
  leaf: 'var(--green)',
};

// Compute layout: each level gets a horizontal band
function layoutTree(nodes) {
  const byLevel = {};
  nodes.forEach((n) => {
    const level = n.group === 'root' ? 0 : n.group === 'level1' ? 1 : n.group === 'branch' ? 2 : 3;
    if (!byLevel[level]) byLevel[level] = [];
    byLevel[level].push(n);
  });

  const H = 120;
  const bandHeight = 100;
  const paddingY = 60;
  const paddingX = 60;

  const positioned = [];
  const levels = Object.keys(byLevel).map(Number).sort((a, b) => a - b);
  const maxNodes = Math.max(...levels.map((l) => byLevel[l].length), 1);

  levels.forEach((level) => {
    const count = byLevel[level].length;
    const bandTop = paddingY + level * bandHeight;
    const spacing = Math.max(200, (960 - paddingX * 2) / Math.max(count - 1, 1));
    const startX = paddingX + Math.max(0, (960 - paddingX * 2 - spacing * (count - 1)) / 2);

    byLevel[level].forEach((n, i) => {
      positioned.push({
        ...n,
        x: startX + i * spacing,
        y: bandTop + (level === 0 ? 40 : 30),
        w: 140,
        h: level === 0 ? 60 : 50,
      });
    });
  });

  const maxX = 960;
  const maxY = paddingY + levels.length * bandHeight + 60;
  return { positioned, maxX, maxY };
}

export default function Skeletographia() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  const { positioned, maxX, maxY } = useMemo(() => layoutTree(skeletographia.nodes), []);
  const nodeMap = useMemo(
    () => Object.fromEntries(positioned.map((n) => [n.id, n])),
    [positioned]
  );

  const handleClick = useCallback((nodeId) => {
    setSelected((prev) => (prev === nodeId ? null : nodeId));
  }, []);

  const selectedNode = selected ? nodeMap[selected] : null;
  const detail = selected ? skeletographia.details[selected] : null;

  return (
    <section className={styles.skeletographia} aria-label="Skeletographia — engineering graph">
      <div className={styles.header}>
        <span className="eyebrow">Engineering Map</span>
        <h2 className={styles.title}>Skeletographia</h2>
        <p className={styles.sub}>
          Interactive map of how I build software — click any technology to see where it&apos;s used,
          why, and in which projects.
        </p>
      </div>

      <div className={styles.graphWrap}>
        <svg viewBox={`0 0 ${maxX} ${maxY}`} xmlns="http://www.w3.org/2000/svg" className={styles.svg} role="img" aria-label="Engineering architecture graph">
          {/* Edges */}
          {skeletographia.relations.map((r, i) => {
            const a = nodeMap[r.from];
            const b = nodeMap[r.to];
            if (!a || !b) return null;
            const x1 = a.x + a.w / 2;
            const y1 = a.y + a.h;
            const x2 = b.x + b.w / 2;
            const y2 = b.y;
            const isHighlighted = selected && (selected === r.from || selected === r.to);
            return (
              <g key={`edge-${i}`}>
                <path
                  d={`M ${x1} ${y1} L ${x2} ${y2}`}
                  fill="none"
                  stroke={isHighlighted ? 'var(--cyan)' : 'var(--border)'}
                  strokeWidth={isHighlighted ? 2 : 1.5}
                  strokeDasharray={i % 2 === 0 ? 'none' : '6 4'}
                  opacity={isHighlighted ? 1 : 0.6}
                  className={styles.edge}
                />
                {isHighlighted && (
                  <circle r="4" fill="var(--cyan)" opacity="0.8">
                    <animateMotion dur="1.5s" repeatCount="indefinite" path={`M ${x1} ${y1} L ${x2} ${y2}`} />
                  </circle>
                )}
                {r.label && isHighlighted && (
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" className={styles.edgeLabel}>
                    {r.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {positioned.map((n) => {
            const color = GROUP_COLORS[n.group] || 'var(--cyan)';
            const isSelected = selected === n.id;
            const isHovered = hovered === n.id;
            const isDimmed = selected && !isSelected && !skeletographia.relations.some(
              (r) => (r.from === selected && r.to === n.id) || (r.to === selected && r.from === n.id)
            );
            return (
              <g
                key={n.id}
                className={`${styles.node} ${isSelected ? styles.nodeSelected : ''} ${isDimmed ? styles.nodeDimmed : ''}`}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => handleClick(n.id)}
                style={{ cursor: 'pointer' }}
                role="button"
                aria-label={`${n.label} — ${n.sub}. Click for details.`}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(n.id); } }}
              >
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={n.group === 'root' ? 14 : 10}
                  fill={isSelected ? 'var(--surface)' : 'var(--bg-2)'}
                  stroke={color}
                  strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1.5}
                  className={styles.nodeRect}
                />
                {n.group === 'root' && (
                  <rect x={n.x} y={n.y} width={n.w} height={4} rx={14} fill={color} />
                )}
                <text x={n.x + n.w / 2} y={n.y + n.h / 2 - (n.h > 50 ? 4 : 0)} textAnchor="middle" className={styles.nodeLabel} fill={isSelected ? 'var(--text)' : 'var(--text)'}>
                  {n.label}
                </text>
                <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 14} textAnchor="middle" className={styles.nodeSub} fill="var(--muted)">
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Side detail panel */}
        {selected && detail && (
          <div className={styles.detailPanel} role="dialog" aria-label={`${detail.title} details`}>
            <div className={styles.detailHeader}>
              <h3 className={styles.detailTitle}>{detail.title}</h3>
              <button
                className={styles.closeBtn}
                onClick={() => setSelected(null)}
                aria-label="Close detail panel"
              >
                ✕
              </button>
            </div>
            {detail.usedFor && (
              <div className={styles.detailSection}>
                <h4 className={styles.detailLabel}>Used for</h4>
                <ul className={styles.detailList}>
                  {detail.usedFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {detail.projects && (
              <div className={styles.detailSection}>
                <h4 className={styles.detailLabel}>Projects</h4>
                <ul className={styles.detailList}>
                  {detail.projects.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {detail.concepts && (
              <div className={styles.detailSection}>
                <h4 className={styles.detailLabel}>Concepts</h4>
                <ul className={styles.detailList}>
                  {detail.concepts.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile card fallback */}
      <div className={styles.mobileCards} aria-label="Technology list">
        {skeletographia.nodes
          .filter((n) => n.group === 'leaf' || n.group === 'branch')
          .map((n) => {
            const d = skeletographia.details[n.id];
            return (
              <details key={n.id} className={styles.mobileCard}>
                <summary>
                  <strong>{n.label}</strong>
                  <span>{n.sub}</span>
                </summary>
                {d && (
                  <div className={styles.mobileDetail}>
                    {d.usedFor && (
                      <div>
                        <h5>Used for</h5>
                        <ul>{d.usedFor.map((i) => <li key={i}>{i}</li>)}</ul>
                      </div>
                    )}
                    {d.projects && (
                      <div>
                        <h5>Projects</h5>
                        <ul>{d.projects.map((i) => <li key={i}>{i}</li>)}</ul>
                      </div>
                    )}
                    {d.concepts && (
                      <div>
                        <h5>Concepts</h5>
                        <ul>{d.concepts.map((i) => <li key={i}>{i}</li>)}</ul>
                      </div>
                    )}
                  </div>
                )}
              </details>
            );
          })}
      </div>
    </section>
  );
}
