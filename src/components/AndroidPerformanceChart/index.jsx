import React from 'react';
import data from './measurements.json';
import styles from './styles.module.css';

const examples = {
  arithmetic: ['intCalculation', '数值计算 · int 混合运算', 'Numeric computation · mixed int arithmetic'],
  fieldAccess: ['intFieldAccess', '数据访问 · int 实例字段', 'Data access · int instance fields'],
  functionCall: ['directInterpreterCall', '函数调用 · 直接调用并传入 Vector3', 'Function calls · direct call with a Vector3 argument'],
};

const sections = {
  overview: [
    ['suite', '76 项解释执行合计', 'All 76 interpreter cases'],
    examples.arithmetic,
    examples.fieldAccess,
    examples.functionCall,
    ['crc32_buffer', 'CRC32', 'CRC32'],
    ['prime_sieve_segment', '分段素数筛', 'Segmented prime sieve'],
    ['QuickSort', '快速排序', 'QuickSort'],
  ],
  workloads: [
    ['ComprehensiveWorkloads', '综合负载合计', 'Combined workloads'],
    ['binary_search', '二分查找', 'Binary search'],
    ['crc32_buffer', 'CRC32', 'CRC32'],
    ['prime_sieve_segment', '分段素数筛', 'Segmented prime sieve'],
    ['fibonacci_recur', '斐波那契递归', 'Recursive Fibonacci'],
    ['dictionary_lookup', '字典查找', 'Dictionary lookup'],
    ['QuickSort', '快速排序', 'QuickSort'],
  ],
  calls: [
    examples.functionCall,
    ['CallInterpFunctions', '解释函数直接调用', 'Direct interpreter calls'],
    ['CallInterpVirtualFunctions', '解释虚函数调用', 'Interpreter virtual calls'],
    ['CallInterpInterfaceFunctions', '解释接口调用', 'Interpreter interface calls'],
    ['CallAOTFunctions', 'AOT 函数直接调用', 'Direct AOT calls'],
    ['CallAOTVirtualFunctions', 'AOT 虚函数调用', 'AOT virtual calls'],
    ['CallAOTInterfaceFunctions', 'AOT 接口调用', 'AOT interface calls'],
    ['InterpInlineOps', '解释函数内联用例', 'Interpreter inlining cases'],
  ],
  arithmetic: [
    examples.arithmetic,
    ['IntArithmetics', 'Int 运算', 'Int arithmetic'],
    ['LongArithmetics', 'Long 运算', 'Long arithmetic'],
    ['FloatArithmetics', 'Float 运算', 'Float arithmetic'],
    ['DoubleArithmetics', 'Double 运算', 'Double arithmetic'],
  ],
  dataAccess: [
    examples.fieldAccess,
    ['FieldOps', '实例字段访问', 'Instance field access'],
    ['StaticFieldOps', '静态字段访问', 'Static field access'],
    ['InterpPropertyOps', '解释类型属性访问', 'Interpreter property access'],
    ['ArrayElementOps', '数组元素访问', 'Array element access'],
    ['NewInterpObjects', '解释对象创建', 'Interpreter object creation'],
  ],
};

const series = ['community', 'pro', 'plus'];

export default function AndroidPerformanceChart({section = 'overview', english = false}) {
  const cases = sections[section];
  const maximum = Math.max(...cases.map(([key]) => data[key][0] / Math.min(...data[key])));
  const step = maximum > 5 ? 5 : 1;
  const scale = Math.max(5, Math.ceil(maximum / step) * step);
  const ticks = Array.from({length: scale / step + 1}, (_, index) => index * step);
  const editions = english ? ['Community', 'Pro', 'Pro Plus'] : ['社区版', '专业版', '专业版 Plus'];
  return (
    <figure className={styles.chart}>
      <figcaption className={styles.caption}>
        {english ? 'Speedup relative to Community (1×). Higher is faster.' : '相对社区版的加速比（社区版 = 1×），数值越大表示耗时越短。'}
      </figcaption>
      <div className={styles.axis} aria-hidden="true">
        {ticks.map(tick => <span key={tick}>{tick}×</span>)}
      </div>
      {cases.map(([key, zh, en]) => {
        const times = data[key];
        const label = english ? en : zh;
        return (
          <div className={styles.case} key={key} role="group" aria-label={label}>
            <div className={styles.label}>{label}</div>
            {times.map((time, index) => {
              const ratio = times[0] / time;
              const description = `${editions[index]} · ${ratio.toFixed(2)}× · ${time.toLocaleString(english ? 'en' : 'zh-CN')} ms`;
              return (
                <div className={styles.row} key={series[index]} title={description}>
                  <span className={styles.edition}>{editions[index]}</span>
                  <div className={styles.track}>
                    <span className={`${styles.bar} ${styles[series[index]]}`} style={{width: `${ratio / scale * 100}%`}} />
                    <span className={styles.baseline} style={{left: `${100 / scale}%`}} />
                  </div>
                  <span className={styles.value}>{ratio.toFixed(2)}×</span>
                </div>
              );
            })}
          </div>
        );
      })}
    </figure>
  );
}
