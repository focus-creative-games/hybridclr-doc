import React from 'react';
import styles from './styles.module.css';

const measured = [
  ['社区版 · 全量 PreJit', 'Community · Full PreJit', 469.09, 'community'],
  ['专业版 · 全量 PreJit', 'Pro · Full PreJit', 419.58, 'pro'],
  ['专业增强版 · 全量 Tier 0', 'Pro Plus · Full Tier 0', 370.33, 'plus'],
  ['专业增强版 · 近全量回收', 'Pro Plus · Near-complete reclamation', 382.93, 'plus'],
];
const estimated = [
  ['回收 50%', '50% reclaimed', 323.83, 'estimate'],
  ['回收 80%', '80% reclaimed', 295.93, 'estimate'],
  ['近全量回收', 'Near-complete reclamation', 277.33, 'estimate'],
];
const scale = 500;

export default function AndroidMemoryChart({english = false}) {
  const groups = [
    [english ? 'Measured process PSS' : '实测进程 PSS', measured],
    [english ? 'Pro Plus estimates if all freed memory returns to Android' : '专业增强版估算（假设回收内存全数归还系统）', estimated],
  ];

  return (
    <figure className={styles.chart}>
      <figcaption>{english ? 'Process memory (MiB). Shorter bars indicate lower PSS.' : '进程内存（MiB）。条形越短，PSS 越低。'}</figcaption>
      {groups.map(([title, entries]) => (
        <div className={styles.group} key={title} role="group" aria-label={title}>
          <div className={styles.title}>{title}</div>
          <div className={styles.axis} aria-hidden="true"><span>0</span><span>250</span><span>500 MiB</span></div>
          {entries.map(([zh, en, value, series]) => (
            <div className={styles.row} key={en}>
              <span>{english ? en : zh}</span>
              <div className={styles.track} aria-hidden="true">
                <div className={styles[series]} style={{width: (value / scale * 100) + '%'}} />
              </div>
              <span className={styles.value}>{value.toFixed(2)} MiB</span>
            </div>
          ))}
        </div>
      ))}
    </figure>
  );
}

