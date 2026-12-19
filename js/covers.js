// Each illustration uses an isolated SVG namespace so a dialog and its card can coexist.
(() => {
  const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
  const stops = (id, colors) => colors.split(' ').map((color, i, all) =>
    `<stop offset="${i / (all.length - 1)}" stop-color="var(--${id}-${i}, #${color})"/>`).join('');
  const gradient = (id, colors, direction='x2="0" y2="1"') =>
    `<linearGradient id="${id}" ${direction}>${stops(id, colors)}</linearGradient>`;
  const panel = (x,y,w,h,r=20,fill='url(#glass)') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="url(#rim)" stroke-width="1.6"/>`;
  const circle = (x,y,r,fill='#fff') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const stars = repeat(72, i => circle((i*179)%640, (i*i*73+9)%244, .42+(i%7)*.13, '#d7efff98'));
  const check = '<path d="M-23 0l16 16 31-34" stroke="white" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  const waveform = (x,y,n,step) => repeat(n,i => {
    const h = Math.round(7 + Math.abs(Math.sin(i*.48)*Math.cos(i*.19))*78);
    return `<rect class="beat" style="--delay:-${(i*131)%1100}ms" x="${x+i*step}" y="${y-h/2}" width="5" height="${h}" rx="2.5" fill="var(--sound, #fdffff)"/>`;
  });
  const north = `
    <defs>
      ${gradient('sky','04132e 114064 85eee7 184467')}
      <linearGradient id="veil" x2="0" y2="1"><stop stop-color="var(--veil-top, #59ffe9)" stop-opacity="0"/><stop offset=".72" stop-color="var(--veil-mid, #35ffc4)" stop-opacity=".44"/><stop offset="1" stop-color="var(--veil-edge, #b3ffe9)"/></linearGradient>
      ${gradient('lake','49c9c4 19427b 081228')}
    </defs>
    <rect width="640" height="340" fill="url(#sky)"/>
    ${stars}
    <g class="drift">
      <path d="M-80 -60H730V138C575 119 547 62 420 110S155 198-80 65Z" fill="url(#veil)"/>
      <path d="M-80 -62H730V65Q556 28 404 96T-80 109Z" fill="url(#veil)" opacity=".6"/>
      ${repeat(100,i=>`<path d="M${i*7-20} ${115+Math.sin(i*.067)*40}l23 -135" stroke="var(--veil-ray, #77ffe3)" opacity="${.02+i%4*.013}" stroke-width="4"/>`)}
    </g>
    <path d="M0 191l84-49 14 8 24-19 47 28 38-5 24 11 66-26 56 33 97-61 36 38 12-4 40 22 102-50v101H0Z" fill="var(--ridge, #2c5e85)"/>
    <path d="M244 166l53-27 56 33-54-21-19 4 16-11zm130-7 76-48 36 38-34-22 8 16-17-13-24 13 14-14Z" fill="#c6fffe" opacity=".8"/>
    <path d="M0 104l64 36 17-11 38 36 24-8 70 29 74 9 113-7 102-29 34-36 35 6 69-54v139H0Z" fill="var(--hills, #102c4a)"/>
    <path d="M0 198H640V340H0Z" fill="url(#lake)"/>
    <g class="tide">${repeat(25,i=>`<path d="M${210+Math.sin(i*37)*72} ${200+i*3}h${135+Math.sin(i*7)*98}" stroke="var(--ripple, #97fef2)" opacity="${.48-i*.017}" />`)}</g>
    <path d="M0 144l55 34 134 29L0 271Zm640 20-86 24-129 25 215 26Z" fill="var(--shore, #041529)"/>
    ${repeat(48,i=>`<path d="M${(i%2?640-i*2.7:i*2.7)} ${186+i*.41}l-6 3 6 -${55-i} 6 ${55-i}Z" fill="var(--shore, #041529)"/>`)}
  `;
  const shield = `
    ${gradient('core','36fbf8 1373ed 102e89 071549','x2=".42" y2="1"')}
    ${gradient('chrome','ffffff 5dd4ff 125a9e a5f8ff 1e73bc','x2="1" y2=".6"')}
    <g fill="none" stroke="var(--circuit, #51caff)" stroke-width="1.5">
    ${repeat(2,j=>`<g transform="translate(${j*640} 0) scale(${j?-1:1} 1)">
      ${repeat(5,i=>`<path d="M-40 ${24+58*i}H${110+(i%2)*37}l${95-i%2*37} ${(2-i)*35}H278" opacity=".42"/>`)}
      ${repeat(5,i=>circle(110+(i%2)*37,24+58*i,4,'var(--node, #0c3f72)'))}
      <path class="signal" d="M-40 82H147L205 117H278M-40 198H147L205 163H278" stroke="var(--beam, #bceaff)" stroke-width="3" stroke-dasharray="14 144"/>
    </g>`)}
    ${repeat(3,i=>`<circle cx="320" cy="139" r="${120+i*25}" opacity="${.38-i*.12}"/>`)}
    </g>
    <g class="float">
      <path d="M320 27Q366 53 416 59V135Q409 217 320 257Q230 217 224 135V59Q273 54 320 27" fill="url(#core)" stroke="url(#chrome)" stroke-width="9"/>
      <path d="M320 42Q362 65 401 70V135Q392 207 320 240Q247 207 239 135V70Q280 65 320 42Z" stroke="#8aeaff" stroke-width="2" fill="var(--enamel, #0b28665c)"/>
      <path d="M320 42Q362 65 401 70L240 144V70Q280 65 320 42Z" fill="#defaff25"/>
      <g transform="translate(320 138) scale(1.6)">${check}</g>
    </g>`;
  const keyGraph = `
    <g stroke="var(--edge, #c3bbff)" stroke-width="2" fill="none">
      ${[[95,101,186,154],[134,248,186,154],[226,48,186,154],[425,70,542,102],[471,193,542,102],[471,193,560,224]].map(([x,y,a,b])=>
        `<path d="M${x} ${y}L${a} ${b} 320 141" opacity=".42"/><path class="signal" stroke-width="4" stroke-dasharray="6 152" d="M${x} ${y}L${a} ${b} 320 141"/>`).join('')}
    </g>
    ${[[95,101,10],[134,248,6],[186,154,18],[226,48,11],[425,70,13],[471,193,16],[542,102,9],[560,224,6]].map(([x,y,r])=>
      circle(x,y,r+6,'#948fff44')+circle(x,y,r,'url(#glass)')+circle(x,y,r*.54,'var(--node, #dedaff)')).join('')}
    <g class="float"><image x="232" y="52" width="176" height="176"/></g>`;
  const widgets = `
    <defs>${gradient('crystal','884cfe c089ed ffa1ac 6275fa','x2=".7" y2="1"')}</defs>
    <path fill="url(#crystal)" d="M-20 240C110 240 115 13 277 75S475 225 670 -40V356H-20Z"/>
    <path fill="var(--wave, #41247b88)" d="M-20 65C105 90 164 287 318 154S550 84 680 180V356H-20Z"/>
    <g transform="translate(110 63) rotate(-8 80 80)">
      ${panel(0,0,156,156,34)}${repeat(12,i=>`<path transform="rotate(${i*30} 78 78)" d="M78 14v10" stroke="white" stroke-width="3" stroke-linecap="round"/>`)}
      <path d="M78 78L47 53M78 78L109 40" stroke="white" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(78 78)"><path class="hand" d="M0 12V-55" stroke="var(--hand, #ffcd90)" stroke-width="3"/></g>${circle(78,78,5)}
    </g>
    <g class="float">${panel(245,34,168,173,35)}
      ${circle(344,99,36,'#ffde8a')}
      <path d="M294 161a23 23 0 0 1-3-46 33 33 0 0 1 64 1 23 23 0 0 1 1 45Z" fill="#ffffffdd"/>
    </g>
    <g transform="translate(389 101) rotate(9 65 65)">${panel(0,0,133,133,30)}
      ${repeat(3,i=>`<rect x="22" y="${29+i*32}" width="15" height="15" rx="5" fill="#fff9"/><rect x="47" y="${33+i*32}" width="${61-i*9}" height="7" rx="3" fill="white"/>`)}
    </g>`;
  const voxel = (x,y,h) => `<g transform="translate(${x} ${y})">
    <path d="M0 0l28 14v${h}l-28-14Z" fill="var(--side, #5b3991)"/>
    <path d="M28 14l28-14v${h}l-28 14Z" fill="var(--shadow, #231a59)"/>
    <path d="M0 0l28 -14 28 14-28 14Z" fill="url(#ice)" stroke="#d4eefe" stroke-width=".65"/>
    </g>`;
  const terrain = `
    ${gradient('ice','ecebff 6394fe','x2="1" y2=".4"')}
    <g transform="translate(320 145) scale(1 .32)">
      ${repeat(3,i=>`<circle r="${200+i*36}" fill="none" stroke="var(--orbit, #78b3ff)" opacity=".4"/>`)}
      <g class="hand">${circle(236,0,8)}</g>
    </g>
    <g class="float">${repeat(49,i=>{
      const a=i%7,b=Math.floor(i/7), h=30+Math.round(79*Math.exp(-((a-2)**2+(b-2)**2)*.24)+12*Math.sin(a+b*5));
      return voxel(292+(a-b)*28,105+14*(a+b)-h,h);
    })}</g>`;
  const terminal = `
    <g transform="rotate(-4 320 145)">
      ${panel(118,33,404,217,23,'var(--editor, #0b172cef)')}
      ${repeat(3,i=>circle(145+i*17,55,5,['#fc7b88','#faca61','#68dcb3'][i]))}
      <path d="M118 74H522" stroke="var(--divider, #e8ffff32)"/>
      <g font-size="21" font-family="ui-monospace,Menlo,monospace" fill="var(--syntax, #d2f6ff)">
        <text x="146" y="115"><tspan fill="var(--keyword, #af9aff)">func</tspan> <tspan fill="var(--function, #84ebd8)">square</tspan>(x: int): int</text>
        <text x="146" y="148">{</text><text x="175" y="182"><tspan fill="var(--return, #f3a5db)">return</tspan> x * x;</text>
        <text x="146" y="218">}</text>
      </g>
      <rect x="347" y="164" height="22" width="3" class="blink" fill="var(--cursor, #95faff)"/>
    </g>
    <g class="float">${panel(444,155,100,81,20,'var(--badge, #326584)')}${panel(444,155,100,81)}
      <path d="M479 183l-14 13 14 13m28-26 14 13-14 13m-8-35-12 44" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  const writing = `
    ${circle(320,135,112,'#ffe9d624')}
    <g transform="translate(320 135) rotate(8)">${panel(-92,-105,184,210,23,'#fde4c9a1')}</g>
    <g transform="translate(320 135) rotate(-7)">
      ${panel(-92,-105,184,210,23,'#ffefe0')}
      <path d="M-91 0H91M0-102V102" stroke="#db938c" stroke-dasharray="5 6"/>
      <path d="M-73-73H73V73H-73Z" fill="none" stroke="#db938c"/>
      <g class="letter" stroke-linecap="round" stroke-linejoin="round" stroke-width="12" stroke="#662338" fill="none">
        ${['M-43-54V59','M-42-53H42V59','M-40-2H40','M-40 51H41'].map((stroke, i) =>
          `<path class="ink" pathLength="1" style="--stroke:stroke-${i + 1}" d="${stroke}"/>`).join('')}
      </g>
    </g>
    ${repeat(12,i=>`<ellipse class="blossom" style="--delay:-${i*371}ms" cx="${50+(i*171)%545}" cy="${21+i*20}" rx="11" ry="5" fill="var(--petal, #ffd6ce)" opacity=".72"/>`)}`;
  const planner = `
    <g transform="rotate(-6 320 140)">${panel(172,36,293,208,27)}
      ${repeat(3,i=>`<rect x="${212+i*96}" y="22" width="15" height="35" rx="7" fill="#eafff8"/>`)}
      ${repeat(21,i=>`<rect x="${202+i%7*34}" y="${82+Math.floor(i/7)*45}" width="23" height="23" rx="7" fill="${[1,2,6,9,10,14,16,19].includes(i)?'var(--day, #95ffde)':'#e2ffff55'}"/>`)}
    </g><g class="float">
      ${circle(456,177,57,'var(--check-edge, #143959)')}${circle(456,177,49,'var(--check, #278d80)')}
      <circle class="progress" cx="456" cy="177" r="52" stroke="#afffea" stroke-width="10" fill="none"/><g transform="translate(456 177)">${check}</g>
    </g>`;
  const audio = `
    ${repeat(5,i=>`<circle cx="320" cy="142" r="${100+i*24}" fill="none" stroke="var(--echo, #fd9fdb)" opacity="${.22-i*.04}"/>`)}
    ${panel(96,65,448,153,48)}
    ${waveform(133,138,42,9)}
    <path d="M124 138H515" stroke="#ffe0fc66"/>
    <path class="scan" d="M160 75v130" stroke="var(--scan, #ffe1fc)" stroke-width="2"/>`;
  const quota = `
    ${panel(153,36,334,210,29,'var(--tray, #142d39)')}
    ${panel(153,36,334,210,29)}
    ${[0,1].map(i=>`<g transform="translate(0 ${84*i})">
      <text x="192" y="90" font-family="Manrope,sans-serif" font-size="24" font-weight="700" fill="var(--labels, #ffffff)">${i?'7d':'5h'}</text>
      <rect x="192" y="104" width="256" height="15" rx="7.5" fill="var(--track, #021e31ad)"/>
      <rect class="meter" x="192" y="104" width="${i?124:213}" height="15" rx="7.5" fill="${i?'var(--week, #86befc)':'var(--hours, #82fce0)'}" style="--delay:-${i*1.7}s"/>
      ${repeat(8,j=>`<rect x="${347+j*13}" y="${84-j*2}" width="7" height="${6+j*2}" rx="3" fill="var(--bars, #d0ffff)" opacity="${j<(i?4:7)?.8:.2}"/>`)}
    </g>`).join('')}`;
  const quiz = `
    <g transform="rotate(10 320 144)">${panel(217,37,240,201,23)}</g>
    <g transform="rotate(-6 320 144)">${panel(187,30,247,218,21,'var(--sheet, #e1efff)')}
      ${repeat(3,i=>`<g transform="translate(223 ${86+52*i})">
        ${circle(0,0,15,i===2?'#b4cbe6':'#12887b')}
        ${i!==2?`<g transform="scale(.34)">${check}</g>`:''}
        <rect x="32" y="-6" width="${[150,112,135][i]}" height="12" rx="6" fill="var(--lines, #7a98bd)"/>
      </g>`)}
    </g>
    <g class="float">${circle(428,180,51,'#0c8b87')}${circle(428,176,49,'var(--tick, #37d4ae)')}
    <g transform="translate(428 176)">${check}</g></g>`;
  const town = `
    ${stars}
    ${circle(450,90,54,'#ffd18e')}
    ${repeat(16,i=>`<rect x="${42*i}" y="${62+i*71%80}" width="41" height="181" fill="var(--skyline, #371e5470)"/>`)}
    ${repeat(8,i=>`<g transform="translate(${i*85-13} ${80+i*31%57})">
      <rect y="8" width="81" height="153" fill="var(--house, #201a43)"/>
      <rect x="10" width="43" height="12" fill="var(--house, #201a43)"/>
      <path d="M0 10h81" stroke="var(--roof, #ac6cb9)" stroke-width="4"/>
      ${repeat(12,j=>`<rect x="${10+j%4*17}" y="${19+Math.floor(j/4)*24}" width="9" height="14" fill="${(i+j)%3?'var(--window, #4c468a)':'#fed797'}"/>`)}
    </g>`)}
    <rect y="203" width="640" height="137" fill="var(--road, #292450)"/>
    <path d="M0 204H640" stroke="#bb8dce" stroke-width="4"/>
    <g class="walk">${[0,1,2].map((i)=>`<g transform="translate(${i*124+152} 185)">
      <path d="M0 3h7v16h-7zm13 0h7v16h-7z" fill="#070e29"/>
      <path d="M0-12h20V8H0z" fill="${['#80eef0','#fe7484','#ffcb5c'][i]}"/>
      <path d="M0-31h20v19H0z" fill="#ffdbc0"/>
      <path d="M-5-27h5v-8h20v6h6v5H6v8H-5zm18 6h4v5h-4z" fill="#131839"/>
    </g>`).join('')}</g>`;
  const sunset = `
    ${gradient('sky','45206e f4849c ffc283 4c3373')}
    <rect width="640" height="340" fill="url(#sky)"/>
    ${circle(322,124,80,'#ffe9b7')}
    <path d="M0 145l71-35 92 44 89-25 98 53 130-75 50 17 110-53v180H0Z" fill="var(--peaks, #994e83)"/>
    <path d="M0 108l150 46 58 26 132 10 92-26 83-45 125-24v169H0Z" fill="var(--bank, #402457)"/>
    <path d="M0 190H640V340H0Z" fill="var(--pond, #de7899)"/>
    <g class="tide">${repeat(22,i=>`<path d="M${210+Math.cos(i*17)*32} ${190+i*4}h${184+Math.cos(i*23)*80}" stroke="#ffdda5" stroke-width="2"/>`)}</g>
    <g fill="var(--gate, #321b47)"><path d="M203 58Q320 78 437 58L424 77Q320 95 216 77ZM224 95H416V105H224Z"/>
    <path d="M264 75L255 216H269L278 75ZM362 75L371 216H385L376 75ZM315 74H325V104H315Z"/></g>
    ${repeat(18,i=>`<ellipse class="blossom" style="--delay:-${i*421}ms" cx="${15+(i*171)%620}" cy="${20+i*13}" rx="7" ry="3" fill="#ffe1df"/>`)}`;
  const world = `
    ${stars}
    <g stroke="var(--grid, #adf4fd)" stroke-width="1.5" fill="none">
      <circle cx="320" cy="139" r="115" fill="url(#glass)"/>
      ${[37,74,99].map(r=>`<ellipse cx="320" cy="139" rx="${r}" ry="115" opacity=".42"/>`).join('')}
      <path d="M205 139H435M215 93H425M215 185H425M242 55H398M242 223H398" opacity=".55"/>
      <g transform="rotate(-18 320 139)">
        <ellipse cx="320" cy="139" rx="202" ry="49" stroke-width="3"/>
        <ellipse class="signal" cx="320" cy="139" rx="202" ry="49" stroke="#fff" stroke-dasharray="14 144" stroke-width="7"/>
      </g>
    </g>`;
  const flow = `
    <path d="M92 154H250C315 154 286 66 350 66H452M250 154C315 154 286 220 350 220H452M250 154H548" stroke="var(--branch, #9ba0ff77)" stroke-width="4" fill="none"/>
    <path class="signal" d="M92 154H250C315 154 286 66 350 66H452M250 154C315 154 286 220 350 220H452M250 154H548" stroke="var(--pulse, #c0ebff)" stroke-width="4" stroke-dasharray="24 134" fill="none"/>
    ${[[95,154],[235,154],[410,66],[410,220],[543,154]].map(([x,y],i)=>`<g transform="translate(${x} ${y})">
      ${panel(-31,-31,62,62,18,'var(--step, #2a2364)')}${panel(-31,-31,62,62,18)}
      ${i===0?'<path d="M-7-13L12 0-7 13Z" fill="white"/>':i===1?circle(0,0,9):`<g transform="scale(.56)">${check}</g>`}
    </g>`).join('')}`;
  const translation = `
    ${[0,1].map(i=>`<g transform="translate(${i*282+75} 57)">
      ${panel(0,0,208,161,22)}
      <text x="25" y="48" font-family="Manrope,sans-serif" font-weight="700" font-size="29" fill="var(--language, white)">${i?'Rust':'C++'}</text>
      ${repeat(4,j=>`<rect class="meter" style="--delay:-${i*1.4+j*.34}s" x="${j===1?48:26}" y="${65+j*19}" width="${[150,75,111,58][j]}" height="8" rx="4" fill="${i?'var(--rust, #ffb181)':'var(--cpp, #9abaff)'}"/>`)}
    </g>`).join('')}
    <path class="tide" d="M302 137H338M325 124l13 13-13 13" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>`;

  const scenes = {
    hikari: ['1d7f90','062338',north],
    netguard: ['165eac','071831',shield],
    contextkey: ['5c4db6','171037',keyGraph],
    krystal: ['f775b6','342362',widgets],
    thermik: ['5a6ab8','191334',terrain],
    aevix: ['276082','0b1c34',terminal],
    aelora: ['e99782','642137',writing],
    zenit: ['3e9b97','082d3b',planner],
    callcraft: ['dc5bb9','33133a',audio],
    quota: ['1c8283','09232e',quota],
    testapp: ['1083ac','111f56',quiz],
    agentopolis: ['f09088','403367',town],
    animeglass: ['ff859d','3d2156',sunset],
    xraybar: ['1685b3','052337',world],
    codeflow: ['6055c5','171438',flow],
    codemorph: ['b1636a','232443',translation],
  };

  window.projectCover = (name, slot) => {
    const [light, dark, content] = scenes[name];
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    // The dialog uses the full width and omits the lower fade reserved for tile captions.
    svg.setAttribute('viewBox', slot === 'dialog' ? '0 0 640 290' : '0 0 640 340');
    svg.dataset.cover = name;
    svg.setAttribute('aria-hidden','true');
    svg.classList.add('illustration');
    const prefix = slot + '-' + name + '-';
    const drawing = `
      <defs>
        <radialGradient id="back" cx=".5" cy=".35" r=".7">${stops('back', light+' '+dark)}</radialGradient>
        ${gradient('glass','ffffff77 e3f6ff21 c2d4ff33 ffffff55','x2=".6" y2="1"')}
        ${gradient('rim','ffffffee ffffff33 ffffff88','x2=".6" y2="1"')}
      </defs>
      <rect width="640" height="340" fill="url(#back)"/>
      ${content}`;
    svg.innerHTML = drawing.replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix);
    const image = svg.querySelector('image');
    if (image) image.setAttribute('href', document.getElementById('key-icon').src);
    return svg;
  };
})();
