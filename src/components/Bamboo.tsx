import {colors} from '../config/design';

function Leaves({x, y, angle, scale = 1}: {x: number; y: number; angle: number; scale?: number}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <path d="M0 0 Q46 -29 125 -17 Q65 12 0 0Z M7 1 Q68 8 94 54 Q40 38 7 1Z M3 -1 Q22 -36 52 -58 Q46 -24 3 -1Z"/>
  </g>;
}

function Tanzaku({x, y, angle}: {x: number; y: number; angle: number}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d="M0 0 Q-9 29 0 56" fill="none" stroke={colors.charcoal} strokeWidth={5}/>
    <path d="M-22 49h44v134l-44 8z"/>
    <circle cy={59} r={4} fill={colors.ink}/>
  </g>;
}

export function Bamboo() {
  return <svg aria-hidden="true" width={1920} height={1080} style={{position: 'absolute'}} fill={colors.charcoal}>
    <g fill="none" stroke={colors.charcoal} strokeLinecap="round">
      <path d="M1990 1118 Q1880 544 1606 212 Q1509 99 1353 26" strokeWidth={17}/>
      <path d="M1871 709 Q1831 586 1655 516 M1785 482 Q1816 322 1856 246 M1685 302 Q1554 246 1440 243 M1598 204 Q1574 107 1577 46 M1498 110 Q1427 122 1360 102" strokeWidth={8}/>
    </g>
    <Leaves x={1360} y={102} angle={175}/><Leaves x={1419} y={84} angle={-148} scale={0.78}/>
    <Leaves x={1438} y={243} angle={162}/><Leaves x={1517} y={252} angle={-140}/>
    <Leaves x={1577} y={46} angle={-85}/><Leaves x={1856} y={246} angle={-70}/>
    <Leaves x={1811} y={369} angle={-31}/><Leaves x={1655} y={516} angle={-166}/>
    <Leaves x={1745} y={560} angle={138} scale={1.08}/><Leaves x={1890} y={767} angle={148} scale={1.18}/>
    <Tanzaku x={1423} y={114} angle={9}/><Tanzaku x={1832} y={294} angle={-9}/>
    <Tanzaku x={1747} y={563} angle={7}/>
  </svg>;
}
