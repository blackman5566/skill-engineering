// Small, self-contained chapter drawings. Instances share no SVG fragment IDs.
(() => {
  "use strict";
  const ink = "#123a33", paper = "#fffdf3", mint = "#b6e0c2", green = "#176553";
  const orange = "#f48945", gold = "#ffda83", blue = "#9ebed5";
  const plate = (d, fill, stroke = ink, width = 2) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line = (d, width = 1.25, stroke = ink) => plate(d, "none", stroke, width);
  const oval = (x, y, rx, ry, fill, stroke = ink, width = 2) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const shadow = d => `<path d="${d}" opacity=".13" fill="${ink}" stroke="none"/>`;
  const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join("");
  const group = (transform, contents) => `<g transform="${transform}">${contents}</g>`;

  function notebook() {
    const coil = "M1 3q-3 0-4-4t3-4q3 0 6 4";
    return shadow("M8 48 45 18 95 42 56 78Z") +
      plate("M10 34 45 6 89 29V42L54 73 10 48Z", green) +
      plate("M13 36 54 57 87 30V40L54 69 13 46Z", paper) +
      line("M54 58v11M58 63l22-19M16 44l13 7M35 54l6 3") +
      plate("M10 34 45 6 89 29 54 60Z", mint) +
      plate("M10 34 45 6 54 11 19 39Z", green) +
      repeat(5, i => group(`translate(${16+i*7} ${31-i*5.6})`,
        oval(1, 3, 1.7, 1.6, ink, "none") + line(coil, 3.5) + line(coil, 1.1, gold))) +
      plate("M36 27 48 17 69 28 57 39Z", paper, ink, 1.5) +
      line("M45 26l11 6M49 23l6 3M6 19l-2-3M12 15l-1-6", 1.7) +
      plate("M28 48 36 52 26 61 25 56 19 56Z", orange, ink, 1.6) +
      group("translate(65 74) rotate(-41) scale(.96)",
        plate("M0 0 9-4H37Q42-4 42 0T37 4H9Z", gold) +
        plate("M9-4H35V4H9Z", orange, ink, 1.4) +
        line("M10 0h20M32-4v8M2 0h3", 1.5));
  }

  function branch() {
    function node(x, y, cap, symbol) {
      return group(`translate(${x} ${y})`,
        plate("M-16 0v7a16 10 0 1 0 32 0V0Z", green) +
        line("M-11 9v4M-8 10v4M-5 11v4", 1, mint) +
        oval(0, 0, 16, 10, cap) + symbol);
    }
    const fork = "M50 55V45Q50 39 43 36L21 25M50 55V45Q50 39 57 36L79 25";
    return shadow("M6 35Q1 27 20 24L50 44 79 23Q98 25 96 35L59 55Q80 69 55 76 26 79 38 58Z") +
      line("M13 46l13 7M73 51l11-6M46 12l2 6M56 12l-2 6", 1.7) +
      group("translate(0 3)", line(fork, 10) + line(fork, 6, green)) +
      line(fork, 10) + line(fork, 6, paper) +
      line("M45 32l5 3 5-3", 2) +
      node(21, 19, orange, line("M-6 0l8 4M-2-4l8 4", 2.7)) +
      node(79, 19, mint, line("M-7 0l6 3 8-7", 2.7)) +
      node(50, 55, paper, oval(0, 0, 7.5, 4.5, orange, ink, 1.6));
  }

  function scales() {
    function pan(x, y, shade) {
      return group(`translate(${x} ${y})`,
        line("M0-29V0", 1.6) + oval(0, 0, 16, 4, paper) +
        plate("M-10-1v-7L2-12 11-8v8L0 4Z", shade) +
        line("M-10-8l10 4 11-4M0-4v7M-9-4l6 2", 1.3) +
        plate("M-16 0a16 11 0 0 0 32 0q-16 7-32 0Z", gold) +
        line("M-16 0 0-29 16 0", 1.6));
    }
    return shadow("M35 63Q47 57 67 63T60 76Q44 78 33 74T35 63") +
      plate("M32 64v4a18 6 0 0 0 36 0v-4Z", green) +
      oval(50, 64, 18, 6, mint) +
      plate("M38 64Q48 57 47 42V15h6v27q0 14 9 22-12 5-24 0Z", green) +
      line("M50 29v21M49 55l-2 4", 1.2, mint) +
      pan(20, 55, orange) + pan(80, 42, mint) +
      plate("M20 23 80 10v6L20 29Z", paper) +
      oval(20, 26, 3, 3, gold) + oval(80, 13, 3, 3, gold) +
      oval(50, 19.5, 7.5, 7.5, orange) + oval(50, 19.5, 2, 2, ink, "none") +
      line("M46 9l-2-4M55 8l2-4M35 13l-3-3", 1.7);
  }

  function sliders() {
    function slider(x, y, pos, color) {
      return group(`translate(${x} ${y})`,
        line("M0 0 22-14", 4.4) +
        repeat(5, i => line(`M${-4+i*5} ${-3-i*3.2}l-2-1`, 1.1)) +
        group(`translate(${pos} ${-pos*14/22})`,
          plate("M-7-8 0-12 7-8V-1L0 3-7-1Z", color, ink, 1.6) +
          plate("M-7-8 0-4 7-8 0-12Z", paper, ink, 1.5) +
          line("M0-4v7M-3-10l7 4", 1.25)));
    }
    return shadow("M8 48 44 24 98 49 57 78Z") +
      plate("M5 31 44 5 95 32V47L56 74 5 47Z", green) +
      plate("M5 31 56 59V74L5 47Z", mint) +
      plate("M5 31 44 5 95 32 56 59Z", paper) +
      line("M63 59l25-17M63 63l12-8", 1.25, mint) +
      line("M10 40v4M14 42v4M18 44v4M22 46v4M26 48v4", 1.5) +
      oval(47, 62, 2.3, 2.9, orange, ink, 1.4) +
      oval(39, 58, 2.3, 2.9, gold, ink, 1.4) +
      slider(24, 32, 14, orange) + slider(39, 40, 5, blue) + slider(54, 48, 18, mint);
  }

  function race() {
    function car(x, y, color) {
      const wheel = (cx, cy) => group(`translate(${cx} ${cy}) rotate(16)`,
        oval(0, 0, 4.6, 6.1, ink, ink, 1) + oval(0, 0, 2.1, 3, paper, "none"));
      return group(`translate(${x} ${y})`,
        shadow("M1 27 31 13 50 20 18 37Z") +
        line("M-6 17l10-5M-4 26l-5 2M9 32l-9 4", 1.7) +
        plate("M2 17 31 4 47 11V19L18 33 2 25Z", color) +
        line("M2 17l16 8 29-14M18 25v8M6 21l6 3", 1.6) +
        plate("M8 14 12 6 24 1 34 6 37 14 20 21Z", color, ink, 1.7) +
        plate("M8 14 12 6 23 11 20 21Z", blue, ink, 1.6) +
        plate("M23 11 34 6 37 14 20 21Z", paper, ink, 1.6) +
        line("M29 9l1 8M12 13l3-3") + wheel(24, 27) + wheel(41, 19));
    }
    return line("M6 48 95 8", 1.3) +
      line("M38 49l8-4M53 42l9-4M69 35l8-4M84 28l9-4", 2, green) +
      car(15, 4, orange) + car(44, 37, mint);
  }

  function dice() {
    const pip = oval(0, 0, 2.65, 2.65, ink, "none");
    const dots = coords => coords.map(([x,y]) => group(`translate(${x} ${y})`, pip)).join("");
    const one = [[0,0]], two = [[-5,-5],[5,5]], four = [...two,[5,-5],[-5,5]];
    const faces = [null, one, two, [...two,...one], four, [...four,...one]];
    function die(x, y, top, left, right, [a,b,c]) {
      return group(`translate(${x} ${y})`,
        plate("M0 0 19 10 0 20-19 10Z", top) +
        plate("M-19 10 0 20V40L-19 30Z", left) +
        plate("M0 20 19 10V30L0 40Z", right) +
        group("matrix(.92 .49 -.92 .49 0 10)", dots(faces[a])) +
        group("matrix(.85 .45 0 .95 -9.5 25)", dots(faces[b])) +
        group("matrix(.85 -.45 0 .95 9.5 25)", dots(faces[c])));
    }
    return shadow("M5 66 46 27 95 55 77 73 56 67 33 79Z") +
      die(48, 3, gold, orange, paper, [3,2,1]) +
      group("rotate(-9 27 52)", die(27, 34, paper, mint, blue, [1,2,4])) +
      group("rotate(10 73 46)", die(73, 28, mint, gold, paper, [5,1,4])) +
      line("M15 23l-6-2M20 18l-3-6M77 14l5-6M82 19l7-2", 2);
  }

  function inspection() {
    return shadow("M6 62 21 14 78 25 72 54 94 69 88 76 68 65 63 78Z") +
      group("rotate(14 39 42)",
        plate("M14 14H66V72H14Z", mint) +
        plate("M10 10H51L62 21V68H10Z", paper) +
        plate("M51 10V21H62Z", gold, ink, 1.4) +
        line("M15 51l2 2 4-5M26 51h18M15 60l2 2 4-5M26 60h27", 1.7)) +
      group("translate(44 29) rotate(40)",
        plate("M18-3h15v6H18Z", green) +
        plate("M30-7H57A7 7 0 0 1 57 7H30Z", orange) +
        line("M36-7V7M39-7V7") + line("M43-3h12", 2, gold)) +
      oval(44, 32, 24, 24, green) +
      oval(44, 29, 24, 24, gold) +
      oval(44, 29, 19.5, 19.5, mint) +
      group("rotate(14 44 29)",
        plate("M26 23H62Q64 30 62 36H26Q24 30 26 23Z", paper, ink, 1.5) +
        line("M31 27l5 5M36 27l-5 5", 2.7, "#c85427") +
        line("M41 29h15M34 17h17M34 42h21", 2)) +
      line("M30 22q3-6 9-8M31 37l2 2", 2.5, paper) +
      line("M71 17l6-4M73 25h7", 1.8);
  }

  function gate() {
    return shadow("M5 55 20 44 51 60 70 49 98 60 70 77 31 66Z") +
      line("M16 67 85 27M30 70l8-5M49 59l8-5M68 48l8-5M87 37l8-5", 1.5, green) +
      group("translate(22 32) rotate(-22)",
        plate("M0-5H63V5H0Z", paper) +
        repeat(5, i => plate(`M${8+i*11}-4h6l-4 8h-6Z`, orange, "none"))) +
      plate("M6 49 21 41 38 49V55L22 63 6 55Z", green) +
      plate("M6 49 21 41 38 49 22 57Z", mint) +
      plate("M11 24 21 19 32 24V48L22 54 11 48Z", gold) +
      plate("M11 24 22 30V54L11 48Z", orange) +
      line("M22 30l10-6M14 40l5 3M14 44l5 3", 1.5) +
      oval(22, 28, 11.5, 11.5, green) +
      line("M16 28l4 4 8-9", 2.8, paper) +
      line("M40 14v-5M46 14l4-7M84 18l5 3", 1.75) +
      plate("M48 44 69 33 90 44V63L69 75 48 63Z", gold) +
      plate("M48 44 69 55V75L48 63Z", orange) +
      plate("M56 40 77 51V59L83 56V48L62 37Z", paper, ink, 1.4) +
      line("M69 55l21-11M54 59l8 4M54 55l4 2", 1.7);
  }

  const drawings = [notebook, branch, scales, sliders, race, dice, inspection, gate];
  window.chapterArt = function (n) {
    if (Number(n) === 8 || Number(n) === 9) {
      return `<img class="chapter-art" src="docs/readme/0${Number(n)}.svg" alt="" width="50" height="40">`;
    }
    return `<svg class="chapter-art" viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${drawings[Number(n)]()}</svg>`;
  };
})();
