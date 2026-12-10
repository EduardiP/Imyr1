// snippetet.js — Mundeson qe nje biznes te kete disa snippet-e reklamash.
// Snippet-i i pare (celesi te bizneset) migrohet automatikisht si "Snippet 1".
// Cdo snippet ka celesin, madhesine (desktop+mobile) dhe pozicionin e vet.
// Statistikat/pikët/reklamat mbeten PER BIZNES — ndryshon vetem madhesia/pozicioni per snippet.
// Server.js e therret: require('./snippetet')(app, pool, iLoguar, beCeles);
// Nuk prek asnje logjike ekzistuese.

const STANDARD_D = '210x261';
const STANDARD_M = '290x260';

async function init(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS snippetet (
      id SERIAL PRIMARY KEY,
      biznes_id        INTEGER NOT NULL REFERENCES bizneset(id) ON DELETE CASCADE,
      celes            TEXT UNIQUE NOT NULL,
      emri             TEXT,
      madhesia_desktop TEXT DEFAULT '210x261',
      madhesia_mobile  TEXT DEFAULT '290x260',
      pozicioni        TEXT DEFAULT 'qender',
      snippet_active   BOOLEAN DEFAULT false,
      first_seen_at    TIMESTAMPTZ,
      last_seen_at     TIMESTAMPTZ,
      krijuar_at       TIMESTAMPTZ DEFAULT now()
    )`);
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_snippetet_biz ON snippetet(biznes_id)`);
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_snippetet_celes ON snippetet(celes)`);

  // MIGRIMI: cdo biznes qe ka celes por s'ka ende asnje snippet te tabela e re →
  // krijo snippet-in e pare me te dhenat ekzistuese (celes, madhesi, pozicion, active).
  await pool.query(`
    INSERT INTO snippetet (biznes_id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni, snippet_active, first_seen_at, last_seen_at)
    SELECT b.id, b.celes, 'Space 1',
           COALESCE(b.madhesia_desktop, '210x261'),
           COALESCE(b.madhesia_mobile, '290x260'),
           COALESCE(b.pozicioni_reklames, 'qender'),
           COALESCE(b.snippet_active, false),
           b.first_seen_at, b.last_seen_at
    FROM bizneset b
    WHERE b.celes IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM snippetet s WHERE s.biznes_id = b.id)
  `);
}

// Ndihmes qe endpoint-et ekzistuese (server.js) e perdorin:
// gjej snippet-in + biznesin nga nje celes. Kthen null nese s'gjendet.
// Perputhshmeri prapa: kerkon te snippetet; nese celesi eshte i vjetri i bizneset
// por s'u migrua ende, e gjen te bizneset.
async function ngaCelesi(pool, celes) {
  let r = await pool.query(
    `SELECT s.id AS snippet_id, s.biznes_id, s.celes,
            s.madhesia_desktop, s.madhesia_mobile, s.pozicioni, s.snippet_active, s.pauzuar
     FROM snippetet s WHERE s.celes = $1`, [celes]);
  if (r.rows.length) return r.rows[0];
  // Fallback te bizneset (nese ndonje celes s'eshte migruar)
  r = await pool.query(
    `SELECT NULL::int AS snippet_id, id AS biznes_id, celes,
            madhesia_desktop, madhesia_mobile, pozicioni_reklames AS pozicioni, snippet_active
     FROM bizneset WHERE celes = $1`, [celes]);
  if (!r.rows.length) return null;
  // Kodi i pergjithshem i llogarise (ai qe jep wizard-i) po perdoret ne nje faqe, por biznesi
  // s'ka asnje Space: krijo "Space 1" me kete celes, qe te dale te /app/space dhe checklist-i.
  // Vetem kur s'ka asnje Space (nese klienti ka te tjera dhe e fshiu kete, s'e rikrijojme).
  try {
    const b = r.rows[0];
    await pool.query(
      `INSERT INTO snippetet (biznes_id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni, snippet_active, first_seen_at, last_seen_at)
       SELECT bz.id, bz.celes, 'Space 1',
              COALESCE(bz.madhesia_desktop, '${STANDARD_D}'), COALESCE(bz.madhesia_mobile, '${STANDARD_M}'),
              COALESCE(bz.pozicioni_reklames, 'qender'), COALESCE(bz.snippet_active, false), bz.first_seen_at, bz.last_seen_at
       FROM bizneset bz
       WHERE bz.id = $1 AND bz.celes = $2
         AND NOT EXISTS (SELECT 1 FROM snippetet WHERE biznes_id = $1)
       ON CONFLICT (celes) DO NOTHING`,
      [b.biznes_id, celes]);
    const s = await pool.query(
      `SELECT s.id AS snippet_id, s.biznes_id, s.celes,
              s.madhesia_desktop, s.madhesia_mobile, s.pozicioni, s.snippet_active, s.pauzuar
       FROM snippetet s WHERE s.celes = $1`, [celes]);
    if (s.rows.length) return s.rows[0];
  } catch (e) {}
  return r.rows[0];
}

module.exports = function (app, pool, iLoguar, beCeles) {

  init(pool).catch(e => console.error('snippetet init:', e.message));
  // Bizneset e reja (te regjistruara pas rinisjes se serverit) marrin "Space 1" brenda 1 minute,
  // njesoj si te vjetrat — jo vetem kur riniset serveri.
  const spaceIPare = (biznesId) => pool.query(`
    INSERT INTO snippetet (biznes_id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni, snippet_active, first_seen_at, last_seen_at)
    SELECT b.id, b.celes, 'Space 1', COALESCE(b.madhesia_desktop, '${STANDARD_D}'), COALESCE(b.madhesia_mobile, '${STANDARD_M}'),
           COALESCE(b.pozicioni_reklames, 'qender'), COALESCE(b.snippet_active, false), b.first_seen_at, b.last_seen_at
    FROM bizneset b
    WHERE b.celes IS NOT NULL ${biznesId ? 'AND b.id = $1' : "AND b.created_at > now() - interval '2 days'"}
      AND NOT EXISTS (SELECT 1 FROM snippetet s WHERE s.biznes_id = b.id)
    ON CONFLICT (celes) DO NOTHING`, biznesId ? [biznesId] : []);
  setInterval(() => { spaceIPare().catch(() => {}); }, 60 * 1000).unref();

  // Listo snippet-et e biznesit (te loguar)
  app.get('/api/snippetet', iLoguar, async (req, res) => {
    try {
      await spaceIPare(req.biznesId).catch(() => {});
      const r = await pool.query(
        `SELECT id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni, snippet_active, pauzuar, krijuar_at
         FROM snippetet WHERE biznes_id=$1 ORDER BY id ASC`, [req.biznesId]);
      res.json({ snippetet: r.rows });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Merr nje snippet te vetem
  app.get('/api/snippetet/:id', iLoguar, async (req, res) => {
    try {
      const r = await pool.query(
        `SELECT id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni, snippet_active
         FROM snippetet WHERE id=$1 AND biznes_id=$2`, [req.params.id, req.biznesId]);
      if (!r.rows.length) return res.status(404).json({ error: 'Not found.' });
      res.json(r.rows[0]);
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Krijo nje snippet te ri
  app.post('/api/snippetet', iLoguar, async (req, res) => {
    try {
      const celes = beCeles();
      let emri = ((req.body && req.body.emri) || '').trim();
      if (!emri) {
        // fallback: emer automatik nese s'u dha
        const numri = await pool.query('SELECT COUNT(*)::int AS n FROM snippetet WHERE biznes_id=$1', [req.biznesId]);
        emri = 'Space ' + (numri.rows[0].n + 1);
      }
      const r = await pool.query(
        `INSERT INTO snippetet (biznes_id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni)
         VALUES ($1,$2,$3,$4,$5,'qender')
         RETURNING id, celes, emri, madhesia_desktop, madhesia_mobile, pozicioni, snippet_active`,
        [req.biznesId, celes, emri, STANDARD_D, STANDARD_M]);
      res.json(r.rows[0]);
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Ndrysho emrin e nje snippet-i
  app.patch('/api/snippetet/:id', iLoguar, async (req, res) => {
    const emri = ((req.body && req.body.emri) || '').trim();
    if (!emri) return res.status(400).json({ error: 'Name is empty.' });
    try {
      await pool.query('UPDATE snippetet SET emri=$1 WHERE id=$2 AND biznes_id=$3', [emri, req.params.id, req.biznesId]);
      res.json({ ok: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Fshi nje snippet (lejohet edhe i fundit — reklamat stopojne derisa te kete nje aktiv)
  app.delete('/api/snippetet/:id', iLoguar, async (req, res) => {
    try {
      await pool.query('DELETE FROM snippetet WHERE id=$1 AND biznes_id=$2', [req.params.id, req.biznesId]);
      res.json({ ok: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Kontrollo nese snippet-i i reklames eshte ende te faqja (imyr.js + celesi, TE DYJA).
  // Perdoret nga butoni ✕: fshihet vetem nese s'gjendet me te faqja.
  app.get('/api/snippetet/:id/gjurmo', iLoguar, async (req, res) => {
    try {
      const s = await pool.query('SELECT celes FROM snippetet WHERE id=$1 AND biznes_id=$2', [req.params.id, req.biznesId]);
      if (!s.rows.length) return res.json({ gjendet: false });
      const celes = s.rows[0].celes;
      // Faqja per te kontrolluar: website i biznesit
      const b = await pool.query('SELECT website FROM bizneset WHERE id=$1', [req.biznesId]);
      let faqja = b.rows.length ? b.rows[0].website : null;
      if (!faqja) return res.json({ gjendet: false, skontrolluar: true });
      if (!/^https?:\/\//i.test(faqja)) faqja = 'https://' + faqja;
      let gjendet = false, arritur = false;
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 6000);
        const resp = await fetch(faqja, { signal: ctrl.signal, redirect: 'follow',
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36' } });
        clearTimeout(t);
        const html = await resp.text();
        arritur = true;
        // TE DYJA: imyr.js (ose phronexusai.js) DHE celesi i sakte
        if ((html.indexOf('imyr.js') !== -1 || html.indexOf('phronexusai.js') !== -1) && html.indexOf(celes) !== -1) gjendet = true;
      } catch (e) { arritur = false; }
      res.json({ gjendet, arritur });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.get('/api/snippetet/:id/kontrollo', iLoguar, async (req, res) => {
    try {
      const r = await pool.query('SELECT snippet_active FROM snippetet WHERE id=$1 AND biznes_id=$2',
        [req.params.id, req.biznesId]);
      res.json({ active: r.rows.length ? !!r.rows[0].snippet_active : false });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // Ruaj madhesine/pozicionin e nje snippet-i specifik
  app.post('/api/snippetet/:id/madhesia', iLoguar, async (req, res) => {
    const bd = req.body || {};
    const cakto = [], vals = [req.params.id, req.biznesId];
    let n = 2;
    if (bd.desktop != null) { const v = validoDesktop(bd.desktop); if(!v) return res.status(400).json({error:'Invalid desktop size.'}); cakto.push('madhesia_desktop=$'+(++n)); vals.push(v); }
    if (bd.mobile != null)  { const v = validoMobile(bd.mobile);  if(!v) return res.status(400).json({error:'Invalid mobile size.'});  cakto.push('madhesia_mobile=$'+(++n));  vals.push(v); }
    if (bd.pozicioni != null){ const v = ['qender','majtas','djathtas'].indexOf(bd.pozicioni)>-1?bd.pozicioni:null; if(!v) return res.status(400).json({error:'Invalid position.'}); cakto.push('pozicioni=$'+(++n)); vals.push(v); }
    if (!cakto.length) return res.status(400).json({ error: 'Nothing to save.' });
    try {
      await pool.query(`UPDATE snippetet SET ${cakto.join(', ')} WHERE id=$1 AND biznes_id=$2`, vals);
      res.json({ ok: true, desktop: bd.desktop, mobile: bd.mobile, pozicioni: bd.pozicioni });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

};

// Validim i thjeshte i madhesive (te njejtat kufij si madhesia.js)
function validoDesktop(m){ return _valido(m, 260, 290, 134, 155); }
function validoMobile(m){ return _valido(m, 320, 400, 260, 192); }
function _valido(mad, maxW, maxH, minW, minH){
  const r = /^(\d{2,4})x(\d{2,4})$/.exec(String(mad||'').trim());
  if(!r) return null;
  let w=parseInt(r[1],10), h=parseInt(r[2],10);
  if(isNaN(w)||isNaN(h)) return null;
  w=Math.max(minW,Math.min(maxW,w)); h=Math.max(minH,Math.min(maxH,h));
  return w+'x'+h;
}

module.exports.ngaCelesi = ngaCelesi;
module.exports.init = init;
