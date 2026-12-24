// Улаанбаатар 2030: Cloudflare дээр ажиллах сервер. Тоглоомыг (index.html) ба олон тоглогчийн холболтыг нэг хаягаас өгнө.
// Энэ файлыг өөрчлөх шаардлагагүй. MAX = хэдэн хүн хүртэл.
import { DurableObject } from 'cloudflare:workers';
const MAX = 200, NEAR = 24, IPMAX = 150, TICK = 100, FAR = 420, MSG = 12000;
const ECO = 200; // үнэгүй багцад ирсэн мессежийг тоолдог тул тоглоом секундэд 5-аас олон илгээхгүй

export default {
  async fetch(q, env) {
    const u = new URL(q.url).pathname;
    if (u === '/ws' || u === '/ub30') return env.CITY.get(env.CITY.idFromName('ulaanbaatar'), { locationHint: 'apac' }).fetch(q);
    return env.ASSETS.fetch(q);
  }
};

const now = () => Date.now(), num = v => typeof v === 'number' && v === v && v > -1e15 && v < 1e15;
const nums = (a, m) => { if (!Array.isArray(a) || a.length > m) return 0; for (const v of a) if (!num(v)) return 0; return 1; };
const clean = (t, m) => String(t).replace(/[\u0000-\u001f<>&]/g, '').trim().slice(0, m);
const D = (a, b) => { const x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); };
const from = (k, c, p) => { const b = new Uint8Array(3 + p.length); b[0] = k; b[1] = c.id >> 8; b[2] = c.id & 255; b.set(p, 3); return b; };

export class City extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.ipm = +env.IPMAX || IPMAX; this.S = new Map(); this.I = new Map(); this.nid = 1; this.tick = 0; this.tm = 0; }
  live() { let n = 0; for (const c of this.S.values()) if (c.on) n++; return n; }
  fetch(q) {
    if (new URL(q.url).pathname === '/ub30') return new Response(JSON.stringify({ ub30: 1, n: this.live(), max: MAX }), { headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' } });
    if ((q.headers.get('upgrade') || '').toLowerCase() !== 'websocket') return new Response('', { status: 426 });
    const ip = q.headers.get('cf-connecting-ip') || ''; let same = 0; for (const c of this.S.values()) if (c.ip === ip) same++;
    if (same >= this.ipm) return new Response('', { status: 429 });
    const [a, b] = Object.values(new WebSocketPair()); b.binaryType = 'arraybuffer'; b.accept();
    const t = now(), S = this.S, c = { id: 0, ws: b, ip, on: 0, x: 0, z: 0, y: 0, i: '', n: '', col: 0, t0: 0, q: 0, a: '', st: '', f: '', fq: 0, g: '', gq: 0, u: '', uq: 0, ev: [], sq: 0, nb: new Map(), L: [], at: t, rx: t, pk: 0, vk: 0, tk: t, ct: 0 };
    while (S.has(this.nid)) this.nid = this.nid % 65000 + 1; c.id = this.nid; this.nid = this.nid % 65000 + 1; S.set(c.id, c);
    b.addEventListener('message', e => { try { this.msg(c, e.data); } catch (x) { this.kill(c); } });
    b.addEventListener('close', () => this.gone(c)); b.addEventListener('error', () => this.gone(c));
    if (!this.tm) this.tm = setInterval(() => { try { this.step(); } catch (x) { console.log('алдаа', x && x.stack); } }, TICK);
    return new Response(null, { status: 101, webSocket: a });
  }
  send(c, d) { if (c.dead) return; try { c.ws.send(d); } catch (e) { this.gone(c); } }
  kill(c) { this.gone(c); try { c.ws.close(1000, ''); } catch (e) {} }
  gone(c) {
    if (c.dead) return; c.dead = 1; this.S.delete(c.id); if (this.I.get(c.i) === c) this.I.delete(c.i);
    for (const r of this.S.values()) if (r.nb.delete(c.id)) this.send(r, 'L' + c.id);
    if (!this.S.size && this.tm) { clearInterval(this.tm); this.tm = 0; } // хүнгүй бол унтана
  }

  // ---------- what a player says
  msg(c, d) {
    if (c.dead) return; const t = now(), S = this.S; c.rx = t; if (t - c.tk > 1000) { c.tk = t; c.pk = c.vk = 0; }
    if (typeof d !== 'string') { const p = new Uint8Array(d); if (!c.on || p.length < 4 || p.length > MSG || ++c.vk > 60) return; const k = p[0]; if (k === 3) this.voice(c, p.subarray(1)); else if (k === 13) { const n = p[1] << 8 | p[2]; if (n > 0 && 3 + n < p.length) { this.voice(c, p.subarray(3, 3 + n)); this.voice(c, p.subarray(3 + n)); } } else if (k === 5) this.phone(c, p); else if (k === 7) this.music(c, p); return; }
    if (!d.length || d.length > MSG) return; const k = d[0];
    if (k === 'P') return this.send(c, d.slice(0, 24) + ',' + t);
    if (k === 'M') { if (t - (c.mt || 0) > 900) { c.mt = t; this.send(c, 'M' + this.dots(c)); } return; }
    if (k === 'C') { if (!c.on || t - c.ct < 900) return; c.ct = t; const m = clean(d.slice(1), 90); if (m) { const s = 'C' + JSON.stringify([c.id, c.n, m]); for (const r of S.values()) if (r.on && r !== c) this.send(r, s); } return; }
    if (k !== '{' || ++c.pk > 30) return;
    let o; try { o = JSON.parse(d); } catch (e) { return; }
    if (!o || typeof o.i !== 'string' || !nums(o.s, 20) || o.s.length < 14 || !num(o.k)) return;
    if (!c.on) {
      const i = o.i.replace(/[^\w-]/g, '').slice(0, 14); if (!i) return; const old = this.I.get(i); if (old && old !== c) this.kill(old);
      if (this.live() >= MAX) { this.send(c, 'X' + MAX); return this.kill(c); }
      c.i = i; c.on = 1; this.I.set(i, c); this.send(c, 'I' + c.id + ',' + t + ',' + this.live() + ',' + MAX + ',' + ECO); this.send(c, 'M' + this.dots(c));
    }
    const s = o.s; c.x = s[0]; c.y = s[1]; c.z = s[2]; c.at = t; c.q++;
    if (o.n !== undefined) { c.n = clean(o.n, 14) || 'Тоглогч'; c.col = o.c & 7; c.t0 = num(o.t) ? o.t : 1; c.st = `,"n":${JSON.stringify(c.n)},"c":${c.col},"t":${c.t0}` + (nums(o.l, 4) ? `,"l":[${o.l.join(',')}]` : ''); }
    let a = `{"p":${c.id},"k":${o.k},"i":"${c.i}","s":[${s.join(',')}]`;
    if (nums(o.v, 24)) a += `,"v":[${o.v.join(',')}]`; if (nums(o.m, 6)) a += `,"m":[${o.m.join(',')}]`; if (o.r > 0) a += `,"r":${o.r | 0}`;
    c.a = a;
    if (nums(o.u, 96)) { c.u = `,"u":[${o.u.join(',')}]`; c.uq++; }
    if (nums(o.f, 120)) { c.f = `,"f":[${o.f.join(',')}],"fb":[${s[0]},${s[1]},${s[2]}]`; c.fq++; }
    if (nums(o.g, 126)) { c.g = `,"g":[${o.g.join(',')}],"gb":[${o.k},${s[0]},${s[2]}]`; c.gq++; }
    if (Array.isArray(o.e)) for (const e of o.e.slice(0, 30)) {
      if (!Array.isArray(e) || e.length > 14 || !num(e[0]) || e[0] <= c.sq || typeof e[1] !== 'string' || typeof e[2] !== 'string') continue;
      const j = JSON.stringify(e.map(v => typeof v === 'string' ? clean(v, 90) : num(v) ? v : 0)); c.sq = e[0]; c.ev.push({ sq: e[0], to: e[1], j, t });
      if (e[1] !== '*') { const r = this.I.get(e[1]); if (r && r !== c && !r.nb.has(c.id)) this.send(r, '[' + c.a + c.st + `,"e":[${j}]}]`); } // to somebody who is not near
    }
    while (c.ev.length && t - c.ev[0].t > 3000) c.ev.shift();
  }
  ok(r, c) { return r && r !== c && r.on && now() - r.rx < 7000; }
  // утсаар ярих: зөвхөн нөгөө хүндээ, хаана ч байсан
  phone(c, p) { if (p.length > 1300 || p.length < 8) return; const r = this.S.get(p[1] << 8 | p[2]); if (this.ok(r, c)) this.send(r, from(5, c, p.subarray(3))); }
  // voices carry 45 metres
  voice(c, p) {
    if (p.length > 1300 || p.length < 3) return; const L = []; for (const id of c.nb.keys()) { const r = this.S.get(id); if (this.ok(r, c)) { const d = D(c, r); if (d < 45 && Math.abs(r.y - c.y) < 8) L.push([d, r]); } }
    if (!L.length) return; L.sort((a, b) => a[0] - b[0]); const b = from(3, c, p); for (const [, r] of L.slice(0, 10)) this.send(r, b);
  }
  music(c, p) { const n = Math.min(6, p[1]); if (p.length < 2 + n * 2 + 4) return; const b = from(7, c, p.subarray(2 + n * 2)); for (let i = 0; i < n; i++) { const r = this.S.get(p[2 + i * 2] << 8 | p[3 + i * 2]); if (this.ok(r, c) && D(c, r) < 30) this.send(r, b); } }
  dots(c) { const L = []; for (const q of this.S.values()) if (q.on && q !== c) L.push([Math.round(q.x), Math.round(q.z), q.n, q.col, q.i]); return JSON.stringify(L); }

  // ---------- ten times a second: everybody hears of those around him, the nearer the more often
  step() {
    const tick = ++this.tick, S = this.S, t = now(), A = [];
    for (const c of [...S.values()]) { if (t - c.rx > 45000 || !c.on && t - c.tk > 20000 && !c.q) { this.kill(c); continue; } if (c.on && t - c.at < 20000) A.push(c); }
    for (const r of A) {
      if (r.dead) continue;
      if ((tick + r.id) % 3 === 0 || !r.L.length && (tick + r.id) % 2 === 0) {
        const L = []; for (const m of A) if (m !== r && Math.abs(m.x - r.x) < FAR + 60 && Math.abs(m.z - r.z) < FAR + 60) { const d = D(m, r) - (r.nb.has(m.id) ? 30 : 0); if (d < FAR) L.push([d, m]); }
        L.sort((a, b) => a[0] - b[0]); if (L.length > NEAR) L.length = NEAR; r.L = L; const keep = new Set(L.map(q => q[1].id));
        for (const id of [...r.nb.keys()]) if (!keep.has(id)) { r.nb.delete(id); this.send(r, 'F' + id); }
      }
      if (t - r.rx > 7000) continue; // his line is slow: the next time
      let o = '';
      for (let k = 0; k < r.L.length; k++) {
        const m = r.L[k][1], d = r.L[k][0]; if (m.dead || !m.st) continue;
        let q = r.nb.get(m.id); if (!q) r.nb.set(m.id, q = { q: 0, st: 0, sq: m.sq, f: 0, g: 0, u: 0 });
        let e = ''; if (m.sq > q.sq) for (const v of m.ev) if (v.sq > q.sq && (v.to === '*' || v.to === r.i)) e += (e ? ',' : '') + v.j;
        const per = (d < 70 ? 1 : d < 170 ? 2 : 4) * (k > 13 && d > 25 ? 2 : 1);
        if (!e && ((tick + m.id) % per || m.q === q.q)) continue;
        q.q = m.q; q.sq = m.sq; o += (o ? ',' : '[') + m.a;
        if (t - q.st > 5000) { q.st = t; o += m.st; }
        if (q.u !== m.uq && d < 260) { q.u = m.uq; o += m.u; }
        if (q.f !== m.fq && d < 260) { q.f = m.fq; o += m.f; }
        if (q.g !== m.gq) { q.g = m.gq; o += m.g; }
        if (e) o += `,"e":[${e}]`; o += '}';
      }
      if (o) this.send(r, o + ']');
      if ((tick + r.id) % 40 === 0) this.send(r, 'M' + this.dots(r)); // the map: nobody has to ask
    }
    if (tick % 100 === 0) { const s = 'N' + this.live(); for (const c of A) this.send(c, s); }
  }
}
