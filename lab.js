// ═════════════════════════ 광합성과 세포 호흡 실험실 ═════════════════════════
const INFO = {
  chl: "<b>엽록체</b> — 광합성이 일어나는 곳. 두 겹의 막(외막·내막) 안에 납작한 주머니인 <b>틸라코이드</b>가 쌓인 <b>그라나</b>와, 그 사이를 채운 <b>스트로마</b>가 있다. 틸라코이드 막에서 <b>명반응</b>, 스트로마에서 <b>탄소 고정 반응(캘빈 회로)</b>이 일어난다.",
  grana: "<b>그라나</b> — 틸라코이드가 동전처럼 쌓인 것. 틸라코이드 막에 엽록소가 든 광계, 전자 전달계, ATP 합성 효소가 있어 <b>명반응</b>이 일어난다.",
  mito: "<b>미토콘드리아</b> — 세포 호흡이 일어나는 곳. 외막과, 안쪽으로 주름진 <b>내막(크리스타)</b>이 있다. 내막 안쪽은 <b>기질(매트릭스)</b>이다. 기질에서 피루브산 산화와 TCA 회로, 내막에서 전자 전달계와 산화적 인산화가 일어난다.",
  cristae: "<b>크리스타</b> — 미토콘드리아 내막이 안쪽으로 접힌 부분. 표면적이 넓어 전자 전달계와 ATP 합성 효소가 많이 들어 있다.",
  cyto: "<b>세포질</b> — 해당 과정(포도당 → 피루브산 2분자)이 일어나는 곳. 산소가 없어도 일어난다.",
  co2: "<b>이산화 탄소(CO₂)</b> — 광합성의 재료이고 세포 호흡의 생성물이다. 잎의 기공으로 드나든다.",
  h2o: "<b>물(H₂O)</b> — 광합성 명반응에서 분해되어 O₂, H⁺, 전자를 내놓는다. 세포 호흡에서는 전자 전달계 끝에서 O₂가 전자와 H⁺를 받아 물이 된다.",
  o2: "<b>산소(O₂)</b> — 광합성에서 물이 분해되어 나온다. 세포 호흡에서는 전자 전달계의 <b>최종 전자 수용체</b>이다.",
  glu: "<b>포도당(C₆H₁₂O₆)</b> — 광합성으로 만들어진 유기물. 세포 호흡에서 분해되고, 그 에너지의 일부가 ATP에 저장된다.",
  pyr: "<b>피루브산(3탄소 화합물)</b> — 해당 과정에서 포도당 1분자가 분해되어 2분자가 생긴다. 산소가 있으면 미토콘드리아 기질로 들어간다.",
  atp: "<b>ATP(아데노신 삼인산)</b> — 아데닌과 리보스(합쳐서 아데노신)에 인산 3개가 결합한 물질. 끝의 인산 결합이 끊어져 ADP와 인산이 될 때 에너지(약 7.3 kcal/mol)가 나와 생명 활동에 쓰인다.",
  adp: "<b>ADP(아데노신 이인산)</b> — ATP에서 인산 1개가 떨어진 것. 세포 호흡이나 명반응에서 나온 에너지로 다시 인산과 결합해 ATP가 된다.",
  pi: "<b>인산(Pi)</b> — ATP가 분해될 때 떨어져 나오고, ATP를 합성할 때 다시 결합한다.",
  sun: "<b>빛에너지</b> — 엽록소가 흡수하여 화학 에너지로 바꾼다. 생태계로 들어오는 에너지의 근원이다.",
  wall: "<b>세포벽과 세포막</b> — 식물 세포는 세포막 바깥에 단단한 세포벽이 있다.",
  heat: "<b>열에너지</b> — 포도당의 에너지 중 ATP에 저장되지 못한 나머지(약 60 %)는 열로 방출된다.",
  carbon: "<b>탄소 원자</b> — 공 하나가 탄소 원자 1개이다. 탄소 골격만 나타내고 수소·산소·인산은 생략했다. 탄소 수가 어떻게 바뀌는지 따라가 보자.",
  nadph: "<b>NADPH</b> — 명반응에서 NADP⁺가 전자 2개와 H⁺를 받아 만들어진다. 캘빈 회로에서 3PG를 G3P로 환원하는 데 쓰인다.",
  nadp: "<b>NADP⁺</b> — 전자를 받기 전의 전자 운반체. 명반응에서 전자를 받아 NADPH가 된다.",
  nadh: "<b>NADH</b> — 해당 과정, 피루브산 산화, TCA 회로에서 NAD⁺가 전자를 받아 만들어진다. 전자 전달계에 전자를 넘겨준다(NADH 1분자 → ATP 약 2.5분자).",
  nad: "<b>NAD⁺</b> — 전자를 받기 전의 전자 운반체. 탈수소 효소의 작용으로 수소(전자)를 받아 NADH가 된다.",
  fadh: "<b>FADH₂</b> — TCA 회로에서 FAD가 전자를 받아 만들어진다. 전자 전달계에 전자를 넘겨준다(FADH₂ 1분자 → ATP 약 1.5분자).",
  fad: "<b>FAD</b> — 전자를 받기 전의 전자 운반체. TCA 회로에서 전자를 받아 FADH₂가 된다.",
  coa: "<b>조효소 A(CoA)</b> — 피루브산이 산화되어 생긴 아세틸기(2탄소)와 결합해 <b>아세틸 CoA</b>를 만든다. 시트르산이 만들어질 때 다시 떨어져 나온다.",
  hp: "<b>수소 이온(H⁺)</b> — 전자 전달계가 막 한쪽으로 퍼 올려 농도 차이(농도 기울기)를 만든다. H⁺가 ATP 합성 효소를 지나 되돌아올 때 ATP가 합성된다(<b>화학 삼투</b>).",
  ele: "<b>전자(e⁻)</b> — 전자 운반체를 차례로 지나면서 에너지를 조금씩 내놓는다. 이 에너지로 H⁺를 막 너머로 퍼 올린다.",
  photon: "<b>빛</b> — 광계의 엽록소가 흡수한다. 반응 중심 엽록소(P680, P700)의 전자가 에너지를 얻어 높은 에너지 상태가 된다.",
  syn: "<b>ATP 합성 효소</b> — 막에 박힌 통로 단백질. H⁺가 농도가 높은 쪽에서 낮은 쪽으로 통로를 지나면 회전자가 돌고, 머리 부분에서 ADP와 인산이 결합해 <b>ATP</b>가 만들어진다.",
};
const XQ = B.Quaternion.RotationAxis(new V(0, 0, 1), -Math.PI / 2);
const XQn = () => XQ.clone();
function merge(parts) { return B.Mesh.MergeMeshes(parts, true, true, undefined, false, true); }
function keepMat(mesh) { mesh._mm = mesh.material; return mesh; }
function dynMerged(mesh, n, info) { const d = new Dyn(mesh, n, "#ffffff", info); d.m.material = mesh._mm || d.m.material; return d; }
const jit = (t, ph, a) => new V(Math.sin(t * 1.3 + ph) * a, Math.cos(t * 1.1 + ph * 1.7) * a, Math.sin(t * 0.9 + ph * 2.3) * a);
function kf(keys, t) {   // 시각표: [[시각, 위치], …] 사이를 부드럽게 잇는다
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [ta, a] = keys[i - 1], [tb, b] = keys[i]; return V.Lerp(a, b, smooth(ta, tb, t)); }
  return keys[keys.length - 1][1];
}
const v3 = (x, y, z = 0) => new V(x, y, z);

// ── 원자·분자 모양 ──
const CC = "#8d97ab", OC = "#ff4d4d", HC = "#f2f4f8", PC = "#ffb02e";
function atom(hex, d, p) { const s = B.MeshBuilder.CreateSphere("at", { diameter: d, segments: 10 }, scene); s.position = p; s.material = M(hex, { e: 0.32 }); return s; }
function stick(a, b, r = 0.07, hex = "#c9d3e0") { const d = b.subtract(a), c = B.MeshBuilder.CreateCylinder("sk", { height: d.length(), diameter: r * 2, tessellation: 8 }, scene); c.position = V.Center(a, b); c.rotationQuaternion = upTo(d, new B.Quaternion()); c.material = M(hex, { e: 0.25 }); return c; }
function co2Mesh() { return keepMat(merge([atom(CC, 0.5, V.Zero()), atom(OC, 0.46, v3(-0.6, 0)), atom(OC, 0.46, v3(0.6, 0))])); }
function h2oMesh() { return keepMat(merge([atom(OC, 0.52, V.Zero()), atom(HC, 0.32, v3(0.42, 0.3)), atom(HC, 0.32, v3(-0.42, 0.3))])); }
function o2Mesh() { return keepMat(merge([atom(OC, 0.5, v3(-0.27, 0)), atom(OC, 0.5, v3(0.27, 0))])); }
function glucoseMesh() {
  const P = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 2 + (k * Math.PI) / 3; P.push(v3(Math.cos(a) * 0.62, Math.sin(a) * 0.62)); }
  const parts = P.map((p, k) => atom(k === 0 ? OC : CC, k === 0 ? 0.36 : 0.4, p));
  for (let k = 0; k < 6; k++) parts.push(stick(P[k], P[(k + 1) % 6], 0.06));
  const ex = P[1].scale(1.75); parts.push(atom(CC, 0.4, ex), stick(P[1], ex, 0.06));
  return keepMat(merge(parts));
}
function atpMesh(nP = 3) {
  const parts = [];
  const prism = (d, tess, p, hex) => { const c = B.MeshBuilder.CreateCylinder("pr", { height: 0.2, diameter: d, tessellation: tess }, scene); c.rotation.x = Math.PI / 2; c.position = p; c.material = M(hex, { e: 0.35 }); parts.push(c); };
  prism(0.6, 6, v3(-0.95, 0.3), "#5f8bff"); prism(0.5, 5, v3(-1.42, 0.3), "#5f8bff");
  prism(0.58, 5, v3(-0.45, -0.14), "#ff8fb8"); parts.push(stick(v3(-0.75, 0.1), v3(-0.6, 0), 0.06));
  let last = v3(-0.45, -0.14);
  for (let k = 0; k < nP; k++) { const p = v3(0.05 + k * 0.46, -0.14); parts.push(stick(last, p, 0.06), atom(PC, 0.4, p)); last = p; }
  const m = keepMat(merge(parts)); m.position.x = 0; return m;
}
function piMesh() { return keepMat(merge([atom(PC, 0.4, V.Zero())])); }
function carrierMesh(hex, nH) {   // 전자 운반체(NAD⁺/NADH, NADP⁺/NADPH, FAD/FADH₂)
  const a = v3(-0.32, 0), b = v3(0.32, 0.05), parts = [atom(hex, 0.62, a), atom(hex, 0.5, b), stick(a, b, 0.13, hex)];
  for (let k = 0; k < nH; k++) parts.push(atom(HC, 0.3, v3(0.5 + k * 0.05, 0.38, k ? 0.2 : -0.2)));
  return keepMat(merge(parts));
}
const NADH = () => carrierMesh("#b58cff", 1), NAD = () => carrierMesh("#6f5a99", 0);
const NADPH = () => carrierMesh("#e08cff", 1), NADP = () => carrierMesh("#8a5a99", 0);
const FADH = () => carrierMesh("#ffd24a", 2), FAD = () => carrierMesh("#9c8a3a", 0);

// ── 움직이는 분자 묶음: 앞 모양(A) → ts 에 뒤 모양(B)로 바뀐다 ──
class Swap {
  constructor(mA, mB, items, infoA, infoB, sA = 1, sB = 1) {
    this.it = items; this.sA = sA; this.sB = sB;
    this.A = mA ? dynMerged(mA, items.length, infoA) : null; this.B = mB ? dynMerged(mB, items.length, infoB || infoA) : null;
  }
  update(t) {
    const { A, B } = this;
    this.it.forEach((o, i) => {
      const t0 = o.t0 ?? -1, t1 = o.t1 ?? 1e9, ts = o.ts ?? 1e9, vis = t >= t0 && t < t1;
      const p = kf(o.keys, t).add(jit(t, i * 1.7 + (o.ph || 0), o.j ?? 0.07)), d = o.d || null;
      const kIn = smooth(t0, t0 + 0.35, t), kOut = o.t1 != null ? 1 - smooth(t1 - 0.35, t1, t) : 1;
      if (A) { if (vis && t < ts) A.set(i, p, d, this.sA * kIn * (o.ts != null && !B ? 1 - smooth(ts - 0.3, ts, t) : 1) * kOut); else A.hide(i); }
      if (B) { if (vis && t >= ts) B.set(i, p, d, this.sB * (0.4 + 0.6 * smooth(ts, ts + 0.35, t)) * kOut); else B.hide(i); }
    });
    if (A) A.flush(); if (B) B.flush();
  }
}

// ── 탄소 골격: 공 하나 = 탄소 원자 1개. 배치(layout)가 바뀌면 공이 새 자리로 옮겨 간다 ──
function chainOff(j, n, shape) {
  if (shape === "ring") { const a = Math.PI / 2 - (j * Math.PI) / 3; return v3(Math.cos(a) * 0.66, Math.sin(a) * 0.66); }
  return v3((j - (n - 1) / 2) * 0.54, j % 2 ? 0.17 : -0.17);
}
function layout(groups) {   // groups: [{ cs:[탄소 번호], at:(t)=>V, hex, shape, s }]
  const map = {};
  groups.forEach((g) => { const c = rgbOf(g.hex); g.cs.forEach((id, j) => (map[id] = { g, j, c })); });
  return (id, t) => { const m = map[id]; if (!m) return null; return { p: m.g.at(t).add(chainOff(m.j, m.g.cs.length, m.g.shape)), col: m.c, s: m.g.s ?? 1 }; };
}
class Carbons {
  constructor(n, d = 0.46) { this.n = n; this.d = d; this.L = []; this.D = new Dyn(sphereM(12), n, "#ffffff", INFO.carbon); }
  add(t0, t1, f) { this.L.push({ t0, t1, f }); return this; }
  update(t) {
    let k = 0; for (let i = 0; i < this.L.length; i++) if (t >= this.L[i].t0) k = i;
    const cur = this.L[k], prev = k > 0 ? this.L[k - 1] : null, u = prev ? smooth(cur.t0, cur.t1, t) : 1;
    for (let c = 0; c < this.n; c++) {
      const b = cur.f(c, t), a = prev && u < 1 ? prev.f(c, t) : null;
      if (!a && !b) { this.D.hide(c); continue; }
      let p, col, s;
      if (a && b) { p = V.Lerp(a.p, b.p, u); col = a.col.map((x, i) => lerp(x, b.col[i], u)); s = lerp(a.s, b.s, u); }
      else if (b) { p = b.p; col = b.col; s = b.s * (prev ? u : 1); } else { p = a.p; col = a.col; s = a.s * (1 - u); }
      if (s < 0.02) { this.D.hide(c); continue; }
      this.D.set(c, p.add(jit(t, c * 2.1, 0.04)), null, this.d * s); this.D.setCol(c, col);
    }
    this.D.flush(true);
  }
}
// 탄소에 붙는 산소 2개(CO₂로 빠져나갈 때)
class CO2Tags {
  constructor(C, list) { this.C = C; this.list = list; this.D = new Dyn(sphereM(10), list.length * 2, OC, INFO.co2); this.D.m.material = M(OC, { e: 0.32 }); }
  update(t) {
    this.list.forEach((o, i) => {
      const k = smooth(o.t, o.t + 0.5, t), c = this.C.D;
      if (k < 0.02) { this.D.hide(2 * i); this.D.hide(2 * i + 1); return; }
      const p = V.FromArray(c.mat, o.id * 16 + 12);
      this.D.set(2 * i, p.add(v3(-0.58, 0)), null, 0.42 * k); this.D.set(2 * i + 1, p.add(v3(0.58, 0)), null, 0.42 * k);
    });
    this.D.flush();
  }
}
// 둥근 고리(회로) + 방향 화살
function cycleRing(c, R, hex, dirCW = true, nArr = 6, info) {
  const tor = B.MeshBuilder.CreateTorus("ring", { diameter: 2 * R, thickness: 0.16, tessellation: 96 }, scene); tor.rotation.x = Math.PI / 2; tor.position = c.clone(); tor.material = M(hex, { a: 0.55, e: 0.5 }); if (info) tor.metadata = { info }; else tor.isPickable = false;
  for (let k = 0; k < nArr; k++) {
    const a = Math.PI / 2 - Math.PI / nArr - (k * 2 * Math.PI) / nArr, tg = dirCW ? v3(Math.sin(a), -Math.cos(a)) : v3(-Math.sin(a), Math.cos(a));
    const cn = B.MeshBuilder.CreateCylinder("ar", { height: 0.6, diameterTop: 0, diameterBottom: 0.5, tessellation: 12 }, scene);
    cn.position = c.add(v3(Math.cos(a) * R, Math.sin(a) * R)); cn.rotationQuaternion = upTo(tg, new B.Quaternion()); cn.material = M(hex, { e: 0.6 }); cn.isPickable = false;
  }
  return tor;
}
const onRing = (c, R, deg) => c.add(v3(Math.cos((deg * Math.PI) / 180) * R, Math.sin((deg * Math.PI) / 180) * R));
const arcAt = (c, R, keys) => (t) => { const d = kfN(keys, t); return onRing(c, R, d); };
function kfN(keys, t) { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], smooth(keys[i - 1][0], keys[i][0], t)); return keys[keys.length - 1][1]; }

// ── 세포 소기관 ──
function buildChloroplast(c, sc = 1) {
  seed = 11;
  const out = lumpy(1, 1.7, 0.03); out.scaling = new V(9.5, 4.4, 5).scale(sc); out.position = c.clone(); out.material = memOwn("chlO", "#8fe39a", "#3fbf5a", 0.22); out.metadata = { info: INFO.chl };
  const inn = lumpy(1, 2.1, 0.03); inn.scaling = new V(9.0, 4.0, 4.6).scale(sc); inn.position = c.clone(); inn.material = M("#bdf0b0", { a: 0.1, e: 0.4 }); inn.isPickable = false;
  const st = [[-3.1, -0.8], [-1.7, 0.9], [-0.3, -1.0], [1.1, 0.8], [2.5, -0.7], [3.4, 0.9], [-2.4, -0.1], [0.4, 0.2], [1.9, 0.1]];
  const nS = 6, D = new Dyn(cylM(22), st.length * nS, "#2fbf5a", INFO.grana);
  st.forEach(([x, z], i) => { const h = (i % 3) - 1; for (let k = 0; k < nS; k++) { D.set(i * nS + k, c.add(new V(x, -0.55 + k * 0.21 + h * 0.15, z).scale(sc)), null, 1.12 * sc, 0.16 * sc, 1.12 * sc); D.setCol(i * nS + k, rgbOf(k % 2 ? "#2fbf5a" : "#1f9e4a")); } });
  D.flush(true);
  const pairs = [[0, 6], [6, 1], [1, 7], [2, 7], [7, 3], [3, 8], [8, 4], [4, 5], [6, 2], [8, 5]];
  const L = new Dyn(cylM(8), pairs.length, "#6fd88a", INFO.grana);
  pairs.forEach(([a, b], i) => { const A = c.add(new V(st[a][0], 0, st[a][1]).scale(sc)), Bp = c.add(new V(st[b][0], 0, st[b][1]).scale(sc)); L.set(i, V.Center(A, Bp), Bp.subtract(A), 0.12 * sc, V.Distance(A, Bp), 0.12 * sc); });
  L.flush();
  return { out };
}
function buildMito(c, len, R, fins, finSkip = () => false) {
  const out = B.MeshBuilder.CreateCapsule("mo", { radius: R, height: len, tessellation: 40, subdivisions: 4 }, scene); out.rotationQuaternion = XQn(); out.position = c.clone(); out.material = memOwn("mtO", "#ffb08a", "#ff7a5a", 0.2); out.metadata = { info: INFO.mito };
  const ri = R * 0.85;
  const inn = B.MeshBuilder.CreateCapsule("mi", { radius: ri, height: len - R * 0.3, tessellation: 40, subdivisions: 4 }, scene); inn.rotationQuaternion = XQn(); inn.position = c.clone(); inn.material = memOwn("mtI", "#ffcf9a", "#ff9a5a", 0.14); inn.metadata = { info: INFO.mito };
  const x0 = c.x - len / 2 + R * 0.9, x1 = c.x + len / 2 - R * 0.9;
  for (let i = 0; i < fins; i++) {
    const x = x0 + ((i + 0.5) * (x1 - x0)) / fins, top = i % 2 === 0; if (finSkip(x, top)) continue;
    const h = ri * 1.05, f = B.MeshBuilder.CreateCapsule("fin", { radius: 0.2, height: h, tessellation: 16 }, scene);
    f.scaling.z = (ri * 1.45) / 0.4; f.position = new V(x, c.y + (top ? 1 : -1) * (ri - h / 2 + 0.05), c.z); f.material = M("#ff9a72", { a: 0.5, e: 0.3 }); f.metadata = { info: INFO.cristae };
  }
  return { out, inn };
}
function roundRect(x0, x1, y0, y1, r, z = 0, n = 10) {
  const P = [], corner = (cx, cy, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (Math.PI / 2); P.push(new V(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z)); } };
  corner(x1 - r, y1 - r, 0); corner(x0 + r, y1 - r, Math.PI / 2); corner(x0 + r, y0 + r, Math.PI); corner(x1 - r, y0 + r, 1.5 * Math.PI); P.push(P[0].clone());
  return P;
}
function photonDyn(n) { const D = new Dyn(cylM(8), n, "#fff3a0", INFO.photon, own("ph", "#fff3a0", 1)); glowMesh(D.m); return D; }
function shootPhotons(D, list, t, dur = 0.9) {   // list: [{ s: 출발, e: 도착, t: 출발 시각 }]
  list.forEach((o, i) => { const u = (t - o.t) / dur; if (u < 0 || u > 1) { D.hide(i); return; } const d = o.e.subtract(o.s); D.set(i, o.s.add(d.scale(u)), d, 0.17, 2.0, 0.17); });
  D.flush();
}

// ═════════════════════════ ① 에너지 전환 한눈에 ═════════════════════════
const N1 = {};
const C1 = v3(-8, 0.8), M1 = v3(8, -0.6);
const ST1 = [
  { n: "빛에너지 흡수", t0: 0, t1: 4.5, d: "잎의 세포에서 <b>엽록체</b>가 빛에너지를 흡수한다. 같은 세포 안에 세포 호흡을 하는 <b>미토콘드리아</b>도 있다." },
  { n: "광합성", t0: 4.5, t1: 11, d: "엽록체는 <b>CO₂</b>(기공으로)와 <b>H₂O</b>(물관으로)를 재료로, 빛에너지를 이용해 <b>포도당</b>을 만들고 <b>O₂</b>를 내보낸다. 빛에너지 → 화학 에너지(동화 작용)." },
  { n: "해당 과정", t0: 11, t1: 15, d: "포도당은 세포질에서 <b>피루브산 2분자</b>로 분해된다(해당 과정). 이때 ATP가 조금 만들어진다." },
  { n: "세포 호흡", t0: 15, t1: 22, d: "피루브산과 O₂가 미토콘드리아로 들어가 <b>CO₂와 H₂O</b>로 완전히 분해된다. 나온 에너지의 일부는 <b>ATP</b>에 저장되고 나머지는 <b>열</b>로 방출된다(이화 작용)." },
  { n: "ATP의 사용", t0: 22, t1: 27.5, d: "ATP가 <b>ADP + 인산</b>으로 분해될 때 나온 에너지가 근육 운동, 물질 합성, 능동 수송 같은 생명 활동에 쓰인다. ADP는 다시 미토콘드리아에서 ATP가 된다." },
  { n: "물질은 순환, 에너지는 흐름", t0: 27.5, t1: 32, d: "세포 호흡에서 나온 CO₂와 H₂O는 다시 광합성의 재료가 된다(<b>물질은 순환</b>). 에너지는 빛 → 포도당 → ATP → 생명 활동·열로 <b>한 방향으로 흐른다</b>." }];
const inChl = () => C1.add(new V(rr(-3, 3), rr(-1, 1), rr(-1.2, 1.2)));
const inMito = () => M1.add(new V(rr(-2.6, 2.6), rr(-0.8, 0.8), rr(-0.8, 0.8)));
function buildOverview() {
  seed = 5;
  // 세포벽·세포막
  tube(roundRect(-16.5, 16.5, -7.6, 7.6, 2.2, 0), () => 0.22, M("#7be38a", { e: 0.4 }), INFO.wall, 8);
  tube(roundRect(-15.9, 15.9, -7.0, 7.0, 1.8, 0), () => 0.08, M("#ffd6a0", { e: 0.4 }), INFO.wall, 6);
  const bg = B.MeshBuilder.CreatePlane("cy", { width: 32, height: 14.4 }, scene); bg.position.z = 3.5; bg.material = M("#1b3a48", { a: 0.35, e: 0.5 }); bg.metadata = { info: INFO.cyto };
  N1.chl = buildChloroplast(C1);
  N1.mito = buildMito(M1, 8.6, 2.3, 6);
  // 해
  const sun = B.MeshBuilder.CreateSphere("sun", { diameter: 3, segments: 24 }, scene); sun.position = v3(-15, 11.5, 2); sun.material = own("sun", "#ffe27a", 1); sun.metadata = { info: INFO.sun }; glowMesh(sun);
  N1.ph = []; for (let i = 0; i < 40; i++) N1.ph.push({ s: sun.position.add(new V(rr(-0.6, 0.6), rr(-0.6, 0.6), rr(-0.6, 0.6))), e: inChl(), t: 0.2 + i * 0.27 });
  N1.phD = photonDyn(N1.ph.length);
  const items = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  N1.co2in = new Swap(co2Mesh(), null, items(6, (k) => ({ keys: [[4.6 + k * 0.2, v3(-19, -3 + k * 0.9, rr(-1, 1))], [7.4 + k * 0.2, inChl()]], t1: 9 + k * 0.1, d: randDir() })), INFO.co2);
  N1.h2oin = new Swap(h2oMesh(), null, items(6, (k) => ({ keys: [[4.8 + k * 0.2, v3(-11 + k * 0.8, -10.5, rr(-1, 1))], [7.6 + k * 0.2, inChl()]], t1: 9 + k * 0.1, d: randDir() })), INFO.h2o);
  N1.o2 = new Swap(o2Mesh(), null, items(6, (k) => { const s = inChl(); return k < 3
    ? { keys: [[8.6 + k * 0.15, s], [10.8, v3(-1.5 + k * 1.1, 4.4, rr(-1, 1))], [15.6, v3(-1.5 + k * 1.1, 4.4, 0)], [17.8, inMito()]], t0: 8.6 + k * 0.15, t1: 19.2, d: randDir() }
    : { keys: [[8.6 + k * 0.15, s], [11.5, v3(-12 + k * 1.3, 10.5, rr(-1, 1))]], t0: 8.6 + k * 0.15, d: randDir() }; }), INFO.o2);
  N1.glu = new Swap(glucoseMesh(), null, [{ keys: [[9.4, C1.add(v3(0, 0, -2.6))], [12.6, v3(-0.5, -1.2, -1.5)]], t0: 9.0, ts: 13.6 }], INFO.glu, null, 1.3);
  N1.pyr = new Swap(keepMat(merge([atom("#ff8f5a", 0.42, v3(-0.5, 0)), atom("#ff8f5a", 0.42, v3(0, 0.15)), atom("#ff8f5a", 0.42, v3(0.5, 0))])), null,
    items(2, (k) => ({ keys: [[13.6, v3(-0.5 + (k ? 0.8 : -0.8), -1.2, -1.5)], [14.6, v3(1 + k, -1.2 - k, -1.5)], [16.8, inMito()]], t0: 13.4, t1: 18.2 })), INFO.pyr);
  // 해당 과정의 ATP 2, 세포 호흡의 ATP(여러 개)
  const atpSpot = (k) => (k < 2 ? v3(-1.5 + k * 2.6, -4.6, -1.5) : v3(12.2 + ((k - 2) % 2) * 2.6, 4.6 - Math.floor((k - 2) / 2) * 1.15, -1.5));
  N1.useAt = [v3(2.3, 4.8, -1.5), v3(-4.5, -5.0, -1.5), v3(13.8, -4.9, -1.5)];
  N1.useName = ["근육 운동", "물질 합성", "능동 수송"];
  const useT = (a) => 23.6 + a * 0.9;
  N1.atp = new Swap(atpMesh(3), atpMesh(2), items(8, (k) => {
    const born = k < 2 ? 13.8 + k * 0.2 : 18.4 + (k - 2) * 0.3, from = k < 2 ? v3(-0.5, -2.4, -1.5) : inMito(), spot = atpSpot(k);
    const ua = k === 0 ? 1 : k === 2 ? 0 : k === 4 ? 2 : -1;   // 생명 활동에 쓰이는 ATP
    if (ua < 0) return { keys: [[born, from], [born + 2, spot]], t0: born };
    const ts = useT(ua);
    return { keys: [[born, from], [born + 2, spot], [ts - 1.2, spot], [ts - 0.2, N1.useAt[ua]], [ts + 0.8, N1.useAt[ua]], [ts + 3.2, inMito()]], t0: born, ts, t1: ts + 3.4 };
  }), INFO.atp, INFO.adp, 0.75, 0.75);
  N1.pi = new Swap(piMesh(), null, items(3, (a) => ({ keys: [[useT(a), N1.useAt[a]], [useT(a) + 1.4, N1.useAt[a].add(v3(1.4, 1.2, -0.4))]], t0: useT(a), t1: 30.5 })), INFO.pi);
  N1.spark = new Dyn(sphereM(12), 3, "#fff3a0", null, own("spk", "#fff3a0", 1)); glowMesh(N1.spark.m);
  // 세포 호흡의 생성물 → 다시 엽록체로
  N1.co2out = new Swap(co2Mesh(), null, items(6, (k) => { const s = v3(5 + k * 1.1, 4.9, rr(-1, 0.5)); return { keys: [[17.8 + k * 0.2, inMito()], [20.6 + k * 0.2, s], [27.8 + k * 0.1, s], [30.6 + k * 0.1, inChl()]], t0: 17.8 + k * 0.2, d: randDir() }; }), INFO.co2);
  N1.h2oout = new Swap(h2oMesh(), null, items(6, (k) => { const s = v3(4.5 + k * 1.1, -4.4 - (k % 2) * 0.9, rr(-1, 0.5)); return { keys: [[18.2 + k * 0.2, inMito()], [21 + k * 0.2, s], [27.8 + k * 0.1, s], [30.8 + k * 0.1, inChl()]], t0: 18.2 + k * 0.2, d: randDir() }; }), INFO.h2o);
  // 열
  N1.heat = [0, 1, 2].map((k) => { const r = B.MeshBuilder.CreateTorus("ht", { diameter: 1, thickness: 0.05, tessellation: 64 }, scene); r.rotation.x = Math.PI / 2; r.position = M1.clone(); r.scaling.z = 0.5; const m = M("#ff9a4a", { a: 0.5, e: 0.9 }).clone("ht" + k); r.material = m; r.metadata = { info: INFO.heat }; return r; });
  tag("엽록체", v3(-8, 4.3, 0), "big"); tag("미토콘드리아", v3(8, 2.6, 0), "big"); tag("세포질", v3(0.2, 6.2, 0), "dim");
  tag("빛에너지", v3(-15, 9.4, 2), "na");
  tag("CO₂ (기공)", win(4.4, 9, () => v3(-16.5, -4.4, 0)), ""); tag("H₂O (물관)", win(4.4, 9, () => v3(-8.5, -8.6, 0)), "");
  tag("O₂", win(9, 15.5, () => v3(-0.3, 5.4, 0)), ""); tag("포도당", win(9.4, 13.6, () => kf(N1.glu.it[0].keys, TL.t).add(v3(0, 1.3, 0))), "hot");
  tag("피루브산 2분자", win(13.6, 16.8, () => v3(1.5, -3.6, -1.5)), "hot");
  tag("ATP 2", win(14.2, 32, () => v3(-0.2, -3.6, -1.5)), "na"); tag("ATP 많이", win(19, 32, () => v3(13.5, 5.8, -1.5)), "na");
  tag("열", win(18.4, 22.5, () => v3(11.8, -3.2, 0)), "");
  N1.useName.forEach((n, a) => tag(n, win(useT(a) - 0.4, useT(a) + 3, () => N1.useAt[a].add(v3(0, 1.1, 0))), "k"));
  tag("CO₂, H₂O 재사용", win(27.6, 32, () => v3(-1, 2.2, 0)), "hot");
  for (const q of [N1.co2in, N1.h2oin, N1.o2, N1.co2out, N1.h2oout]) q.sA = 1.35;
  N1.atp.sA = N1.atp.sB = 0.95; N1.pi.sA = 1.2;
}
function updOverview(t) {
  shootPhotons(N1.phD, N1.ph.map((o, i) => ({ ...o, t: o.t + (t > 11 ? 1e9 : 0) })), t);
  flash(N1.chl.out.material, 0.5 * smooth(1, 3, t) * (1 - smooth(11, 13, t)) + 0.6 * bump(t, 9, 0.7), "#b6ff8a");
  flash(N1.mito.out.material, 0.6 * smooth(17, 18.5, t) * (1 - smooth(21.5, 23, t)), "#ffd27a");
  for (const s of [N1.co2in, N1.h2oin, N1.o2, N1.glu, N1.pyr, N1.atp, N1.pi, N1.co2out, N1.h2oout]) s.update(t);
  [0, 1, 2].forEach((a) => { const ts = 23.6 + a * 0.9, k = bump(t, ts + 0.1, 0.35); if (k < 0.03) N1.spark.hide(a); else N1.spark.set(a, N1.useAt[a], null, 1.6 * k); }); N1.spark.flush();
  N1.heat.forEach((r, k) => { const u = ((t - 18 - k * 0.8) % 2.4) / 2.4, on = t > 18 && t < 23; r.setEnabled(on); if (!on) return; const s = 5 + u * 9; r.scaling.set(s, 1, s * 0.45); r.material.alpha = 0.55 * (1 - u); });
}

// ═════════════════════════ 막과 화학 삼투(②·⑤ 공용) ═════════════════════════
const Z0 = -0.6, ZF = -2.3;   // Z0: 단백질 줄(막의 앞 단면), ZF: 전자·이온이 지나는 앞줄
function bilayer(x0, x1, z0, z1, head, tail, holes, info) {
  const pts = []; for (let x = x0; x <= x1 + 1e-6; x += 0.5) for (let z = z0; z <= z1 + 1e-6; z += 0.5) { if (holes.some(([hx, hz, r]) => Math.hypot(x - hx, z - hz) < r)) continue; pts.push([x, z]); }
  const H = new Dyn(sphereM(6), pts.length * 2, head, info); let i = 0;
  for (const [x, z] of pts) for (const s of [1, -1]) H.set(i++, new V(x + rr(-0.05, 0.05), s * 0.85, z + rr(-0.04, 0.04)), null, 0.46);
  H.flush();
  const front = pts.filter(([, z]) => z < z0 + 0.01), T = new Dyn(cylM(5), front.length * 4, tail, info); i = 0;
  for (const [x] of front) for (const s of [1, -1]) for (const dx of [-0.09, 0.09]) T.set(i++, new V(x + dx, s * 0.42, z0 - 0.05), null, 0.07, 0.6, 0.07);
  T.flush();
  const core = B.MeshBuilder.CreateBox("core", { width: x1 - x0 + 0.3, height: 1.25, depth: z1 - z0 }, scene); core.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); core.material = M(tail, { a: 0.3, e: 0.35 }); core.metadata = { info };
}
function protein(name, hex, d, pos, sc, sv, info) { const m = lumpy(d, sv, 0.09); m.scaling = sc; m.position = pos; m.material = own(name, hex, 0.22); m.metadata = { info }; return m; }
function antenna(x, hex) { for (let k = 0; k < 7; k++) { const a = Math.PI * (0.05 + (k / 6) * 0.9); protein("lhc", hex, 0.95, v3(x + Math.cos(a) * 2.0, rr(-0.1, 0.25), Z0 + Math.sin(a) * 1.4), new V(1, 1.4, 1), 9 + k, INFO.lhc); } }
function buildSynthase(x) {
  const root = new B.TransformNode("syn", scene); root.position.set(x, 0, Z0);
  const rot = new B.TransformNode("rot", scene); rot.parent = root;
  for (let k = 0; k < 10; k++) { const a = (k / 10) * 2 * Math.PI, c = B.MeshBuilder.CreateCylinder("c", { height: 1.9, diameter: 0.44, tessellation: 10 }, scene); c.parent = rot; c.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72); c.material = M(k === 0 ? "#ff7a3a" : "#e8c77a", { e: 0.35 }); c.metadata = { info: INFO.syn }; }
  const st = B.MeshBuilder.CreateCylinder("st", { height: 3.4, diameter: 0.38, tessellation: 12 }, scene); st.parent = rot; st.position.y = 2.3; st.material = M("#d9a24a", { e: 0.3 }); st.metadata = { info: INFO.syn };
  const a = lumpy(1, 3.3, 0.08); a.parent = root; a.scaling = new V(0.9, 1.9, 1.0); a.position.set(1.4, -0.1, 0); a.material = M("#c98a4a", { e: 0.25 }); a.metadata = { info: INFO.syn };
  const ps = B.MeshBuilder.CreateCylinder("ps", { height: 4.2, diameter: 0.3, tessellation: 10 }, scene); ps.parent = root; ps.position.set(1.6, 2.9, 0); ps.material = M("#c98a4a", { e: 0.25 }); ps.isPickable = false;
  for (let k = 0; k < 6; k++) { const an = (k / 6) * 2 * Math.PI, s = B.MeshBuilder.CreateSphere("f1", { diameter: 1.2, segments: 14 }, scene); s.parent = root; s.position.set(Math.cos(an) * 0.78, 4.6 + (k % 2) * 0.12, Math.sin(an) * 0.78); s.material = M(k % 2 ? "#ffd27a" : "#ff9a5a", { e: 0.3 }); s.metadata = { info: INFO.syn }; }
  const cap = B.MeshBuilder.CreateSphere("dl", { diameter: 0.6, segments: 10 }, scene); cap.parent = root; cap.position.set(1.15, 5.2, 0); cap.material = M("#c98a4a", { e: 0.25 }); cap.isPickable = false;
  return { root, rot, x };
}
const upR = () => new V(rr(-13, 12.5), rr(2.1, 6.4), rr(-3.4, 2.5));
const loR = () => new V(rr(-13, 12.5), rr(-6, -2.1), rr(-3.6, -1.0));
function hpDyn(n) { return new Dyn(sphereM(10), n, "#ff4f6a", INFO.hp, own("hp", "#ff4f6a", 0.45)); }
function eDyn(n) { const D = new Dyn(sphereM(10), n, "#ffe14a", INFO.ele, own("el", "#ffe14a", 1)); glowMesh(D.m); return D; }
// H⁺ 흐름: 시각표 끝에 ATP 합성 효소 통로를 지나는 구간을 붙인다
function viaSynthase(o, x, tf) { o.keys.push([tf - 0.9, o.keys[o.keys.length - 1][1]], [tf - 0.3, v3(x + 1.05, -1.7, ZF + 0.5)], [tf + 0.3, v3(x + 0.85, 1.3, ZF + 0.5)], [tf + 1.2, upR()]); o.tf = tf; }
function hSeries(ions, dur, volUp, volLo) {
  const S = []; for (let s = 0; s <= dur + 1e-6; s += 0.1) { let up = 0, lo = 0; for (const o of ions) { if (s < (o.t0 ?? -1) || s >= (o.t1 ?? 1e9)) continue; if (kf(o.keys, s).y > 0) up++; else lo++; } S.push([s, up / volUp, lo / volLo, lo, up]); } return S;
}
function graphH(S, t, labUp, labLo) {
  const cv = $("graph"); if (!cv) return; const g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height);
  const T1 = S[S.length - 1][0], mx = Math.max(...S.map((r) => Math.max(r[1], r[2]))) * 1.12;
  const xt = []; for (let x = 0; x <= T1 + 1e-6; x += 8) xt.push(x);
  const a = axes(g, cv.width, cv.height, 64, cv.width - 14, 14, 270, 0, T1, 0, mx, xt, [[0, "0"]], "시간 (s)");
  const f = (k) => (x) => S[Math.min(S.length - 1, Math.round(x * 10))][k];
  curve(g, f(1), 0, T1, a.X, a.Y, "#7fe7ff", 4); curve(g, f(2), 0, T1, a.X, a.Y, "#ff4f6a", 4);
  g.font = "18px 'Noto Sans KR'"; g.fillStyle = "#ff4f6a"; g.fillText("■ " + labLo, 74, 34); g.fillStyle = "#7fe7ff"; g.fillText("■ " + labUp, 74, 58);
  g.fillStyle = "#7c8ea4"; g.fillText("H⁺ 농도(상댓값)", cv.width - 170, 34);
  nowLine(g, a, t, 14, 270);
}
function rotAngle(flows, t, per) { let a = 0; for (const tf of flows) a += smooth(tf - 0.3, tf + 0.3, t) * per; return a; }

// ═════════════════════════ ② 명반응 ═════════════════════════
const N2 = {};
const X2 = { ps2: -9.5, b6f: -3.5, ps1: 2.5, fnr: 5.9, syn: 10 };
const ST2 = [
  { n: "틸라코이드 막", t0: 0, t1: 4, d: "그라나를 이루는 <b>틸라코이드 막</b>의 한 부분을 잘라 확대했다. 위쪽은 <b>스트로마</b>, 아래쪽은 <b>틸라코이드 내부</b>이다. 막에 광계 Ⅱ, 전자 전달계, 광계 Ⅰ, ATP 합성 효소가 박혀 있다." },
  { n: "빛 흡수와 물의 광분해", t0: 4, t1: 9, d: "<b>광계 Ⅱ</b>가 빛을 흡수하면 반응 중심 엽록소(<b>P680</b>)가 전자를 내놓는다. 그 빈자리를 물이 채운다: 2H₂O → O₂ + 4H⁺ + 4e⁻ (<b>물의 광분해</b>). O₂는 밖으로, H⁺는 틸라코이드 내부에 쌓인다." },
  { n: "전자 전달과 H⁺ 이동", t0: 9, t1: 15, d: "전자가 <b>전자 전달계</b>(플라스토퀴논 → 사이토크롬 복합체 → 플라스토사이아닌)를 따라 광계 Ⅰ로 간다. 이때 나온 에너지로 H⁺가 스트로마에서 <b>틸라코이드 내부</b>로 이동한다." },
  { n: "광계 Ⅰ과 NADPH 생성", t0: 15, t1: 20, d: "<b>광계 Ⅰ</b>(P700)이 빛을 흡수해 전자를 다시 높은 에너지로 올린다. 전자는 페레독신을 거쳐 NADP⁺에 전달된다: NADP⁺ + H⁺ + 2e⁻ → <b>NADPH</b> (최종 전자 수용체는 NADP⁺)." },
  { n: "화학 삼투와 ATP 합성", t0: 20, t1: 28, d: "틸라코이드 내부에 쌓인 H⁺가 농도 기울기를 따라 <b>ATP 합성 효소</b>를 지나 스트로마로 나온다. 이 흐름으로 효소의 회전자가 돌며 ADP + Pi → <b>ATP</b>가 만들어진다(<b>광인산화</b>)." },
  { n: "명반응 정리", t0: 28, t1: 32, d: "명반응 결과 <b>O₂</b>는 밖으로 나가고, 스트로마에 생긴 <b>ATP와 NADPH</b>는 <b>캘빈 회로</b>에서 CO₂를 포도당으로 바꾸는 데 쓰인다." }];
INFO.thy = "<b>틸라코이드 막</b> — 인지질 2중층. 광계 Ⅱ, 전자 전달계, 광계 Ⅰ, ATP 합성 효소가 박혀 있어 <b>명반응</b>이 일어난다.";
INFO.ps2 = "<b>광계 Ⅱ</b> — 엽록소와 단백질의 복합체. 반응 중심 엽록소 <b>P680</b>이 빛에너지를 받아 전자를 내놓고, 물을 분해해 그 전자를 채운다.";
INFO.ps1 = "<b>광계 Ⅰ</b> — 반응 중심 엽록소 <b>P700</b>이 빛을 흡수해, 전자 전달계를 거쳐 온 전자를 다시 높은 에너지 상태로 올린다.";
INFO.lhc = "<b>안테나 복합체</b> — 엽록소와 카로티노이드가 빛을 모아 반응 중심 엽록소로 에너지를 전달한다.";
INFO.oec = "<b>물 분해 효소 부위</b> — 광계 Ⅱ의 틸라코이드 내부 쪽에서 물을 분해한다: 2H₂O → O₂ + 4H⁺ + 4e⁻.";
INFO.b6f = "<b>사이토크롬 복합체</b> — 전자 전달계의 일부. 전자가 지날 때 나온 에너지로 H⁺를 틸라코이드 내부로 이동시킨다.";
INFO.pq = "<b>플라스토퀴논(PQ)</b> — 막 안을 움직이는 전자 운반체. 광계 Ⅱ의 전자와 스트로마의 H⁺를 받아 사이토크롬 복합체로 옮긴다.";
INFO.pc = "<b>플라스토사이아닌(PC)</b> — 틸라코이드 내부 쪽의 작은 단백질. 사이토크롬 복합체에서 광계 Ⅰ로 전자를 옮긴다.";
INFO.fd = "<b>페레독신(Fd)</b> — 광계 Ⅰ에서 나온 전자를 NADP⁺ 환원 효소로 전달한다.";
INFO.fnr = "<b>NADP⁺ 환원 효소</b> — 전자 2개와 H⁺로 NADP⁺를 <b>NADPH</b>로 환원한다.";
function granumInset(c) {
  for (let k = 0; k < 7; k++) { const d = B.MeshBuilder.CreateCylinder("gi", { height: 0.3, diameter: 3.2, tessellation: 40 }, scene); d.position = c.add(v3(0, k * 0.44)); d.material = M(k === 3 ? "#9dffb0" : k % 2 ? "#2fbf5a" : "#1f9e4a", { e: k === 3 ? 0.7 : 0.3 }); d.metadata = { info: INFO.grana }; }
}
function buildLight() {
  seed = 21; const P = N2;
  bilayer(-14, 14, Z0, 4.6, "#8fd6a0", "#e8d27a", [[X2.ps2, Z0, 2.6], [X2.b6f, Z0, 1.4], [X2.ps1, Z0, 2.6], [X2.syn, Z0, 2.2]], INFO.thy);
  P.ps2 = protein("ps2", "#3fbf6a", 2.6, v3(X2.ps2, 0.25, Z0), new V(1.2, 1.35, 1.1), 3.1, INFO.ps2); antenna(X2.ps2, "#1f9e4a");
  P.oec = protein("oec", "#ff9a4a", 0.95, v3(X2.ps2 + 0.1, -1.55, Z0 - 0.7), V.One(), 4.2, INFO.oec);
  P.b6f = protein("b6f", "#ffb05a", 2.2, v3(X2.b6f, 0, Z0), new V(1, 1.35, 1), 5.3, INFO.b6f);
  P.ps1 = protein("ps1", "#2fae7a", 2.6, v3(X2.ps1, 0.25, Z0), new V(1.2, 1.35, 1.1), 6.1, INFO.ps1); antenna(X2.ps1, "#1f9e4a");
  P.fd = protein("fd", "#c0603a", 0.8, v3(4.3, 2.15, Z0 - 0.9), V.One(), 7.7, INFO.fd);
  P.fnr = protein("fnr", "#7ad0ff", 1.45, v3(X2.fnr, 1.75, Z0 - 0.5), V.One(), 8.3, INFO.fnr);
  P.syn = buildSynthase(X2.syn);
  granumInset(v3(-17.5, 4.6, 1));
  const W = { OEC: v3(X2.ps2 + 0.1, -1.55), P680: v3(X2.ps2, 0.6), PQ0: v3(X2.ps2 + 1.9, 0.05), PQ1: v3(X2.b6f - 1.3, 0.05), B6F: v3(X2.b6f, -0.2), PC0: v3(X2.b6f, -2.1), PC1: v3(X2.ps1, -2.1), P700: v3(X2.ps1, 0.5), FD: v3(4.3, 2.15), FNR: v3(X2.fnr, 1.9) };
  const at = (w, dy = 0, dx = 0) => new V(w.x + dx, w.y + dy, ZF);
  const nadpAt = (p) => v3(7.0 + p * 1.3, 3.3 + p * 0.5, ZF);
  // 전자 4개(물 2분자에서)
  const E = [];
  for (let k = 0; k < 4; k++) {
    const p = k >> 1, o = p * 0.8, dy = k & 1 ? 0.18 : -0.18;
    E.push({ keys: [[7.0, at(W.OEC, dy)], [7.8 + k * 0.12, at(W.P680, dy)], [8.8 + o, at(W.P680, dy)], [9.4 + o, at(W.PQ0, dy)], [10.6 + o, at(W.PQ1, dy)], [11.2 + o, at(W.B6F, dy)], [11.8 + o, at(W.PC0, dy)], [13.0 + o, at(W.PC1, dy)], [13.6 + o, at(W.P700, dy)], [15.9, at(W.P700, dy)], [16.6 + o * 0.5, at(W.FD, dy)], [17.2 + o * 0.5, at(W.FNR, dy)], [17.8 + o * 0.5, nadpAt(p)]], t0: 7.0, t1: 18.2 + o * 0.5, j: 0.03 });
  }
  P.eD = eDyn(4); P.E = E;
  // H⁺
  const ions = [];
  for (let k = 0; k < 7; k++) ions.push({ keys: [[0, loR()]] });
  const water = []; for (let k = 0; k < 4; k++) { const o = { keys: [[7.0, at(W.OEC, -0.5, (k - 1.5) * 0.45)], [8.6, loR()]], t0: 7.0 }; water.push(o); ions.push(o); }
  const pumped = []; for (let j = 0; j < 8; j++) { const p = j >> 2, q = j & 3, o = p * 0.8; const r = { keys: [[8.6 + o, upR()], [9.5 + o, at(W.PQ0, 0.6, (q - 1.5) * 0.3)], [10.6 + o, at(W.PQ1, 0.6, (q - 1.5) * 0.3)], [11.4 + o, at(W.B6F, -1.8, (q - 1.5) * 0.35)], [12.6 + o, loR()]] }; pumped.push(r); ions.push(r); }
  for (let p = 0; p < 2; p++) { const o = p * 0.8; ions.push({ keys: [[16.4 + o * 0.5, upR()], [17.6 + o * 0.5, nadpAt(p).add(v3(0.35, 0.35))]], t1: 18.2 + o * 0.5 }); }
  for (let k = 0; k < 8; k++) ions.push({ keys: [[0, upR()]] });
  P.flows = []; [...water, ...pumped.slice(0, 4)].forEach((o, m) => { const tf = 20.8 + m * 0.8; viaSynthase(o, X2.syn, tf); P.flows.push(tf); });
  P.ions = ions; P.hD = hpDyn(ions.length);
  P.S = hSeries(ions, 32, 2.5, 1);
  // 분자
  const OECp = at(W.OEC);
  P.h2o = new Swap(h2oMesh(), null, [0, 1].map((k) => ({ keys: [[3.8, v3(X2.ps2 - 2 + k * 3, -4.8, ZF)], [6.2, OECp.add(v3(-0.55 + k * 1.1, -0.75))]], t1: 7.1, d: randDir() })), INFO.h2o);
  P.o2 = new Swap(o2Mesh(), null, [{ keys: [[7.0, OECp.add(v3(0, -0.8))], [9.6, v3(-12.6, -4.6, -2.5)]], t0: 7.0, d: randDir() }], INFO.o2);
  P.nadp = new Swap(NADP(), NADPH(), [0, 1].map((p) => ({ keys: [[0, nadpAt(p).add(v3(0, 0, 0.3))], [18.4 + p * 0.4, nadpAt(p).add(v3(0, 0, 0.3))], [20.6 + p * 0.3, v3(1.2 + p * 2.2, 6.8, -2.5)]], ts: 18.0 + p * 0.4 })), INFO.nadp, INFO.nadph);
  const TA = [0, 1].map((a) => 20.8 + (4 * a + 3) * 0.8 + 0.4), head = (a) => v3(X2.syn - 2.1, 5.0 - a * 1.2, ZF);
  P.TA = TA;
  P.atp = new Swap(atpMesh(2), atpMesh(3), [0, 1].map((a) => ({ keys: [[19.2, v3(X2.syn - 5 - a * 1.5, 7, -2)], [21.0 + a * 2.2, head(a)], [TA[a] + 0.4, head(a)], [TA[a] + 2.4, v3(5.8 + a * 2.4, 6.8, -2.5)]], t0: 19.2, ts: TA[a] })), INFO.adp, INFO.atp, 0.8, 0.8);
  P.pi = new Swap(piMesh(), null, [0, 1].map((a) => ({ keys: [[19.2, v3(X2.syn - 3.6 - a, 7.4, -2)], [21.2 + a * 2.2, head(a).add(v3(1.05, 0.25))]], t0: 19.2, ts: TA[a] })), INFO.pi);
  // 플라스토퀴논·플라스토사이아닌
  P.pq = [0, 1].map((p) => { const o = p * 0.8, m = protein("pq" + p, "#ffe07a", 0.5, V.Zero(), new V(1.9, 0.8, 0.8), 12 + p, INFO.pq); return { m, keys: [[9.4 + o, at(W.PQ0, 0, 0)], [10.6 + o, at(W.PQ1, 0, 0)], [11.6 + o, at(W.PQ1, 0, 0)], [12.8 + o, at(W.PQ0, 0, 0)]], dz: p ? 0.5 : 0.2 }; });
  P.pc = [0, 1].map((p) => { const o = p * 0.8, m = protein("pc" + p, "#5fa8ff", 0.85, V.Zero(), V.One(), 14 + p, INFO.pc); return { m, keys: [[11.8 + o, at(W.PC0, 0, -0.6 * p)], [13.0 + o, at(W.PC1, 0, -0.6 * p)], [13.8 + o, at(W.PC1, 0, -0.6 * p)], [14.8 + o, at(W.PC0, 0, -0.6 * p)]], dz: 0.5 }; });
  // 빛
  P.ph = []; for (let i = 0; i < 6; i++) P.ph.push({ s: v3(X2.ps2 - 7 + i * 0.7, 12, -5), e: v3(X2.ps2 + rr(-1.8, 1.8), 1.3, Z0 - 1.2), t: 4.2 + i * 0.3 });
  for (let i = 0; i < 6; i++) P.ph.push({ s: v3(X2.ps1 - 7 + i * 0.7, 12, -5), e: v3(X2.ps1 + rr(-1.8, 1.8), 1.3, Z0 - 1.2), t: 15.0 + i * 0.25 });
  P.phD = photonDyn(P.ph.length);
  // 이름표
  tag("스트로마", v3(-12.6, 7.0, -2), "big"); tag("틸라코이드 내부", v3(-11.8, -6.6, -2), "big"); tag("틸라코이드 막", v3(-13.2, 1.2, -1.6), "dim");
  tag("그라나", v3(-17.5, 8.4, 1), "dim");
  tag("광계 Ⅱ (P680)", v3(X2.ps2, 2.9, Z0), ""); tag("사이토크롬 복합체", v3(X2.b6f, 2.2, Z0), ""); tag("광계 Ⅰ (P700)", v3(X2.ps1 - 0.6, 2.9, Z0), "");
  tag("NADP⁺ 환원 효소", v3(X2.fnr + 1.3, 3.2, Z0 - 0.5), ""); tag("ATP 합성 효소", v3(X2.syn + 0.6, 6.4, Z0), "");
  tag("PQ", win(9, 15, () => P.pq[0].m.position.add(v3(0, -0.6, -0.4))), "dim"); tag("PC", win(11, 15.5, () => P.pc[0].m.position.add(v3(0, -0.8, 0))), "dim");
  tag("H₂O", win(3.8, 7, () => OECp.add(v3(0, -1.9))), ""); tag("O₂", win(7.2, 32, () => kf(P.o2.it[0].keys, TL.t).add(v3(0, -0.8))), "");
  tag("NADPH", win(18.4, 32, () => kf(P.nadp.it[0].keys, TL.t).add(v3(1.1, 0.7))), "k"); tag("ATP", win(TA[0], 32, () => kf(P.atp.it[0].keys, TL.t).add(v3(0, 0.8))), "na");
  tag("→ 캘빈 회로로", win(20.5, 32, () => v3(4.2, 8.2, -2.5)), "hot");
}
function updLight(t) {
  const P = N2;
  shootPhotons(P.phD, P.ph, t);
  P.E.forEach((o, i) => { if (t < o.t0 || t >= o.t1) P.eD.hide(i); else P.eD.set(i, kf(o.keys, t).add(jit(t, i, 0.03)), null, 0.32); }); P.eD.flush();
  P.ions.forEach((o, i) => { if (t < (o.t0 ?? -1) || t >= (o.t1 ?? 1e9)) P.hD.hide(i); else P.hD.set(i, kf(o.keys, t).add(jit(t, i * 1.3, 0.12)), null, 0.36); }); P.hD.flush();
  for (const s of [P.h2o, P.o2, P.nadp, P.atp, P.pi]) s.update(t);
  for (const q of [...P.pq, ...P.pc]) q.m.position = kf(q.keys, t).add(v3(0, 0, q.dz));
  P.syn.rot.rotation.y = rotAngle(P.flows, t, Math.PI / 6);
  flash(P.ps2.material, 0.45 * bump(t, 5.6, 0.9), "#d8ff60"); flash(P.ps1.material, 0.45 * bump(t, 16.0, 0.6), "#d8ff60");
  flash(P.b6f.material, 0.3 * (bump(t, 11.3, 0.35) + bump(t, 12.1, 0.35)), "#fff2a0"); flash(P.fnr.material, 0.35 * (bump(t, 17.9, 0.3) + bump(t, 18.3, 0.3)), "#fff2a0");
  flash(P.oec.material, 0.4 * bump(t, 7.0, 0.35), "#fff2a0");
}

// ═════════════════════════ ⑤ 전자 전달계와 산화적 인산화 ═════════════════════════
const N5 = { noO2: false };
const X5 = { c1: -9.8, c2: -6, c3: -2, c4: 3.4, syn: 9 };
const ST5 = [
  { n: "미토콘드리아 내막", t0: 0, t1: 4, d: "미토콘드리아 <b>내막</b>(크리스타)의 한 부분을 잘라 확대했다. 위쪽은 <b>기질(매트릭스)</b>, 아래쪽은 <b>막 사이 공간</b>이다. 내막에 전자 전달계를 이루는 단백질 복합체와 ATP 합성 효소가 있다." },
  { n: "NADH와 FADH₂의 전자", t0: 4, t1: 10, d: "해당 과정과 TCA 회로에서 만든 <b>NADH</b>와 <b>FADH₂</b>가 전자 전달계에 고에너지 전자를 넘겨주고 NAD⁺, FAD로 돌아간다." },
  { n: "전자 전달과 H⁺ 펌프", t0: 10, t1: 17, d: "전자가 복합체 Ⅰ → 유비퀴논 → 복합체 Ⅲ → 사이토크롬 c → 복합체 Ⅳ로 전달되며 에너지를 내놓는다. 이 에너지로 H⁺가 기질에서 <b>막 사이 공간으로 능동 수송</b>된다." },
  { n: "최종 전자 수용체 O₂", t0: 17, t1: 21, d: "복합체 Ⅳ에서 전자는 <b>O₂</b>에 전달된다. O₂가 전자와 H⁺를 받아 <b>물</b>이 된다: ½O₂ + 2H⁺ + 2e⁻ → H₂O. O₂가 없으면 전자 전달이 멈춘다." },
  { n: "화학 삼투와 ATP 합성", t0: 21, t1: 29, d: "막 사이 공간에 쌓인 H⁺가 농도 기울기를 따라 <b>ATP 합성 효소</b>를 지나 기질로 돌아온다. 이때 ADP + Pi → <b>ATP</b>(<b>산화적 인산화</b>). H⁺ 약 4개가 지날 때 ATP 1개가 만들어진다." },
  { n: "세포 호흡 정리", t0: 29, t1: 33, d: "NADH 1분자 → ATP 약 2.5분자, FADH₂ 1분자 → ATP 약 1.5분자. 포도당 1분자가 세포 호흡으로 완전히 분해되면 ATP가 <b>최대 약 32분자</b> 만들어진다." }];
const ST5n = [
  "O₂가 없는 상태이다. 전자 전달계의 전자 운반체들이 이미 전자를 받은 채로 멈춰 있다.",
  "<b>NADH</b>가 복합체 Ⅰ에 왔지만 복합체 Ⅰ이 이미 전자를 가지고 있어 전자를 넘겨주지 못한다.",
  "최종 전자 수용체 O₂가 없어 <b>전자가 흐르지 못한다</b> → H⁺를 퍼 올리지 못한다.",
  "복합체 Ⅳ가 전자를 넘길 곳(O₂)이 없다. 물도 생기지 않는다.",
  "H⁺ 농도 기울기가 만들어지지 않아 ATP 합성 효소가 돌지 않는다 → <b>ATP가 만들어지지 않는다</b>.",
  "NADH가 NAD⁺로 돌아가지 못해 TCA 회로도 멈춘다. 산소가 없으면 세포는 해당 과정(발효)으로 ATP를 조금만 얻는다."];
INFO.imm = "<b>미토콘드리아 내막</b> — 인지질 2중층. 전자 전달계를 이루는 단백질 복합체와 ATP 합성 효소가 있다. H⁺는 이 막을 그냥 통과하지 못한다.";
INFO.c1 = "<b>복합체 Ⅰ (NADH 탈수소 효소)</b> — NADH에서 전자 2개를 받는다. 전자가 지날 때 나온 에너지로 H⁺를 막 사이 공간으로 퍼 올린다.";
INFO.c2 = "<b>복합체 Ⅱ</b> — TCA 회로의 효소이기도 하다. FADH₂의 전자를 유비퀴논에 넘긴다. H⁺를 퍼 올리지 않는다.";
INFO.c3 = "<b>복합체 Ⅲ</b> — 유비퀴논에서 받은 전자를 사이토크롬 c에 넘기며 H⁺를 막 사이 공간으로 퍼 올린다.";
INFO.c4 = "<b>복합체 Ⅳ</b> — 사이토크롬 c의 전자를 최종 전자 수용체 <b>O₂</b>에 넘긴다. O₂는 H⁺와 결합해 물이 된다. 이때도 H⁺를 퍼 올린다.";
INFO.q = "<b>유비퀴논(Q)</b> — 내막 안을 움직이는 전자 운반체. 복합체 Ⅰ·Ⅱ의 전자를 복합체 Ⅲ으로 옮긴다.";
INFO.cytc = "<b>사이토크롬 c</b> — 막 사이 공간 쪽의 작은 단백질. 복합체 Ⅲ에서 복합체 Ⅳ로 전자를 옮긴다.";
function mitoInset(c) {
  const out = B.MeshBuilder.CreateCapsule("mo", { radius: 1.3, height: 5, tessellation: 24 }, scene); out.rotationQuaternion = XQn(); out.position = c.clone(); out.material = memOwn("mtO2", "#ffb08a", "#ff7a5a", 0.3); out.metadata = { info: INFO.mito };
  for (let i = 0; i < 4; i++) { const f = B.MeshBuilder.CreateCapsule("fin", { radius: 0.12, height: 1.2, tessellation: 10 }, scene); f.scaling.z = 4; f.position = c.add(v3(-1.5 + i, i % 2 ? -0.55 : 0.55)); f.material = M(i === 1 ? "#ffe0b0" : "#ff9a72", { a: 0.8, e: i === 1 ? 0.8 : 0.3 }); f.metadata = { info: INFO.cristae }; }
}
function buildETC() {
  seed = 31; const P = N5, no = P.noO2;
  bilayer(-14, 13, Z0, 4.6, "#ffb48a", "#f0d8a0", [[X5.c1, Z0, 2.4], [X5.c2, Z0, 1.2], [X5.c3, Z0, 1.5], [X5.c4, Z0, 1.5], [X5.syn, Z0, 2.2]], INFO.imm);
  P.c1 = protein("c1", "#5fa8ff", 2.2, v3(X5.c1, 0, Z0), new V(1.9, 0.82, 1.0), 3.3, INFO.c1);
  P.c1a = protein("c1a", "#5fa8ff", 1.9, v3(X5.c1 - 1.3, 2.0, Z0 - 0.2), new V(1, 1.6, 1), 3.9, INFO.c1);
  P.c2 = protein("c2", "#66e09a", 1.7, v3(X5.c2, 0.45, Z0), new V(1, 1.15, 1), 4.4, INFO.c2);
  P.c3 = protein("c3", "#ff9a5a", 2.3, v3(X5.c3, 0, Z0), new V(1, 1.4, 1), 5.1, INFO.c3);
  P.c4 = protein("c4", "#ff6a8a", 2.3, v3(X5.c4, 0, Z0), new V(1.05, 1.35, 1), 6.7, INFO.c4);
  P.syn = buildSynthase(X5.syn);
  mitoInset(v3(-17.6, -3.2, 1));
  const at = (x, y, dy = 0, dx = 0) => new V(x + dx, y + dy, ZF);
  const W = { NS: at(X5.c1 - 1.4, 4.0), C1a: at(X5.c1 - 1.3, 1.8), C1: at(X5.c1, 0.1), QA: at(-8.0, 0.05), QB: at(-3.3, 0.05), FS: at(X5.c2, 2.4), C2: at(X5.c2, 0.5), QA2: at(-5.0, 0.05), C3: at(X5.c3, -0.1), CC0: at(X5.c3, -2.15), CC1: at(X5.c4, -2.15), C4: at(X5.c4, -0.2), O2: at(X5.c4, 2.0) };
  const sh = (w, dy) => w.add(v3(0, dy));
  // 전자
  P.E = [];
  if (!no) {
    for (let k = 0; k < 2; k++) { const dy = k ? 0.18 : -0.18; P.E.push({ keys: [[6.4, sh(W.NS, dy)], [7.4, sh(W.C1a, dy)], [8.2 + k * 0.1, sh(W.C1, dy)], [10.0, sh(W.C1, dy)], [10.6, sh(W.QA, dy)], [11.8, sh(W.QB, dy)], [12.3, sh(W.C3, dy)], [12.9, sh(W.CC0, dy)], [14.0, sh(W.CC1, dy)], [14.6, sh(W.C4, dy)], [18.0, sh(W.C4, dy)], [18.6, sh(W.O2, dy)]], t0: 6.4, t1: 18.9 }); }
    for (let k = 0; k < 2; k++) { const dy = k ? 0.18 : -0.18; P.E.push({ keys: [[7.6, sh(W.FS, dy)], [8.4, sh(W.C2, dy)], [10.8, sh(W.C2, dy)], [11.4, sh(W.QA2, dy)], [12.6, sh(W.QB, dy + 0.4)], [13.2, sh(W.C3, dy)], [13.8, sh(W.CC0, dy)], [14.9, sh(W.CC1, dy)], [15.5, sh(W.C4, dy + 0.5)], [18.0, sh(W.C4, dy + 0.5)], [18.6, sh(W.O2, dy + 0.3)]], t0: 7.6, t1: 18.9 }); }
  } else for (const [w, dy] of [[W.C1, -0.18], [W.C1, 0.18], [W.QA, 0], [W.C3, -0.18], [W.C3, 0.18], [W.CC0, 0], [W.C4, -0.18], [W.C4, 0.18]]) P.E.push({ keys: [[0, sh(w, dy)]] });
  P.eD = eDyn(P.E.length);
  // H⁺ (위 = 기질, 아래 = 막 사이 공간)
  const ions = [], pumped = [];
  for (let k = 0; k < 7; k++) ions.push({ keys: [[0, loR()]] });
  const pump = (x, t, q, n) => { const dx = (q - (n - 1) / 2) * 0.42, o = { keys: [[t - 1.0, upR()], [t - 0.2, at(x, 1.4, 0, dx)], [t + 0.4, at(x, -1.5, 0, dx)], [t + 1.4, loR()]] }; pumped.push(o); ions.push(o); };
  if (!no) {
    for (let q = 0; q < 4; q++) pump(X5.c1, 10.0 + q * 0.35, q, 4);
    for (let p = 0; p < 2; p++) for (let q = 0; q < 4; q++) pump(X5.c3, 12.2 + p * 1.0 + q * 0.25, q, 4);
    for (let q = 0; q < 4; q++) pump(X5.c4, 18.1 + q * 0.3, q, 4);
    for (let q = 0; q < 4; q++) ions.push({ keys: [[17.0, upR()], [18.4, W.O2.add(v3((q - 1.5) * 0.35, 0.5))]], t1: 18.9 });
    for (let k = 0; k < 8; k++) ions.push({ keys: [[0, upR()]] });
  } else for (let k = 0; k < 28; k++) ions.push({ keys: [[0, upR()]] });
  P.flows = []; if (!no) pumped.slice(0, 12).forEach((o, m) => { const tf = 21.0 + m * 0.55; viaSynthase(o, X5.syn, tf); P.flows.push(tf); });
  P.ions = ions; P.hD = hpDyn(ions.length); P.S = hSeries(ions, 33, 4, 1);
  // 분자
  P.nadh = new Swap(NADH(), NAD(), [{ keys: [[4.4, v3(-13.2, 6.4, ZF)], [6.0, W.NS.add(v3(0, 0.5))], [6.8, W.NS.add(v3(0, 0.5))], [8.6, v3(-13.4, 5.6, ZF)]], ts: no ? 1e9 : 6.4 }], INFO.nadh, INFO.nad, 1.2, 1.2);
  P.fadh = new Swap(FADH(), FAD(), [{ keys: [[5.4, v3(-7.6, 6.4, ZF)], [7.0, W.FS.add(v3(0, 0.5))], [8.0, W.FS.add(v3(0, 0.5))], [9.6, v3(-7.8, 5.8, ZF)]], ts: no ? 1e9 : 7.6 }], INFO.fadh, INFO.fad, 1.2, 1.2);
  P.o2 = new Swap(o2Mesh(), null, [{ keys: [[16.4, v3(5.6, 5.6, ZF)], [18.0, W.O2.add(v3(0, 0.45))]], t0: no ? 1e9 : 16.4, ts: 18.9, d: randDir() }], INFO.o2);
  P.h2o = new Swap(h2oMesh(), null, [0, 1].map((k) => ({ keys: [[18.9, W.O2.add(v3(-0.45 + k * 0.9, 0.4))], [20.6, v3(2.2 + k * 1.8, 5.4, ZF)]], t0: no ? 1e9 : 18.85, d: randDir() })), INFO.h2o);
  const TA = [0, 1, 2].map((a) => 21.0 + (4 * a + 3) * 0.55 + 0.4), head = (a) => v3(X5.syn - 2.1, 5.3 - a * 1.0, ZF);
  P.TA = TA;
  P.atp = new Swap(atpMesh(2), atpMesh(3), [0, 1, 2].map((a) => ({ keys: [[19.4, v3(X5.syn - 5 - a * 1.4, 7.2, -2)], [20.8 + a * 1.6, head(a)], [TA[a] + 0.4, head(a)], [TA[a] + 2.4, v3(1.0 + a * 2.4, 7.0, -2.5)]], t0: 19.4, ts: no ? 1e9 : TA[a] })), INFO.adp, INFO.atp, 0.8, 0.8);
  P.pi = new Swap(piMesh(), null, [0, 1, 2].map((a) => ({ keys: [[19.4, v3(X5.syn - 3.6 - a, 7.6, -2)], [21.0 + a * 1.6, head(a).add(v3(1.05, 0.25))]], t0: 19.4, ts: no ? 1e9 : TA[a] })), INFO.pi);
  // 유비퀴논·사이토크롬 c
  const mob = (name, hex, d, sc, sv, info, keys, dz) => ({ m: protein(name, hex, d, V.Zero(), sc, sv, info), keys, dz });
  P.mob = no ? [mob("q0", "#ffe07a", 0.5, new V(1.9, 0.8, 0.8), 12, INFO.q, [[0, W.QA]], 0.2), mob("cc0", "#ff4f4f", 0.85, V.One(), 14, INFO.cytc, [[0, W.CC0]], 0.5)] : [
    mob("q0", "#ffe07a", 0.5, new V(1.9, 0.8, 0.8), 12, INFO.q, [[10.6, W.QA], [11.8, W.QB], [12.6, W.QB], [13.6, W.QA]], 0.2),
    mob("q1", "#ffe07a", 0.5, new V(1.9, 0.8, 0.8), 13, INFO.q, [[11.4, W.QA2], [12.6, W.QB.add(v3(0, 0.4))], [13.4, W.QB.add(v3(0, 0.4))], [14.2, W.QA2]], 0.5),
    mob("cc0", "#ff4f4f", 0.85, V.One(), 14, INFO.cytc, [[12.9, W.CC0], [14.0, W.CC1], [14.6, W.CC1], [15.4, W.CC0]], 0.5),
    mob("cc1", "#ff4f4f", 0.85, V.One(), 15, INFO.cytc, [[13.2, W.CC0.add(v3(-1.0, -0.4))], [13.8, W.CC0], [14.9, W.CC1.add(v3(0.5, 0))], [15.5, W.CC1.add(v3(0.5, 0))], [16.3, W.CC0.add(v3(-1.0, -0.4))]], 0.9)];
  // 이름표
  tag("기질 (매트릭스)", v3(-12.4, 7.2, -2), "big"); tag("막 사이 공간", v3(-12.2, -6.6, -2), "big"); tag("내막", v3(-13.3, 1.2, -1.6), "dim"); tag("미토콘드리아", v3(-17.6, -1.2, 1), "dim");
  tag("복합체 Ⅰ", v3(X5.c1 - 1.3, 4.0, Z0), ""); tag("복합체 Ⅱ", v3(X5.c2, 1.9, Z0), ""); tag("복합체 Ⅲ", v3(X5.c3, 2.3, Z0), ""); tag("복합체 Ⅳ", v3(X5.c4, 2.3, Z0), ""); tag("ATP 합성 효소", v3(X5.syn + 0.6, 6.6, Z0), "");
  tag("Q", win(no ? 0 : 10, no ? 40 : 15, () => P.mob[0].m.position.add(v3(0, -0.6, -0.4))), "dim"); tag("사이토크롬 c", win(no ? 0 : 12.5, no ? 40 : 16.5, () => P.mob[no ? 1 : 2].m.position.add(v3(0, -0.85, 0))), "dim");
  tag(no ? "NADH (전자를 못 넘김)" : "NADH", win(4.4, no ? 40 : 6.4, () => kf(P.nadh.it[0].keys, TL.t).add(v3(0, 0.8))), "k"); tag("FADH₂", win(5.4, no ? 40 : 7.6, () => kf(P.fadh.it[0].keys, TL.t).add(v3(0, 0.8))), "na");
  if (!no) { tag("O₂", win(16.4, 18.9, () => kf(P.o2.it[0].keys, TL.t).add(v3(0, 0.8))), ""); tag("H₂O", win(19, 33, () => v3(3.1, 6.3, ZF)), ""); tag("ATP", win(TA[0], 33, () => kf(P.atp.it[0].keys, TL.t).add(v3(0, 0.8))), "na"); }
  else tag("O₂ 없음 → 전자 정체", v3(X5.c4, 3.6, ZF), "na");
}
function updETC(t) {
  const P = N5;
  P.E.forEach((o, i) => { if (t < (o.t0 ?? -1) || t >= (o.t1 ?? 1e9)) P.eD.hide(i); else P.eD.set(i, kf(o.keys, t).add(jit(t, i, 0.03)), null, 0.32); }); P.eD.flush();
  P.ions.forEach((o, i) => { if (t < (o.t0 ?? -1) || t >= (o.t1 ?? 1e9)) P.hD.hide(i); else P.hD.set(i, kf(o.keys, t).add(jit(t, i * 1.3, 0.12)), null, 0.36); }); P.hD.flush();
  for (const s of [P.nadh, P.fadh, P.o2, P.h2o, P.atp, P.pi]) s.update(t);
  for (const q of P.mob) q.m.position = kf(q.keys, t).add(v3(0, 0, q.dz));
  P.syn.rot.rotation.y = rotAngle(P.flows, t, Math.PI / 6);
  if (P.noO2) return;
  flash(P.c1.material, 0.3 * (bump(t, 10.4, 0.6) + bump(t, 7.8, 0.4)), "#fff2a0"); flash(P.c3.material, 0.3 * (bump(t, 12.6, 0.4) + bump(t, 13.6, 0.4)), "#fff2a0");
  flash(P.c4.material, 0.3 * bump(t, 18.5, 0.6), "#fff2a0"); flash(P.c2.material, 0.3 * bump(t, 8.4, 0.4), "#fff2a0");
}

// ═════════════════════════ ③ 캘빈 회로(탄소 고정 반응) ═════════════════════════
const N3 = {};
const CR = v3(0, 0.2), RR = 5.8;
const COL = { rubp: "#5fd0c0", co2: CC, c6: "#ff6a9a", pg: "#ff9a4a", g3p: "#ffd24a", glu: "#fff0a0" };
const ST3 = [
  { n: "스트로마의 캘빈 회로", t0: 0, t1: 4, d: "엽록체의 <b>스트로마</b>에서 CO₂를 고정해 포도당을 만드는 회로이다. 공 하나가 <b>탄소 원자 1개</b>다. CO₂ 3분자가 들어오는 한 바퀴를 따라가 보자." },
  { n: "탄소 고정", t0: 4, t1: 10, d: "<b>CO₂</b> 3분자가 <b>RuBP</b>(5탄소) 3분자와 결합한다(효소: <b>루비스코</b>). 생긴 6탄소 화합물은 불안정해서 곧 <b>3PG</b>(3탄소) 6분자로 나뉜다." },
  { n: "3PG의 환원", t0: 10, t1: 17, d: "명반응에서 온 <b>ATP 6분자</b>와 <b>NADPH 6분자</b>를 써서 3PG 6분자가 <b>G3P</b>(3탄소) 6분자로 환원된다. ADP와 NADP⁺는 다시 명반응으로 간다." },
  { n: "G3P 1분자 방출", t0: 17, t1: 21, d: "G3P 6분자 중 <b>1분자</b>가 회로를 빠져나간다. G3P 2분자로 <b>포도당</b> 1분자가 만들어진다(포도당은 녹말·설탕으로 바뀐다)." },
  { n: "RuBP 재생", t0: 21, t1: 28, d: "남은 G3P 5분자(탄소 15개)가 <b>ATP 3분자</b>를 써서 RuBP 3분자(탄소 15개)로 다시 만들어진다. 그래서 회로가 계속 돈다." },
  { n: "캘빈 회로 정리", t0: 28, t1: 32, d: "CO₂ 3분자 → G3P 1분자에 ATP 9, NADPH 6이 쓰인다. 포도당 1분자(CO₂ 6분자)에는 <b>ATP 18, NADPH 12</b>가 쓰인다." }];
INFO.rubisco = "<b>루비스코(RuBisCO)</b> — CO₂를 RuBP에 결합시키는 효소(탄소 고정). 지구에서 가장 많은 단백질로 알려져 있다.";
INFO.thyl = "<b>틸라코이드(명반응)</b> — 명반응에서 만든 ATP와 NADPH를 캘빈 회로에 공급하고, ADP·NADP⁺를 돌려받는다.";
function slotC(deg, i, n) {
  const cols = n > 3 ? 2 : 1, rows = Math.ceil(n / cols), col = Math.floor(i / rows), row = i % rows;
  return onRing(CR, RR, deg).add(v3((col - (cols - 1) / 2) * 2.9, ((rows - 1) / 2 - row) * 1.05));
}
function buildCalvin() {
  seed = 41; const P = N3;
  cycleRing(CR, RR, "#5fd0c0", true, 6);
  const rub = protein("rub", "#7cc4ff", 1.7, slotC(90, 1, 3).add(v3(-3.4, -0.2, 0.6)), new V(1.2, 1.1, 1), 2.2, INFO.rubisco); P.rub = rub;
  const GR = v3(12.6, 1.2, 0.5); granumInset(GR.add(v3(0, -1.4, 0)));
  const OUT = v3(0, -8.0);
  const m = [[0, 1, 15], [2, 3, 4], [5, 6, 16], [7, 8, 9], [10, 11, 17], [12, 13, 14]];
  const C = new Carbons(21); P.C = C;
  const extra = { cs: [18, 19, 20], at: () => OUT.add(v3(-2.6, 0)), hex: COL.g3p };
  C.add(0, 0, layout([
    ...[0, 1, 2].map((r) => ({ cs: [0, 1, 2, 3, 4].map((j) => 5 * r + j), at: () => slotC(90, r, 3), hex: COL.rubp })),
    ...[0, 1, 2].map((k) => ({ cs: [15 + k], at: (t) => kf([[4.2 + k * 0.3, v3(-1.5 + k * 1.5, 13.5)], [6.4 + k * 0.2, slotC(90, k, 3).add(v3(1.85, 0))]], t), hex: COL.co2 })), extra]));
  C.add(7.0, 7.8, layout([...[0, 1, 2].map((r) => ({ cs: [0, 1, 2, 3, 4, 15 + r].map((j) => (j < 15 ? 5 * r + j : j)), at: () => slotC(90, r, 3).add(v3(0.27, 0)), hex: COL.c6 })), extra]));
  const arcSlot = (keys, i) => (t) => slotC(kfN(keys, t), i, 6);
  C.add(8.4, 9.4, layout([...m.map((cs, i) => ({ cs, at: arcSlot([[10, 90], [12.4, -30]], i), hex: COL.pg })), extra]));
  const g3pAt = (i) => (i === 5 ? (t) => kf([[17.2, slotC(-30, 5, 6)], [19.2, OUT.add(v3(0.4, 0))]], t) : arcSlot([[21, -30], [23, -150]], i));
  C.add(14.0, 15.2, layout([...m.map((cs, i) => ({ cs, at: g3pAt(i), hex: COL.g3p })), extra]));
  C.add(19.6, 20.6, layout([...m.slice(0, 5).map((cs, i) => ({ cs, at: g3pAt(i), hex: COL.g3p })), { cs: [18, 19, 20, 12, 13, 14], at: () => OUT, hex: COL.glu, shape: "ring" }]));
  const L = m.slice(0, 5).flat();
  C.add(24.6, 25.8, layout([...[0, 1, 2].map((r) => ({ cs: L.slice(5 * r, 5 * r + 5), at: (t) => slotC(kfN([[26, -150], [28, -270]], t), r, 3), hex: COL.rubp })), { cs: [18, 19, 20, 12, 13, 14], at: () => OUT, hex: COL.glu, shape: "ring" }]));
  P.co2o = new CO2Tags(C, [{ id: 15, t: -1 }, { id: 16, t: -1 }, { id: 17, t: -1 }]);
  P.co2o.update = function (t) { [15, 16, 17].forEach((id, i) => { const k = 1 - smooth(6.6, 7.4, t); if (k < 0.02) { this.D.hide(2 * i); this.D.hide(2 * i + 1); return; } const p = V.FromArray(C.D.mat, id * 16 + 12); this.D.set(2 * i, p.add(v3(-0.55, 0)), null, 0.4 * k); this.D.set(2 * i + 1, p.add(v3(0.55, 0)), null, 0.4 * k); }); this.D.flush(); };
  // ATP·NADPH (명반응에서) → ADP·NADP⁺ (명반응으로)
  const red = onRing(CR, RR, -30), reg = onRing(CR, RR, -150), gj = () => GR.add(new V(rr(-1, 1), rr(-0.6, 0.8), rr(-1, 0)));
  const items = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  P.atp = new Swap(atpMesh(3), atpMesh(2), [
    ...items(6, (k) => { const s = red.add(v3(4.6 + (k % 2) * 0.4, 2.4 - k * 0.62, -0.6)), g = gj(); return { keys: [[11.2 + k * 0.12, g], [13.4 + k * 0.1, s], [15.4 + k * 0.1, s], [17.2 + k * 0.1, g]], t0: 11.2 + k * 0.12, ts: 14.2 + k * 0.12, t1: 17.4 + k * 0.1 }; }),
    ...items(3, (k) => { const s = reg.add(v3(-3.4 - k * 1.2, -2.4 - (k % 2) * 0.5, -0.6)), g = gj(); return { keys: [[22.0 + k * 0.15, g], [24.0 + k * 0.1, s], [25.6 + k * 0.1, s], [28.2 + k * 0.1, g]], t0: 22.0 + k * 0.15, ts: 25.0 + k * 0.15, t1: 28.4 + k * 0.1 }; })], INFO.atp, INFO.adp, 0.75, 0.75);
  P.nadph = new Swap(NADPH(), NADP(), items(6, (k) => { const s = red.add(v3(-3.9 + (k % 2) * 0.45, 0.9 - k * 0.6, -0.6)), g = gj(); return { keys: [[11.4 + k * 0.12, g], [13.6 + k * 0.1, s], [15.4 + k * 0.1, s], [17.4 + k * 0.1, g]], t0: 11.4 + k * 0.12, ts: 14.4 + k * 0.12, t1: 17.6 + k * 0.1 }; }), INFO.nadph, INFO.nadp, 0.9, 0.9);
  // 이름표
  tag("캘빈 회로", CR.add(v3(0, 0, 0)), "big"); tag("틸라코이드 (명반응)", GR.add(v3(0, 2.4, 0)), "dim");
  tag("CO₂ 3분자", win(3.8, 7, () => v3(0, 12.2, 0)), ""); tag("루비스코", win(4, 10, () => rub.position.add(v3(0, -1.35, 0))), "k");
  tag("RuBP (5C) × 3", win(0, 7, () => slotC(90, 0, 3).add(v3(-3.4, 0.7))), "hot"); tag("6탄소 화합물", win(7, 8.4, () => slotC(90, 0, 3).add(v3(-3.4, 0.7))), "");
  tag("3PG (3C) × 6", win(8.4, 14.4, () => slotC(kfN([[10, 90], [12.4, -30]], TL.t), 0, 6).add(v3(0, 1.0))), "hot");
  tag("ATP 6", win(13.2, 15.8, () => red.add(v3(4.6, 3.1, -0.6))), "na"); tag("NADPH 6", win(13.4, 15.8, () => red.add(v3(-3.7, -2.9, -0.6))), "k");
  tag("G3P (3C) × 6", win(14.4, 17.2, () => slotC(-30, 0, 6).add(v3(0, 1.0))), "hot"); tag("G3P × 5", win(17.2, 24.8, () => slotC(kfN([[21, -30], [23, -150]], TL.t), 0, 6).add(v3(0, 1.0))), "hot");
  tag("다른 회전에서 만든 G3P", win(15, 20, () => OUT.add(v3(-2.6, -0.9))), "dim"); tag("포도당 (6C)", win(20.2, 32, () => OUT.add(v3(0, -1.3))), "hot");
  tag("ATP 3", win(23.8, 26, () => reg.add(v3(-4.6, -3.5, -0.6))), "na"); tag("RuBP (5C) × 3", win(25.2, 32, () => slotC(kfN([[26, -150], [28, -270]], TL.t), 0, 3).add(v3(-2.6, 0.4))), "hot");
  tag("① 탄소 고정", onRing(CR, RR, 90).add(v3(3.6, 0.6)), "dim"); tag("② 환원", onRing(CR, RR, -30).add(v3(0.6, -2.4)), "dim"); tag("④ RuBP 재생", onRing(CR, RR, -150).add(v3(-0.6, -2.4)), "dim"); tag("③ 포도당 합성", OUT.add(v3(3.2, 0.6)), "dim");
}
function updCalvin(t) {
  const P = N3; P.C.update(t); P.co2o.update(t); P.atp.update(t); P.nadph.update(t);
  flash(P.rub.material, 0.8 * bump(t, 7.0, 0.5), "#ffffff");
}

function buildMitoSection(c, len, R, folds) {   // 단면(교과서 그림처럼): 외막·내막 윤곽 + 크리스타 주름(양 끝의 둥근 부분)
  const stadium = (r, fx) => {
    const P = [], a = len / 2 - R, n = 160;
    const fold = (deg) => { let d = 0; if (fx) for (const [at, dep, w] of fx) { let dd = deg - at; dd = ((dd + 540) % 360) - 180; d += dep * Math.exp(-((dd / (w / 2)) ** 6)); } return d; };
    for (let x = -a; x <= a + 1e-6; x += 0.2) P.push(new V(c.x + x, c.y + r, c.z));
    for (let i = 1; i < n; i++) { const t = Math.PI / 2 - (i / n) * Math.PI, rr2 = r - fold((t * 180) / Math.PI); P.push(new V(c.x + a + Math.cos(t) * rr2, c.y + Math.sin(t) * rr2, c.z)); }
    for (let x = a; x >= -a - 1e-6; x -= 0.2) P.push(new V(c.x + x, c.y - r, c.z));
    for (let i = 1; i < n; i++) { const t = -Math.PI / 2 - (i / n) * Math.PI, rr2 = r - fold((t * 180) / Math.PI); P.push(new V(c.x - a + Math.cos(t) * rr2, c.y + Math.sin(t) * rr2, c.z)); }
    P.push(P[0].clone()); return P;
  };
  tube(stadium(R, null), () => 0.16, M("#ff8a62", { e: 0.45 }), INFO.mito, 8);
  tube(stadium(R * 0.86, folds), () => 0.12, M("#ffc08a", { e: 0.45 }), INFO.cristae, 8);
  const fill = B.MeshBuilder.CreateCapsule("mf", { radius: R, height: len, tessellation: 40 }, scene); fill.rotationQuaternion = XQn(); fill.scaling.z = 0.04; fill.position = c.add(new V(0, 0, 1.6)); fill.material = M("#4a2230", { a: 0.6, e: 0.5 }); fill.metadata = { info: INFO.mito };
}
// ═════════════════════════ ④ 해당 과정과 TCA 회로 ═════════════════════════
const N4 = {};
const MC = v3(5.5, -0.2), TC = v3(8.6, 0.3), TR = 3.4, OX = v3(0.4, 0.4), G4 = v3(-12, 1.2);
const COL4 = { glu: "#fff0a0", g3p: "#ffb36b", pyr: "#ff8f5a", ac: "#ff5c7a", cit: "#c88bff", c5: "#9f8bff", c4: "#6f9bff", oaa: "#5fd0c0", co2: CC };
const ST4 = [
  { n: "세포 호흡의 장소", t0: 0, t1: 3, d: "포도당은 먼저 <b>세포질</b>에서 분해되고, 그 산물이 <b>미토콘드리아 기질</b>로 들어가 완전히 분해된다. 공 하나가 <b>탄소 원자 1개</b>다." },
  { n: "해당 과정", t0: 3, t1: 10, d: "세포질에서 포도당(6탄소)이 ATP 2분자를 써서 활성화된 뒤 3탄소 화합물 2분자로 나뉘고, <b>피루브산</b> 2분자가 된다. ATP 4분자와 NADH 2분자가 생긴다(순수하게 ATP 2분자). 산소가 필요 없다." },
  { n: "피루브산의 산화", t0: 10, t1: 15, d: "피루브산이 미토콘드리아 기질로 들어가 CO₂ 1분자를 잃고(<b>탈탄산</b>), NAD⁺에 전자를 주며(<b>산화</b>) <b>조효소 A</b>와 결합해 <b>아세틸 CoA</b>(2탄소)가 된다." },
  { n: "시트르산 형성", t0: 15, t1: 21, d: "아세틸 CoA(2탄소)가 <b>옥살아세트산</b>(4탄소)과 결합해 <b>시트르산</b>(6탄소)이 된다. 조효소 A는 떨어져 나와 다시 쓰인다." },
  { n: "탈탄산 반응", t0: 21, t1: 28.5, d: "시트르산(6C) → <b>5탄소 화합물</b> → <b>4탄소 화합물</b>로 되면서 CO₂가 2분자 나온다. 이때 <b>NADH</b> 2분자와 <b>ATP</b> 1분자가 생긴다." },
  { n: "옥살아세트산 재생", t0: 28.5, t1: 33, d: "4탄소 화합물이 여러 단계를 거쳐 다시 <b>옥살아세트산</b>이 된다. 이때 <b>FADH₂</b> 1분자와 <b>NADH</b> 1분자가 생긴다. 그래서 회로가 계속 돈다." },
  { n: "정리: 전자 운반체로", t0: 33, t1: 37, d: "포도당 1분자당 TCA 회로는 <b>2바퀴</b> 돈다(아세틸 CoA 2분자). 탄소 6개는 모두 CO₂가 되고, 에너지의 대부분은 <b>NADH와 FADH₂</b>에 담겨 전자 전달계로 간다." }];
function coaMesh() { const a = lumpy(0.7, 7, 0.1); a.material = M("#9fe0ff", { e: 0.35 }); const b = B.MeshBuilder.CreateSphere("cb", { diameter: 0.45, segments: 8 }, scene); b.position.set(0.45, 0.15, 0); b.material = M("#9fe0ff", { e: 0.35 }); return keepMat(merge([a, b])); }
function buildTCA() {
  seed = 51; const P = N4;
  buildMitoSection(MC, 21, 6.6, [[62, 1.3, 9], [32, 1.5, 9], [2, 1.5, 9], [-28, 1.5, 9], [-58, 1.3, 9], [118, 0.9, 8], [-118, 1.0, 8], [-145, 1.2, 8]]);
  cycleRing(TC, TR, "#c88bff", true, 4);
  const st = (deg) => onRing(TC, TR, deg), ST180 = st(180), WAIT = v3(1.8, -3.0);
  const C = new Carbons(10, 0.56); P.C = C;
  const oaa0 = { cs: [6, 7, 8, 9], at: () => ST180, hex: COL4.oaa };
  C.add(0, 0, layout([{ cs: [0, 1, 2, 3, 4, 5], at: () => G4, hex: COL4.glu, shape: "ring" }, oaa0]));
  C.add(5.0, 6.2, layout([{ cs: [0, 1, 2], at: () => G4.add(v3(0, 1.4)), hex: COL4.g3p }, { cs: [3, 4, 5], at: () => G4.add(v3(0, -1.4)), hex: COL4.g3p }, oaa0]));
  const pyrA = (t) => kf([[10, G4.add(v3(0, 1.4))], [12.4, OX.add(v3(0, 1.4))]], t), pyrB = (t) => kf([[10.3, G4.add(v3(0, -1.4))], [12.7, OX.add(v3(0, -1.5))]], t);
  C.add(7.0, 8.0, layout([{ cs: [0, 1, 2], at: pyrA, hex: COL4.pyr }, { cs: [3, 4, 5], at: pyrB, hex: COL4.pyr }, oaa0]));
  const acA = (t) => kf([[15, OX.add(v3(-0.27, 1.4))], [16.6, ST180.add(v3(-0.2, 1.15))]], t), acB = (t) => kf([[15.2, OX.add(v3(-0.27, -1.5))], [16.8, WAIT]], t);
  const co2A = { cs: [2], at: (t) => kf([[13.0, OX.add(v3(0.55, 1.4))], [13.8, OX.add(v3(1.6, 2.4))], [15.8, v3(-3.6, 8.6, -1)]], t), hex: COL4.co2 };
  const co2B = { cs: [5], at: (t) => kf([[13.0, OX.add(v3(0.55, -1.5))], [13.8, OX.add(v3(1.8, -0.4))], [16.2, v3(-1.0, 8.6, -1)]], t), hex: COL4.co2 };
  C.add(12.9, 13.8, layout([{ cs: [0, 1], at: acA, hex: COL4.ac }, { cs: [3, 4], at: acB, hex: COL4.ac }, co2A, co2B, oaa0]));
  const citAt = (t) => onRing(TC, TR, kfN([[18.2, 180], [19.4, 90], [20.2, 90], [21.2, 0]], t));
  C.add(17.0, 17.8, layout([{ cs: [6, 7, 8, 9, 0, 1], at: citAt, hex: COL4.cit }, { cs: [3, 4], at: acB, hex: COL4.ac }, co2A, co2B]));
  const co2C = { cs: [9], at: (t) => kf([[21.6, st(0).add(v3(1.3, 1.5))], [23.8, v3(1.6, 8.6, -1)]], t), hex: COL4.co2 };
  C.add(21.4, 22.2, layout([{ cs: [6, 7, 8, 0, 1], at: (t) => onRing(TC, TR, kfN([[23.2, 0], [24.4, -90]], t)), hex: COL4.c5 }, { cs: [3, 4], at: acB, hex: COL4.ac }, co2A, co2B, co2C]));
  const co2D = { cs: [8], at: (t) => kf([[24.8, st(-90).add(v3(-1.3, -1.0))], [25.6, st(-90).add(v3(-2.6, -0.6))], [27.8, v3(4.2, 8.6, -1)]], t), hex: COL4.co2 };
  C.add(24.6, 25.4, layout([{ cs: [6, 7, 0, 1], at: (t) => onRing(TC, TR, kfN([[27.0, -90], [28.4, -180]], t)), hex: COL4.c4 }, { cs: [3, 4], at: acB, hex: COL4.ac }, co2A, co2B, co2C, co2D]));
  C.add(28.6, 29.6, layout([{ cs: [6, 7, 0, 1], at: () => ST180, hex: COL4.oaa }, { cs: [3, 4], at: acB, hex: COL4.ac }, co2A, co2B, co2C, co2D]));
  P.co2o = new CO2Tags(C, [{ id: 2, t: 13.0 }, { id: 5, t: 13.0 }, { id: 9, t: 21.6 }, { id: 8, t: 24.8 }]);
  // 생성물
  const rowM = (i) => v3(-2.2 + i * 1.4, -4.8, -1.4), rowC = (k) => v3(-15.8 + k * 1.35, -4.6, -1.4);
  const items = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  P.atpUse = new Swap(atpMesh(3), atpMesh(2), items(2, (k) => { const s = G4.add(v3(-0.9 + k * 1.8, 1.5, -1)); return { keys: [[3.4, v3(-15.4 + k * 1.4, 4.8 + k * 0.6, -1)], [4.6, s], [5.0, s], [6.4, v3(-15.8 + k * 1.6, 6.4, -1)]], ts: 4.8 + k * 0.1 }; }), INFO.atp, INFO.adp, 0.7, 0.7);
  P.atpMade = new Swap(null, atpMesh(3), items(4, (k) => { const s = G4.add(v3(1.5, (k < 2 ? 1.4 : -1.4) + (k % 2 ? -0.5 : 0.5), -1)), tb = 7.6 + k * 0.25; return { keys: [[tb, s], [tb + 0.6, s], [tb + 2.4, rowC(k)]], ts: tb, t0: tb }; }), INFO.atp, INFO.atp, 0.7, 0.7);
  const nadSpots = [[G4.add(v3(-1.9, 2.6)), 6.0, 7.5, 0], [G4.add(v3(-1.9, -2.6)), 6.0, 7.7, 1], [OX.add(v3(-1.3, 2.7)), 11.8, 13.2, 2], [OX.add(v3(-1.3, -2.9)), 11.8, 13.4, 3],
    [st(0).add(v3(1.9, -1.2)), 20.4, 21.8, 4], [st(-90).add(v3(1.9, -0.4)), 23.6, 25.0, 5], [st(180).add(v3(-1.7, 1.3)), 28.4, 29.8, 7]];
  P.nad = new Swap(NAD(), NADH(), nadSpots.map(([s, t0, ts, r]) => ({ keys: [[t0, s], [ts + 0.5, s], [ts + 2.6, rowM(r)]], t0, ts })), INFO.nad, INFO.nadh, 1.1, 1.1);
  P.fad = new Swap(FAD(), FADH(), [{ keys: [[26.8, st(-135).add(v3(-1.2, -1.0))], [28.5, st(-135).add(v3(-1.2, -1.0))], [30.6, rowM(6)]], t0: 26.8, ts: 28.0 }], INFO.fad, INFO.fadh, 1.1, 1.1);
  P.atpT = new Swap(atpMesh(2), atpMesh(3), [{ keys: [[23.8, st(-90).add(v3(3.6, -1.6))], [25.8, st(-90).add(v3(3.6, -1.6))], [27.4, v3(13.6, -3.2, -1.4)]], t0: 23.8, ts: 25.2 }], INFO.adp, INFO.atp, 0.7, 0.7);
  P.coa = new Swap(coaMesh(), null, [
    { keys: [[11.6, OX.add(v3(-2.2, 2.4))], [13.2, OX.add(v3(-1.2, 1.5))], [15, OX.add(v3(-1.2, 1.5))], [16.6, ST180.add(v3(-1.6, 1.2))], [17.2, ST180.add(v3(-1.6, 1.2))], [18.8, v3(1.4, 4.4, -1)]], t0: 11.6 },
    { keys: [[11.6, OX.add(v3(-2.2, -2.6))], [13.2, OX.add(v3(-1.2, -1.4))], [15.2, OX.add(v3(-1.2, -1.4))], [16.8, WAIT.add(v3(-1.1, 0))]], t0: 11.6 }], INFO.coa);
  // 이름표
  tag("세포질", v3(-12.5, 6.6, 0), "big"); tag("미토콘드리아 기질", v3(4.2, 5.4, 0), "big"); tag("TCA 회로", TC, "big");
  tag("포도당 (6C)", win(0, 5.2, () => G4.add(v3(0, 1.5))), "hot"); tag("3탄소 화합물 × 2", win(5.2, 7.2, () => G4.add(v3(0, 2.4))), "hot");
  tag("피루브산 (3C) × 2", win(7.2, 12.9, () => pyrA(TL.t).add(v3(0, 1.0))), "hot"); tag("아세틸 CoA (2C)", win(12.9, 17.0, () => acA(TL.t).add(v3(0, 0.95))), "hot");
  tag("ATP 2 사용", win(3.4, 6.4, () => v3(-14.6, 6.1, -1)), "na"); tag("ATP 4 생성", win(8.2, 40, () => rowC(1.5).add(v3(0, 0.9))), "na");
  tag("옥살아세트산 (4C)", win(0, 17, () => ST180.add(v3(-0.2, -0.75))), ""); tag("옥살아세트산 (4C)", win(29, 40, () => ST180.add(v3(-0.2, -0.75))), "hot");
  tag("시트르산 (6C)", win(17.2, 21.4, () => citAt(TL.t).add(v3(0, 0.85))), "hot"); tag("5탄소 화합물", win(21.4, 24.6, () => onRing(TC, TR, kfN([[23.2, 0], [24.4, -90]], TL.t)).add(v3(0, 0.85))), "hot");
  tag("4탄소 화합물", win(24.6, 28.6, () => onRing(TC, TR, kfN([[27.0, -90], [28.4, -180]], TL.t)).add(v3(0, -0.85))), "hot");
  tag("CO₂", win(13.8, 40, () => v3(0.3, 9.7, -1)), ""); tag("두 번째 아세틸 CoA → 다음 바퀴", win(17, 40, () => WAIT.add(v3(0, -0.9))), "dim");
  tag("NADH · FADH₂ → 전자 전달계 (⑤)", win(9.5, 40, () => rowM(3.5).add(v3(0, -0.95))), "k");
}
function updTCA(t) { const P = N4; P.C.update(t); P.co2o.update(t); for (const s of [P.atpUse, P.atpMade, P.nad, P.fad, P.atpT, P.coa]) s.update(t); }

// ═════════════════════════ 탭 ═════════════════════════
const lg = (a) => `<div class="legend">${a.map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>`;
const legMol = lg([[CC, "탄소"], [OC, "산소"], [HC, "수소"], [PC, "인산"], ["#5f8bff", "아데닌"], ["#ff8fb8", "리보스"]]);
const legChemi = (kind) => lg([["#ffe14a", "전자 e⁻"], ["#ff4f6a", "H⁺"], [PC, "ATP의 인산"], kind === "light" ? ["#e08cff", "NADPH"] : ["#b58cff", "NADH"], kind === "light" ? ["#ffe07a", "플라스토퀴논"] : ["#ffe07a", "유비퀴논"]]);
function hlRows(id, i, map) { const el = $(id); if (!el) return; el.querySelectorAll("tr[data-s]").forEach((r) => r.classList.toggle("hl", map(+r.dataset.s) === i || (map(+r.dataset.s) instanceof Array && map(+r.dataset.s).includes(i)))); }
const TABS = {
  overview: { name: "① 에너지 전환", unit: "s", build: buildOverview, update: updOverview, dur: 32, stages: ST1, cam: [v3(0, 0.6, 0), 37, -Math.PI / 2 - 0.12, 1.42],
    panel: () => `<section class="card"><h2>광합성과 세포 호흡</h2>
      <p>식물 세포 하나에서 <b>엽록체</b>는 빛에너지로 포도당을 만들고, <b>미토콘드리아</b>는 포도당을 분해해 <b>ATP</b>를 만든다. 동물 세포에는 엽록체가 없고 미토콘드리아만 있다.</p>${legMol}</section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>반응식</h3><p style="font-size:13.5px;line-height:1.9">광합성: 6CO₂ + 12H₂O <b>→</b><sub>빛에너지</sub> C₆H₁₂O₆ + 6O₂ + 6H₂O<br>세포 호흡: C₆H₁₂O₆ + 6O₂ + 6H₂O <b>→</b> 6CO₂ + 12H₂O + 에너지(ATP, 열)</p></section>
      <section class="card"><h3>비교</h3><table class="cmp"><tr><th></th><th>광합성</th><th>세포 호흡</th></tr>
        <tr><td>장소</td><td>엽록체</td><td>세포질 → 미토콘드리아</td></tr>
        <tr><td>물질대사</td><td>동화 작용(합성)</td><td>이화 작용(분해)</td></tr>
        <tr><td>에너지</td><td>흡수(흡열 반응)<br>빛에너지 → 화학 에너지</td><td>방출(발열 반응)<br>화학 에너지 → ATP·열</td></tr>
        <tr><td>반응물</td><td>CO₂, H₂O</td><td>포도당, O₂</td></tr><tr><td>생성물</td><td>포도당, O₂</td><td>CO₂, H₂O</td></tr></table></section>
      <section class="card"><h3>ATP</h3><ul><li><b>아데노신</b>(아데닌 + 리보스)에 <b>인산 3개</b>가 결합한 물질이다.</li>
        <li>ATP → ADP + Pi 일 때 에너지가 나온다(약 7.3 kcal/mol). 이 에너지가 근육 운동, 물질 합성, 능동 수송, 발성·발광 등에 쓰인다.</li>
        <li>포도당의 에너지 중 약 40 %가 ATP에 저장되고 나머지는 열로 나가 체온 유지에 쓰인다.</li></ul></section>` },
  light: { name: "② 명반응", unit: "s", build: buildLight, update: updLight, dur: 32, stages: ST2, cam: [v3(-1.2, 0.9, -1), 29.5, -Math.PI / 2, 1.36], graph: (t) => graphH(N2.S, t, "스트로마", "틸라코이드 내부"),
    meter: (t) => ["틸라코이드 내부 H⁺", String(N2.S[Math.min(N2.S.length - 1, Math.round(t * 10))][3])],
    panel: () => `<section class="card"><h2>명반응 — 틸라코이드 막</h2>
      <p>빛에너지로 물을 분해하고, 전자가 전자 전달계를 지나며 만든 <b>H⁺ 농도 기울기</b>로 ATP를 합성한다. 막 앞쪽을 잘라 단백질의 단면이 보이게 했다.</p>${legChemi("light")}</section>
      <section class="card"><h3>H⁺ 농도</h3><canvas id="graph" class="gr" width="760" height="330"></canvas><p style="font-size:12.5px">틸라코이드 내부는 부피가 작아 H⁺가 조금만 들어가도 농도가 크게 오른다(pH가 낮아진다). 모형에서는 H⁺ 4개가 지날 때 ATP 1개를 만든다.</p></section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>명반응 정리</h3><table class="cmp"><tr><th>과정</th><th>장소</th><th>결과</th></tr>
        <tr><td>물의 광분해</td><td>광계 Ⅱ (내부 쪽)</td><td>2H₂O → O₂ + 4H⁺ + 4e⁻</td></tr>
        <tr><td>전자 전달</td><td>광계 Ⅱ → 전자 전달계 → 광계 Ⅰ</td><td>H⁺가 틸라코이드 내부로 이동</td></tr>
        <tr><td>NADPH 생성</td><td>스트로마 쪽</td><td>NADP⁺ + H⁺ + 2e⁻ → NADPH</td></tr>
        <tr><td>광인산화</td><td>ATP 합성 효소</td><td>ADP + Pi → ATP</td></tr></table>
        <ul><li>이 탭은 광계 Ⅱ와 Ⅰ을 모두 거치는 <b>비순환적 전자 흐름</b>이다. 광계 Ⅰ의 전자가 다시 전자 전달계로 돌아가는 <b>순환적 전자 흐름</b>에서는 ATP만 만들어지고 NADPH와 O₂는 생기지 않는다.</li>
        <li>O₂의 산소 원자는 CO₂가 아니라 <b>물</b>에서 나온다.</li></ul></section>` },
  calvin: { name: "③ 캘빈 회로", unit: "s", build: buildCalvin, update: updCalvin, dur: 32, stages: ST3, noGlow: true, cam: [v3(1.4, 0.5, 0), 30, -Math.PI / 2, 1.38],
    ui: (t, i) => hlRows("ctab", i, (s) => s),
    panel: () => `<section class="card"><h2>캘빈 회로 — 스트로마</h2>
      <p>명반응에서 만든 ATP와 NADPH를 써서 CO₂를 고정해 유기물을 만든다. 빛이 직접 필요하지는 않지만 명반응 산물이 있어야 일어난다. <b>공 하나 = 탄소 원자 1개</b>(탄소 골격만 나타냄).</p>
      ${lg([[COL.rubp, "RuBP (5C)"], [COL.co2, "CO₂"], [COL.c6, "6탄소 화합물"], [COL.pg, "3PG (3C)"], [COL.g3p, "G3P (3C)"], [COL.glu, "포도당"]])}</section>
      ${stagesCard()}
      <section class="card"><h3>CO₂ 3분자가 고정될 때</h3><table class="cmp pt" id="ctab"><tr><th>단계</th><th>탄소 수 변화</th><th>쓰이는 것</th></tr>
        <tr data-s="1"><td>탄소 고정</td><td>RuBP(5C) 3 + CO₂ 3 → 3PG(3C) 6<br><span style="color:var(--dim)">15 + 3 = 18</span></td><td>루비스코</td></tr>
        <tr data-s="2"><td>3PG 환원</td><td>3PG 6 → G3P 6</td><td>ATP 6, NADPH 6</td></tr>
        <tr data-s="3"><td>G3P 방출</td><td>G3P 1 → 포도당 합성<br><span style="color:var(--dim)">G3P 2 → 포도당 1</span></td><td></td></tr>
        <tr data-s="4"><td>RuBP 재생</td><td>G3P 5 → RuBP 3<br><span style="color:var(--dim)">15 = 15</span></td><td>ATP 3</td></tr></table>
        <p style="font-size:13px">포도당 1분자를 만들려면 회로가 6번 돌아 CO₂ 6분자를 고정한다 → <b>ATP 18, NADPH 12</b>가 쓰인다.</p></section>
      ${selCard}` },
  tca: { name: "④ 해당 과정·TCA 회로", unit: "s", build: buildTCA, update: updTCA, dur: 37, stages: ST4, noGlow: true, cam: [v3(0, 1.0, 0), 32, -Math.PI / 2, 1.45],
    ui: (t, i) => hlRows("ttab", i, (s) => (s === 1 ? 1 : s === 2 ? 2 : [3, 4, 5])),
    panel: () => `<section class="card"><h2>해당 과정과 TCA 회로</h2>
      <p>포도당의 탄소가 하나씩 CO₂로 빠져나가는 동안, 나온 에너지가 <b>ATP</b>와 전자 운반체(<b>NADH, FADH₂</b>)에 담긴다. <b>공 하나 = 탄소 원자 1개</b>.</p>
      ${lg([[COL4.glu, "포도당"], [COL4.pyr, "피루브산"], [COL4.ac, "아세틸기"], [COL4.cit, "시트르산"], [COL4.oaa, "옥살아세트산"], [CC, "CO₂"], ["#b58cff", "NADH"], ["#ffd24a", "FADH₂"], ["#9fe0ff", "조효소 A"]])}</section>
      ${stagesCard()}
      <section class="card"><h3>포도당 1분자당 생성물</h3><table class="cmp pt" id="ttab"><tr><th>단계</th><th>장소</th><th>ATP</th><th>NADH</th><th>FADH₂</th><th>CO₂</th></tr>
        <tr data-s="1"><td>해당 과정</td><td>세포질</td><td>2<br><span style="color:var(--dim)">4 − 2</span></td><td>2</td><td>0</td><td>0</td></tr>
        <tr data-s="2"><td>피루브산 산화</td><td>기질</td><td>0</td><td>2</td><td>0</td><td>2</td></tr>
        <tr data-s="3"><td>TCA 회로 ×2</td><td>기질</td><td>2</td><td>6</td><td>2</td><td>4</td></tr>
        <tr><th>합계</th><td></td><th>4</th><th>10</th><th>2</th><th>6</th></tr></table>
        <p style="font-size:13px">화면은 TCA 회로 한 바퀴(아세틸 CoA 1분자)이다. 해당 과정과 TCA 회로에서 직접 만든 ATP는 4분자뿐이고, 대부분의 ATP는 NADH와 FADH₂의 전자로 <b>전자 전달계</b>에서 만들어진다(⑤ 탭).</p></section>
      ${selCard}` },
  etc: { name: "⑤ 전자 전달계", unit: "s", build: buildETC, update: updETC, dur: 33, stages: ST5, cam: [v3(-1.4, 0.9, -1), 29.5, -Math.PI / 2, 1.36], graph: (t) => graphH(N5.S, t, "기질", "막 사이 공간"),
    cap: (t, i) => `<span class="st">${i + 1}. ${ST5[i].n}${N5.noO2 ? " · O₂ 없음" : ""}</span>${N5.noO2 ? ST5n[i] : ST5[i].d}`,
    meter: (t) => ["막 사이 공간 H⁺", String(N5.S[Math.min(N5.S.length - 1, Math.round(t * 10))][3])],
    bind: () => $("panel").querySelectorAll("[data-o2]").forEach((b) => (b.onclick = () => { N5.noO2 = b.dataset.o2 === "0"; openTab("etc"); })),
    panel: () => `<section class="card"><h2>전자 전달계와 산화적 인산화</h2>
      <p>NADH와 FADH₂의 전자가 내막의 전자 전달계를 지나며 H⁺를 막 사이 공간으로 퍼 올리고, 그 농도 기울기로 ATP를 합성한다. 막 앞쪽을 잘라 단백질 단면이 보이게 했다.</p>
      <div class="opts"><span class="lab">산소(O₂)</span><button type="button" data-o2="1" class="${!N5.noO2 ? "on" : ""}">있음</button><button type="button" data-o2="0" class="${N5.noO2 ? "on" : ""}">없음</button></div>${legChemi("resp")}</section>
      <section class="card"><h3>H⁺ 농도</h3><canvas id="graph" class="gr" width="760" height="330"></canvas><p style="font-size:12.5px">막 사이 공간은 부피가 작아 H⁺ 농도가 크게 오른다. 모형에서는 H⁺ 4개가 지날 때 ATP 1개를 만든다.</p></section>
      ${stagesCard()}${selCard}
      <section class="card"><h3>포도당 1분자당 ATP</h3><table class="cmp"><tr><th>과정</th><th>만드는 방법</th><th>ATP</th></tr>
        <tr><td>해당 과정</td><td>기질 수준 인산화</td><td>2</td></tr><tr><td>TCA 회로</td><td>기질 수준 인산화</td><td>2</td></tr>
        <tr><td>전자 전달계</td><td>산화적 인산화<br><span style="color:var(--dim)">NADH 10 × 2.5 + FADH₂ 2 × 1.5</span></td><td>28</td></tr><tr><th>합계</th><td></td><th>최대 약 32</th></tr></table>
        <p style="font-size:12.5px">교과서에 따라 30~32분자(예전 값 36~38분자)로 쓴다. 세포질의 NADH가 미토콘드리아로 전자를 옮기는 방법에 따라 달라진다.</p></section>
      <section class="card"><h3>엽록체와 미토콘드리아의 화학 삼투</h3><table class="cmp"><tr><th></th><th>엽록체(명반응)</th><th>미토콘드리아</th></tr>
        <tr><td>막</td><td>틸라코이드 막</td><td>내막(크리스타)</td></tr><tr><td>H⁺ 농도가 높은 곳</td><td>틸라코이드 내부</td><td>막 사이 공간</td></tr>
        <tr><td>ATP가 생기는 곳</td><td>스트로마</td><td>기질</td></tr><tr><td>전자를 주는 것</td><td>물(H₂O)</td><td>NADH, FADH₂</td></tr>
        <tr><td>최종 전자 수용체</td><td>NADP⁺</td><td>O₂</td></tr><tr><td>에너지원</td><td>빛에너지</td><td>유기물의 화학 에너지</td></tr>
        <tr><td>인산화</td><td>광인산화</td><td>산화적 인산화</td></tr></table></section>` },
};
