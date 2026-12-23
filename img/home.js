// Ember's bubble rotates by itself. A tap shows the next line and stops the timer.
const says = document.querySelector(".says");
const lines = [
  says.textContent.trim(),
  "Out of milk? Tell me and it’s on the list.",
  "I’ll plan dinners for the whole week.",
  "Who feeds the cat? I’ll make it a chore.",
];
let line = 0;
const next = () => {
  line = (line + 1) % lines.length;
  const span = document.createElement("span");
  span.className = "next";
  span.textContent = lines[line];
  says.replaceChildren(span);
};
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const timer = still
  ? undefined
  : setInterval(() => {
      if (!(document.hidden || says.matches(":hover, :focus-visible"))) next();
    }, 4500);
says.addEventListener("click", () => {
  clearInterval(timer);
  next();
});

// One device stays in view. Each moment owns the scene that it shows.
const page = document.querySelector("main");
const hours = document.querySelector(".hours");
const moon = document.querySelector(".moon");
const moments = [...document.querySelectorAll(".moment")];
const words = moments.map((moment) => moment.querySelector(".words"));
const narrow = window.matchMedia(
  "(max-width: 60rem), (max-width: 68rem) and (max-aspect-ratio: 4/5)",
);
let stage = document.createElement("li");
const screens = document.createElement("div");
stage.className = "stage";
screens.className = "phone screens";
const props = [];
// Loaded and decoded ahead, or a screen is blank for a moment when it first shows.
function ready(img) {
  img.loading = "eager";
  return steady(img);
}
// Drawn together with the rest, never a moment later: Safari would blink.
function steady(img) {
  img.decoding = "sync";
  return img;
}
const scenes = moments.map((moment, i) => {
  const screen = ready(moment.querySelector(".phone img").cloneNode());
  screens.append(screen);
  const extra = [...moment.querySelectorAll(".pose")].map((img) =>
    steady(img.cloneNode()),
  );
  // The small Ember next to the answer.
  steady(moment.querySelector(".reply img"));
  props.push(...extra);
  return [screen, ...extra, words[i]];
});
const second = document.querySelector(".second").cloneNode(true);
ready(second.querySelector("img"));
for (const device of [screens, second]) {
  const frame = ready(new Image());
  frame.src = scenes[0][0].src.replace("assistant", "device");
  frame.alt = "";
  frame.className = "frame";
  device.append(frame);
}
stage.append(
  second,
  screens,
  ...props,
);
hours.prepend(
  stage,
  ...moments.map((_, i) => {
    const stop = document.createElement("li");
    stop.className = "stop";
    stop.setAttribute("aria-hidden", "true");
    stop.style.gridRow = i + 1;
    return stop;
  }),
);
const stops = [...hours.querySelectorAll(".stop")];

// One sun for the whole day.
let orb = document.querySelector(".sun").cloneNode();
orb.className = "orb";
orb.loading = "eager";

// The brush line under "sync" turns to wool, runs down the page and holds the moon.
const NS = "http://www.w3.org/2000/svg";
const brush = document.querySelector("h1 svg");
const yarn = document.querySelector(".yarn");
const [rest, rail, tail] = [0, 1, 2].map(() => {
  const svg = document.createElementNS(NS, "svg");
  svg.classList.add("thread");
  svg.setAttribute("aria-hidden", "true");
  return svg;
});
yarn.hidden = false;
rail.classList.add("rail");
yarn.before(orb, rest, rail, tail);
document.documentElement.classList.add("threaded");

const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (t) => t * t * (3 - 2 * t);
const mod = (a, n) => ((a % n) + n) % n;
const mix = (a, b, t) => a + (b - a) * t;
const box = (element) => {
  const r = element.getBoundingClientRect();
  const p = page.getBoundingClientRect();
  return {
    left: r.left - p.left,
    right: r.right - p.left,
    top: r.top - p.top,
    bottom: r.bottom - p.top,
    x: (r.left + r.right) / 2 - p.left,
    y: (r.top + r.bottom) / 2 - p.top,
    width: r.width,
    height: r.height,
  };
};

const map = {};
function wool(svg, d, width) {
  const add = (path, stroke, size, move) => {
    const el = document.createElementNS(NS, "path");
    el.setAttribute("d", path);
    el.setAttribute("stroke", stroke);
    el.setAttribute("stroke-width", size);
    if (move) el.setAttribute("transform", move);
    svg.append(el);
    return el;
  };
  svg.replaceChildren();
  svg.setAttribute("width", map.width);
  svg.setAttribute("height", map.height);
  add(d, "#3f241026", width, "translate(3 5)");
  const base = add(d, "#d67a2a", width);
  const total = base.getTotalLength();
  const points = [];
  let grooves = "";
  let shine = "";
  for (let s = 0; s < total; s += 7) {
    const a = base.getPointAtLength(s);
    const b = base.getPointAtLength(s + 1);
    const tx = b.x - a.x;
    const ty = b.y - a.y;
    points.push([a.x, a.y]);
    const ply = (k) => {
      const q = width / 2 - 0.6;
      const cx = a.x + tx * k;
      const cy = a.y + ty * k;
      const at = (sign) =>
        (cx + sign * (tx * 4 + ty * q)).toFixed(1) +
        " " +
        (cy + sign * (ty * 4 - tx * q)).toFixed(1);
      return "M" + at(-1) + "L" + at(1);
    };
    grooves += ply(0);
    shine += ply(3.4);
  }
  add(shine, "#f2a550", 2.6);
  add(grooves, "#a8561c", 1.3);
  return points;
}

// Shares of the screen: the scroll that turns the brush line to wool, and the
// lowest place of the ball on the edge. LAP hides the joins, in pixels.
const LINE = 0.17;
const FOOT = 0.86;
const LAP = 70;

function weave() {
  const view = window.innerHeight;
  const size = box(page);
  const line = box(brush);
  const hero = box(document.querySelector(".hero"));
  const lead = box(document.querySelector(".lead"));
  const end = box(moon);
  const track = box(hours);
  Object.assign(map, {
    narrow: narrow.matches,
    view,
    width: size.width,
    height: size.height,
    start: page.getBoundingClientRect().top + window.scrollY,
    // On narrow screens the moments lie on top of each other and share the track.
    centers: moments.map((moment, i) =>
      narrow.matches
        ? box(stops[i]).top + view / 2
        : box(moment).y,
    ),
    hours: track,
    stops: stops.map((stop) => box(stop).top),
    lead: lead.top,
    night: box(document.querySelector(".night")).top,
    nightEnd: box(document.querySelector(".night")).bottom,
    stage: box(stage).x,
    moon: end,
    line,
  });

  const thick = narrow.matches ? 7 : 10;
  const from = [line.right - 3, line.top + line.height * 0.36];
  // The underline and the way down are one piece of wool.
  let [x, y] = from;
  let d =
    "M" + [line.left + 4, line.bottom - line.height * 0.26] +
    " Q" + [line.x, line.top - line.height * 0.12, ...from];
  const spinOut = () => {
    const points = wool(rest, d, thick);
    const lead = points.findIndex((point) => point[0] >= from[0]);
    map.first = points.slice(0, lead);
    map.rest = points.slice(lead);
    map.join = from[0];
  };
  const to = (nx, ny) => {
    const bend = (ny - y) * 0.55;
    d += " C" + [x, y + bend, nx, ny - bend, nx, ny];
    x = nx;
    y = ny;
  };
  // Leave the line in the direction it already has, then turn down.
  const slope = (line.height * 0.48) / (line.width / 2 - 3);
  const drop = (nx, ny) => {
    const run = (nx - x) * 0.6;
    d += " C" + [x + run, y + run * slope, nx, y + run * slope + 6, nx, ny];
    x = nx;
    y = ny;
  };
  if (narrow.matches) {
    // The ball is a scrollbar here: down the edge with the day, then to the moon.
    const right = map.width - 8;
    drop(right, y + 80);
    map.bend = y;
    d += " V" + (y + LAP * 2);
    spinOut();
    map.twist = map.rest.at(-1)[1];
    map.turn = map.rest.findIndex((point) => point[1] >= map.bend);
    map.from = view * LINE + (map.bend - map.rest[0][1]) / 2.4;
    map.till = map.stops.at(-1);
    wool(rail, "M" + [right, -20] + " V" + view * 1.3, thick);
    map.leave = map.till + view * FOOT;
    const top = map.leave - LAP * 2;
    d = "M" + [right, top - mod(top - map.twist, 7)] + " V" + map.leave;
    y = map.leave;
    to(end.x, end.top + 14);
    map.tail = wool(tail, d, thick);
    map.off = map.tail.findIndex((point) => point[1] >= map.leave);
    roll();
    return;
  } else {
    const text = box(document.querySelector(".intro > p"));
    const room = box(document.querySelector(".room"));
    drop((text.right + room.left + room.width * 0.063) / 2, y + 95);
    to(x, hero.bottom - 20);
    // Pass to the right of the headline, not over it.
    const range = document.createRange();
    range.selectNodeContents(document.querySelector(".lead h2"));
    const title = box(range);
    to(title.right + 70, title.top);
    to(title.right + 70, title.bottom);
    const column = box(moments[0]);
    const gap = column.right + map.width * 0.035;
    const edge = Math.max(column.left / 2, 26);
    words.forEach((block, i) => {
      const { top, bottom } = box(block);
      const side = i === 1 || i === 4 ? gap : edge;
      // Two moments in a row on one side: swing out between them.
      if (i === 3) to(edge + map.width * 0.2, (y + top) / 2);
      to(side, top - 10);
      to(side, bottom + 10);
    });
  }
  to(end.x, end.top + 14);
  rail.replaceChildren();
  tail.replaceChildren();
  yarn.style.position = "";
  spinOut();
  tip = clamp(tip, 0, map.first.length + map.rest.length - 1);
  roll();
}

// Where the ball should be, in steps along the wool, for a scroll position.
function aim(scroll) {
  const part = scroll / (map.view * LINE);
  if (part < 1) return map.first.length * clamp(part);
  const y = Math.min(
    scroll - map.start + map.view * 0.64,
    map.rest[0][1] + (scroll - map.view * LINE) * 2.4,
  );
  const step = map.rest.findIndex((point) => point[1] >= y);
  return map.first.length + (step < 0 ? map.rest.length - 1 : step);
}

let tip = 0;
let goal = 0;
let frame = 0;
// Shows the wool behind the ball: the underline from left to right, then the
// rest from top to bottom.
function reveal(x, y, onLine) {
  const rolled = onLine ? (tip === 0 ? map.line.left - 20 : x) : map.line.right + 20;
  const foot = map.line.bottom + 30;
  const corners = onLine
    ? [[0, 0], [rolled, 0], [rolled, foot], [0, foot]]
    : [[0, 0], [map.width, 0], [map.width, y], [map.join, y], [map.join, Math.max(y, foot)], [0, Math.max(y, foot)]];
  rest.style.clipPath =
    "polygon(" + corners.map(([a, b]) => a + "px " + b + "px").join() + ")";
  brush.style.clipPath =
    "inset(-50% -5% -50% " + ((rolled - map.line.left) / map.line.width) * 100 + "%)";
}
function place() {
  const lead = map.first.length;
  const all = lead + map.rest.length - 1;
  const step = Math.floor(tip);
  const list = step < lead ? map.first : map.rest;
  const at = step < lead ? step : step - lead;
  const a = list[at];
  const b = list[Math.min(at + 1, list.length - 1)];
  const x = mix(a[0], b[0], tip - step);
  const y = mix(a[1], b[1], tip - step);
  reveal(x, y, step < lead);
  const size = clamp(tip / 5) * (0.42 + 0.58 * (1 - tip / all)) * clamp((all - tip) / 12);
  yarn.style.transform =
    "translate(" + x + "px," + y + "px) rotate(" + tip * 8 + "deg) scale(" + size + ")";
}
// Narrow screens. The ball is on the start of the wool, on the edge, or on the
// way to the moon. On the edge it is fixed to the screen, so it never jumps
// with the page: only its height changes.
let part = "start";
let low = 0;
let spin = 0;
const near = (value, target, rate) =>
  Math.abs(target - value) < 0.05 ? target : value + (target - value) * rate;
// Glides to a target with a soft start and a soft stop. "time" is in seconds.
function glide(state, target, time, dt) {
  const pull = 2 / time;
  const k = pull * dt;
  const fade = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
  const gap = state.at - target;
  const push = (state.speed + pull * gap) * dt;
  state.speed = (state.speed - pull * push) * fade;
  state.at = target + (gap + push) * fade;
  if (Math.abs(state.at - target) < 0.1 && Math.abs(state.speed) < 3) {
    state.at = target;
    state.speed = 0;
  }
  return state.at;
}
const ball = { at: 0, speed: 0 };
const sun = { at: 0, speed: 0 };
let clock = 0;

function ride(now) {
  const dt = clamp((now - clock) / 1000, 0.001, 0.034);
  clock = now;
  const top = where();
  const { view, first: line, rest: lead, tail: end, turn, off, from, till } = map;
  const joint = line.length + turn;
  // The day starts high on the edge and ends low.
  const high = map.bend - from;
  const dawn = mix(high, high + view * 0.04, clamp((top - from) / (map.stops[0] - from)));
  const day = clamp((top - map.stops[0]) / (till - map.stops[0]));
  const height = mix(dawn, view * FOOT, day);
  const moonrise = clamp((top - till) / (map.moon.top - view * 0.5 - till));
  const last = end.length - 1;

  if (part === "start" && top > from && joint - tip < 1) {
    part = "edge";
    low = map.bend - top;
  } else if (part === "edge" && top <= from) {
    part = "start";
    tip = joint;
  } else if (
    part === "edge" &&
    top > till + 1 &&
    // After a fast swipe the ball does not wait on the edge, or it passes the moon.
    (height - low < 4 || top > till + view * 0.1)
  ) {
    part = "moon";
    tip = off;
  } else if (part === "moon" && top <= till + 1 && tip - off < 1) {
    part = "edge";
    low = view * FOOT;
  }

  const pace = pinned(top) ? 0.55 : 0.13;
  const before = part === "edge" ? low : tip;
  let done;
  let x = lead[turn][0];
  let y;
  let size;
  if (part === "edge") {
    // Between scenes the words change at once, and the ball and the sun take their time.
    if (ball.at !== low) Object.assign(ball, { at: low, speed: 0 });
    low = glide(ball, height, pace, dt);
    done = low === height;
    y = low;
    size = mix(0.95, 0.62, day);
    spin += (low - before) * 3.4;
  } else {
    const goal =
      part === "moon"
        ? mix(off, last, moonrise)
        : top > from
          ? joint
          : Math.min(aim(window.scrollY), joint);
    tip = near(tip, goal, 0.2);
    done = tip === goal;
    const step = Math.floor(tip);
    const points = part === "moon" ? end : step < line.length ? line : lead;
    const at = points === lead ? step - line.length : step;
    const a = points[Math.min(at, points.length - 1)];
    const b = points[Math.min(at + 1, points.length - 1)];
    x = mix(a[0], b[0], tip - step);
    y = mix(a[1], b[1], tip - step);
    size =
      part === "moon"
        ? 0.62 * clamp((last - tip) / 10)
        : 0.95 * clamp(tip / 5);
    spin += (tip - before) * 24;
  }

  const onLine = part === "start" && tip < line.length;
  const cut = (svg, a, b, height) => {
    svg.style.clipPath = "inset(" + a + "px 0 " + (height - b) + "px 0)";
  };
  const reach = part === "start" ? y : part === "edge" ? top + low : Infinity;
  reveal(x, Math.min(reach, map.bend + LAP), onLine);
  const under = part === "edge" ? low : part === "moon" ? map.leave - LAP + 1 - top : 0;
  // The rail turns with the page by less than one twist, so its stripes always
  // run on from the wool above it and into the wool below it.
  const twist = mod(map.twist + 20 - top, 7);
  rail.style.transform = "translateY(" + twist + "px)";
  cut(rail, Math.max(0, map.bend + LAP - 1 - top) - twist, Math.max(0, under) - twist, map.height);
  cut(tail, map.leave - LAP, part === "moon" ? y : map.leave - LAP, map.height);
  rail.style.display = under > 0 ? "" : "none";
  orb.style.display = part === "moon" && moonrise === 1 ? "none" : "";
  yarn.style.position = part === "edge" ? "fixed" : "";
  yarn.style.transform =
    "translate(" + x + "px," + y + "px) rotate(" + spin + "deg) scale(" + size + ")";

  // The sun follows gently too, because the page moves in steps.
  if (Math.abs(top - sun.at) > view * 3) Object.assign(sun, { at: top, speed: 0 });
  sky(glide(sun, top, pace, dt));
  // The sun is gone before the moon comes, also after a fast swipe.
  orb.style.opacity = 1 - clamp((top - till) / (view * 0.22));
  return done && sun.at === top;
}

function step(now) {
  // The window went between narrow and wide: weave() makes the new wool and starts again.
  if (map.narrow !== narrow.matches) {
    frame = 0;
    return;
  }
  if (narrow.matches) {
    frame = ride(now) ? 0 : requestAnimationFrame(step);
    return;
  }
  tip += (goal - tip) * 0.14;
  if (Math.abs(goal - tip) < 0.05) tip = goal;
  place();
  frame = tip === goal ? 0 : requestAnimationFrame(step);
}

// The sun's place in each scene, in parts of its own size from the device.
const ARC = [
  [-0.4, 1.35],
  [-0.24, 0.26],
  [-0.08, -0.12],
  [0.12, -0.1],
  [0.2, 0.16],
  [0.26, 0.42],
];
function sky(top) {
  const { view, width, moon: end } = map;
  const middle = top + view / 2;
  const sun = narrow.matches
    ? Math.min(width * 0.86, view * 0.5)
    : Math.min(width * 0.39, view * 0.78);
  const base = view * (narrow.matches ? 0.8 : 0.5);
  const spot = ([x, y]) => [map.stage + x * sun, base + y * sun];
  const stops = [map.centers[0] - view * 0.9, ...map.centers];
  const last = stops.length - 1;
  let x;
  let y;
  if (middle < stops[last]) {
    const i = Math.max(0, stops.findLastIndex((stop) => middle >= stop));
    const part = (middle - stops[i]) / (stops[i + 1] - stops[i]);
    // The glide on narrow screens has its own soft start and stop.
    const t = narrow.matches && i > 0 ? clamp(part) : smooth(clamp((part - 0.15) / 0.7));
    const [a, b] = [spot(ARC[i]), spot(ARC[i + 1])];
    // The day starts with the sun below the edge, on every screen shape.
    if (i === 0) a[1] = view + sun * 0.6;
    x = mix(a[0], b[0], t);
    y = mix(a[1], b[1], t);
    if (narrow.matches && i === 0) {
      // It comes in with the device, so it never stands behind the words.
      x = b[0];
      y = b[1] + Math.max(0, map.hours.top - top);
    }
  } else {
    // The sun is gone just before the top of the moon scrolls in.
    const t = smooth(clamp((middle - stops[last]) / (end.top - view * 0.5 - stops[last])));
    const a = spot(ARC[last]);
    x = mix(a[0], end.x, t);
    y = mix(a[1], view + sun * 0.56, t);
  }
  orb.style.width = sun + "px";
  orb.style.transform =
    "translate(" + (x - sun / 2) + "px," + (y - sun / 2) + "px)";
}

function scene(top) {
  const middle = top + map.view / 2;
  let index = -1;
  if (middle >= map.hours.top) {
    index = 0;
    for (let i = 1; i < moments.length; i++)
      if (middle > (map.centers[i - 1] + map.centers[i]) / 2) index = i;
  }
  const shown = Math.max(index, 0);
  page.dataset.scene = index + 1;
  scenes.forEach((items, i) => {
    for (const item of items) item.classList.toggle("on", i === shown);
    items[0].setAttribute("aria-hidden", String(i !== shown));
  });
}

// Safari on iOS keeps a colored strip behind its bars for as long as the pinned
// element that it found there exists. Fresh shells make it look again.
const safari = CSS.supports("-webkit-touch-callout", "none");
function letGo(part) {
  const renew = (old) => {
    const shell = old.cloneNode(false);
    shell.append(...old.childNodes);
    old.replaceWith(shell);
    return shell;
  };
  orb = renew(orb);
  // The rest only between the day and the night: Ember and the device can blink
  // when they are rebuilt while somebody looks at them.
  if (part === "sun") return;
  if (part === "out") stage = renew(stage);
  words.forEach((block, i) => {
    words[i] = renew(block);
    scenes[i][scenes[i].length - 1] = words[i];
  });
}

// Set by a swipe out of the day: the device lets go before the page moves.
let leaving = false;
const pinned = (top) =>
  narrow.matches &&
  map.stops &&
  top > map.stops[0] - 8 &&
  top < map.stops.at(-1) + 8;

// The way into the day is a normal scroll. When the scene fills the screen, it
// locks: the rest of that swipe does nothing, and the next one takes a step.
let lock = null;
let was = 0;
let byHand = false;
let touching = false;
let settled;
const where = () => lock ?? window.scrollY - map.start;
const put = (top) =>
  window.scrollTo({ top: map.start + top, behavior: "instant" });
function hold() {
  const top = window.scrollY - map.start;
  if (narrow.matches && map.stops) {
    const [start, end] = [map.stops[0], map.stops.at(-1)];
    if (lock === null && byHand && !leaving) {
      // Two pixels of play: the browser rounds the position that put() asks for.
      if (was < start - 2 && top >= start - 1) lock = start;
      else if (was > end + 2 && top <= end + 1) lock = end;
      if (lock !== null) Object.assign(turn, { since: performance.now(), free: false });
    }
    // A finger can still take the page back out.
    if (touching && (lock === start ? top < start - 2 : lock === end && top > end + 2))
      lock = null;
    if (lock !== null && !touching && Math.abs(top - lock) > 1) put(lock);
  }
  was = top;
  clearTimeout(settled);
  settled = setTimeout(comeToRest, 140);
}
function comeToRest() {
  if (touching) return;
  byHand = false;
  if (lock === null) return;
  put(lock);
  was = lock;
  lock = null;
}

function roll() {
  const top = where();
  const root = document.documentElement;
  if (!pinned(top)) leaving = false;
  const past = narrow.matches && top > map.stops.at(-1) + 1;
  if (root.classList.contains("past") !== past) {
    root.classList.toggle("past", past);
    if (safari) letGo(past ? "out" : "in");
  }
  root.classList.toggle(
    "held",
    narrow.matches && !leaving && top >= map.stops[0] && top <= map.stops.at(-1) + 1,
  );
  // From the end of the hero to the first scene.
  const morning = clamp((top + map.view - map.lead) / (map.hours.top + map.view * 0.6 - map.lead));
  root.style.setProperty(
    "--dawn",
    "color-mix(in srgb, #fff1d6 " + Math.round(smooth(morning) * 100) + "%, #fffcf7)",
  );
  const over = top + map.view * 0.6 > map.nightEnd;
  scene(top);
  const now = String(!narrow.matches || (over && !past) ? "" : over ? "end" : past ? "night" : page.dataset.scene);
  if (root.dataset.sky !== now) {
    root.dataset.sky = now;
    // The sun and the night are at the edge here, so Safari misses the new color.
    if (safari && now === "5")
      setTimeout(() => root.dataset.sky === "5" && letGo("sun"), 1000);
  }
  if (still) return;
  if (!narrow.matches) {
    sky(top);
    goal = aim(window.scrollY);
    orb.style.opacity = "";
  }
  frame ||= requestAnimationFrame(step);
}
window.addEventListener(
  "scroll",
  () => {
    if (!map.rest) return;
    hold();
    roll();
  },
  { passive: true },
);
// A turn of the wheel is one moment too. A trackpad goes on sending events after
// the fingers stop, so only a pause, a new push or a steady wheel counts as new.
const turn = { at: 0, size: 0, since: 0, free: false };
function wheel(event) {
    if (event.ctrlKey) return;
    byHand = true;
    const now = performance.now();
    const size = Math.abs(event.deltaY) * (event.deltaMode ? 30 : 1);
    const last = { ...turn };
    turn.at = now;
    turn.size = size;
    if (!size || !pinned(where())) return;
    clearTimeout(settled);
    settled = setTimeout(comeToRest, 140);
    const past = now - last.since;
    const fresh =
      now - last.at > 150 ||
      (past > 450 && (size > last.size * 1.5 + 6 || (size === last.size && size >= 60 && now - last.at > 30))) ||
      (past > 1000 && size >= 30);
    if (fresh) {
      turn.since = now;
      const next = Number(page.dataset.scene) - 1 + Math.sign(event.deltaY);
      const inside = map.stops[next];
      // Out of the day, the page scrolls as usual.
      turn.free = inside === undefined;
      leaving = turn.free;
      lock = inside ?? null;
      if (turn.free) document.documentElement.classList.remove("held");
      else put(lock);
    }
    if (!turn.free && event.cancelable) event.preventDefault();
}
// Wide screens keep the plain wheel: nothing listens to it there.
function listen() {
  window.removeEventListener("wheel", wheel);
  if (narrow.matches) window.addEventListener("wheel", wheel, { passive: false });
}
narrow.addEventListener("change", listen);
listen();
// A link to a place further down goes through the day without a stop.
document.addEventListener("click", ({ target }) => {
  if (target.closest?.('a[href*="#"]')) byHand = false;
});
new ResizeObserver(weave).observe(page);
document.fonts.ready.then(weave);
// Draw the first scene while the hero is on screen, so a fast swipe finds it ready.
window.addEventListener("load", () => {
  for (const img of stage.querySelectorAll(".phone img")) img.decode().catch(() => {});
});

// Narrow screens: one swipe is one moment. The scene is pinned, so the page can
// step at once, and the finger does not have to travel the whole distance.
let swipe = null;
window.addEventListener(
  "touchstart",
  ({ touches: [touch, second] }) => {
    touching = true;
    byHand = true;
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
    swipe =
      pinned(where()) && !second && !zoomed
        ? { y: touch.clientY, done: false }
        : null;
  },
  { passive: true },
);
window.addEventListener(
  "touchmove",
  (event) => {
    if (!swipe || event.touches.length > 1) return;
    if (event.cancelable) event.preventDefault();
    const moved = swipe.y - event.touches[0].clientY;
    if (swipe.done || Math.abs(moved) < 24) return;
    swipe.done = true;
    const next = Number(page.dataset.scene) - 1 + Math.sign(moved);
    const inside = map.stops[next];
    leaving = inside === undefined;
    if (leaving) document.documentElement.classList.remove("held");
    lock = null;
    was = inside ?? was;
    window.scrollTo({
      top: map.start + (inside ?? (next < 0 ? map.lead : map.night)),
      behavior: inside === undefined && !still ? "smooth" : "instant",
    });
  },
  { passive: false },
);
for (const name of ["touchend", "touchcancel"])
  window.addEventListener(
    name,
    ({ touches }) => {
      touching = touches.length > 0;
      if (touching) return;
      if (lock !== null) put(lock);
      clearTimeout(settled);
      settled = setTimeout(comeToRest, 140);
    },
    { passive: true },
  );
