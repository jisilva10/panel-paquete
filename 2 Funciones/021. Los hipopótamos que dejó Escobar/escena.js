      // ================= el mundo: un solo valle de Antioquia, la hacienda a la izquierda, el río Magdalena en el medio, el gobierno a la derecha =================
      const GY = 1250;
      const PORT = 330, HAC = 820, POZO = 1260, RIO = 2900, VISOR_X = 3420, VET = 4250, MAPA = 4620, GOB = 5350;
      const cargaClip = (n, k) => { const a = []; for (let i = 1; i <= k; i++) { const im = new Image(); im.src = `clips/${n}/${String(i).padStart(3, "0")}.jpg`; a.push(im); } return a; };
      const CL_RIO = cargaClip("rio", 96), CL_NADAN = cargaClip("nadan", 96), CL_NOCHE = cargaClip("noche", 96);
      const F_ESC = new Image(); F_ESC.src = "fotos/escobar.jpg";
      const F_PORT = new Image(); F_PORT.src = "fotos/portico.jpg";
      const M = {};
      function momentos() {
        M.rio = W("rio", 1); M.africa = W("africa"); M.empezo = W("empezo"); M.cuatro = W("cuatro", 1);
        M.ochenta = W("ochenta", 1); M.escobar = W("escobar", 1); M.napoles = W("napoles"); M.jirafas = W("jirafas"); M.cebras = W("cebras"); M.elefantes = W("elefantes"); M.cuatro2 = W("cuatro", 2);
        M.tres = W("tres"); M.murio = W("murio"); M.gobierno = W("gobierno", 1); M.zoo1 = W("zoologicos", 1);
        M.menos = W("menos"); M.toneladas = W("toneladas"); M.moverlos = W("moverlos");
        M.quedaron = W("quedaron"); M.magdalena = W("magdalena"); M.paraiso = W("paraiso"); M.depredador = W("depredador");
        M.veintidos = W("veintidos"); M.nueve = W("nueve"); M.invasora = W("invasora");
        M.esteril = W("esterilizarlos"); M.alcanzo = W("alcanzo"); M.paises = W("paises"); M.ninguno = W("ninguno");
        M.abril = W("abril"); M.sacrificar = W("sacrificar"); M.ochenta2 = W("ochenta", 2);
        M.julio = W("julio"); M.nuevo = W("nuevo"); M.ministro = W("ministro"); M.letal = W("letal");
        M.hoy = W("hoy"); M.doscientos = W("doscientos"); M.sueltos = W("sueltos"); M.detienen = W("detiene"); M.cinco = W("cinco"); M.milFin = W("mil", 4); M.fin = T.dura;
        // el visor del gancho (clip del río) y los dos clips dentro del mundo
        M.visorIn = M.rio + 0.25; M.visorOut = Math.min(M.visorIn + 3.0, M.cuatro - 0.6);
        M.tele1 = M.paraiso - 0.3; M.tele1Fin = Math.max(M.tele1 + 2.2, M.depredador - 0.35);
        M.tele2 = M.sueltos - 0.6; M.tele2Fin = M.tele2 + 3.1;
      }

      // ---------- la cámara: empieza en el río (el final primero), salta a la hacienda y viaja a la derecha ----------
      function camara(t) {
        const K = [
          [0, RIO + 80, 860, 1.0],
          [M.africa - 0.2, RIO + 40, 830, 0.9],
          [M.cuatro - 0.4, RIO - 40, 900, 1.15],
          [M.ochenta - 0.2, HAC - 60, 880, 1.0],
          [M.escobar + 0.3, HAC - 20, 860, 1.12],
          [M.napoles + 0.2, PORT - 150, 860, 0.85],
          [M.jirafas - 0.2, HAC + 260, 860, 0.95],
          [M.cuatro2 - 0.1, POZO - 40, 920, 1.1],
          [M.tres - 0.2, HAC + 120, 870, 0.98],
          [M.gobierno - 0.1, HAC + 380, 860, 0.92],
          [M.menos - 0.2, POZO, 930, 1.15],
          [M.moverlos - 0.3, POZO + 40, 900, 1.05],
          [M.quedaron + 0.2, POZO + 40, 1040, 3.6],        // la cámara entra al pozo...
          [M.quedaron + 0.21, RIO - 120, 900, 1.0],         // ...y sale en el río Magdalena
          [M.paraiso - 0.4, RIO + 260, 880, 1.05],
          [M.depredador, RIO + 200, 880, 1.0],
          [M.veintidos - 0.3, RIO, 860, 0.82],
          [M.invasora - 0.2, RIO, 860, 0.86],
          [M.esteril - 0.3, VET, 880, 1.08],
          [M.paises - 0.4, MAPA + 80, 860, 1.05],
          [M.abril - 0.3, GOB - 120, 860, 1.0],
          [M.ochenta2, GOB - 120, 880, 1.1],
          [M.julio - 0.2, GOB + 60, 860, 1.02],
          [M.letal, GOB + 80, 880, 1.12],
          [M.hoy - 0.1, RIO + 120, 860, 0.78],
          [M.sueltos - 0.7, RIO + 420, 880, 1.0],
          [M.tele2Fin, RIO + 420, 880, 1.0],
          [M.cinco - 0.3, RIO + 100, 820, 0.7],
          [M.fin, RIO + 100, 830, 0.74],
        ];
        let i = 0; while (i < K.length - 1 && t > K[i + 1][0]) i++;
        const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
        const dur = Math.min(1.1, Math.max(0.01, b[0] - a[0]));
        const k = b === a ? 0 : eIO(prog(t, b[0] - dur, b[0]));
        let x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), z = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k));
        z *= 1.25;
        x += Math.sin(t * 0.5) * 6; y += Math.cos(t * 0.4) * 4;
        // la grúa se rompe: sacudida
        const sac = prog(t, M.moverlos, M.moverlos + 0.05) * (1 - prog(t, M.moverlos + 0.05, M.moverlos + 0.5));
        x += Math.sin(t * 90) * 12 * sac; y += Math.cos(t * 77) * 9 * sac;
        return { x, y, z };
      }

      // ---------- el fondo ----------
      function cielo(g, cam) {
        const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, "#86c3e6"); gr.addColorStop(0.55, "#d6ecef"); gr.addColorStop(1, "#e9f0c8");
        g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
        g.save(); g.translate(-cam.x * 0.08, 0);
        recorte(g, "sol", 240, 240, 120, 120, (c) => forma(c, "#ffcf4a", (p) => p.arc(0, 0, 80, 0, 7)), 880, 300);
        for (const [x, y, s] of [[160, 420, 1], [900, 250, 0.8], [1500, 380, 1.1], [2200, 300, 0.9]])
          recorte(g, "nube" + x, 420, 200, 210, 100, (c) => forma(c, "#fffdf6", (p) => { p.ellipse(-70, 10, 90, 50, 0, 0, 7); p.ellipse(30, -10, 110, 62, 0, 0, 7); p.ellipse(120, 18, 70, 42, 0, 0, 7); }, 3), x, y, 0, s);
        g.restore();
      }
      function montes(g, t, cam) {
        g.save(); g.setTransform(cam.z, 0, 0, cam.z, 540 - cam.x * 0.55 * cam.z, 960 - cam.y * cam.z);
        g.fillStyle = "#7fae6a"; g.strokeStyle = INK; g.lineWidth = 4;
        g.beginPath(); g.moveTo(-1500, GY - 120); for (let x = -1500; x <= 5000; x += 60) g.lineTo(x, GY - 170 - Math.sin(x * 0.005) * 70 - Math.sin(x * 0.013) * 22); g.lineTo(5000, GY + 2000); g.lineTo(-1500, GY + 2000); g.closePath(); g.fill(); g.stroke();
        // palmas de papel en los montes
        for (let i = 0; i < 26; i++) { const x = -1200 + i * 240 + rnd(i) * 80, y = GY - 160 - Math.sin(x * 0.005) * 70 - Math.sin(x * 0.013) * 22; palma(g, x, y, 0.5 + rnd(i + 2) * 0.2); }
        g.restore();
      }
      function palma(g, x, y, s) {
        g.save(); g.translate(x, y); g.scale(s, s);
        g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = "#8a5a32";
        g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(10, -120, 0, -240); g.lineTo(16, -240); g.quadraticCurveTo(26, -120, 10, 0); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = "#3f8a4a";
        for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.55; g.beginPath(); g.moveTo(8, -240); g.quadraticCurveTo(8 + Math.cos(a) * 90, -240 + Math.sin(a) * 90 - 30, 8 + Math.cos(a) * 160, -240 + Math.sin(a) * 120 + 40); g.quadraticCurveTo(8 + Math.cos(a) * 80, -240 + Math.sin(a) * 50, 8, -236); g.fill(); g.stroke(); }
        g.restore();
      }
      function suelo(g, t) {
        g.fillStyle = "#93c26a"; g.fillRect(-1500, GY - 40, 8500, 4000);
        g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-1500, GY - 40); for (let x = -1500; x <= 7000; x += 80) g.lineTo(x, GY - 40 + Math.sin(x * 0.01) * 8); g.stroke();
        // el río Magdalena: una franja de papel azul que cruza el valle
        g.fillStyle = "#6fb0c9"; g.beginPath(); g.moveTo(RIO - 900, GY + 10);
        for (let x = RIO - 900; x <= RIO + 900; x += 50) g.lineTo(x, GY + 10 + Math.sin(x * 0.012 + t * 1.5) * 5);
        g.lineTo(RIO + 900, GY + 150); g.lineTo(RIO - 900, GY + 150); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 4;
        for (let i = 0; i < 18; i++) { const x = RIO - 840 + i * 100 + ((t * 30 + rnd(i) * 80) % 100), y = GY + 50 + rnd(i + 4) * 80; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y); g.stroke(); }
        // el letrero del río
        recorte(g, "letRio", 560, 360, 280, 340, (c) => {
          forma(c, "#8a5a32", (p) => p.rect(-12, -150, 24, 150));
          forma(c, "#fff3d6", (p) => p.roundRect(-240, -330, 480, 190, 22));
          c.textAlign = "center"; c.textBaseline = "middle"; c.font = "44px Lilita"; c.fillStyle = INK; c.fillText("COLOMBIA", 0, -290);
          c.font = "60px Rye"; c.fillStyle = "#1f5f8a"; c.fillText("RÍO MAGDALENA", 0, -205);
        }, RIO - 640, GY - 20, -0.03, 0.92);
      }
      function sueloDelante(g) {
        // borde liso delante, solo para tapar los palitos (nada que estorbe)
        g.fillStyle = "#7aa957"; g.fillRect(-1500, GY + 170, 8500, 4000);
        g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-1500, GY + 170); g.lineTo(7000, GY + 170); g.stroke();
      }

      // ---------- el hipopótamo de papel ----------
      function hipo(c, o = {}) {
        const b = o.boca || 0, col = o.col || "#9d8c9a";
        for (const dx of [-110, -40, 70, 140]) forma(c, col, (p) => p.roundRect(dx - 26, -70, 52, 80, 14));
        forma(c, col, (p) => p.ellipse(0, -140, 200, 110, 0, 0, 7));
        c.save(); c.translate(170, -170); c.rotate(-b * 0.25);
        forma(c, col, (p) => p.ellipse(60, -10, 110, 74, 0, 0, 7));
        c.restore();
        c.save(); c.translate(170, -150); c.rotate(b * 0.35);
        forma(c, "#c4a0aa", (p) => p.ellipse(70, 30, 100, 44, 0, 0, 7));
        if (b > 0.2) for (const dx of [40, 110]) forma(c, "#fffdf6", (p) => p.rect(dx, -8, 16, 26), 3);
        c.restore();
        forma(c, col, (p) => p.ellipse(150, -250, 22, 18, 0, 0, 7));
        forma(c, "#fff", (p) => p.arc(200, -232, 17, 0, 7), 3); c.fillStyle = INK; c.beginPath(); c.arc(204, -230, 8, 0, 7); c.fill();
        c.fillStyle = INK; for (const dx of [262, 286]) { c.beginPath(); c.arc(dx, -200, 6, 0, 7); c.fill(); }
        forma(c, col, (p) => { p.moveTo(-196, -150); p.lineTo(-236, -120); p.lineTo(-196, -128); p.closePath(); }, 4);
      }
      // cabeza que asoma del agua (ojos, orejas y nariz)
      function hipoAgua(g, id, x, y, s, t, sub) {
        if (sub <= 0) return;
        const yy = y + (1 - sub) * 80;
        g.save(); g.beginPath(); g.rect(x - 200 * s, yy - 200 * s, 400 * s, 200 * s + (GY + 40 - yy) + 30 * s); g.clip();
        recorte(g, id, 320, 200, 160, 160, (c) => {
          forma(c, "#8f7f8d", (p) => p.ellipse(0, -30, 120, 60, 0, 0, 7));
          for (const s2 of [-1, 1]) { forma(c, "#8f7f8d", (p) => p.ellipse(s2 * 70, -82, 18, 14, 0, 0, 7)); forma(c, "#fff", (p) => p.arc(s2 * 40, -66, 16, 0, 7), 3); c.fillStyle = INK; c.beginPath(); c.arc(s2 * 40, -64, 7, 0, 7); c.fill(); }
          c.fillStyle = INK; for (const s2 of [-1, 1]) { c.beginPath(); c.arc(s2 * 30, -22, 6, 0, 7); c.fill(); }
        }, x, yy + Math.sin(t * 2 + x) * 4, 0, s);
        g.restore();
      }

      // ---------- Escobar (dibujado parecido: pelo negro rizado, bigote, cara redonda, camisa clara) ----------
      function escobarTitere(c, o = {}) {
        forma(c, "#e8e2d2", (p) => { p.moveTo(-130, 0); p.lineTo(-108, -265); p.quadraticCurveTo(0, -300, 108, -265); p.lineTo(130, 0); p.closePath(); });
        forma(c, "#d1c8b2", (p) => { p.moveTo(-40, -280); p.lineTo(0, -230); p.lineTo(40, -280); p.closePath(); }, 3);
        forma(c, "#d9a27c", (p) => p.ellipse(0, -400, 132, 136, 0, 0, 7));
        // pelo rizado
        forma(c, "#1e1714", (p) => { for (let k = 0; k < 9; k++) { const a = Math.PI + (k / 8) * Math.PI; p.moveTo(Math.cos(a) * 118 + 34, -420 + Math.sin(a) * 120); p.arc(Math.cos(a) * 118, -420 + Math.sin(a) * 120, 34, 0, 7); } }, 4);
        for (const s of [-1, 1]) { forma(c, "#fff", (p) => p.ellipse(s * 46, -414, 25, 22, 0, 0, 7), 4); c.fillStyle = INK; c.beginPath(); c.arc(s * 46 + 4, -412, 11, 0, 7); c.fill(); }
        c.lineWidth = 9; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 78, -452); c.lineTo(s * 18, -446); c.stroke(); }
        forma(c, "#c98a66", (p) => p.ellipse(0, -362, 30, 26, 0, 0, 7));
        const ab = 8 + (o.boca || 0) * 50;
        forma(c, "#5a1a22", (p) => p.ellipse(0, -296 + ab * 0.25, 40, ab * 0.5, 0, 0, 7));
        forma(c, "#1e1714", (p) => { p.moveTo(0, -330); p.bezierCurveTo(-60, -350, -100, -318, -92, -300); p.bezierCurveTo(-60, -316, -30, -314, 0, -318); p.bezierCurveTo(30, -314, 60, -316, 92, -300); p.bezierCurveTo(100, -318, 60, -350, 0, -330); });
      }
      function persona(c, o) {
        forma(c, o.ropa, (p) => { p.moveTo(-120, 0); p.lineTo(-96, -265); p.quadraticCurveTo(0, -300, 96, -265); p.lineTo(120, 0); p.closePath(); });
        forma(c, o.cara, (p) => p.ellipse(0, -400, 120, 130, 0, 0, 7));
        if (o.pelo) forma(c, o.pelo, (p) => { p.moveTo(-120, -420); p.quadraticCurveTo(-110, -540, 0, -540); p.quadraticCurveTo(110, -540, 120, -420); p.quadraticCurveTo(60, -490, -120, -420); });
        if (o.gorra) { forma(c, o.gorra, (p) => { p.moveTo(-118, -440); p.quadraticCurveTo(-100, -560, 0, -560); p.quadraticCurveTo(100, -560, 118, -440); p.closePath(); }); forma(c, o.gorra, (p) => p.roundRect(40, -460, 140, 26, 10)); }
        for (const s of [-1, 1]) { forma(c, "#fff", (p) => p.ellipse(s * 44, -420, 27 + (o.sorpresa || 0) * 8, 29 + (o.sorpresa || 0) * 10, 0, 0, 7), 4); c.fillStyle = INK; c.beginPath(); c.arc(s * 44 + 6, -418, 12, 0, 7); c.fill(); }
        forma(c, "#e49a72", (p) => p.ellipse(0, -362, 30, 26, 0, 0, 7));
        const ab = 8 + (o.boca || 0) * 50 + (o.sorpresa || 0) * 30;
        forma(c, "#5a1a22", (p) => p.ellipse(0, -300 + ab * 0.25, 40, ab * 0.5, 0, 0, 7));
        if (o.lentes) { c.lineWidth = 6; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 44, -420, 36, 0, 7); c.stroke(); } }
      }
      // animales del zoológico, siluetas de papel
      function jirafa(c) {
        forma(c, "#e8b04a", (p) => { p.ellipse(0, -260, 130, 70, 0, 0, 7); });
        for (const dx of [-90, -40, 50, 100]) forma(c, "#e8b04a", (p) => p.rect(dx - 12, -230, 24, 230));
        forma(c, "#e8b04a", (p) => { p.moveTo(70, -300); p.lineTo(120, -620); p.lineTo(170, -610); p.lineTo(130, -280); p.closePath(); });
        forma(c, "#e8b04a", (p) => p.ellipse(170, -630, 70, 38, 0.3, 0, 7));
        c.fillStyle = "#9a5a22"; for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(-90 + (k % 5) * 44, -280 + Math.floor(k / 5) * 40, 13, 0, 7); c.fill(); }
        c.fillStyle = INK; c.beginPath(); c.arc(180, -644, 7, 0, 7); c.fill();
      }
      function cebra(c) {
        forma(c, "#fbf7ee", (p) => p.ellipse(0, -170, 130, 70, 0, 0, 7));
        for (const dx of [-90, -40, 50, 100]) forma(c, "#fbf7ee", (p) => p.rect(dx - 12, -130, 24, 130));
        forma(c, "#fbf7ee", (p) => { p.moveTo(90, -200); p.lineTo(170, -320); p.lineTo(220, -290); p.lineTo(140, -170); p.closePath(); });
        forma(c, "#fbf7ee", (p) => p.ellipse(215, -305, 60, 30, 0.6, 0, 7));
        c.strokeStyle = INK; c.lineWidth = 10; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(-90 + k * 36, -230); c.lineTo(-80 + k * 36, -120); c.stroke(); }
      }
      function elefante(c) {
        forma(c, "#a3a8ad", (p) => p.ellipse(0, -230, 190, 140, 0, 0, 7));
        for (const dx of [-110, -40, 50, 120]) forma(c, "#a3a8ad", (p) => p.rect(dx - 28, -140, 56, 140));
        forma(c, "#a3a8ad", (p) => p.ellipse(170, -300, 90, 90, 0, 0, 7));
        forma(c, "#959aa0", (p) => p.ellipse(130, -300, 50, 80, 0, 0, 7));
        forma(c, "#a3a8ad", (p) => { p.moveTo(240, -300); p.quadraticCurveTo(300, -180, 260, -80); p.lineTo(230, -90); p.quadraticCurveTo(260, -180, 210, -280); p.closePath(); });
        c.fillStyle = INK; c.beginPath(); c.arc(200, -330, 9, 0, 7); c.fill();
      }

      // ---------- foto real que se levanta del suelo ----------
      function fotoPalo(g, id, im, t, ta, tb, x, w, cred, rot = -0.03) {
        const k = eBack(prog(t, ta - 0.15, ta + 0.35)), f = 1 - prog(t, tb, tb + 0.4); if (k <= 0 || f <= 0 || !im.width) return;
        const W0 = w, H0 = Math.round(W0 * im.height / im.width);
        g.save(); g.globalAlpha = f;
        recorte(g, id, W0 + 120, H0 + 420, (W0 + 120) / 2, H0 + 330, (c) => {
          forma(c, "#8a5a32", (p) => p.rect(-14, -40, 28, 300));
          c.save(); c.translate(0, -40); c.rotate(rot);
          forma(c, "#f6efe0", (p) => p.rect(-W0 / 2 - 22, -H0 - 96, W0 + 44, H0 + 96 + 10), 3);
          c.drawImage(im, -W0 / 2, -H0 - 74, W0, H0); c.lineWidth = 3; c.strokeStyle = INK; c.strokeRect(-W0 / 2, -H0 - 74, W0, H0);
          c.font = "28px Lilita"; c.textAlign = "center"; c.fillStyle = "#6b5a52"; c.fillText(cred, 0, -26);
          c.fillStyle = "rgba(240,226,180,.9)"; for (const s of [-1, 1]) { c.save(); c.translate(s * (W0 / 2 - 24), -H0 - 92); c.rotate(s * 0.5); c.fillRect(-56, -16, 112, 32); c.restore(); }
          c.restore();
        }, x, GY + 140 + (1 - Math.min(1, k)) * 900, 0, 1, 1);
        g.restore();
      }
      // ---------- un clip dentro de una pantalla de papel en el mundo (televisor en un poste) ----------
      function tele(g, id, clip, t, ta, tb, x, y, cred) {
        const k = eBack(prog(t, ta - 0.2, ta + 0.3)), f = 1 - prog(t, tb, tb + 0.35); if (k <= 0 || f <= 0) return;
        const im = clip[Math.max(0, Math.min(clip.length - 1, Math.floor((t - ta) * 30)))];
        const w = 640, h = 360, yy = y + (1 - Math.min(1, k)) * 1000;
        g.save(); g.globalAlpha = f;
        forma(g, "#8a5a32", (p) => p.rect(x - 14, yy, 28, 420));
        forma(g, "#3a3230", (p) => p.roundRect(x - w / 2 - 30, yy - h - 60, w + 60, h + 60, 26));
        if (im && im.complete && im.width) g.drawImage(im, x - w / 2, yy - h - 30, w, h);
        g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(x - w / 2, yy - h - 30, w, h);
        g.font = "26px Lilita"; g.textAlign = "center"; g.fillStyle = "rgba(255,248,234,.85)"; g.fillText(cred, x, yy - 4 - 0);
        g.restore();
      }

      // ---------- la hacienda ----------
      function hacienda(g, t) {
        if (t > M.quedaron + 0.3) return;
        // el pórtico de papel con la avioneta encima
        recorte(g, "portico", 760, 760, 380, 700, (c) => {
          forma(c, "#fbf7ee", (p) => { p.rect(-300, -420, 90, 420); p.rect(210, -420, 90, 420); p.rect(-300, -470, 600, 90); });
          c.textAlign = "center"; c.textBaseline = "middle"; c.font = "54px Rye"; c.fillStyle = "#1f3f8a"; c.fillText("HACIENDA NÁPOLES", 0, -426);
          // avioneta
          forma(c, "#fbf7ee", (p) => p.ellipse(0, -540, 190, 38, 0, 0, 7));
          forma(c, "#fbf7ee", (p) => p.roundRect(-60, -610, 130, 22, 8));
          forma(c, "#fbf7ee", (p) => { p.moveTo(-170, -560); p.lineTo(-220, -620); p.lineTo(-190, -620); p.lineTo(-130, -560); p.closePath(); });
          c.font = "28px Lilita"; c.fillStyle = INK; c.fillText("HK-617", 40, -540);
        }, PORT, GY - 10, 0, 0.95);
        // los animales aparecen con su palabra y se van en un camión con «gobierno»
        const sale = eIO(prog(t, M.gobierno, M.zoo1 + 0.6));
        const anim = [[jirafa, M.jirafas, HAC + 120, 0.62, "jir"], [cebra, M.cebras, HAC + 330, 0.8, "ceb"], [elefante, M.elefantes, HAC + 560, 0.62, "ele"]];
        for (const [fn, a, x, s, id] of anim) {
          const k = eBack(prog(t, a - 0.2, a + 0.25)); if (k <= 0) continue;
          const xx = x + sale * 1400;
          recorte(g, id, 760, 820, 380, 760, (c) => fn(c), xx, GY + 150 + (1 - Math.min(1, k)) * 800, Math.sin(t * 3 + x) * 0.02, s);
        }
        // camión (aparece con «gobierno» y se lleva a los animales a la derecha)
        const kc = eBack(prog(t, M.gobierno - 0.3, M.gobierno + 0.1));
        if (kc > 0 && sale < 1) recorte(g, "camion", 900, 420, 450, 380, (c) => {
          forma(c, "#3d6fb0", (p) => p.roundRect(-400, -330, 600, 250, 14));
          c.font = "46px Lilita"; c.textAlign = "center"; c.fillStyle = PAPEL; c.fillText("ZOOLÓGICOS", -100, -190);
          forma(c, "#d84a3a", (p) => p.roundRect(210, -280, 170, 200, 18));
          forma(c, "#9fd3f0", (p) => p.rect(260, -260, 90, 70));
          for (const dx of [-280, -80, 290]) { forma(c, "#2a2422", (p) => p.arc(dx, -60, 52, 0, 7)); forma(c, "#9aa3a8", (p) => p.arc(dx, -60, 20, 0, 7), 3); }
        }, HAC + 300 + sale * 1500, GY + 165 + (1 - Math.min(1, kc)) * 700, 0, 0.9);
        // Escobar: aparece con «Escobar», se va hacia abajo con «murió» (sin violencia: se apaga y baja)
        const ke = eBack(prog(t, M.escobar - 0.35, M.escobar + 0.15)), baja = eIO(prog(t, M.murio - 0.1, M.murio + 0.6));
        if (ke > 0 && baja < 1) {
          const x = HAC - 160, y = GY + 160 + (1 - Math.min(1, ke)) * 800 + baja * 900;
          palito(g, x, y - 40);
          recorte(g, "escobarT", 600, 820, 300, 760, (c) => escobarTitere(c, { boca: 0 }), x, y, Math.sin(t * 1.3) * 0.03, 1.0);
        }
        // la cruz de 1993: solo una vela de papel en el lugar donde estaba
        const kv = eBack(prog(t, M.murio + 0.3, M.murio + 0.7));
        if (kv > 0) recorte(g, "vela", 200, 340, 100, 320, (c) => { forma(c, "#fbf7ee", (p) => p.rect(-26, -200, 52, 200)); forma(c, "#ffcf4a", (p) => { p.moveTo(0, -290); p.quadraticCurveTo(36, -230, 0, -206); p.quadraticCurveTo(-36, -230, 0, -290); }, 4); }, HAC - 160, GY + 150, 0, kv * 0.8);
        // el pozo con los cuatro hipopótamos
        recorte(g, "pozo", 900, 260, 450, 130, (c) => forma(c, "#6fb0c9", (p) => p.ellipse(0, 0, 400, 80, 0, 0, 7)), POZO, GY + 70, 0, 1);
        for (let i = 0; i < 4; i++) {
          const a = M.cuatro2 - 0.25 + i * 0.12; const k = eBack(prog(t, a, a + 0.3));
          hipoAgua(g, "pozoH" + i, POZO - 270 + i * 170, GY + 70, 0.75, t, k);
        }
        // la grúa que intenta levantar uno (con «toneladas») y se rompe (con «moverlos»)
        const kg = eBack(prog(t, M.toneladas - 0.5, M.toneladas - 0.1));
        if (kg > 0) {
          const roto = t > M.moverlos;
          const sube = roto ? Math.max(0, 1 - (t - M.moverlos) * 4) * 60 : prog(t, M.toneladas, M.moverlos) * 60;
          recorte(g, "grua", 700, 1100, 350, 1060, (c) => {
            forma(c, "#e9b03a", (p) => p.rect(-30, -1000, 60, 1000));
            forma(c, "#e9b03a", (p) => p.rect(-30, -1000, 520, 50));
            forma(c, "#2a2422", (p) => p.roundRect(-110, -140, 220, 140, 14));
          }, POZO - 520, GY + 160 + (1 - Math.min(1, kg)) * 1300, 0, 0.8);
          const cx = POZO - 520 + 420 * 0.8, cy0 = GY + 160 - 975 * 0.8;
          g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy0 + (1 - Math.min(1, kg)) * 1300); g.lineTo(cx, roto ? cy0 + 260 : GY - 60 - sube); g.stroke();
          if (!roto) recorte(g, "hipoGrua", 640, 420, 320, 360, (c) => hipo(c, {}), cx - 40, GY + 80 - sube, 0, 0.55);
          else {
            const kf = prog(t, M.moverlos, M.moverlos + 0.2);
            recorte(g, "hipoGrua", 640, 420, 320, 360, (c) => hipo(c, { boca: 0.5 }), cx - 40, GY + 80, 0, 0.55);
            if (t < M.moverlos + 1.2) { g.save(); g.globalAlpha = 1 - prog(t, M.moverlos + 0.8, M.moverlos + 1.2);
              recorte(g, "crac", 460, 220, 230, 110, (c) => { forma(c, "#ffd23f", (p) => { for (let a = 0; a < 16; a++) { const r = a % 2 ? 150 : 100, an = (a / 16) * Math.PI * 2; a ? p.lineTo(Math.cos(an) * r * 1.4, Math.sin(an) * r * 0.7) : p.moveTo(Math.cos(an) * r * 1.4, Math.sin(an) * r * 0.7); } p.closePath(); }); c.font = "80px Bagel"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#b3262f"; c.fillText("¡CRAC!", 0, 6); }, cx - 260, GY - 520, -0.08, eBack(kf));
              g.restore(); }
          }
        }
      }

      // ---------- el río: al principio (el final primero) y al final están llenos; en el medio, crecen ----------
      function rio(g, t) {
        // cuántos hipopótamos hay en el río en cada momento
        let n;
        if (t < M.ochenta) n = 26;                                         // el gancho: así está hoy
        else if (t < M.quedaron) n = 0;
        else if (t < M.veintidos - 0.2) n = Math.round(4 + 6 * prog(t, M.quedaron, M.veintidos - 0.2));
        else if (t < M.hoy) n = Math.round(10 + 14 * prog(t, M.veintidos - 0.2, M.nueve + 0.3));
        else n = Math.round(24 + 12 * prog(t, M.hoy, M.doscientos + 0.4));
        for (let i = 0; i < 36; i++) {
          if (i >= n) break;
          const x = RIO - 800 + rnd(i * 7 + 1) * 1600, y = GY + 40 + rnd(i * 3 + 2) * 100;
          const a = t < M.ochenta ? i * 0.03 : (t < M.hoy ? 0 : 0);
          hipoAgua(g, "rioH" + i, x, y, 0.55 + rnd(i) * 0.2, t, t < M.ochenta ? eBack(prog(t, a, a + 0.3)) : 1);
        }
        // dos hipopótamos enteros en la orilla (con «paraíso» se tiran al sol)
        const kp = eBack(prog(t, M.paraiso - 0.2, M.paraiso + 0.3));
        if (kp > 0 || t < M.ochenta) {
          const k = t < M.ochenta ? 1 : kp;
          for (const [i, dx, f] of [[0, 520, -1], [1, 760, 1]]) recorte(g, "orilla" + i, 640, 420, 320, 360, (c) => hipo(c, { boca: Math.max(0, Math.sin(t * 2 + i)) * 0.6 }), RIO + dx, GY + 175 + (1 - Math.min(1, k)) * 700, 0, 0.75, f);
        }
        // «ningún depredador»: un león de papel tachado en un cartel
        const kd = eBack(prog(t, M.depredador - 0.3, M.depredador + 0.1)), fd = prog(t, M.veintidos - 0.5, M.veintidos);
        if (kd > 0 && fd < 1) recorte(g, "leon", 420, 520, 210, 480, (c) => {
          forma(c, "#8a5a32", (p) => p.rect(-12, -160, 24, 160));
          forma(c, "#fff3d6", (p) => p.roundRect(-170, -440, 340, 290, 24));
          forma(c, "#c98a2c", (p) => p.arc(0, -300, 90, 0, 7)); forma(c, "#e9b65a", (p) => p.arc(0, -300, 56, 0, 7));
          c.fillStyle = INK; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 20, -312, 7, 0, 7); c.fill(); }
          c.strokeStyle = "#c62b35"; c.lineWidth = 22; c.beginPath(); c.arc(0, -300, 120, 0, 7); c.moveTo(-85, -385); c.lineTo(85, -215); c.stroke();
        }, RIO + 150, GY + 130 + (1 - Math.min(1, kd)) * 700 + fd * 900, 0.03, 0.9);
        // el visor del gancho: un trípode con cámara en la orilla
        if (t < M.ochenta) recorte(g, "tripode", 520, 900, 260, 820, (c) => {
          c.lineWidth = 12; c.strokeStyle = "#6b4a2b"; for (const a of [-0.25, 0, 0.25]) { c.beginPath(); c.moveTo(0, -360); c.lineTo(Math.sin(a) * 600, 0); c.stroke(); }
          forma(c, "#2f3236", (p) => p.roundRect(-140, -520, 260, 160, 18));
          forma(c, "#2f3236", (p) => p.rect(110, -480, 70, 80)); forma(c, "#9fd3f0", (p) => p.arc(182, -440, 30, 0, 7));
          c.font = "26px Lilita"; c.fillStyle = "#ffd23f"; c.textAlign = "center"; c.fillText("● REC", -10, -430);
        }, VISOR_X, GY + 150, 0, 0.85, -1);
        // los dos clips dentro del mundo: un televisor de papel en un poste junto al río
        tele(g, "tv1", CL_NADAN, t, M.tele1, M.tele1Fin, RIO + 120, GY - 230, "Video: AFP");
        tele(g, "tv2", CL_NOCHE, t, M.tele2, M.tele2Fin, RIO + 420, GY - 230, "Video: AFP");
      }

      // ---------- el veterinario, el mapa y el gobierno ----------
      function intentos(g, t) {
        if (t < M.quedaron || t > M.hoy) return;
        // el veterinario con una jeringa gigante, al lado un hipopótamo que no se deja
        const kv = eBack(prog(t, M.esteril - 0.5, M.esteril - 0.1));
        if (kv > 0) {
          const x = VET - 200, y = GY + 160 + (1 - Math.min(1, kv)) * 800;
          palito(g, x, y - 40);
          recorte(g, "vet", 600, 820, 300, 760, (c) => { persona(c, { cara: "#e2b088", ropa: "#f2f6f8", pelo: "#3b2b22", lentes: true, sorpresa: t > M.alcanzo ? 0.6 : 0 }); forma(c, "#9fd3f0", (p) => p.roundRect(100, -260, 220, 40, 10)); forma(c, "#c9ccd0", (p) => p.rect(320, -246, 70, 12), 3); }, x, y, Math.sin(t * 1.5) * 0.03, 0.9);
          recorte(g, "hipoVet", 640, 420, 320, 360, (c) => hipo(c, { boca: t > M.alcanzo ? 0.8 : 0.2 }), VET + 220, GY + 175 + (1 - Math.min(1, kv)) * 800, 0, 0.7, -1);
          // detrás, una hilera de crías que no para de crecer
          for (let i = 0; i < 5; i++) { const a = M.alcanzo - 0.3 + i * 0.12, k = eBack(prog(t, a, a + 0.3)); if (k <= 0) continue; recorte(g, "cria" + i, 640, 420, 320, 360, (c) => hipo(c, { col: "#b6a2b0" }), VET + 30 + i * 120, GY + 40 + (1 - Math.min(1, k)) * 600, 0, 0.32, -1); }
        }
        // el mapa del mundo: aviones de papel que salen y vuelven con «NO»
        const km = eBack(prog(t, M.paises - 1.2, M.paises - 0.7));
        if (km > 0) {
          recorte(g, "mapa", 760, 620, 380, 580, (c) => {
            forma(c, "#8a5a32", (p) => { p.rect(-200, -160, 22, 160); p.rect(178, -160, 22, 160); });
            forma(c, "#fff3d6", (p) => p.roundRect(-340, -560, 680, 420, 22));
            c.fillStyle = "#9cc58a"; c.strokeStyle = INK; c.lineWidth = 4;
            for (const [x, y, rx, ry] of [[-200, -400, 90, 60], [-150, -270, 50, 70], [10, -420, 70, 50], [40, -290, 60, 80], [200, -400, 110, 60], [230, -260, 60, 40]]) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.stroke(); }
            c.fillStyle = "#c62b35"; c.beginPath(); c.arc(-170, -300, 14, 0, 7); c.fill();
          }, MAPA, GY + 150 + (1 - Math.min(1, km)) * 800, 0, 0.95);
          for (let i = 0; i < 4; i++) {
            const a = M.paises - 0.5 + i * 0.15, k = eBack(prog(t, M.ninguno - 0.1 + i * 0.12, M.ninguno + 0.2 + i * 0.12)); if (t < a) continue;
            const tx = [-70, 60, 220, 230][i] * 0.95, ty = [-420, -290, -400, -260][i] * 0.95;
            const ida = eIO(prog(t, a, a + 0.5));
            const px = MAPA - 160 + (tx + 160) * ida, py = GY + 150 - 285 + (ty + 285) * ida;
            if (k <= 0) recorte(g, "avion" + i, 160, 120, 80, 60, (c) => forma(c, "#fbf7ee", (p) => { p.moveTo(-60, 0); p.lineTo(60, -10); p.lineTo(-30, 30); p.closePath(); }, 4), px, py, -0.2, 0.9);
            else recorte(g, "no" + i, 200, 140, 100, 70, (c) => { forma(c, "#c62b35", (p) => p.roundRect(-70, -40, 140, 80, 14)); c.font = "56px Bagel"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = PAPEL; c.fillText("NO", 0, 4); }, MAPA + tx, GY + 150 + ty, -0.08 + i * 0.05, eBack(k) * 0.9);
          }
        }
      }
      function gobierno(g, t) {
        if (t < M.ninguno - 0.5 || t > M.hoy) return;
        const k = eBack(prog(t, M.abril - 0.9, M.abril - 0.4));
        if (k <= 0) return;
        const y = GY + 150 + (1 - Math.min(1, k)) * 900;
        recorte(g, "capitolio", 900, 760, 450, 720, (c) => {
          forma(c, "#efe6cf", (p) => { p.moveTo(-380, -480); p.lineTo(0, -640); p.lineTo(380, -480); p.closePath(); });
          forma(c, "#efe6cf", (p) => p.rect(-360, -480, 720, 480));
          for (let i = 0; i < 6; i++) forma(c, "#fbf7ee", (p) => p.rect(-300 + i * 112, -440, 46, 400), 4);
          c.font = "44px Rye"; c.textAlign = "center"; c.fillStyle = INK; c.fillText("GOBIERNO", 0, -530);
          // bandera de Colombia
          forma(c, "#8a5a32", (p) => p.rect(-6, -800, 12, 170), 3);
          c.fillStyle = "#fcd116"; c.fillRect(6, -800, 150, 50); c.fillStyle = "#003893"; c.fillRect(6, -750, 150, 25); c.fillStyle = "#ce1126"; c.fillRect(6, -725, 150, 25); c.strokeRect(6, -800, 150, 100);
        }, GOB, y, 0, 0.95);
        // el calendario que pasa de ABRIL a JULIO
        const jul = t >= M.julio - 0.1, flip = prog(t, M.julio - 0.25, M.julio);
        recorte(g, "cal", 360, 420, 180, 400, (c) => {
          forma(c, "#8a5a32", (p) => p.rect(-10, -130, 20, 130));
          forma(c, "#fbf7ee", (p) => p.roundRect(-150, -390, 300, 270, 16));
          forma(c, "#c62b35", (p) => p.roundRect(-150, -390, 300, 80, 16));
          c.font = "56px Bagel"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = PAPEL; c.fillText(jul ? "JULIO" : "ABRIL", 0, -348);
          c.font = "92px Lilita"; c.fillStyle = INK; c.fillText("2026", 0, -214);
        }, GOB - 560, y, 0, 0.9, 1);
        // la ministra (abril) y el ministro nuevo (julio): personajes sin dibujar a nadie real, solo cargos
        const kmin = eBack(prog(t, M.ministro - 0.4, M.ministro));
        if (kmin > 0) {
          const hb = Math.abs(Math.sin(t * 11)) * prog(t, M.ministro, M.letal) * (1 - prog(t, M.letal + 0.2, M.letal + 0.5));
          const x = GOB + 360, yy = GY + 160 + (1 - Math.min(1, kmin)) * 800;
          palito(g, x, yy - 40);
          recorte(g, "minNuevo", 600, 820, 300, 760, (c) => persona(c, { cara: "#efc7a0", ropa: "#2f3f5a", pelo: "#5a4a3a", boca: hb * 0.6 }), x, yy, Math.sin(t * 1.2) * 0.03, 0.9);
        }
      }

      // ---------- sellos y cifras de cada giro (arriba, dentro del cuadro) ----------
      function sello(g, t, ta, tb, txt, col, sub) {
        const k = eBack(prog(t, ta - 0.1, ta + 0.2)), f = 1 - prog(t, tb, tb + 0.3); if (k <= 0 || f <= 0) return;
        g.save(); g.globalAlpha = f; g.translate(540, 360); g.rotate(-0.05); g.scale(k, k);
        g.font = txt.length > 6 ? "104px Bagel" : "170px Bagel"; g.textAlign = "center"; g.textBaseline = "middle";
        const w = Math.min(940, g.measureText(txt).width + 90), h = txt.length > 6 ? 170 : 230;
        g.fillStyle = PAPEL; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 26); g.fill(); g.stroke();
        g.fillStyle = col; g.fillText(txt, 0, 8);
        if (sub) { g.font = "46px Lilita"; g.fillStyle = INK; g.fillText(sub, 0, h / 2 + 46); }
        g.restore();
      }
      function sellos(g, t) {
        sello(g, t, M.cuatro, M.cuatro + 1.0, "4", "#b3262f", "así empezó");
        sello(g, t, M.tres, M.tres + 1.3, "1993", "#1f3f8a");
        sello(g, t, M.nueve, M.invasora + 0.2, "169", "#b3262f", "en 2022");
        sello(g, t, M.invasora, M.invasora + 1.2, "INVASORA", "#b3262f");
        sello(g, t, M.ninguno, M.ninguno + 1.1, "0 PAÍSES", "#b3262f");
        sello(g, t, M.ochenta2, M.ochenta2 + 1.2, "80", "#b3262f", "a sacrificar");
        sello(g, t, M.letal + 0.05, M.letal + 1.1, "NO", "#1f6f3a", "control letal");
        sello(g, t, M.doscientos, M.doscientos + 1.4, "+200", "#b3262f", "hoy");
        // al final, el contador 2035 que sube hasta mil
        const kc = prog(t, M.cinco - 0.2, M.milFin);
        if (t > M.cinco - 0.3) { const v = Math.round(200 + 800 * eOut(kc)); sello(g, t, M.cinco - 0.2, M.fin + 5, v >= 1000 ? "1.000" : String(v), "#b3262f", "en 2035"); }
      }

      // el visor del gancho: el clip real del río a través de la cámara del trípode
      function visor(g, t) {
        const entra = eOut(prog(t, M.visorIn, M.visorIn + 0.45)), sale = eOut(prog(t, M.visorOut, M.visorOut + 0.45));
        if (entra <= 0 || sale >= 1) return;
        const im = CL_RIO[Math.min(CL_RIO.length - 1, Math.floor((t - M.visorIn) * 30))];
        g.save(); g.beginPath(); g.arc(540, 860, 30 + entra * 1150, 0, 7); g.clip();
        g.globalAlpha = 1 - sale; const s = 1 + 0.5 * sale;
        g.translate(540, 860); g.scale(s, s);
        g.fillStyle = "#15100f"; g.fillRect(-900, -1400, 1800, 2800);
        const w = 1000, h = 562;
        g.save(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 40); g.clip();
        if (im && im.complete && im.width) g.drawImage(im, -w / 2, -h / 2, w, h);
        g.restore();
        g.lineWidth = 14; g.strokeStyle = PAPEL; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 40); g.stroke();
        g.strokeStyle = "rgba(255,248,234,.8)"; g.lineWidth = 6;
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.moveTo(sx * (w / 2 - 40), sy * (h / 2 - 90)); g.lineTo(sx * (w / 2 - 40), sy * (h / 2 - 40)); g.lineTo(sx * (w / 2 - 90), sy * (h / 2 - 40)); g.stroke(); }
        g.font = "30px Lilita"; g.fillStyle = "rgba(255,248,234,.75)"; g.textAlign = "center"; g.fillText("Video: AFP · río Magdalena", 0, h / 2 + 50);
        g.restore();
      }
      function reales(g, t) {
        fotoPalo(g, "fEsc", F_ESC, t, M.escobar, M.napoles - 0.15, HAC + 180, 300, "Foto: Policía de Medellín, 1976 · Wikimedia");
        fotoPalo(g, "fPort", F_PORT, t, M.napoles, M.cuatro2 - 0.6, PORT - 470, 360, "Foto: XalD · Wikimedia (CC BY 3.0)", 0.03);
      }
