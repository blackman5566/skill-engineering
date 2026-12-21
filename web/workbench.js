// A tiny desktop, drawn on a 2:1-ish grid. The terminal replays once per visit.
(() => {
  const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join("");
  function keyboard(){
    const keys = [
      [13,13,13,13,13,13,13,13,13,13,13,13,13,28],
      [22,13,13,13,13,13,13,13,13,13,13,13,13,19],
      [28,13,13,13,13,13,13,13,13,13,13,13,28],
      [18,18,17,100,17,17,13,13]
    ];
    return keys.map((row, r) => {
      let x=10;
      return row.map((w, c) => {
        const orange = (r===0 && c===0) || (r===2 && c===12);
        const color=orange?"#ff8c47":w===100?"#b7ddbf":(w>15?"#d6dcc7":"#fffcef");
        const ox=x;
        x+=w+2;
        return `<g transform="translate(${ox} ${10+r*18})">
          <rect width="${w}" height="16" rx="2.5" fill="#667e6c"/>
          <rect width="${w}" height="12" rx="2.5" fill="${color}"/>
          ${orange?'<path d="M4 6h5" fill="none"/>':""}
        </g>`;
      }).join("");
    }).join("");
  }

  function desktop(){
    return `<svg class="machine" viewBox="0 0 660 486" fill="none" stroke="#133d35" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <defs>
        <pattern id="print" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1.3" cy="1.3" r=".9" fill="#124338" stroke="none"/>
        </pattern>
        <pattern id="ruling" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0v5" stroke-width="1.6"/>
        </pattern>
        <pattern id="pixels" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 1h6" stroke="#f0ffe2" opacity=".08" stroke-width="1.6"/>
        </pattern>
        <path id="glint" d="M0 -15Q2 -1 12 0Q2 1 0 15Q-2 1 -12 0Q-2 -1 0 -15Z"/>
        <path id="shell" d="M166 86L281 28Q292 22 307 27L510 98Q524 103 524 119L524 306Q524 319 511 326L393 385Z"/>
        <path id="cable" d="M175 273C101 320 91 248 53 285S125 320 150 334"/>
      </defs>

      <!-- Printed shadows, guide lines and a braided cable. -->
      <path fill="#cfdfcf" stroke="none" d="M27 361l120-62 164-57 279 51 48 48-128 71-97-14-130 66Z"/>
      <path fill="url(#ruling)" stroke="none" opacity=".45" d="M30 365l121-61 222-26 179 52-109 59-164 80Z"/>
      <g stroke-width="1.6" stroke="#638478" stroke-dasharray="5 7">
        <path d="M15 339L580 56M84 402l528-264M190 444l440-220M86 210l555 194M64 267l529 185"/>
      </g>
      <use href="#cable" stroke-width="9"/><use href="#cable" stroke-width="4" stroke="#86b09a"/>
      <g fill="#ffd474" stroke-width="2.25">
        <use href="#glint" x="217" y="31" class="twinkle"/>
        <use href="#glint" x="592" y="66" class="twinkle late"/>
        <use href="#glint" x="60" y="215" transform="translate(18 66) scale(.7)"/>
        <use href="#glint" x="597" y="287"/>
      </g>
      <g stroke-width="3">
        <path d="M128 55l-5-16m-6 25-14-10M565 243h13m-6-7v14M397 48h11m-5-6v12"/>
        <path d="M71 246l22-11m-30 20 11-5m501 74 36-18m-20 19 18-9M304 468l38-19"/>
      </g>
      <!-- Enamel shell. -->
      <use href="#shell" fill="#bbdfbf"/>
      <path d="M166 86L281 28Q292 22 307 27L510 98Q518 102 519 106L393 171Z" fill="#e2f0d5"/>
      <path d="M392 183l128-63v183q0 14-12 20l-116 59Z" fill="url(#print)" stroke="none" opacity=".42"/>
      <path d="M186 84l104-52 192 67" stroke="#fffef0" stroke-width="4"/>
      <path d="M344 144l120-61M352 146l120-60" stroke-width="1.6"/>
      <g transform="matrix(1 -.5 0 1 396 177)">
        <path d="M17 6v200M23 4v200" stroke-width="1.8"/>
        <path d="M23 196h100" stroke-width="1.6"/>
        <g fill="#245b4a" stroke-width="1.8">
          ${repeat(8,i=>`<rect x="${35+i*10}" y="31" width="5" height="45" rx="2.3"/>`)}
          ${repeat(8,i=>`<rect x="${35+i*10}" y="159" width="5" height="22" rx="2.3"/>`)}
        </g>
        <path d="M36 100h74v39H36z" fill="#92bea2" stroke-width="1.6"/>
        <path d="M47 109h51m-51 7h36m-36 7h41" stroke-width="2" />
      </g>
      <!-- Front panel, glass and luminous traces. -->
      <g transform="matrix(1 .35 0 1 155 83)">
        <rect x="0" width="244" height="218" rx="17" fill="#98c6aa" stroke-width="3.5"/>
        <rect x="0" width="239" height="212" rx="16" fill="#fffae8" stroke-width="1.8"/>
        <path d="M4 164h230v34q0 10-10 10H17Q4 208 4 197Z" fill="#ecedd9" stroke="none"/>
        <rect x="15" y="15" width="209" height="146" rx="17" fill="#aec8b1" />
        <path d="M20 21l11 11m188 124-13-13M21 154l13-14m185-119-14 15" stroke-width="1.8"/>
        <rect x="25" y="25" width="189" height="126" rx="16" fill="#173e37" />
        <rect x="30" y="30" width="179" height="116" rx="13" fill="#215849" stroke-width="2"/>
        <rect x="30" y="30" width="179" height="116" rx="13" fill="url(#pixels)" stroke="none"/>
        <path d="M46 32h44L43 144q-11-3-11-13V58ZM101 32h9L62 144h-9Z" fill="#fff" opacity=".05" stroke="none"/>
        <g stroke="#a7f4bd" stroke-width="4.5">
          <path d="M47 49l7 6-7 6m12 0h9M49 127h22" stroke-width="3"/>
          <path d="M56 93h126M91 93q10 0 16-11l5-10q6-11 15-11h20q10 0 15 10l7 13q5 9 13 9" stroke-width="2" opacity=".35"/>
          <path pathLength="1" class="trace" d="M56 93h35q10 0 16-11l5-10q6-11 15-11h20q10 0 15 10l7 13q5 9 13 9"/>
          <path d="M91 93h91" stroke-width="3" stroke-dasharray="5 7"/>
          <g fill="#215849" stroke-width="3">
            <circle cx="56" cy="93" r="6"/><circle cx="91" cy="93" r="6"/>
            <circle cx="135" cy="61" r="6" stroke="#ffd373" fill="#ffd373"/>
            <circle cx="179" cy="93" r="6"/>
          </g>
          <path d="M80 127h48m9 0h11" opacity=".6" stroke-width="3"/>
        </g>
        <rect x="16" y="174" width="31" height="25" rx="4" fill="#ff8a48" stroke-width="2"/>
        <path d="M24 184l4 3-4 4m8-1h7" stroke-width="2.4"/>
        <circle class="lamp" cx="61" cy="187" r="4" fill="#80bc80" stroke-width="2"/>
        <path d="M78 181h72v7H78Z" fill="#265449" stroke-width="2"/>
        <path d="M79 195h26m9 0h12" stroke-width="1.6"/>
        ${repeat(7,i=>`<path d="M${171+i*8} 175v22" stroke-width="3.8"/>`)}
      </g>
      <!-- Keyboard. -->
      <g transform="matrix(1 .35 -1 .5 132 309)">
        <rect y="6" width="242" height="90" rx="7" fill="#417e65" stroke-width="3"/>
        <rect width="242" height="90" rx="7" fill="#eeeacf" stroke-width="3.2"/>
        <g stroke-width="1.7">${keyboard()}</g>
      </g>

      <!-- A commit tile, floating over the paper. -->
      <g class="tile">
        <g transform="matrix(1 -.32 0 1 38 110)">
          <path d="M6 3L19-2h65q10 0 10 12v66q0 9-11 12L76 91Z" fill="#ca6233" />
          <rect width="83" height="87" rx="12" fill="#ff954d" stroke-width="3.2"/>
          <path d="M7 31V14q0-7 7-7h39" stroke="#ffd381" stroke-width="3"/>
          <path d="M28 23v44m0-15q28 0 28-22" stroke-width="5"/>
          <g fill="#fffae7" stroke-width="3.5"><circle cx="28" cy="23" r="6"/><circle cx="28" cy="66" r="6"/><circle cx="56" cy="27" r="6"/></g>
        </g>
      </g>
      <!-- A diff, an inspection sheet and a magnifier. -->
      <g class="tile late">
        <g transform="matrix(1 -.32 0 1 484 123)">
          <rect x="4" y="6" width="129" height="99" rx="8" fill="#6eaf95"/>
          <rect width="129" height="99" rx="8" fill="#fffdf3"/>
          <path d="M0 23h129" stroke-width="2"/>
          <g fill="#ff9453" stroke-width="1.8"><circle cx="13" cy="12" r="3.8"/><circle fill="#ffd470" cx="26" cy="12" r="3.8"/><circle fill="#97d8b1" cx="39" cy="12" r="3.8"/></g>
          <path d="M15 41h12M40 41h43" stroke="#c05d32" stroke-width="4"/>
          <path d="M15 60h12m-6-6v12M40 60h67" stroke="#167855" stroke-width="4"/>
          <path d="M40 79h25m10 0h17" stroke-width="3.2"/>
        </g>
      </g>
      <g transform="matrix(.99 -.32 .55 .72 391 383)">
        <rect y="13" width="154" height="107" rx="4" fill="#f7ba54"/>
        <rect x="-4" y="6" width="154" height="107" rx="4" fill="#fffee9"/>
        <rect width="154" height="107" rx="4" fill="#fffff8"/>
        <path d="M121 0v26h33" fill="#b7e1cc" stroke-width="2"/>
        <path d="M121 0l33 26" stroke-width="2"/>
        <g stroke-width="2.2">
        ${repeat(3,i=>`<g transform="translate(20 ${19+26*i})"><rect width="14" height="14" rx="2" fill="#f0f3df"/><path d="M3 6l5 5L19-3" stroke="#177255" stroke-width="3.6"/><path d="M32 6h${[53,81,64][i]}"/></g>`)}
        </g>
      </g>
      <g class="lens">
        <path d="M415 297l37 31" stroke-width="22"/><path d="M415 297l37 31" stroke="#c4dacb" stroke-width="15"/>
        <g transform="translate(437 312) rotate(40)">
          <rect x="-3" y="-14" width="101" height="33" rx="10" fill="#af502c" />
          <rect x="-3" y="-17" width="100" height="31" rx="10" fill="#ff8b47" />
          <path d="M13-15v26m5-26v26" stroke-width="2"/><path d="M30-10h50" stroke="#ffd887" stroke-width="3"/>
        </g>
        <circle cx="371" cy="264" r="67" fill="#2a7059" stroke-width="3.5"/>
        <circle cx="375" cy="257" r="67" fill="#ffda82" stroke-width="3.5"/>
        <circle cx="375" cy="257" r="57" fill="#d2efd9" stroke-width="3"/>
        <path d="M325 256a50 50 0 0 1 50-49" stroke="#fffef3" stroke-width="6"/>
        <path d="M410 291l6-8m-23 19 7-4" stroke="#83bea1" stroke-width="3"/>
        <path d="M345 258l21 20 39-44" stroke="#12664e" stroke-width="12" pathLength="1" class="tick"/>
      </g>
      <path d="M452 251l19-5m-15 18 14 2m-25-29 12-10" stroke="#dd6a2f" stroke-width="4" class="flash"/>
    </svg>`;
  }
  window.workbenchArt = desktop;
})();

