import {colors} from '../config/design';

export function ActivityBackdrop({subject}: {subject: 'lt' | 'works' | 'meeting'}) {
  return <svg aria-hidden="true" viewBox="0 0 1920 1080" width={1920} height={1080}
    style={{position: 'absolute', inset: 0}} fill="none" stroke={colors.charcoal}
    strokeLinecap="round" strokeLinejoin="round">
    {subject === 'meeting' ? <g strokeWidth={15} transform="translate(1580 155) rotate(13)">
      <path d="M0 30Q0 0 30 0h188q30 0 30 30v83q0 29-30 29H93l-54 42v-42h-9q-30 0-30-29Z"/>
      <path d="M145 183h92l45 33v-33h20q25 0 25-24V89q0-24-25-24h-24"/>
    </g> : subject === 'lt' ? <>
      <g transform="translate(1465 275) rotate(13)" strokeWidth={18}>
        <path d="M0 0h425M20 8v253h385V8M212 261v78m-90 60 90-60 90 60"/>
      </g>
      <g transform="translate(104 598) rotate(-21 78 110)" strokeWidth={19}>
        <rect x="25" width="104" height="178" rx="52"/>
        <path d="M0 110v18a77 77 0 0 0 154 0v-18M77 205v80m-64 0h128M48 50h58m-58 37h58"/>
      </g>
    </> : <g strokeWidth={12}>
      <path d="m1328 196 172-96 169 96-169 98z m0 0v188l172 98 169-98V196m-169 98v188"/>
      <path d="m1623 92 107-61 107 61-107 63z m0 0v116l107 62 107-62V92m-107 63v115"/>
      <path d="m-62 773 130-75 130 75-130 75z m0 0v140l130 75 130-75V773M68 848v140"/>
    </g>}
  </svg>;
}
