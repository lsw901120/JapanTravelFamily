import packedBasemap from './route-map-geometry.js';

const points = {
  shinjuku: [139.70055, 35.69050],
  hotel: [139.70834, 35.69720],
  maruetsu: [139.70857, 35.69594],
  unatoto: [139.69576, 35.69142],
  bshopShinjuku: [139.69931, 35.68926],
  lumine: [139.70115, 35.68969],
  shinjuku3: [139.70424, 35.69113],
  standardShinjuku: [139.70299, 35.69133],
  higashi: [139.70768, 35.69894],
  narita: [140.38740, 35.77287],
  chiba: [140.11382, 35.61344],
  yotsukaido: [140.16517, 35.66378],
  naritaTown: [140.31483, 35.77702],
  shinagawa: [139.73876, 35.62848],
  yotsuya: [139.73065, 35.68605],
  iidabashi: [139.74502, 35.70189],
  ueno: [139.77398, 35.70792],
  uenoGyukatsu: [139.77444, 35.71045],
  uenoAburasoba: [139.77557, 35.71134],
  uenoStation: [139.77708, 35.71374],
  tawaramachi: [139.79075, 35.70983],
  asakusa: [139.79553, 35.71340],
  azuma: [139.79797, 35.71046],
  honjo: [139.80486, 35.70863],
  oshiage: [139.81330, 35.70993],
  solamachi: [139.81073, 35.71020],
  shimbashi: [139.75857, 35.66568],
  shiodome: [139.76010, 35.66290],
  ningyocho: [139.78230, 35.68643],
  ogawa: [139.78220, 35.68748],
  higashiNihombashi: [139.78495, 35.69209],
  asakusabashi: [139.78631, 35.69739],
  kuramae: [139.79242, 35.70552],
  asakusaStation: [139.79656, 35.70896],
  akebonobashi: [139.72286, 35.69242],
  ichigaya: [139.73554, 35.69132],
  kudanshita: [139.75129, 35.69590],
  jimbocho: [139.75826, 35.69502],
  jimbochoButa: [139.75888, 35.69617],
  hanzomon: [139.74162, 35.68583],
  nagatacho: [139.74028, 35.67876],
  oimachi: [139.73473, 35.60603],
  gote: [139.70152, 35.69304],
  motomura: [139.76964, 35.68048],
  akihabara: [139.77308, 35.69862],
  ichinisan: [139.77074, 35.70306],
  shibaura: [139.75790, 35.63990],
  daiba: [139.77199, 35.62581],
  divercity: [139.77554, 35.62504],
  odaiba: [139.77148, 35.62753],
  teleport: [139.77878, 35.62732],
  osaki: [139.72850, 35.61942],
  ebisu: [139.70990, 35.64669],
  hiroo: [139.72212, 35.65228],
  roppongi: [139.73140, 35.66284],
  keyakizaka: [139.72989, 35.65921],
  kokuritsuKyogijo: [139.71394, 35.68010],
  yoyogi: [139.70206, 35.68330],
  tochomae: [139.69281, 35.69061],
  shinjukuNishiguchi: [139.69917, 35.69313],
  shibuya: [139.70241, 35.65897],
  coco: [139.69931, 35.65863],
  parco: [139.69897, 35.66200],
  illumination: [139.69715, 35.66610],
  ikebukuro: [139.71107, 35.72812],
  ikButa: [139.71966, 35.72949],
  meiji: [139.70324, 35.66898],
  danton: [139.70387, 35.66457],
  beams: [139.70737, 35.67178],
  spiral: [139.71243, 35.66532],
  omotesando: [139.71238, 35.66523],
  aoyama1: [139.72424, 35.67273],
  tokyo: [139.76669, 35.68128],
  standardYaechika: [139.76975, 35.67979],
  kyobashi: [139.77019, 35.67695],
  nihonbashi: [139.77389, 35.68213],
  mitsukoshimae: [139.77316, 35.68485],
  muromachiAburasoba: [139.77480, 35.68620],
  kanda: [139.77083, 35.69113],
  suehirocho: [139.77130, 35.70384],
  kappabashi: [139.78817, 35.71419],
  ginzaStation: [139.76311, 35.67285],
  itoya: [139.76689, 35.67397],
  standardGinza: [139.76520, 35.67373],
  mitsukoshiGinza: [139.76632, 35.67160],
  hyotanya: [139.76536, 35.66901],
  yurakucho: [139.76291, 35.67513],
  marunouchi: [139.76270, 35.67973],
};
const airportStops = ['shinjuku', 'shibuya', 'shinagawa', 'tokyo', 'chiba', 'yotsukaido', 'naritaTown', 'narita'];
const shibuyaWalk = ['danton', 'parco', 'illumination', 'coco', 'shibuya'];
const saturdayStops = [
  ['asakusa', '아사쿠사', 'n'],
  ['solamachi', '소라마치', 'ne'],
  ['odaiba', '오다이바', 'ne'],
];
const saturdayLegs = [
  ['rail', 'uenoStation', 'tawaramachi'],
  ['walk', 'tawaramachi', 'asakusa', 'azuma', 'honjo'],
  ['rail', 'honjo', 'oshiage'],
  ['walk', 'oshiage', 'solamachi', 'oshiage'],
  ['rail', 'oshiage', 'honjo', 'azuma', 'ningyocho', 'nihonbashi', 'shimbashi', 'shiodome', 'shibaura', 'daiba'],
  ['walk', 'daiba', 'divercity', 'odaiba', 'teleport'],
];
const saturdayStart = [
  ['walk', 'hotel', 'higashi'],
  ['rail', 'higashi', 'iidabashi', 'ueno'],
];
const saturdayHotel = ['hotel', '히가시신주쿠', 'nw'];
const shinjukuReturn = ['osaki', 'ebisu', 'shibuya', 'shinjuku'];
const odaibaReturn = ['rail', 'teleport', 'oimachi', ...shinjukuReturn];
const returnStop = ['shinjuku', '신주쿠 복귀', 'sw'];
const sundayStart = ['shinjuku', '신주쿠', 'nw'];
const sundayFinish = [
  ['parco', '시부야', 'sw'],
  ['coco', '코코카라', 'sw'],
  ['keyakizaka', '롯폰기·케야키자카', 'se'],
  ['hotel', '히가시신주쿠 숙소 복귀', 'nw'],
];
const sundayLegStart = ['walk', 'shinjuku', 'shinjuku3'];
const sundayEveningLegs = [
  ['rail', 'shibuya', 'ebisu', 'hiroo', 'roppongi'],
  ['walk', 'roppongi', 'keyakizaka', 'roppongi'],
  ['rail', 'roppongi', 'aoyama1', 'kokuritsuKyogijo', 'yoyogi', 'shinjuku', 'tochomae'],
  ['rail', 'tochomae', 'shinjukuNishiguchi', 'higashi'],
  ['walk', 'higashi', 'hotel'],
];
const mondayStops = [
  ['shinjuku', '신주쿠', 'w'], ['standardYaechika', '스탠다드 프로덕츠 · 야에치카', 'e'],
];
const mondayFinish = [
  ['kappabashi', '갓파바시', 'ne'], ['standardGinza', '스탠다드 프로덕츠 · 긴자', 'se'],
  ['marunouchi', '마루노우치', 'nw'], returnStop,
];
const mondayStart = [
  ['rail', 'shinjuku', 'yotsuya', 'iidabashi', 'kanda', 'tokyo'],
  ['walk', 'tokyo', 'standardYaechika'],
];
const ginzaLine = ['kyobashi', 'nihonbashi', 'mitsukoshimae', 'kanda', 'suehirocho', 'tawaramachi'];
const kappabashiFromTawaramachi = ['walk', 'tawaramachi', 'kappabashi'];
const mondayEnd = [
  ['walk', 'kappabashi', 'tawaramachi'],
  ['rail', ...[...ginzaLine].reverse(), 'ginzaStation'],
  ['walk', 'ginzaStation', 'itoya', 'standardGinza', 'mitsukoshiGinza', 'hyotanya', 'yurakucho', 'marunouchi', 'tokyo'],
  ['rail', 'tokyo', 'kanda', 'iidabashi', 'yotsuya', 'shinjuku'],
];

const days = {
  1: {
    base: 'local',
    stops: [
      ['shinjuku', 'JR 신주쿠역', 'sw'], ['hotel', '숙소', 'ne'], ['unatoto', '우나토토', 'nw'],
      ['bshopShinjuku', 'Bshop·루미네', 'se'], ['standardShinjuku', '스탠다드 프로덕츠 · 신주쿠', 'se'],
      ['maruetsu', '마루에츠', 'e'], ['hotel', '숙소 복귀', 'ne'],
    ],
    legs: [['walk', 'shinjuku', 'hotel', 'unatoto', 'bshopShinjuku', 'lumine', 'standardShinjuku', 'maruetsu', 'hotel']],
    airport: {time: '14:23 → 15:41', inbound: true},
  },
  2: {
    base: 'city',
    lunches: [
      {
        label: '규카츠 모토무라 우에노 분점',
        stops: [saturdayHotel, ['uenoGyukatsu', '우에노·규카츠', 'sw']],
        legs: [...saturdayStart, ['walk', 'ueno', 'uenoGyukatsu', 'uenoStation']],
      },
      {
        label: '아부라소바 · 도쿄 아부라구미 우에노점',
        mealStop: 'uenoAburasoba',
        stops: [saturdayHotel, ['uenoAburasoba', '우에노·아부라소바', 'sw']],
        legs: [...saturdayStart, ['meal-walk', 'ueno', 'uenoAburasoba', 'uenoStation']],
      },
    ],
    meal: '저녁 후보',
    variants: [
      {
        label: '선택 안 함',
        stops: [...saturdayStops, returnStop],
        legs: [...saturdayLegs, odaibaReturn],
      },
      {
        label: '보테쥬 아트레 오이마치점',
        mealStop: 'oimachi',
        stops: [...saturdayStops, ['oimachi', '보테쥬 · 오이마치', 's'], returnStop],
        legs: [...saturdayLegs, ['meal-rail', 'teleport', 'oimachi'], ['rail', 'oimachi', ...shinjukuReturn]],
      },
      {
        label: '고테가에시 신주쿠 동쪽 출구점',
        mealStop: 'gote',
        stops: [
          ...saturdayStops, ['shinjuku', '신주쿠역', 'sw'],
          ['gote', '고테가에시', 'w'], ['hotel', '숙소 복귀', 'nw'],
        ],
        legs: [...saturdayLegs, odaibaReturn, ['meal-walk', 'shinjuku', 'gote', 'hotel']],
      },
    ],
  },
  3: {
    base: 'city',
    meal: '점심 후보',
    variants: [
      {
        label: '선택 안 함',
        stops: [sundayStart, ['spiral', '아오야마', 'e'], ['danton', '하라주쿠', 'nw'], ...sundayFinish],
        legs: [
          sundayLegStart, ['rail', 'shinjuku3', 'omotesando'],
          ['walk', 'omotesando', 'spiral', ...shibuyaWalk], ...sundayEveningLegs,
        ],
      },
      {
        label: '부타다이가쿠 진보초점',
        mealStop: 'jimbochoButa',
        stops: [
          sundayStart, ['jimbochoButa', '부타다이가쿠 · 진보초', 'e'],
          ['spiral', '아오야마', 'e'], ['danton', '하라주쿠', 'nw'], ...sundayFinish,
        ],
        legs: [
          sundayLegStart, ['meal-rail', 'shinjuku3', 'akebonobashi', 'ichigaya', 'kudanshita', 'jimbocho'],
          ['meal-walk', 'jimbocho', 'jimbochoButa', 'jimbocho'],
          ['meal-rail', 'jimbocho', 'kudanshita', 'hanzomon', 'nagatacho', 'aoyama1', 'omotesando'],
          ['walk', 'omotesando', 'spiral', ...shibuyaWalk], ...sundayEveningLegs,
        ],
      },
      {
        label: '오비히로 부타동 이치방 이케부쿠로점',
        mealStop: 'ikButa',
        stops: [
          sundayStart, ['ikButa', '부타동 이치방 · 이케부쿠로', 'ne'],
          ['beams', '하라주쿠 빔스', 'w'], ['spiral', '아오야마', 'e'], ...sundayFinish,
        ],
        legs: [
          sundayLegStart, ['meal-rail', 'shinjuku3', 'ikebukuro'],
          ['meal-walk', 'ikebukuro', 'ikButa', 'ikebukuro'],
          ['meal-rail', 'ikebukuro', 'shinjuku3', 'meiji'],
          ['meal-walk', 'meiji', 'beams', 'spiral'],
          ['walk', 'spiral', ...shibuyaWalk], ...sundayEveningLegs,
        ],
      },
    ],
  },
  4: {
    base: 'city',
    meal: '점심 후보',
    variants: [
      {
        label: '오가와(おが和) 닌교초점',
        mealStop: 'ogawa',
        stops: [...mondayStops, ['ogawa', '오가와 · 닌교초', 'e'], ...mondayFinish],
        legs: [
          ...mondayStart, ['meal-walk', 'standardYaechika', 'nihonbashi'],
          ['meal-rail', 'nihonbashi', 'ningyocho'],
          ['meal-walk', 'ningyocho', 'ogawa', 'ningyocho'],
          ['meal-rail', 'ningyocho', 'higashiNihombashi', 'asakusabashi', 'kuramae', 'asakusaStation'],
          ['meal-walk', 'asakusaStation', 'kappabashi'], ...mondayEnd,
        ],
      },
      {
        label: '규카츠 모토무라 TOFROM 야에스점',
        mealStop: 'motomura',
        stops: [...mondayStops, ['motomura', '규카츠 모토무라 · 야에스', 'se'], ...mondayFinish],
        legs: [
          ...mondayStart, ['meal-walk', 'standardYaechika', 'motomura', 'kyobashi'],
          ['meal-rail', ...ginzaLine.slice(0, -1)], ['rail', 'suehirocho', 'tawaramachi'],
          kappabashiFromTawaramachi, ...mondayEnd,
        ],
      },
      {
        label: '규카츠 이치니산 아키하바라점',
        mealStop: 'ichinisan',
        stops: [...mondayStops, ['ichinisan', '규카츠 이치니산 · 아키하바라', 'w'], ...mondayFinish],
        legs: [
          ...mondayStart, ['walk', 'standardYaechika', 'tokyo'], ['meal-rail', 'tokyo', 'kanda', 'akihabara'],
          ['meal-walk', 'akihabara', 'ichinisan', 'suehirocho'],
          ['rail', 'suehirocho', 'tawaramachi'], kappabashiFromTawaramachi, ...mondayEnd,
        ],
      },
      {
        label: '아부라소바 · 도쿄 아부라구미 니혼바시 무로마치점',
        mealStop: 'muromachiAburasoba',
        stops: [...mondayStops, ['muromachiAburasoba', '니혼바시·아부라소바', 'e'], ...mondayFinish],
        legs: [
          ...mondayStart, ['meal-walk', 'standardYaechika', 'muromachiAburasoba', 'mitsukoshimae'],
          ['meal-rail', 'mitsukoshimae', 'kanda', 'suehirocho'], ['rail', 'suehirocho', 'tawaramachi'],
          kappabashiFromTawaramachi, ...mondayEnd,
        ],
      },
    ],
  },
  5: {
    base: 'local',
    stops: [['maruetsu', '마루에츠', 'e'], ['hotel', '숙소', 'ne'], ['shinjuku', 'JR 신주쿠역', 'sw']],
    legs: [['walk', 'maruetsu', 'hotel', 'shinjuku']],
    airport: {time: '10:09 → 11:23', inbound: false},
  },
};

const { select, geoMercator, geoPath, line } = window.d3 || {};

function unpackLine(values) {
  const result = [];
  let x = 0;
  let y = 0;
  for (let i = 0; i < values.length; i += 2) {
    x += values[i];
    y += values[i + 1];
    result.push([139 + x / 100000, 35 + y / 100000]);
  }
  return result;
}

const basemap = Object.fromEntries(Object.entries(packedBasemap).map(([frame, groups]) => [
  frame, Object.fromEntries(Object.entries(groups).map(([layer, parts]) => {
    const polygons = layer === 'water' || layer === 'park';
    return [layer, polygons
      ? {type: 'MultiPolygon', coordinates: parts.map(polygon => polygon.map(unpackLine))}
      : {type: 'MultiLineString', coordinates: parts.map(unpackLine)}];
  }))
]));

function addSequence(itinerary, { stops, mealStop, lunchStop }) {
  itinerary.replaceChildren(...stops.map(([key, label], index) => {
    const item = document.createElement('li');
    item.classList.toggle('is-meal', key === mealStop || key === lunchStop);
    const number = document.createElement('span');
    number.className = 'route-map-step';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = index + 1;
    if (index > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'route-map-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      item.append(arrow);
    }
    item.append(number, document.createTextNode(label));
    return item;
  }));
}

function addDirection(layer, pairs, highlighted) {
  const candidates = pairs.slice(1).map((end, index) => {
    const start = pairs[index];
    return {start, end, distance: Math.hypot(end[0] - start[0], end[1] - start[1])};
  });
  const best = candidates.sort((a, b) => b.distance - a.distance)[0];
  if (!best || best.distance < 52) return;
  const { start, end } = best;
  const x = start[0] + (end[0] - start[0]) * 0.52;
  const y = start[1] + (end[1] - start[1]) * 0.52;
  const angle = Math.atan2(end[1] - start[1], end[0] - start[0]) * 180 / Math.PI;
  layer.append('path').attr('class', highlighted ? 'direction is-meal' : 'direction').attr('d', 'M-5,-5 L6,0 L-5,5 Z')
    .attr('transform', 'translate(' + x + ',' + y + ') rotate(' + angle + ')');
}

const orientations = {
  n: [0, -17, 'middle'], ne: [11, -12, 'start'], e: [16, 4, 'start'],
  se: [10, 21, 'start'], s: [0, 24, 'middle'], sw: [-11, 20, 'end'],
  w: [-16, 4, 'end'], nw: [-11, -12, 'end']
};

function positionMealMarker(marker, otherMarkers, width, height) {
  const overlaps = ([x, y]) => otherMarkers.some(({ xy: [ox, oy], numbers }) =>
    Math.abs(x - ox) < (numbers.length > 1 ? 27 : 23) && Math.abs(y - oy) < 23
  );
  if (!overlaps(marker.xy)) return;
  const [x, y] = marker.xy;
  const preferred = [marker.direction, 'e', 'w', 'se', 'ne', 'sw', 'nw', 's', 'n'];
  for (const direction of new Set(preferred)) {
    const [dx, dy] = orientations[direction];
    const scale = 32 / Math.hypot(dx, dy);
    const candidate = [x + dx * scale, y + dy * scale];
    if (candidate[0] < 13 || candidate[0] > width - 13 || candidate[1] < 13 ||
        candidate[1] > height - 13 || overlaps(candidate)) continue;
    marker.anchor = marker.xy;
    marker.xy = candidate;
    return;
  }
}

function placeLabel(label, x, y, preferred, width, height, blocked, fontSize) {
  const chars = [...label.text()];
  const labelWidth = chars.reduce((sum, char) => sum + (/[^\u0000-\u00ff]/.test(char) ? 1 : 0.61), 0) * fontSize;
  const order = [preferred, 'ne', 'sw', 'nw', 'se', 'n', 's', 'e', 'w'];
  for (const direction of new Set(order)) {
    const [dx, dy, anchor] = orientations[direction];
    const tx = x + dx;
    const ty = y + dy;
    const left = tx - (anchor === 'middle' ? labelWidth / 2 : anchor === 'end' ? labelWidth : 0);
    const candidate = [left - 3, ty - fontSize - 1, left + labelWidth + 3, ty + 4];
    if (candidate[0] < 4 || candidate[1] < 4 || candidate[2] > width - 4 || candidate[3] > height - 4) continue;
    if (blocked.some(box =>
      box[0] < candidate[2] && box[2] > candidate[0] &&
      box[1] < candidate[3] && box[3] > candidate[1]
    )) continue;
    blocked.push(candidate);
    label.attr('x', tx).attr('y', ty).attr('text-anchor', anchor);
    return;
  }
  label.remove();
}

function drawMap(element, frame, data, { showAirport = false, frameLegs = data.legs } = {}) {
  const { width, height } = element.getBoundingClientRect();
  if (width < 1 || height < 1) return;
  const svg = select(element).attr('viewBox', [0, 0, width, height]);
  svg.selectAll('*').remove();
  const names = data.stops.map(([, label]) => label);
  svg.attr('aria-label', names.join(' → ') + ' 이동 개략도');
  svg.append('title').text(names.join(' → '));
  const coordinates = frameLegs.flatMap(([, ...keys]) => keys.map(key => points[key]));
  const padX = showAirport ? (width < 430 ? 54 : 80) : (width < 430 ? 35 : 78);
  const padY = showAirport ? 31 : 39;
  const longitude = coordinates.map(point => point[0]);
  const latitude = coordinates.map(point => point[1]);
  const lonMargin = frame === 'local' ? 0.0019 : 0.007;
  const latMargin = frame === 'local' ? 0.0016 : 0.005;
  const fit = {type: 'MultiPoint', coordinates: [
    [Math.min(...longitude) - lonMargin, Math.min(...latitude) - latMargin],
    [Math.max(...longitude) + lonMargin, Math.max(...latitude) + latMargin]
  ]};
  const projection = geoMercator().fitExtent([[padX, padY], [width - padX, height - padY]], fit)
    .clipExtent([[0, 0], [width, height]]);
  const mapPath = geoPath(projection);
  const base = svg.append('g').attr('aria-hidden', 'true');
  for (const name of ['park', 'water', 'river', 'road']) {
    base.append('path').attr('class', name).attr('d', mapPath(basemap[frame][name]));
  }

  const legs = svg.append('g').attr('aria-hidden', 'true');
  const path = line();
  const projectedLegs = data.legs.map(([kind, ...keys]) => ({
    mode: kind.replace('meal-', ''),
    highlighted: kind.startsWith('meal-'),
    pairs: keys.map(key => projection(points[key])),
  })).sort((a, b) => Number(a.highlighted) - Number(b.highlighted));
  for (const { mode, pairs } of projectedLegs) {
    legs.append('path').attr('class', 'line ' + mode + '-base').attr('d', path(pairs));
  }
  for (const { mode, pairs, highlighted } of projectedLegs) {
    const classes = ['line', mode, highlighted ? 'is-meal' : ''].join(' ').trim();
    legs.append('path').attr('class', classes).attr('d', path(pairs));
  }
  if (showAirport || frame === 'city') {
    for (const { mode, pairs, highlighted } of projectedLegs) {
      if (mode === 'rail') addDirection(legs, pairs, highlighted);
    }
  }

  const marks = svg.append('g').attr('aria-hidden', 'true');
  const markers = new Map();
  data.stops.forEach(([key, label, direction], index) => {
    if (markers.has(key)) {
      markers.get(key).numbers.push(index + 1);
    } else {
      markers.set(key, { label, direction, selected: key === data.mealStop || key === data.lunchStop, numbers: [index + 1], xy: projection(points[key]) });
    }
  });
  const markerList = [...markers.values()].sort((a, b) => Number(a.selected) - Number(b.selected));
  for (const marker of markerList.filter(marker => marker.selected)) {
    positionMealMarker(marker, markerList.filter(other => other !== marker), width, height);
  }
  const blocked = markerList.map(({xy: [x,y], numbers}) => [x - (numbers.length > 1 ? 18 : 12), y - 12, x + (numbers.length > 1 ? 18 : 12), y + 12]);
  for (const marker of markerList.filter(marker => marker.anchor)) {
    marks.append('line').attr('class', 'meal-leader')
      .attr('x1', marker.anchor[0]).attr('y1', marker.anchor[1])
      .attr('x2', marker.xy[0]).attr('y2', marker.xy[1]);
  }
  for (const mark of markerList) {
    const [x, y] = mark.xy;
    if (showAirport) {
      marks.append('circle').attr('class', 'stop').attr('cx', x).attr('cy', y).attr('r', 5.5);
    } else {
      const pillWidth = mark.numbers.length > 1 ? 32 : 22;
      marks.append('rect').attr('class', mark.selected ? 'stop is-meal' : 'stop').attr('x', x - pillWidth / 2).attr('y', y - 11)
        .attr('width', pillWidth).attr('height', 22).attr('rx', 11);
      marks.append('text').attr('class', 'stop-index').attr('x', x).attr('y', y)
        .attr('text-anchor', 'middle').attr('dominant-baseline', 'central').text(mark.numbers.join('·'));
    }
  }
  if (showAirport || width >= 440) {
    const labelOrder = [...markerList].sort((a, b) => Number(b.selected) - Number(a.selected));
    for (const {label, direction, selected, xy: [x, y]} of labelOrder) {
      placeLabel(marks.append('text').attr('class', selected ? 'stop-label is-meal' : 'stop-label').text(label),
        x, y, direction, width, height, blocked, 13);
    }
  }
  if (!showAirport) {
    marks.append('text').attr('class', 'north').attr('x', width - 13).attr('y', 20)
      .attr('text-anchor', 'end').text('↑ 북');
  }
}

function drawAirport(svg, inbound) {
  const shinjuku = ['shinjuku', '신주쿠역', 's'];
  const narita = ['narita', '나리타 T2·3역', 'n'];
  drawMap(svg, 'region', {
    stops: inbound ? [narita, shinjuku] : [shinjuku, narita],
    legs: [['rail', ...(inbound ? [...airportStops].reverse() : airportStops)]],
  }, { showAirport: true });
}

function mountMap(disclosure) {
  const day = days[disclosure.dataset.routeDay];
  const map = disclosure.querySelector('.route-map-main');
  const airport = disclosure.querySelector('.route-map-airport');
  const options = disclosure.querySelector('.route-map-options:not(.route-map-lunch)');
  const lunchOptions = disclosure.querySelector('.route-map-lunch');
  const itinerary = disclosure.querySelector('.route-map-stops');
  const legend = disclosure.querySelector('.route-map-legend');
  const meal = options.querySelector('select');
  const lunch = lunchOptions?.querySelector('select');
  const airportMap = airport.querySelector('svg');

  if (!select) {
    const fallback = document.createElement('p');
    fallback.textContent = '동선 지도를 불러올 수 없어요. 아래 시간표에서 이동 경로를 확인할 수 있어요.';
    disclosure.querySelector('.route-map-body').replaceChildren(fallback);
    return;
  }

  const frameLegs = day.variants
    ? [...(day.lunches || []), ...day.variants].flatMap(variant => variant.legs)
    : day.legs;
  if (day.lunches) {
    lunchOptions.hidden = false;
    day.lunches.forEach(({label}, index) => lunch.add(new Option(label, index)));
  }
  let mealLegend;
  if (day.variants) {
    options.hidden = false;
    options.querySelector('label').textContent = day.meal;
    day.variants.forEach(({label}, index) => meal.add(new Option(label, index)));
    mealLegend = document.createElement('span');
    const swatch = document.createElement('i');
    swatch.className = 'route-map-key is-meal';
    swatch.setAttribute('aria-hidden', 'true');
    mealLegend.append(swatch, '선택한 식당 경유');
    legend.insertBefore(mealLegend, legend.lastElementChild);
  }

  if (day.airport) {
    airport.hidden = false;
    airport.querySelector('.route-map-airport-time').textContent = day.airport.time;
  }

  function currentRoute() {
    const route = day.variants?.[meal.value] || day;
    const lunchRoute = day.lunches?.[lunch.value];
    if (!lunchRoute) return route;
    return {
      stops: [...lunchRoute.stops, ...route.stops],
      legs: [...lunchRoute.legs, ...route.legs],
      lunchStop: lunchRoute.mealStop,
      mealStop: route.mealStop,
    };
  }

  function renderMap() {
    if (!disclosure.open) return;
    drawMap(map, day.base, currentRoute(), { frameLegs });
    if (day.airport) drawAirport(airportMap, day.airport.inbound);
  }

  function updateRoute() {
    const route = currentRoute();
    addSequence(itinerary, route);
    if (mealLegend) mealLegend.hidden = !route.mealStop && !route.lunchStop;
    renderMap();
  }

  disclosure.addEventListener('toggle', renderMap);
  meal.addEventListener('change', updateRoute);
  lunch?.addEventListener('change', updateRoute);
  let frame = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    if (disclosure.open) frame = requestAnimationFrame(renderMap);
  }).observe(map);
  updateRoute();
}

document.querySelectorAll('.route-map[data-route-day]').forEach(mountMap);
