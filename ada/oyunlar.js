// Ada Medeniyeti — Oyunlar (Kafa Topu, Balık Tutma, Büyük Hasat, Ada Bilgi Yarışması)
// Puan yalnız SUNUCUDA verilir: oyun_basla (oturum) → skor_gonder (süre + skor hızı + günlük tavan kontrolü).
(() => {
  const H = () => window.ADA_HESAP;
  const k = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const OYUNLAR = [
    { kod: "futbol", ad: "Kafa Topu", ikon: "⚽", aile: "Futbolcu · Sporcu · Antrenör", acik: "Botla 60 saniyelik kafa topu maçı. Zıpla, kafa vur, gol at!" },
    { kod: "balik", ad: "Balık Tutma", ikon: "🎣", aile: "Balıkçı · Kaptan · Denizci", acik: "İbre yeşil alana gelince çek! Nadir balıklar çok puan." },
    { kod: "hasat", ad: "Büyük Hasat", ikon: "🌾", aile: "Çiftçi · Hayvancı · Bahçıvan", acik: "Olgunlaşan ürünleri topla, yabani otlara dokunma!" },
    { kod: "bilgi", ad: "Ada Bilgi Yarışması", ikon: "🧠", aile: "Öğretmen · Doktor · Bilim insanı", acik: "Genel kültür ve ilk yardım bilgisi. Hızlı cevap = bonus." },
  ];
  const ZOR = ["", "Kolay", "Orta", "Zor", "Uzman"];
  const st = document.createElement("style");
  st.textContent = `
  #oy { position:fixed; inset:0; z-index:25; background:#06203a; display:none; flex-direction:column; color:#fff; font-family:system-ui,sans-serif; }
  #oy .ust { display:flex; align-items:center; gap:8px; padding:calc(10px + env(safe-area-inset-top)) 12px 10px; background:#0b1220; border-bottom:2px solid #ffd65a; }
  #oy .ust b { color:#ffd65a; font-size:18px; flex:1; } #oy .ust button { background:#ffffff1c; color:#fff; border:1px solid #ffffff40; border-radius:14px; padding:7px 12px; font-weight:800; }
  #oy .govde { flex:1; overflow-y:auto; padding:12px; }
  #oy .kart { background:#0b1220; border:2px solid #ffffff22; border-radius:18px; padding:14px; margin-bottom:12px; }
  #oy .kart h3 { margin:0 0 4px; font-size:20px; } #oy .kart p { margin:4px 0; color:#cdd6e3; font-weight:600; font-size:14px; }
  #oy .zor { display:flex; gap:6px; margin-top:10px; } #oy .zor button { flex:1; padding:11px 4px; border-radius:12px; border:0; font-weight:900; font-size:14px; background:#185cc8; color:#fff; }
  #oy .zor button:nth-child(2){background:#1d8a4e} #oy .zor button:nth-child(3){background:#c8501e} #oy .zor button:nth-child(4){background:#8e2bb5}
  @media (orientation:landscape) and (max-height:520px) {
    #oy .ust { padding:calc(4px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 4px calc(12px + env(safe-area-inset-left)); } #oy .ust b { font-size:15px; }
    #oy .govde { padding:8px calc(12px + env(safe-area-inset-right)) 8px calc(12px + env(safe-area-inset-left)); }

    #oy canvas { max-height:calc(100vh - 185px); width:auto !important; height:auto !important; }
  }
  #oy .rek { font-size:13px; color:#ffd65a; font-weight:800; margin-top:6px; }
  #oy canvas { display:block; margin:0 auto; background:#000; border-radius:12px; touch-action:none; max-width:100%; }
  #oy .tus { display:flex; gap:8px; justify-content:center; margin-top:10px; user-select:none; }
  #oy .tus button { width:84px; height:64px; border-radius:16px; border:0; background:#ffffff26; color:#fff; font-size:28px; font-weight:900; touch-action:none; }
  #oy .sonuc { text-align:center; } #oy .sonuc h2 { color:#ffd65a; font-size:30px; margin:8px 0; }
  #oy .ana { display:block; width:100%; padding:14px; border:0; border-radius:14px; background:#ffd65a; color:#201200; font-weight:900; font-size:16px; margin-top:10px; }
  #oy table { width:100%; border-collapse:collapse; font-size:14px; } #oy td { padding:7px 6px; border-bottom:1px solid #ffffff18; font-weight:700; }
  #oy .sek { display:flex; gap:6px; margin:8px 0; } #oy .sek button { flex:1; padding:8px; border-radius:12px; border:1px solid #ffffff40; background:none; color:#fff; font-weight:800; }
  #oy .sek button.a { background:#ffd65a; color:#201200; }
  #oy .uyari { background:#5a3a10; border:1px solid #ffb020; padding:10px; border-radius:12px; font-weight:700; margin-bottom:12px; }
  #oy .soru { font-size:19px; font-weight:800; margin:10px 0; } #oy .sec button { display:block; width:100%; margin:8px 0; padding:14px; border-radius:14px; border:2px solid #ffffff30; background:#0b1220; color:#fff; font-size:16px; font-weight:800; text-align:left; }`;
  document.head.appendChild(st);
  const kap = document.createElement("div"); kap.id = "oy";
  kap.innerHTML = `<div class="ust"><b id="oy-bas">🎮 OYUNLAR</b><span id="oy-puan" style="font-weight:800;font-size:13px"></span><button id="oy-kapat">✕</button></div><div class="govde" id="oy-g"></div>`;
  document.body.appendChild(kap);
  const G = kap.querySelector("#oy-g");
  let DUR = null;                                           // çalışan oyun durdurucu
  kap.querySelector("#oy-kapat").onclick = () => { if (DUR) DUR(); kap.style.display = "none"; };

  // üst menüye düğmeler
  const btn = document.createElement("button"); btn.textContent = "🎮 Oyunlar"; btn.style.cssText = "background:linear-gradient(90deg,#1d8a4e,#185cc8);border:0";
  btn.onclick = () => ac();
  const sb2 = document.createElement("button"); sb2.textContent = "🏆 Sıralama"; sb2.onclick = () => { ac(); siralama(); };
  const ekle = () => { const b = document.getElementById("ust-dugmeler"); if (b && !b.contains(btn)) { b.insertBefore(sb2, b.children[1] || null); b.insertBefore(btn, sb2); } };
  new MutationObserver(ekle).observe(document.getElementById("ust-dugmeler"), { childList: true }); ekle();

  async function benim() {
    const o = H() && H().oyuncu(); if (!o || !o.dogrulandi) return null;
    const { data } = await H().sb.from("oyuncular").select("puan_toplam,puan_cuzdan,puan_sezon").eq("id", o.id).maybeSingle();
    return data;
  }
  const seviye = p => Math.floor(Math.sqrt((p || 0) / 50)) + 1;
  const UNVAN = ["", "Yeni Sakin", "Çırak", "Deneyimli", "Usta", "Efsane"];
  async function puanYaz() {
    const b = await benim();
    kap.querySelector("#oy-puan").textContent = b ? `⭐ ${b.puan_cuzdan} puan · Sv ${seviye(b.puan_toplam)} ${UNVAN[Math.min(5, seviye(b.puan_toplam))]}` : "";
  }

  async function ac() {
    if (DUR) DUR(); kap.style.display = "flex"; kap.querySelector("#oy-bas").textContent = "🎮 OYUNLAR"; puanYaz();
    const o = H() && H().oyuncu();
    const rek = {};
    await Promise.all(OYUNLAR.map(async g => { const { data } = await H().sb.rpc("liderlik", { p_oyun: g.kod, p_donem: "tum" }); rek[g.kod] = data && data[0]; }));
    G.innerHTML = `<div class="sek" style="margin-top:0"><button id="m-mag">🛒 Mağaza</button><button id="m-lobi">🏠 Lobim</button><button id="m-gor">📋 Görevler</button><button id="m-ark">👥 Arkadaşlar</button></div>` + (!o || !o.dogrulandi ? `<div class="uyari">Oyunları herkes oynayabilir. Puan kazanmak ve sıralamaya girmek için <b>Ada hesabı aç ve doğrula</b>. <button class="ana" id="oy-hesap">👤 Hesap aç / Giriş yap</button></div>` : "") +
      `<div class="liste">` + OYUNLAR.map(g => `<div class="kart"><h3>${g.ikon} ${g.ad}</h3><p>${g.acik}</p><p style="color:#9fd3ff">Meslek oyunu: ${g.aile} — herkes oynayabilir</p>
        <div class="rek">${rek[g.kod] ? `🏆 Rekor: @${k(rek[g.kod].ig)} · ${rek[g.kod].skor}` : "🏆 Rekor henüz yok — ilk sen ol!"}</div>
        <div class="zor">${[1, 2, 3, 4].map(z => `<button data-o="${g.kod}" data-z="${z}">${ZOR[z]}</button>`).join("") + `</div>`}</div>
        <button class="ana" style="background:#ffffff1c;color:#fff;margin-top:8px" data-l="${g.kod}">🏆 ${g.ad} sıralaması</button></div>`).join("");
    const hb = G.querySelector("#oy-hesap"); if (hb) hb.onclick = () => { kap.style.display = "none"; H().ac(); };
    G.querySelectorAll("[data-o]").forEach(b => b.onclick = () => baslat(b.dataset.o, +b.dataset.z));
    G.querySelectorAll("[data-l]").forEach(b => b.onclick = () => liderlik(b.dataset.l));
    G.querySelector("#m-mag").onclick = () => magaza();
    G.querySelector("#m-lobi").onclick = () => { const o = H().oyuncu(); o && o.dogrulandi ? lobiGoster(o.ig) : hesapGerek(); };
    G.querySelector("#m-gor").onclick = () => gorevler();
    G.querySelector("#m-ark").onclick = () => arkadaslar();
  }
  const geri = () => { const b = G.querySelector("#oy-geri"); if (b) b.onclick = ac; };
  const benMi = () => { const o = H() && H().oyuncu(); return o && o.dogrulandi ? o : null; };
  function hesapGerek() { G.innerHTML = `<div class="uyari">Bu bölüm için Ada hesabı açıp doğrulaman gerekiyor.<button class="ana" id="oy-h">👤 Hesap aç / Giriş yap</button></div><button class="ana" id="oy-geri">← Oyunlar</button>`;
    G.querySelector("#oy-h").onclick = () => { kap.style.display = "none"; H().ac(); }; geri(); }

  async function magaza(kat = "Karakter", mesaj = "") {
    kap.querySelector("#oy-bas").textContent = "🛒 MAĞAZA";
    const [{ data: urun }, ben] = await Promise.all([H().sb.from("urunler").select("*").eq("aktif", true).order("sira"), benim()]);
    let sahip = new Set(); if (benMi()) { const { data } = await H().sb.rpc("envanterim"); sahip = new Set((data || []).map(e => e.urun)); }
    const kats = [...new Set((urun || []).map(u => u.kategori))];
    G.innerHTML = `${mesaj ? `<div class="uyari" style="background:#103a2a;border-color:#3ddc97">${mesaj}</div>` : ""}
      <p style="font-weight:800">${ben ? `Cüzdanın: ⭐ ${ben.puan_cuzdan} puan` : "Satın almak için hesap aç ve oyunlarda puan kazan."}</p>
      <div class="sek">${kats.map(c => `<button class="${c === kat ? "a" : ""}" data-k="${k(c)}">${k(c)}</button>`).join("")}</div>
      ${(urun || []).filter(u => u.kategori === kat).map(u => `<div class="kart" style="display:flex;align-items:center;gap:12px"><div style="font-size:44px">${u.ikon}</div>
        <div style="flex:1"><h3 style="font-size:17px">${k(u.ad)}</h3><p>${k(u.aciklama)}</p><p style="color:#ffd65a;font-weight:900">⭐ ${u.fiyat}</p></div>
        ${sahip.has(u.kod) ? `<b style="color:#3ddc97">✔ Sende</b>` : `<button class="ana" style="width:auto;margin:0;padding:10px 14px" data-al="${u.kod}" ${!ben || ben.puan_cuzdan < u.fiyat ? "disabled style=\"width:auto;margin:0;padding:10px 14px;opacity:.5\"" : ""}>Satın al</button>`}</div>`).join("")}
      <button class="ana" id="oy-geri">← Oyunlar</button>`;
    G.querySelectorAll("[data-k]").forEach(b => b.onclick = () => magaza(b.dataset.k));
    G.querySelectorAll("[data-al]").forEach(b => b.onclick = async () => {
      b.disabled = true; const { data, error } = await H().sb.rpc("satin_al", { p_urun: b.dataset.al });
      puanYaz(); magaza(kat, error ? "Satın alınamadı." : data.ok ? "🎉 Satın aldın! Eşya lobinde sergileniyor." : data.neden);
    });
    geri();
  }

  async function lobiGoster(ig) {
    kap.querySelector("#oy-bas").textContent = "🏠 LOBİ";
    const { data: l } = await H().sb.rpc("lobi", { p_ig: ig });
    if (!l) { G.innerHTML = `<p>Bu oyuncunun lobisi yok (hesap açmamış ya da doğrulanmamış).</p><button class="ana" id="oy-geri">← Oyunlar</button>`; return geri(); }
    const ben = benMi(), sahibi = ben && ben.ig === l.ig, sv = seviye(l.puan);
    const kar = l.esyalar.filter(e => e.kategori === "Karakter").map(e => e.ikon).join(" ");
    const ad = { futbol: "⚽ Kafa Topu", balik: "🎣 Balık", hasat: "🌾 Hasat", bilgi: "🧠 Bilgi" };
    G.innerHTML = `<div class="kart" style="text-align:center;background:linear-gradient(#123a5e,#0b1220)">
        <div style="font-size:80px;line-height:1">🧑</div><div style="font-size:30px;min-height:34px">${kar}</div>
        <h2 style="margin:6px 0;color:#ffd65a">${l.rol !== "oyuncu" ? "👑 " : ""}@${k(l.ig)} ${l.cevrimici ? `<span style="font-size:13px;color:#3ddc97">● çevrim içi</span>` : ""}</h2>
        <p>${l.meslek ? "💼 " + k(l.meslek) : ""} ${l.mahalle ? "· 🏠 " + k(l.mahalle) : ""}</p>
        <p style="font-weight:900">Seviye ${sv} · ${UNVAN[Math.min(5, sv)]} · ⭐ ${l.puan} toplam puan · 🎮 ${l.oyun_sayisi} oyun</p></div>
      ${l.rol === "sahip" ? `<div class="kart" style="background:linear-gradient(135deg,#3a2a00,#0b1220);border-color:#ffd65a"><h3>🏰 Kurucu Villası</h3><p>Altın kubbeler, sonsuzluk havuzu, altın çeşme, helikopter pisti ve kurucu heykeli. <b>Adada tek — satın alınamaz.</b></p><button class="ana" id="l-villa">🗺️ Villayı haritada gör</button></div>` : ""}
      <div class="kart"><h3>🛋️ Lobi eşyaları</h3><div style="font-size:42px;display:flex;flex-wrap:wrap;gap:10px">${l.esyalar.filter(e => e.kategori !== "Karakter").map(e => `<span title="${k(e.ad)}">${e.ikon}</span>`).join("") || `<p style="font-size:14px">Henüz eşya yok${sahibi ? " — mağazadan al!" : "."}</p>`}</div></div>
      <div class="kart"><h3>🏆 Rekorlar</h3>${l.rekorlar.length ? l.rekorlar.map(r => `<p>${ad[r.oyun] || k(r.oyun)}: <b>${r.skor}</b></p>`).join("") : "<p>Henüz oyun oynanmadı.</p>"}</div>
      ${sahibi ? `<button class="ana" id="l-mag">🛒 Mağazaya git</button><button class="ana" style="background:#ffffff1c;color:#fff" id="l-pay">🔗 Lobi linkimi kopyala</button>` : ""}
      <button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    const vb = G.querySelector("#l-villa"); if (vb) vb.onclick = () => { kap.style.display = "none"; olayVilla(); };
    if (sahibi) { G.querySelector("#l-mag").onclick = () => magaza();
      G.querySelector("#l-pay").onclick = async () => { try { await navigator.clipboard.writeText(location.origin + location.pathname + "#lobi=" + l.ig); G.querySelector("#l-pay").textContent = "✔ Kopyalandı"; } catch (e) {} }; }
    geri();
  }

  async function arkadaslar(mesaj = "") {
    kap.querySelector("#oy-bas").textContent = "👥 ARKADAŞLAR";
    if (!benMi()) return hesapGerek();
    const { data: d } = await H().sb.rpc("arkadaslarim");
    const bilgi = mesaj ? `<div class="uyari" style="background:#103a2a;border-color:#3ddc97">${k(mesaj)}</div>` : "";
    G.innerHTML = bilgi + `<p style="font-weight:800">💡 Haritada ya da sıralamada birinin adına <b>3 saniye basılı tut</b> → arkadaş isteği gider.</p>
      <div class="kart"><h3>📨 Gelen istekler (${d.gelen.length})</h3>${d.gelen.map(g => `<p style="display:flex;gap:8px;align-items:center"><span data-lb="${k(g.ig)}" style="flex:1;text-decoration:underline;cursor:pointer">@${k(g.ig)}</span>
        <button class="ana" style="width:auto;margin:0;padding:8px 12px" data-ka="${k(g.ig)}">✔ Kabul</button><button class="ana" style="width:auto;margin:0;padding:8px 12px;background:#ffffff1c;color:#fff" data-kr="${k(g.ig)}">✖</button></p>`).join("") || "<p>Yeni istek yok.</p>"}</div>
      <div class="kart"><h3>👥 Arkadaşların (${d.arkadaslar.length})</h3>${d.arkadaslar.map(a => `<p style="display:flex;gap:8px;align-items:center"><span>${a.cevrimici ? "🟢" : "⚪"}</span><span data-lb="${k(a.ig)}" style="flex:1;text-decoration:underline;cursor:pointer">@${k(a.ig)}</span><span>⭐ ${a.puan}</span>
        <button style="background:none;border:0;color:#f88;font-size:18px;cursor:pointer" title="Arkadaşlıktan çıkar" data-ks="${k(a.ig)}">✖</button></p>`).join("") || "<p>Henüz arkadaşın yok.</p>"}</div>
      ${d.giden.length ? `<div class="kart"><h3>⏳ Gönderdiğin istekler</h3><p>${d.giden.map(x => "@" + k(x)).join(", ")}</p></div>` : ""}
      <div class="kart"><h3>➕ Kullanıcı adıyla ekle</h3><input id="ark-in" placeholder="@kullaniciadi" style="width:100%;padding:12px;border-radius:10px;border:1px solid #ffffff33;background:#0b1220;color:#fff;font-size:16px"><button class="ana" id="ark-ekle">İstek gönder</button></div>
      <button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    G.querySelectorAll("[data-ka],[data-kr]").forEach(b => b.onclick = async () => { await H().sb.rpc("arkadas_yanit", { p_ig: b.dataset.ka || b.dataset.kr, p_kabul: !!b.dataset.ka }); arkadaslar(b.dataset.ka ? "🎉 Artık arkadaşsınız!" : "İstek reddedildi."); });
    G.querySelectorAll("[data-ks]").forEach(b => b.onclick = async () => { if (b.dataset.onay) { await H().sb.rpc("arkadas_sil", { p_ig: b.dataset.ks }); arkadaslar("Arkadaşlıktan çıkarıldı."); } else { b.dataset.onay = 1; b.textContent = "Emin misin? ✖"; } });
    G.querySelectorAll("[data-lb]").forEach(b => b.onclick = () => lobiGoster(b.dataset.lb));
    G.querySelector("#ark-ekle").onclick = async () => { const v = G.querySelector("#ark-in").value.trim(); if (v) arkadaslar((await arkadasIste(v)).m); };
    geri();
  }
  async function arkadasIste(ig) {
    ig = String(ig).replace(/^@/, "").toLowerCase();
    if (!benMi()) return { ok: false, m: "Arkadaş eklemek için Ada hesabı açıp doğrulaman gerekiyor." };
    const { data, error } = await H().sb.rpc("arkadas_iste", { p_ig: ig });
    if (error || !data) return { ok: false, m: "İstek gönderilemedi, tekrar dene." };
    return data.ok ? { ok: true, m: data.durum === "kabul" ? `🎉 @${ig} ile artık arkadaşsınız!` : `📨 @${ig} kişisine arkadaş isteği gönderildi.` } : { ok: false, m: data.neden };
  }
  // ---- 3 saniye basılı tut → arkadaş isteği (harita + listeler)
  const tost = document.createElement("div");
  tost.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99999;background:#0b1220ee;color:#fff;border:2px solid #ffd65a;padding:12px 16px;border-radius:14px;font:800 15px system-ui;max-width:90vw;text-align:center;display:none";
  const halka = document.createElement("div");
  halka.style.cssText = "position:fixed;z-index:99999;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;pointer-events:none;display:none";
  document.addEventListener("DOMContentLoaded", () => document.body.append(tost, halka)); if (document.body) document.body.append(tost, halka);
  let tostZ; const tostGoster = m => { tost.textContent = m; tost.style.display = "block"; clearTimeout(tostZ); tostZ = setTimeout(() => tost.style.display = "none", 3500); };
  let bas = null;
  function basBasla(x, y, ig) {
    basBitir(); if (!ig) return;
    const t0 = performance.now();
    bas = { x, y, ig, z: setTimeout(async () => { basBitir(); navigator.vibrate && navigator.vibrate(60); tostGoster(`@${ig} için istek gönderiliyor…`); tostGoster((await arkadasIste(ig)).m); }, 3000) };
    halka.style.left = x + "px"; halka.style.top = y + "px";
    const ciz = () => { if (!bas) return; const u = Math.min(1, (performance.now() - t0) / 3000); if (u > .15 && halka.style.display !== "block") { halka.style.display = "block"; tostGoster(`👥 @${ig} — arkadaş eklemek için basılı tut…`); }
      halka.style.background = `conic-gradient(#ffd65a ${u * 360}deg, #ffffff33 0)`; halka.style.webkitMask = halka.style.mask = "radial-gradient(circle, transparent 22px, #000 23px)";
      halka.innerHTML = ""; bas.r = requestAnimationFrame(ciz); };
    ciz();
  }
  function basBitir() { if (!bas) return; clearTimeout(bas.z); cancelAnimationFrame(bas.r); bas = null; halka.style.display = "none"; }
  function basHareket(x, y) { if (bas && Math.hypot(x - bas.x, y - bas.y) > 12) { basBitir(); tost.style.display = "none"; } }
  document.addEventListener("pointerdown", e => { const el = e.target.closest && e.target.closest("[data-lb]"); if (el) basBasla(e.clientX, e.clientY, el.dataset.lb); }, true);
  document.addEventListener("pointermove", e => basHareket(e.clientX, e.clientY), true);
  ["pointerup", "pointercancel"].forEach(t => document.addEventListener(t, basBitir, true));
  document.addEventListener("contextmenu", e => { if (bas) e.preventDefault(); }, true);

  async function gorevler(mesaj = "") {
    kap.querySelector("#oy-bas").textContent = "📋 GÖREVLER";
    if (!benMi()) return hesapGerek();
    const { data } = await H().sb.rpc("gorevlerim");
    G.innerHTML = `${mesaj ? `<div class="uyari" style="background:#103a2a;border-color:#3ddc97">${mesaj}</div>` : ""}<p style="font-weight:800">Günlük görevler her gece 00:00'da yenilenir.</p>` +
      (data || []).map(g => `<div class="kart"><h3 style="font-size:17px">${k(g.ad)}</h3>
        <div style="height:12px;background:#ffffff22;border-radius:8px;overflow:hidden;margin:8px 0"><i style="display:block;height:100%;width:${g.ilerleme / g.hedef * 100}%;background:#ffd65a"></i></div>
        <p>${g.ilerleme}/${g.hedef} · Ödül ⭐ ${g.odul}</p>
        ${g.alindi ? `<b style="color:#3ddc97">✔ Ödül alındı</b>` : g.ilerleme >= g.hedef ? `<button class="ana" data-g="${g.kod}">🎁 Ödülü al</button>` : ""}</div>`).join("") +
      `<button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    G.querySelectorAll("[data-g]").forEach(b => b.onclick = async () => { b.disabled = true; const { data } = await H().sb.rpc("gorev_odul", { p_kod: b.dataset.g }); puanYaz(); gorevler(data && data.ok ? `🎁 +${data.odul} puan!` : (data && data.neden) || "Alınamadı."); });
    geri();
  }

  async function liderlik(kod, donem = "tum") {
    const g = OYUNLAR.find(x => x.kod === kod);
    const { data } = await H().sb.rpc("liderlik", { p_oyun: kod, p_donem: donem });
    G.innerHTML = `<h2 style="color:#ffd65a">${g.ikon} ${g.ad} — Sıralama</h2>
      <div class="sek">${[["tum", "Tüm zamanlar"], ["hafta", "Haftalık"], ["gun", "Günlük"]].map(([d, a]) => `<button class="${d === donem ? "a" : ""}" data-d="${d}">${a}</button>`).join("")}</div>
      ${data && data.length ? `<table>${data.map(r => `<tr><td>${r.sira === 1 ? "🥇" : r.sira === 2 ? "🥈" : r.sira === 3 ? "🥉" : r.sira}</td><td><span class="bag" data-lb="${k(r.ig)}" style="text-decoration:underline;cursor:pointer">@${k(r.ig)}</span></td><td style="text-align:right">${r.skor}</td><td style="text-align:right;color:#9aa4b2;font-size:12px">${new Date(r.zaman).toLocaleDateString("tr")}</td></tr>`).join("")}</table>` : `<p>Bu dönemde henüz skor yok.</p>`}
      <button class="ana" id="oy-geri">← Oyunlar</button>`;
    G.querySelectorAll("[data-d]").forEach(b => b.onclick = () => liderlik(kod, b.dataset.d));
    G.querySelectorAll("[data-lb]").forEach(b => b.onclick = () => lobiGoster(b.dataset.lb));
    G.querySelector("#oy-geri").onclick = ac;
  }
  async function siralama() {
    const { data } = await H().sb.rpc("puan_siralama");
    G.innerHTML = `<h2 style="color:#ffd65a">🏆 Ada Puan Sıralaması</h2>
      ${data && data.length ? `<table>${data.map(r => `<tr><td>${r.sira}</td><td><span data-lb="${k(r.ig)}" style="text-decoration:underline;cursor:pointer">@${k(r.ig)}</span></td><td>Sv ${r.seviye}</td><td style="text-align:right">⭐ ${r.puan}</td></tr>`).join("")}</table>` : "<p>Henüz puan kazanan yok — ilk sen ol!</p>"}
      <button class="ana" id="oy-geri">← Oyunlar</button>`;
    G.querySelector("#oy-geri").onclick = ac;
    G.querySelectorAll("[data-lb]").forEach(b => b.onclick = () => lobiGoster(b.dataset.lb));
  }

  async function baslat(kod, z) {
    const g = OYUNLAR.find(x => x.kod === kod);
    let oturum = null, not = "";
    const o = H() && H().oyuncu();
    if (o && o.dogrulandi) {
      const { data, error } = await H().sb.rpc("oyun_basla", { p_oyun: kod, p_zorluk: z });
      if (error) not = error.message.includes("cok_hizli") ? "Çok hızlı başlattın, biraz bekle." : "Puanlı oturum açılamadı; antrenman modundasın.";
      else oturum = data;
    } else not = "Antrenman modu: puan için hesap aç.";
    kap.querySelector("#oy-bas").textContent = `${g.ikon} ${g.ad} · ${ZOR[z]}`;
    G.innerHTML = (not ? `<div class="uyari" style="padding:6px 10px;font-size:13px">${not}</div>` : "") + `<div id="alan"></div>`;
    const bitir = async (skor, ek = "") => {
      DUR = null;
      let sonuc = "";
      if (oturum) {
        const { data, error } = await H().sb.rpc("skor_gonder", { p_oturum: oturum, p_skor: skor });
        sonuc = error ? "Skor kaydedilemedi." : !data.ok ? "Bu skor doğrulanamadı (süre/skor sınırı)." :
          `+${data.puan} puan kazandın!${data.rekor ? " 🏆 YENİ ADA REKORU!" : ""}${data.tavan_doldu ? "<br><small>Bu oyunda bugünkü puan tavanına ulaştın.</small>" : ""}`;
        puanYaz();
      }
      G.innerHTML = `<div class="sonuc"><h2>${ek || "Oyun bitti!"}</h2><p style="font-size:22px;font-weight:900">Skor: ${skor}</p><p style="font-weight:800">${sonuc || "Antrenman modu — puan için hesap aç."}</p>
        <button class="ana" id="oy-tekrar">🔁 Tekrar oyna</button><button class="ana" style="background:#ffffff1c;color:#fff" id="oy-sira">🏆 Sıralama</button>
        <button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button></div>`;
      G.querySelector("#oy-tekrar").onclick = () => baslat(kod, z);
      G.querySelector("#oy-sira").onclick = () => liderlik(kod);
      G.querySelector("#oy-geri").onclick = ac;
    };
    ({ futbol, balik, hasat, bilgi })[kod](G.querySelector("#alan"), z, bitir);
  }

  // ---------- ortak tuval
  function tuval(alan, w = 360, h = 520) {
    const c = document.createElement("canvas"), dpr = Math.min(2, devicePixelRatio || 1);
    const olc = Math.min(1, (innerWidth - 24) / w, (innerHeight - 260) / h);
    c.width = w * dpr; c.height = h * dpr; c.style.width = w * olc + "px"; c.style.height = h * olc + "px";
    alan.appendChild(c); const x = c.getContext("2d"); x.scale(dpr, dpr);
    return { c, x, olc };
  }
  function dongu(fn) { let son = performance.now(), on = true; const f = n => { if (!on) return; const dt = Math.min(.05, (n - son) / 1000); son = n; fn(dt); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => on = false; }

  // ---------- 1) KAFA TOPU (botla maç)
  function futbol(alan, z, bitir) {
    const W = 360, Hh = 400, { c, x } = tuval(alan, W, Hh), YER = 350, GR = 900;
    const tus = document.createElement("div"); tus.className = "tus";
    tus.innerHTML = `<button data-t="sol">◀</button><button data-t="zip">⤒</button><button data-t="vur">🦶</button><button data-t="sag">▶</button>`;
    alan.appendChild(tus);
    const bas = {}; const set = (t, v) => bas[t] = v;
    tus.querySelectorAll("button").forEach(b => { b.onpointerdown = e => { e.preventDefault(); set(b.dataset.t, true); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => set(b.dataset.t, false); });
    const kb = e => { const m = { ArrowLeft: "sol", ArrowRight: "sag", ArrowUp: "zip", " ": "vur", a: "sol", d: "sag", w: "zip" }[e.key]; if (m) { set(m, e.type === "keydown"); e.preventDefault(); } };
    addEventListener("keydown", kb); addEventListener("keyup", kb);
    const P = { x: 90, y: YER, vx: 0, vy: 0, r: 22, renk: "#2b7bff", vur: 0 }, B = { x: 270, y: YER, vx: 0, vy: 0, r: 22, renk: "#e23b3b", vur: 0 };
    const T = { x: W / 2, y: 150, vx: 0, vy: 0, r: 11 };
    let gol = [0, 0], sure = 60, durak = 1.2, yazi = "BAŞLA!";
    const botHiz = [0, 120, 170, 220, 270][z], botTepki = [0, .5, .3, .18, .08][z];
    let botBek = 0;
    const sifirla = (kim) => { T.x = W / 2; T.y = 120; T.vx = kim === 0 ? 60 : -60; T.vy = 0; P.x = 90; B.x = 270; P.vx = B.vx = 0; durak = 1; };
    function oyuncu(o, sol, sag, zip, vur, dt) {
      o.vx = (sag - sol) * 210; if (zip && o.y >= YER) o.vy = -430;
      o.vy += GR * dt; o.x = Math.max(o.r, Math.min(W - o.r, o.x + o.vx * dt)); o.y = Math.min(YER, o.y + o.vy * dt); if (o.y >= YER) o.vy = 0;
      o.vur = vur ? .18 : Math.max(0, o.vur - dt);
    }
    function carp(o, yon) {
      for (const [cx, cy, r, guc] of [[o.x, o.y - 30, o.r, 1], [o.x + yon * 14, o.y + 6, 10, o.vur > 0 ? 2.2 : 1]]) {
        const dx = T.x - cx, dy = T.y - cy, d = Math.hypot(dx, dy);
        if (d < r + T.r && d > 0) {
          const nx = dx / d, ny = dy / d; T.x = cx + nx * (r + T.r); T.y = cy + ny * (r + T.r);
          const hiz = Math.max(260, Math.hypot(T.vx, T.vy)) * (guc > 1 ? 1.25 : .9);
          T.vx = nx * hiz + o.vx * .4 + (guc > 1 ? yon * 220 : 0); T.vy = ny * hiz - (guc > 1 ? 160 : 60);
        }
      }
    }
    DUR = dongu(dt => {
      if (sure > 0 && durak <= 0) sure -= dt; durak -= dt;
      if (durak <= 0) {
        oyuncu(P, bas.sol, bas.sag, bas.zip, bas.vur, dt);
        botBek -= dt;
        if (botBek <= 0) { botBek = botTepki; const hedef = T.x + (T.vx * .25); B._sol = hedef < B.x - 8 + 18; B._sag = hedef > B.x + 8 + 18; B._zip = T.y < YER - 60 && Math.abs(T.x - B.x) < 50 && z > 1; B._vur = Math.abs(T.x - B.x) < 40 && T.y > YER - 40; }
        const bh = botHiz / 210; oyuncu(B, B._sol ? bh : 0, B._sag ? bh : 0, B._zip, B._vur, dt);
        T.vy += GR * .55 * dt; T.x += T.vx * dt; T.y += T.vy * dt; T.vx *= .995;
        if (T.y > YER + 22 - T.r) { T.y = YER + 22 - T.r; T.vy *= -.65; T.vx *= .92; }
        if (T.y < T.r) { T.y = T.r; T.vy = Math.abs(T.vy); }
        carp(P, 1); carp(B, -1);
        if (T.x < T.r) { if (T.y > YER - 110) { gol[1]++; yazi = "GOL (BOT)"; sifirla(0); } else { T.x = T.r; T.vx = Math.abs(T.vx) * .8; } }
        if (T.x > W - T.r) { if (T.y > YER - 110) { gol[0]++; yazi = "GOOOL!"; sifirla(1); } else { T.x = W - T.r; T.vx = -Math.abs(T.vx) * .8; } }
      }
      // çiz
      x.fillStyle = "#7cc4ff"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#2f9e44"; x.fillRect(0, YER + 22, W, Hh);
      x.strokeStyle = "#fff"; x.lineWidth = 3; x.strokeRect(0, YER - 110, 18, 132); x.strokeRect(W - 18, YER - 110, 18, 132);
      for (const [o, yon] of [[P, 1], [B, -1]]) {
        x.fillStyle = o.renk; x.fillRect(o.x - 12, o.y - 12, 24, 30);
        x.fillStyle = "#f1c7a3"; x.beginPath(); x.arc(o.x, o.y - 30, o.r, 0, 7); x.fill();
        x.fillStyle = "#222"; x.beginPath(); x.arc(o.x + yon * 8, o.y - 33, 3, 0, 7); x.fill();
        x.fillStyle = "#333"; x.fillRect(o.x + yon * (o.vur > 0 ? 10 : 2) - 6, o.y + 14, 14, 8);
      }
      x.fillStyle = "#fff"; x.beginPath(); x.arc(T.x, T.y, T.r, 0, 7); x.fill(); x.strokeStyle = "#222"; x.lineWidth = 2; x.stroke();
      x.fillStyle = "#0b1220cc"; x.fillRect(W / 2 - 90, 8, 180, 40); x.fillStyle = "#fff"; x.font = "900 22px system-ui"; x.textAlign = "center";
      x.fillText(`${gol[0]} - ${gol[1]}   ⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 36);
      if (durak > 0) { x.font = "900 32px system-ui"; x.fillStyle = "#ffd65a"; x.fillText(yazi, W / 2, 140); }
      if (sure <= 0) { DUR(); removeEventListener("keydown", kb); removeEventListener("keyup", kb); bitir(gol[0], gol[0] > gol[1] ? "🏆 KAZANDIN!" : gol[0] === gol[1] ? "Berabere!" : "Kaybettin, tekrar dene!"); }
    });
    const eski = DUR; DUR = () => { eski(); removeEventListener("keydown", kb); removeEventListener("keyup", kb); };
  }

  // ---------- 2) BALIK TUTMA
  function balik(alan, z, bitir) {
    const W = 360, Hh = 480, { c, x } = tuval(alan, W, Hh);
    const BAL = [["Hamsi", 10, "#9fb7c9", 50], ["Çipura", 20, "#c9c09f", 25], ["Levrek", 30, "#8fa8a0", 15], ["Orkinos", 60, "#3b5b8a", 7], ["Altın Balık", 120, "#ffd34d", 3]];
    let sure = 60, skor = 0, ibre = 0, yon = 1, hedef = .5, gen = [0, .24, .18, .13, .09][z], hiz = [0, .9, 1.25, 1.6, 2.1][z], mesaj = "Dokun ya da boşluk: çek!", mt = 0, sallan = 0, son = null;
    const yeni = () => { hedef = .15 + Math.random() * .7; };
    const cek = () => {
      if (sure <= 0) return;
      if (Math.abs(ibre - hedef) < gen / 2) {
        let r = Math.random() * 100, b = BAL[0]; for (const f of BAL) { if ((r -= f[3]) < 0) { b = f; break; } }
        skor += b[1]; son = b; mesaj = `${b[0]} yakaladın! +${b[1]}`; sallan = .6;
      } else { mesaj = "Kaçtı! 🐟"; son = null; }
      mt = 1.1; yeni();
    };
    c.onpointerdown = e => { e.preventDefault(); cek(); };
    const kb = e => { if (e.key === " ") { e.preventDefault(); cek(); } }; addEventListener("keydown", kb);
    DUR = dongu(dt => {
      sure -= dt; ibre += yon * hiz * dt; if (ibre > 1) { ibre = 1; yon = -1; } if (ibre < 0) { ibre = 0; yon = 1; } mt -= dt; sallan = Math.max(0, sallan - dt);
      const g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, "#8fd3ff"); g.addColorStop(.35, "#2a7fc0"); g.addColorStop(1, "#08304f"); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
      x.fillStyle = "#8a5a30"; x.fillRect(20, 120, 120, 14);
      x.strokeStyle = "#5a3a1a"; x.lineWidth = 4; x.beginPath(); x.moveTo(100, 120); x.lineTo(220, 40); x.stroke();
      x.strokeStyle = "#ffffffaa"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(220, 40); x.lineTo(240 + Math.sin(performance.now() / 300) * 4, 300); x.stroke();
      for (let i = 0; i < 6; i++) { const t = performance.now() / 1000 + i * 2; x.fillStyle = BAL[i % 5][2] + "88"; x.beginPath(); x.ellipse((t * 40 * (i % 2 ? 1 : -1) % 400 + 400) % 400 - 20, 200 + i * 40, 16, 7, 0, 0, 7); x.fill(); }
      if (son && sallan > 0) { x.fillStyle = son[2]; x.beginPath(); x.ellipse(240, 300 - (1 - sallan) * 200, 24, 11, Math.sin(performance.now() / 50) * .4, 0, 7); x.fill(); }
      const bx = 30, bw = W - 60, by = Hh - 70;
      x.fillStyle = "#0b1220"; x.fillRect(bx, by, bw, 34); x.fillStyle = "#2fbf5b"; x.fillRect(bx + (hedef - gen / 2) * bw, by, gen * bw, 34);
      x.fillStyle = "#ffd65a"; x.fillRect(bx + ibre * bw - 3, by - 8, 6, 50);
      x.fillStyle = "#0b1220cc"; x.fillRect(W / 2 - 110, 8, 220, 40); x.fillStyle = "#fff"; x.font = "900 20px system-ui"; x.textAlign = "center";
      x.fillText(`🎣 ${skor}   ⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 35);
      if (mt > 0 || skor === 0) { x.font = "900 20px system-ui"; x.fillStyle = "#fff"; x.fillText(mesaj, W / 2, Hh - 90); }
      if (sure <= 0) { DUR(); removeEventListener("keydown", kb); bitir(skor, "🎣 Av bitti!"); }
    });
    const eski = DUR; DUR = () => { eski(); removeEventListener("keydown", kb); };
  }

  // ---------- 3) BÜYÜK HASAT
  function hasat(alan, z, bitir) {
    const W = 360, Hh = 440, { c, x, olc } = tuval(alan, W, Hh), N = 4, HUC = 80, OX = 20, OY = 70;
    const tar = Array.from({ length: N * N }, () => ({ d: 0, t: Math.random() * 2, ot: false }));
    const buyu = [0, 3.2, 2.6, 2, 1.5][z], bekle = [0, 2.6, 1.9, 1.4, 1.0][z], otOran = [0, .1, .16, .22, .28][z];
    let sure = 60, skor = 0, efekt = [];
    c.onpointerdown = e => {
      e.preventDefault(); if (sure <= 0) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / olc, py = (e.clientY - r.top) / olc;
      const i = Math.floor((px - OX) / HUC), j = Math.floor((py - OY) / HUC); if (i < 0 || j < 0 || i >= N || j >= N) return;
      const h = tar[j * N + i];
      if (h.ot) { skor = Math.max(0, skor - 15); h.ot = false; h.d = 0; h.t = 1; efekt.push([px, py, "-15", "#ff6b6b", 1]); }
      else if (h.d === 3) { const v = h.altin ? 40 : 10; skor += v; h.d = 0; h.t = .6 + Math.random(); h.altin = false; efekt.push([px, py, "+" + v, "#ffd65a", 1]); }
    };
    DUR = dongu(dt => {
      sure -= dt;
      for (const h of tar) {
        h.t -= dt;
        if (h.t <= 0) {
          if (h.ot) { h.ot = false; h.t = 1; }
          else if (h.d < 3) { h.d++; h.t = h.d === 3 ? bekle : buyu / 3; if (h.d === 1 && Math.random() < otOran) { h.ot = true; h.d = 0; h.t = 2.2; } if (h.d === 3) h.altin = Math.random() < .08; }
          else { h.d = 0; h.t = 1; }                     // toplanmazsa çürür
        }
      }
      x.fillStyle = "#8fd3ff"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#6b4a2a"; x.fillRect(OX - 6, OY - 6, N * HUC + 12, N * HUC + 12);
      tar.forEach((h, n) => {
        const cx = OX + (n % N) * HUC, cy = OY + Math.floor(n / N) * HUC;
        x.fillStyle = "#8a5a30"; x.fillRect(cx + 3, cy + 3, HUC - 6, HUC - 6);
        x.font = `${h.d === 3 ? 48 : 22 + h.d * 8}px system-ui`; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(h.ot ? "🌿" : h.d === 0 ? "" : h.d === 1 ? "🌱" : h.d === 2 ? "🌿" : h.altin ? "🌟" : ["🌽", "🍅", "🥕", "🍆"][n % 4], cx + HUC / 2, cy + HUC / 2);
        if (h.ot) { x.strokeStyle = "#ff4d6d"; x.lineWidth = 3; x.strokeRect(cx + 5, cy + 5, HUC - 10, HUC - 10); }
      });
      efekt = efekt.filter(e => (e[4] -= dt) > 0); for (const e of efekt) { x.fillStyle = e[3]; x.font = "900 22px system-ui"; x.fillText(e[2], e[0], e[1] - (1 - e[4]) * 40); }
      x.textBaseline = "alphabetic"; x.fillStyle = "#0b1220cc"; x.fillRect(W / 2 - 110, 8, 220, 40); x.fillStyle = "#fff"; x.font = "900 20px system-ui";
      x.fillText(`🌾 ${skor}   ⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 35);
      x.font = "700 13px system-ui"; x.fillText("Olgun ürüne dokun · kırmızı çerçeveli ota dokunma (-15)", W / 2, Hh - 18);
      if (sure <= 0) { DUR(); bitir(skor, "🌾 Hasat bitti!"); }
    });
  }

  // ---------- 4) ADA BİLGİ YARIŞMASI
  const SORULAR = [
    ["Türkiye'nin başkenti neresidir?", ["Ankara", "İstanbul", "İzmir", "Bursa"]],
    ["Bir yılda kaç ay vardır?", ["12", "10", "11", "13"]],
    ["Dünyanın uydusunun adı nedir?", ["Ay", "Mars", "Güneş", "Venüs"]],
    ["Suyun deniz seviyesindeki kaynama sıcaklığı kaç °C'dir?", ["100", "90", "80", "120"]],
    ["Gökkuşağında kaç renk vardır?", ["7", "5", "6", "9"]],
    ["Türkiye'de acil durumlarda aranan tek numara hangisidir?", ["112", "155", "110", "199"]],
    ["Burnu kanayan birine ne yapılmalıdır?", ["Başını hafif öne eğip burnunu sıkmak", "Başını arkaya yatırmak", "Hemen su içirmek", "Koşturmak"]],
    ["Küçük bir yanığa ilk ne yapılır?", ["Soğuk (buzlu olmayan) suyla serinletmek", "Diş macunu sürmek", "Yağ sürmek", "Buz basmak"]],
    ["Kalbin görevi nedir?", ["Kanı pompalamak", "Besinleri sindirmek", "Nefes almak", "Kemik üretmek"]],
    ["Bitkiler besin üretmek için hangi olayı yapar?", ["Fotosentez", "Solunum", "Sindirim", "Erime"]],
    ["En büyük okyanus hangisidir?", ["Büyük Okyanus (Pasifik)", "Atlas Okyanusu", "Hint Okyanusu", "Arktik Okyanusu"]],
    ["İstanbul'u iki kıtaya ayıran boğaz hangisidir?", ["İstanbul Boğazı", "Çanakkale Boğazı", "Cebelitarık", "Süveyş"]],
    ["Bir futbol takımında sahada kaç oyuncu bulunur?", ["11", "10", "9", "12"]],
    ["Güneş sisteminin en büyük gezegeni hangisidir?", ["Jüpiter", "Satürn", "Dünya", "Neptün"]],
    ["Arılar hangi besini üretir?", ["Bal", "Süt", "Peynir", "Zeytinyağı"]],
    ["Pusulanın ibresi hangi yönü gösterir?", ["Kuzey", "Güney", "Doğu", "Batı"]],
    ["Bir haftada kaç gün vardır?", ["7", "5", "6", "8"]],
    ["İnsan vücudundaki en büyük organ hangisidir?", ["Deri", "Kalp", "Akciğer", "Beyin"]],
    ["Balıklar suda nasıl nefes alır?", ["Solungaçlarla", "Akciğerle", "Deriyle", "Yüzgeçle"]],
    ["Bilinci açık ve boğulmakta olan (öksüren) birine ne yapılır?", ["Öksürmeye teşvik edilir", "Su içirilir", "Yatırılır", "Hiçbir şey"]],
    ["Ada Medeniyeti'nde vatandaş olmak için ne yapılır?", ["Takip edip yoruma kullanıcı adı yazılır", "Para ödenir", "Mesaj atılır", "Hiçbir şey"]],
    ["Ada Medeniyeti'nde takipçi neye eşittir?", ["Vatandaş", "Asker", "Turist", "Misafir"]],
    ["Atatürk'ün doğduğu şehir hangisidir?", ["Selanik", "Ankara", "İzmir", "Samsun"]],
    ["Işık hangisinden daha hızlı yayılır?", ["Ses", "Hiçbiri", "Işık sesten yavaştır", "Eşittir"], 1],
    ["Dünya Güneş'in etrafındaki turunu yaklaşık kaç günde tamamlar?", ["365", "30", "100", "24"]],
    ["Hangi hayvan memelidir?", ["Yunus", "Köpekbalığı", "Ahtapot", "Ton balığı"]],
    ["Deprem anında içerideysek ne yapmalıyız?", ["Çök-Kapan-Tutun", "Asansöre binmek", "Pencereden atlamak", "Merdivenden koşmak"]],
    ["Türk bayrağında hangi şekiller vardır?", ["Ay ve yıldız", "Güneş", "Kartal", "Çiçek"]],
    ["Bir saatte kaç dakika vardır?", ["60", "100", "30", "45"]],
    ["Hangi gaz olmadan ateş yanmaz?", ["Oksijen", "Azot", "Helyum", "Karbondioksit"]],
  ].filter(s => s.length === 2);
  function bilgi(alan, z, bitir) {
    const n = 10, sec = [...SORULAR].sort(() => Math.random() - .5).slice(0, n), sn = [0, 15, 12, 9, 7][z];
    let i = 0, skor = 0, dogru = 0, kalan = sn, zam = null;
    const goster = () => {
      if (i >= n) { clearInterval(zam); DUR = null; return bitir(skor, `🧠 ${dogru}/${n} doğru`); }
      const [s, c] = sec[i], dk = c[0], kar = [...c].sort(() => Math.random() - .5);
      kalan = sn;
      alan.innerHTML = `<p style="font-weight:800">Soru ${i + 1}/${n} · ⭐ ${skor} · ⏱ <span id="bz">${kalan}</span></p><div class="soru">${k(s)}</div><div class="sec">${kar.map(x => `<button>${k(x)}</button>`).join("")}</div>`;
      alan.querySelectorAll(".sec button").forEach(b => b.onclick = () => {
        const ok = b.textContent === dk; b.style.background = ok ? "#1d8a4e" : "#a3263a";
        if (ok) { dogru++; skor += 10 + Math.round(5 * kalan / sn); }
        else alan.querySelectorAll(".sec button").forEach(x => { if (x.textContent === dk) x.style.background = "#1d8a4e"; });
        alan.querySelectorAll(".sec button").forEach(x => x.disabled = true);
        i++; setTimeout(goster, 900);
      });
    };
    zam = setInterval(() => { kalan--; const e = alan.querySelector("#bz"); if (e) e.textContent = Math.max(0, kalan); if (kalan <= 0) { i++; goster(); } }, 1000);
    DUR = () => clearInterval(zam);
    goster();
  }
  window.ADA_OYUN = { ac, lobi: ig => { ac().then(() => lobiGoster(ig)); }, basBasla, basBitir, basHareket };
  const lh = decodeURIComponent(location.hash).match(/^#lobi=@?([a-z0-9._]+)/i);
  if (lh) setTimeout(() => window.ADA_OYUN.lobi(lh[1]), 1200);
})();
