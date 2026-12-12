// Ada Medeniyeti — Oyunlar (Kafa Topu, Balık Tutma, Büyük Hasat, Ada Bilgi Yarışması)
// Puan yalnız SUNUCUDA verilir: oyun_basla (oturum) → skor_gonder (süre + skor hızı + günlük tavan kontrolü).
(() => {
  const H = () => window.ADA_HESAP;
  const k = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const OYUNLAR = [
    { kod: "futbol", ad: "Kafa Topu", ikon: "⚽", aile: "Futbolcu · Sporcu · Antrenör", acik: "Botla 60 saniyelik kafa topu maçı. Zıpla, kafa vur, gol at!" },
    { kod: "balik", ad: "Balık Tutma", ikon: "🎣", aile: "Balıkçı · Kaptan · Denizci", acik: "İbre yeşil alana gelince çek! Nadir balıklar çok puan." },
    { kod: "hasat", ad: "Büyük Hasat", ikon: "🌾", aile: "Çiftçi · Hayvancı · Bahçıvan", acik: "Olgunlaşan ürünleri topla, yabani otlara dokunma!" },
    { kod: "gokdelen", ad: "Gökdelen", ikon: "🏗️", aile: "İnşaat ustası · Mimar · Mühendis", acik: "Kayan katı tam üstüne bırak! Mükemmel bırakışlar katı genişletir." },
    { kod: "mutfak", ad: "Mutfak Telaşı", ikon: "🍳", aile: "Aşçı · Garson · Fırıncı", acik: "Müşteri sabrı bitmeden siparişi doğru sırayla hazırla!" },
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
  #oy .tus2 { position:absolute; left:0; right:0; bottom:6px; display:flex; justify-content:space-between; padding:0 8px; pointer-events:none; user-select:none; -webkit-user-select:none; }
  #oy .tus2 div { display:flex; gap:10px; }
  #oy .tus2 button { pointer-events:auto; width:62px; height:62px; border-radius:50%; border:3px solid #ffffff90; background:#0b1220a0; color:#fff; font-size:26px; font-weight:900; touch-action:none; -webkit-tap-highlight-color:transparent; }
  #oy .tus2 button:active { background:#ffd65acc; color:#201200; }
  #oy-dondur { display:none; }
  @media (orientation:landscape) and (max-height:520px) { #oy.oyunda .ust { padding-top:2px; padding-bottom:2px; } #oy.oyunda .ust b { font-size:13px; } #oy.oyunda .govde { padding-top:4px; } #oy.oyunda .uyari { padding:3px 8px !important; margin-bottom:4px; font-size:11px !important; } }
  #oy.dik-izin #oy-dondur { display:none !important; }
  @media (orientation:portrait) { #oy.oyunda #oy-dondur { display:flex; position:absolute; inset:0; z-index:9; background:#06203af7; flex-direction:column; align-items:center; justify-content:center; gap:14px; text-align:center; font-weight:900; font-size:22px; padding:24px; }
    #oy.oyunda #oy-dondur .tel { font-size:80px; animation:dondur 1.6s ease-in-out infinite; } }
  @keyframes dondur { 0%,20% { transform:rotate(0) } 60%,100% { transform:rotate(-90deg) } }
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
  #oy .bil-ust { display:flex; justify-content:space-between; font-weight:900; font-size:16px; background:#0b1220; padding:8px 14px; border-radius:12px; }
  #oy .bil-cub { height:8px; background:#ffffff22; border-radius:6px; overflow:hidden; margin:6px 0; } #oy .bil-cub i { display:block; height:100%; background:#3ddc97; transition:width 1s linear; }
  @media (orientation:landscape) { #oy .sec { display:grid; grid-template-columns:1fr 1fr; gap:8px; } #oy .sec button { margin:0 !important; } #oy .soru { text-align:center; font-size:20px !important; } }
  #oy .sec button:hover { border-color:#ffd65a !important; }
  #oy .soru { font-size:19px; font-weight:800; margin:10px 0; } #oy .sec button { display:block; width:100%; margin:8px 0; padding:14px; border-radius:14px; border:2px solid #ffffff30; background:#0b1220; color:#fff; font-size:16px; font-weight:800; text-align:left; }`;
  document.head.appendChild(st);
  const kap = document.createElement("div"); kap.id = "oy";
  kap.innerHTML = `<div class="ust"><b id="oy-bas">🎮 OYUNLAR</b><span id="oy-puan" style="font-weight:800;font-size:13px"></span><button id="oy-kapat">✕</button></div><div class="govde" id="oy-g"></div><div id="oy-dondur"><div class="tel">📱</div>Oyunlar yalnız YATAY oynanır.<br>Telefonunu yan çevir!<small style="font-weight:700;opacity:.8">Dönmüyorsa telefonunda <b>otomatik döndürme</b>yi aç (bildirim panelinden).</small><button id="oy-dik" style="margin-top:6px;padding:12px 18px;border-radius:14px;border:2px solid #fff;background:#f08a1c;color:#fff;font:900 16px system-ui">Dönmüyor — dik ekranda oyna</button></div>`;
  document.body.appendChild(kap);
  const G = kap.querySelector("#oy-g");
  kap.querySelector("#oy-dik").onclick = () => { DIK_IZIN = true; kap.classList.add("dik-izin"); };
  let DUR = null;                                           // çalışan oyun durdurucu
  kap.querySelector("#oy-kapat").onclick = () => { if (DUR) DUR(); DUR = null; yatayBirak(); kap.style.display = "none"; };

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
    if (DUR) DUR(); DUR = null; yatayBirak(); kap.style.display = "flex"; kap.querySelector("#oy-bas").textContent = "🎮 OYUNLAR"; puanYaz();
    const o = H() && H().oyuncu();
    const rek = {};
    await Promise.all(OYUNLAR.map(async g => { const { data } = await H().sb.rpc("liderlik", { p_oyun: g.kod, p_donem: "tum" }); rek[g.kod] = data && data[0]; }));
    G.innerHTML = `<div class="sek" style="margin-top:0">${benMi() && (benMi().rol === "sahip" || benMi().rol === "yonetici") ? `<button id="m-yon" style="background:linear-gradient(90deg,#7b2ff7,#c32bac);border-color:#ffd65a">🛡️ Yönetim</button>` : ""}<button id="m-soh2" style="background:#1d8a4e">💬 Sohbet</button><button id="m-mag">🛒 Mağaza</button><button id="m-lobi">🏠 Lobim</button><button id="m-gor">📋 Görevler</button><button id="m-ark">👥 Arkadaşlar</button></div>` + (!o || !o.dogrulandi ? `<div class="uyari">Oyunları herkes oynayabilir. Puan kazanmak ve sıralamaya girmek için <b>Ada hesabı aç ve doğrula</b>. <button class="ana" id="oy-hesap">👤 Hesap aç / Giriş yap</button></div>` : "") +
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
    G.querySelector("#m-soh2").onclick = () => gruplar();
    const my = G.querySelector("#m-yon"); if (my) my.onclick = () => yonetim();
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
      ${sahibi ? `<div class="kart" style="border-color:#3ddc97"><h3>💬 Sohbet grubun</h3><p>${l.meslek ? `<b>${k(l.meslek)}</b> mesleğindeki tüm vatandaşlarla konuş.` : "Haritada mesleğin görününce grubun açılır."}${ben && (ben.rol === "sahip" || ben.rol === "yonetici") ? " 👑 Yönetici olarak tüm gruplara girebilirsin." : ""}</p><button class="ana" id="l-soh">💬 Gruba gir</button></div>` : ""}
      ${sahibi && (ben.rol === "sahip" || ben.rol === "yonetici") ? `<div class="kart" style="background:linear-gradient(135deg,#3a1a5e,#0b1220);border-color:#c32bac"><h3>🛡️ Yönetim Paneli</h3><p>Yalnız kurucu ve yöneticiler görür: tüm meslek sohbetleri, son mesajlar, silme yetkisi ve canlı istatistikler.</p><button class="ana" id="l-yon">🛡️ Kontrol ekranını aç</button></div>` : ""}
      <div class="kart"><h3>🛋️ Lobi eşyaları</h3><div style="font-size:42px;display:flex;flex-wrap:wrap;gap:10px">${l.esyalar.filter(e => e.kategori !== "Karakter").map(e => `<span title="${k(e.ad)}">${e.ikon}</span>`).join("") || `<p style="font-size:14px">Henüz eşya yok${sahibi ? " — mağazadan al!" : "."}</p>`}</div></div>
      <div class="kart"><h3>🏆 Rekorlar</h3>${l.rekorlar.length ? l.rekorlar.map(r => `<p>${ad[r.oyun] || k(r.oyun)}: <b>${r.skor}</b></p>`).join("") : "<p>Henüz oyun oynanmadı.</p>"}</div>
      ${sahibi ? `<button class="ana" id="l-mag">🛒 Mağazaya git</button><button class="ana" style="background:#ffffff1c;color:#fff" id="l-pay">🔗 Lobi linkimi kopyala</button>` : ""}
      <button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    const yb = G.querySelector("#l-yon"); if (yb) yb.onclick = () => yonetim();
    const sb2 = G.querySelector("#l-soh"); if (sb2) sb2.onclick = () => gruplar();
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
    G.innerHTML = bilgi + `<p style="font-weight:800">⚽ Arkadaşının yanındaki <b>Maç</b> düğmesiyle onu canlı Kafa Topu maçına davet et (arkadaşın siteyi açık tutmalı).</p><p style="font-weight:800">💡 Haritada ya da sıralamada birinin adına <b>3 saniye basılı tut</b> → arkadaş isteği gider.</p>
      <div class="kart"><h3>📨 Gelen istekler (${d.gelen.length})</h3>${d.gelen.map(g => `<p style="display:flex;gap:8px;align-items:center"><span data-lb="${k(g.ig)}" style="flex:1;text-decoration:underline;cursor:pointer">@${k(g.ig)}</span>
        <button class="ana" style="width:auto;margin:0;padding:8px 12px" data-ka="${k(g.ig)}">✔ Kabul</button><button class="ana" style="width:auto;margin:0;padding:8px 12px;background:#ffffff1c;color:#fff" data-kr="${k(g.ig)}">✖</button></p>`).join("") || "<p>Yeni istek yok.</p>"}</div>
      <div class="kart"><h3>👥 Arkadaşların (${d.arkadaslar.length})</h3>${d.arkadaslar.map(a => `<p style="display:flex;gap:8px;align-items:center"><span>${a.cevrimici ? "🟢" : "⚪"}</span><span data-lb="${k(a.ig)}" style="flex:1;text-decoration:underline;cursor:pointer">@${k(a.ig)}</span><span>⭐ ${a.puan}</span><button class="ana" style="width:auto;margin:0;padding:7px 10px" data-mac="${k(a.ig)}">⚽ Maç</button>
        <button style="background:none;border:0;color:#f88;font-size:18px;cursor:pointer" title="Arkadaşlıktan çıkar" data-ks="${k(a.ig)}">✖</button></p>`).join("") || "<p>Henüz arkadaşın yok.</p>"}</div>
      ${d.giden.length ? `<div class="kart"><h3>⏳ Gönderdiğin istekler</h3><p>${d.giden.map(x => "@" + k(x)).join(", ")}</p></div>` : ""}
      <div class="kart"><h3>➕ Kullanıcı adıyla ekle</h3><input id="ark-in" placeholder="@kullaniciadi" style="width:100%;padding:12px;border-radius:10px;border:1px solid #ffffff33;background:#0b1220;color:#fff;font-size:16px"><button class="ana" id="ark-ekle">İstek gönder</button></div>
      <button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    G.querySelectorAll("[data-ka],[data-kr]").forEach(b => b.onclick = async () => { await H().sb.rpc("arkadas_yanit", { p_ig: b.dataset.ka || b.dataset.kr, p_kabul: !!b.dataset.ka }); arkadaslar(b.dataset.ka ? "🎉 Artık arkadaşsınız!" : "İstek reddedildi."); });
    G.querySelectorAll("[data-ks]").forEach(b => b.onclick = async () => { if (b.dataset.onay) { await H().sb.rpc("arkadas_sil", { p_ig: b.dataset.ks }); arkadaslar("Arkadaşlıktan çıkarıldı."); } else { b.dataset.onay = 1; b.textContent = "Emin misin? ✖"; } });
    G.querySelectorAll("[data-lb]").forEach(b => b.onclick = () => lobiGoster(b.dataset.lb));
    G.querySelectorAll("[data-mac]").forEach(b => b.onclick = () => macDavet(b.dataset.mac));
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

  // ---------- MESLEK SOHBET GRUPLARI (herkes kendi mesleği; kurucu/yöneticiler hepsi)
  async function gruplar() {
    kap.querySelector("#oy-bas").textContent = "💬 SOHBET GRUPLARI";
    if (!benMi()) return hesapGerek();
    const { data: d } = await H().sb.rpc("gruplarim");
    if (!d || !d.gruplar.length) { G.innerHTML = `<div class="uyari">Sohbet grubun, haritadaki mesleğine göre açılır. Henüz haritada bir mesleğin görünmüyor — Instagram'da bizi takip edip yoruma kullanıcı adını yazarak vatandaş ol.</div><button class="ana" id="oy-geri">← Oyunlar</button>`; return geri(); }
    G.innerHTML = `<p style="font-weight:800">${d.yetkili ? `👑 Yönetici olarak tüm gruplara girebilirsin (${d.gruplar.length} grup).` : "🏝️ Ada Meydanı herkese açık; meslek grubunda yalnız senin mesleğindekiler var."} Sorun olursa mesajına <b>@adminhelp</b> yaz.</p><input id="gr-ara" placeholder="Meslek ara…" style="width:100%;padding:11px;border-radius:10px;border:1px solid #ffffff33;background:#0b1220;color:#fff;font-size:16px;margin-bottom:8px"><div id="gr-l"></div><button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    const ciz = q => { G.querySelector("#gr-l").innerHTML = d.gruplar.filter(g => !q || g.grup.toLocaleLowerCase("tr").includes(q)).map(g => `<div class="kart" style="padding:10px 14px;margin-bottom:8px;cursor:pointer;display:flex;justify-content:space-between" data-gr="${k(g.grup)}"><b>${g.genel ? "🏝️" : "💬"} ${k(g.grup)}${g.genel ? " · ortak sohbet" : ""}</b><span style="color:#cdd6e3;font-size:13px">${g.uye} vatandaş${g.son ? " · 🟢 aktif" : ""}</span></div>`).join("");
      G.querySelectorAll("[data-gr]").forEach(b => b.onclick = () => sohbet(b.dataset.gr)); };
    ciz(""); G.querySelector("#gr-ara").oninput = e => ciz(e.target.value.trim().toLocaleLowerCase("tr")); geri();
  }
  async function yonetim() {
    kap.querySelector("#oy-bas").textContent = "🛡️ YÖNETİM PANELİ";
    const ben = benMi(); if (!ben || !(ben.rol === "sahip" || ben.rol === "yonetici")) return ac();
    const { data: d, error } = await H().sb.rpc("yonetim_ozet");
    if (error) { G.innerHTML = `<p>Yetkin yok.</p><button class="ana" id="oy-geri">← Oyunlar</button>`; return geri(); }
    const zm = t => new Date(t).toLocaleString("tr-TR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    G.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">
        ${[["👤", d.oyuncu, "doğrulanmış hesap"], ["🟢", d.cevrimici, "şu an çevrim içi"], ["💬", d.mesaj24, "mesaj (24 saat)"]].map(([i, n, t]) => `<div class="kart" style="margin:0;text-align:center"><div style="font-size:26px;font-weight:900;color:#ffd65a">${i} ${n}</div><p style="font-size:12px">${t}</p></div>`).join("")}</div>
      <button class="ana" id="y-tum">💬 Tüm meslek gruplarını aç (${"189"})</button>
      <div class="kart"><h3>🔥 Aktif gruplar</h3>${d.aktif.length ? d.aktif.map(a => `<p style="display:flex;justify-content:space-between;cursor:pointer;text-decoration:underline" data-gr="${k(a.grup)}"><b>💬 ${k(a.grup)}</b><span>${a.sayi} mesaj/24s · ${zm(a.son)}</span></p>`).join("") : "<p>Henüz hiçbir grupta mesaj yok.</p>"}</div>
      <div class="kart"><h3>🕵️ Tüm gruplardaki son mesajlar</h3>${d.son.length ? d.son.map(m => `<div style="border-bottom:1px solid #ffffff18;padding:6px 0" data-m="${m.id}"><div style="font-size:12px;font-weight:800;color:#9fd3ff"><span style="cursor:pointer;text-decoration:underline" data-gr="${k(m.grup)}">[${k(m.grup)}]</span> ${m.rol !== "oyuncu" ? "👑 " : ""}@${k(m.ig)} · ${zm(m.zaman)} <button data-sil="${m.id}" style="background:none;border:0;color:#ff8a8a;cursor:pointer;font-weight:800">🗑 sil</button></div><div style="font-weight:600">${k(m.metin)}</div></div>`).join("") : "<p>Mesaj yok.</p>"}</div>
      <div class="kart"><h3>🚫 Sohbetten banlananlar</h3><div id="y-ban"></div><div style="display:flex;gap:6px;margin-top:6px"><input id="y-bin" placeholder="@kullaniciadi" style="flex:1;padding:10px;border-radius:10px;border:1px solid #ffffff33;background:#0b1220;color:#fff;font-size:15px"><button class="ana" style="width:auto;margin:0;padding:0 12px;background:#ff4d6d;color:#fff" id="y-bb">Banla</button></div></div>
      <button class="ana" style="background:#ffffff1c;color:#fff" id="y-yen">🔄 Yenile</button><button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button>`;
    const { data: bl } = await H().sb.rpc("bildirimlerim");
    if (bl) { G.insertAdjacentHTML("afterbegin", `<div class="kart" style="border-color:#ff4d6d"><h3>🔔 @adminhelp çağrıları ${bl.okunmamis ? `<span style="background:#ff4d6d;border-radius:10px;padding:0 8px">${bl.okunmamis} yeni</span>` : ""}</h3>
        ${bl.liste.length ? bl.liste.map(b => `<div style="padding:6px 0;border-bottom:1px solid #ffffff18;${b.okundu ? "opacity:.6" : ""}"><div style="font-size:12px;font-weight:800;color:#ffd65a"><span style="cursor:pointer;text-decoration:underline" data-gr="${k(b.grup)}">[${k(b.grup)}]</span> @${k(b.kimden)} · ${zm(b.zaman)}</div><div style="font-weight:600">${k(b.metin)}</div></div>`).join("") : "<p>Henüz çağrı yok.</p>"}
        ${"Notification" in window && Notification.permission !== "granted" ? `<button class="ana" id="y-izin">🔔 Telefon/tarayıcı bildirimlerini aç</button>` : ""}</div>`);
      H().sb.rpc("bildirim_okundu"); bildirimSay(0); const iz = G.querySelector("#y-izin"); if (iz) iz.onclick = () => Notification.requestPermission().then(() => iz.remove()); }
    G.querySelector("#y-tum").textContent = "💬 Tüm meslek gruplarına git";
    G.querySelector("#y-tum").onclick = () => gruplar();
    G.querySelector("#y-yen").onclick = () => yonetim();
    const banCiz = async () => { const { data: bl2 } = await H().sb.rpc("ban_listesi"); const e = G.querySelector("#y-ban"); if (!e) return;
      e.innerHTML = (bl2 || []).length ? bl2.map(b => `<p style="display:flex;justify-content:space-between">@${k(b.ig)} <span style="font-size:12px">(${k(b.yapan)}) <button data-kaldir="${k(b.ig)}" style="background:#ffffff22;color:#fff;border:0;border-radius:8px;padding:3px 8px;cursor:pointer">Banı kaldır</button></span></p>`).join("") : "<p>Banlı kimse yok.</p>";
      e.querySelectorAll("[data-kaldir]").forEach(b => b.onclick = async () => { await H().sb.rpc("sohbet_banla", { p_ig: b.dataset.kaldir, p_ban: false }); banCiz(); }); };
    banCiz();
    G.querySelector("#y-bb").onclick = async () => { const v = G.querySelector("#y-bin").value.trim(); if (!v) return; const { data } = await H().sb.rpc("sohbet_banla", { p_ig: v }); if (!(data && data.ok)) tostGoster((data && data.neden) || "Banlanamadı"); G.querySelector("#y-bin").value = ""; banCiz(); };
    G.querySelectorAll("[data-gr]").forEach(b => b.onclick = () => sohbet(b.dataset.gr));
    G.querySelectorAll("[data-sil]").forEach(b => b.onclick = async () => { if (!b.dataset.onay) { b.dataset.onay = 1; b.textContent = "emin misin? 🗑"; return; } await H().sb.rpc("mesaj_sil", { p_id: +b.dataset.sil }); b.closest("[data-m]").remove(); });
    geri();
  }
  // ---- @admin bildirimleri (yalnız kurucu/yöneticiler; site açıkken her 20 sn kontrol)
  let sonBildirim = -1; const zil = document.createElement("button"); zil.style.cssText = "display:none;background:#ff4d6d !important;border-color:#fff !important";
  zil.onclick = () => { ac().then(yonetim); };
  function bildirimSay(n) { zil.textContent = `🔔 ${n} @adminhelp çağrısı`; zil.style.display = n > 0 ? "" : "none"; }
  async function bildirimKontrol() {
    const o = benMi(); if (!o || !(o.rol === "sahip" || o.rol === "yonetici")) return;
    const { data } = await H().sb.rpc("bildirimlerim"); if (!data) return;
    bildirimSay(data.okunmamis);
    const enYeni = data.liste.length ? data.liste[0].id : 0;
    if (sonBildirim >= 0 && enYeni > sonBildirim && data.okunmamis) { const b = data.liste[0];
      navigator.vibrate && navigator.vibrate([120, 80, 120]); tostGoster(`🔔 @${b.kimden} [${b.grup}]: ${b.metin.slice(0, 80)}`);
      try { if ("Notification" in window && Notification.permission === "granted") new Notification("Ada Medeniyeti · @adminhelp çağrısı", { body: `@${b.kimden} [${b.grup}]: ${b.metin.slice(0, 120)}` }); } catch (e) {} }
    sonBildirim = enYeni;
  }
  setTimeout(bildirimKontrol, 4000); setInterval(bildirimKontrol, 20000);
  // üst çubukta İLK SIRA: 🛡️ Yönetim (yalnız yöneticiler) + 💬 Sohbet
  const ubYon = document.createElement("button"), ubSoh = document.createElement("button");
  ubYon.textContent = "🛡️ Yönetim"; ubYon.style.cssText = "background:linear-gradient(90deg,#7b2ff7,#c32bac) !important;border-color:#ffd65a !important;display:none";
  ubSoh.textContent = "💬 Sohbet"; ubSoh.style.cssText = "background:#1d8a4e !important;border-color:#b9ffd9 !important";
  ubYon.onclick = () => ac().then(yonetim);
  ubSoh.onclick = () => ac().then(() => benMi() ? gruplar() : hesapGerek());
  function ilkSira() {
    const u = document.getElementById("ust-dugmeler"); if (!u) return;
    const o = benMi(); ubYon.style.display = o && (o.rol === "sahip" || o.rol === "yonetici") ? "" : "none";
    const sira = [ubYon, zil, ubSoh];
    if (u.firstChild !== ubYon || u.children[2] !== ubSoh) { for (let i = sira.length - 1; i >= 0; i--) u.prepend(sira[i]); }
  }
  setTimeout(ilkSira, 800); setInterval(ilkSira, 2500);
  async function sohbet(grup) {
    kap.querySelector("#oy-bas").textContent = "💬 " + grup.toLocaleUpperCase("tr");
    const ben = benMi(); if (!ben) return hesapGerek();
    const yetkili = ben.rol === "sahip" || ben.rol === "yonetici";
    G.innerHTML = `<div style="display:flex;flex-direction:column;height:calc(100vh - 90px)"><p style="margin:0 0 6px;font-weight:800;font-size:13px;color:#cdd6e3">${grup === "Ada Meydanı" ? "🏝️ Herkese açık ortak sohbet" : k(grup) + " meslek grubu"} · saygılı ol, kişisel bilgi paylaşma · mesajlar 30 gün saklanır</p>
      <div style="background:linear-gradient(90deg,#5a1030,#3a1a5e);border:2px solid #ffd65a;border-radius:12px;padding:8px 12px;margin-bottom:6px;font-size:13px;font-weight:800">📌 <span style="color:#ffd65a">SABİT DUYURU</span> · Herhangi bir sorunda <b style="background:#ff4d6d;padding:0 5px;border-radius:5px">@adminhelp</b> yazarsanız admin gelir. Eğer önemsiz veya keyfi yazıyorsanız <b>sohbet alanından banlanırsınız.</b></div>
      <div id="sh-liste" style="flex:1;overflow-y:auto;background:#0b1220;border-radius:14px;padding:10px"></div>
      <div style="display:flex;gap:6px;margin-top:8px"><input id="sh-in" maxlength="300" placeholder="Mesaj yaz…" style="flex:1;padding:12px;border-radius:12px;border:1px solid #ffffff33;background:#0b1220;color:#fff;font-size:16px"><button class="ana" style="width:auto;margin:0;padding:0 16px" id="sh-gon">Gönder</button></div>
      <div id="sh-not" style="font-size:12px;color:#ff8a8a;min-height:16px"></div>
      <button class="ana" style="background:#ffffff1c;color:#fff;margin-top:2px" id="sh-geri">← Geri</button></div>`;
    const L = G.querySelector("#sh-liste"), inp = G.querySelector("#sh-in"); let son = 0, z = null;
    const saat = t => new Date(t).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    async function cek() {
      if (!G.contains(L)) return clearInterval(z);
      const { data, error } = await H().sb.rpc("mesajlar_getir", { p_grup: grup, p_son: son });
      if (error) { L.innerHTML = `<p>Bu gruba erişimin yok.</p>`; return clearInterval(z); }
      if (!data.length) { if (!son) L.innerHTML = `<p style="color:#cdd6e3">Henüz mesaj yok. İlk mesajı sen yaz! 👋</p>`; return; }
      if (!son) L.innerHTML = "";
      const alt = L.scrollHeight - L.scrollTop - L.clientHeight < 60;
      for (const m of data) { son = Math.max(son, m.id); const benim = m.ig === ben.ig, y = m.rol === "sahip" || m.rol === "yonetici";
        L.insertAdjacentHTML("beforeend", `<div style="margin:6px 0;display:flex;${benim ? "justify-content:flex-end" : ""}"><div style="max-width:80%;background:${benim ? "#185cc8" : y ? "#4a2a7a" : "#1c2a44"};padding:7px 11px;border-radius:14px">
          <div style="font-size:12px;font-weight:900;color:${y ? "#ffd65a" : "#9fd3ff"}"><span data-lb="${k(m.ig)}" style="cursor:pointer">${y ? "👑 " : ""}@${k(m.ig)}</span> <span style="color:#cdd6e3;font-weight:600">${saat(m.zaman)}</span>${yetkili ? ` <button data-sil="${m.id}" style="background:none;border:0;color:#ff8a8a;cursor:pointer;font-size:11px">sil</button>${!y ? ` <button data-ban="${k(m.ig)}" style="background:none;border:0;color:#ff4d6d;cursor:pointer;font-size:11px;font-weight:900">🚫 banla</button>` : ""}` : ""}</div>
          <div style="font-weight:600;word-wrap:break-word">${k(m.metin).replace(/@(adminhelp|admin|yönetici|yonetici)/gi, '<b style="background:#ff4d6d;padding:0 4px;border-radius:5px">$&</b>')}</div></div></div>`); }
      L.querySelectorAll("[data-sil]").forEach(b => b.onclick = async () => { await H().sb.rpc("mesaj_sil", { p_id: +b.dataset.sil }); b.closest("div[style*='margin:6px']").remove(); });
      L.querySelectorAll("[data-lb]").forEach(b => b.onclick = () => { clearInterval(z); lobiGoster(b.dataset.lb); });
      L.querySelectorAll("[data-ban]").forEach(b => b.onclick = async () => { if (!b.dataset.onay) { b.dataset.onay = 1; b.textContent = "emin misin? 🚫"; return; }
        const { data } = await H().sb.rpc("sohbet_banla", { p_ig: b.dataset.ban }); G.querySelector("#sh-not").textContent = data && data.ok ? `🚫 @${b.dataset.ban} sohbetten banlandı.` : (data && data.neden) || "Banlanamadı"; });
      if (alt || data.length) L.scrollTop = L.scrollHeight;
    }
    const gonder = async () => { const t = inp.value.trim(); if (!t) return; inp.value = ""; const { data } = await H().sb.rpc("mesaj_yaz", { p_grup: grup, p_metin: t });
      G.querySelector("#sh-not").textContent = data && data.ok ? "" : (data && data.neden) || "Gönderilemedi"; if (!(data && data.ok)) inp.value = t; cek(); };
    G.querySelector("#sh-gon").onclick = gonder; inp.onkeydown = e => { if (e.key === "Enter") gonder(); };
    G.querySelector("#sh-geri").onclick = () => { clearInterval(z); gruplar(); };
    const { data: banli } = await H().sb.rpc("banli_miyim");
    if (banli) { inp.disabled = true; inp.placeholder = "🚫 Sohbetten banlandın — yalnız okuyabilirsin"; G.querySelector("#sh-gon").disabled = true; }
    await cek(); z = setInterval(cek, 4000);
  }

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

  function yatayYap() {
    kap.classList.add("oyunda");
    try { if (DIK() && matchMedia("(pointer:coarse)").matches && document.documentElement.requestFullscreen && !document.fullscreenElement)
      document.documentElement.requestFullscreen({ navigationUI: "hide" }).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock("landscape").catch(() => {})).catch(() => {}); } catch (e) {}
  }
  function yatayBirak() { kap.classList.remove("oyunda"); try { screen.orientation && screen.orientation.unlock && screen.orientation.unlock(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} }
  async function baslat(kod, z) {
    yatayYap();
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
      DUR = null; kap.classList.remove("oyunda");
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
    ({ futbol, balik, hasat, bilgi, gokdelen, mutfak })[kod](G.querySelector("#alan"), z, bitir);
  }

  // ---------- ortak tuval
  function tuval(alan, w = 360, h = 520) {
    const c = document.createElement("canvas"), dpr = Math.min(2, devicePixelRatio || 1);
    const ustY = (kap.querySelector(".ust") || {}).offsetHeight || 50, uy = (G.querySelector(".uyari") || {}).offsetHeight || 0;
    const olc = Math.max(.3, Math.min(1.8, (innerWidth - 12) / w, (innerHeight - ustY - uy - 28) / h));
    alan.style.cssText = `position:relative;width:${w * olc}px;margin:0 auto`;
    c.width = w * dpr; c.height = h * dpr; c.style.width = w * olc + "px"; c.style.height = h * olc + "px";
    alan.appendChild(c); const x = c.getContext("2d"); x.scale(dpr, dpr);
    return { c, x, olc };
  }
  let NETOYUN = false, DIK_IZIN = false; const DIK = () => !DIK_IZIN && innerHeight > innerWidth;
  function dongu(fn) { let son = performance.now(), on = true; const f = n => { if (!on) return; if (DIK() && !NETOYUN) { son = n; requestAnimationFrame(f); return; } const dt = Math.min(.05, (n - son) / 1000); son = n; fn(dt); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => on = false; }

  // ---------- 1) KAFA TOPU — geniş stadyum (botla ya da arkadaşla canlı)
  function futbol(alan, z, bitir, net) {
    const W = 800, Hh = 400, { c, x } = tuval(alan, W, Hh), YER = 330, ZEM = YER + 22, GR = 1000, KY = 150, KG = 30;
    const tus = document.createElement("div"); tus.className = "tus2";
    tus.innerHTML = `<div><button data-t="sol">◀</button><button data-t="sag">▶</button></div><div><button data-t="zip">⤒</button><button data-t="vur">🦶</button></div>`;
    alan.appendChild(tus);
    const bas = {}; const set = (t, v) => bas[t] = v;
    tus.querySelectorAll("button").forEach(b => { b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (_) {} set(b.dataset.t, true); }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => set(b.dataset.t, false); b.oncontextmenu = e => e.preventDefault(); });
    const kb = e => { const m = { ArrowLeft: "sol", ArrowRight: "sag", ArrowUp: "zip", " ": "vur", a: "sol", d: "sag", w: "zip" }[e.key]; if (m) { set(m, e.type === "keydown"); e.preventDefault(); } };
    addEventListener("keydown", kb); addEventListener("keyup", kb);
    const misafir = net && net.rol === "misafir"; let uzak = {}, hd = null, sonMesaj = performance.now(), kare = 0, gZ = null;
    if (net) {
      NETOYUN = true;
      if (misafir) { net.mk.h.durum = p => { hd = p; sonMesaj = performance.now(); };
        let son = "", sonT = 0; gZ = setInterval(() => { const t = [bas.sol, bas.sag, bas.zip, bas.vur].map(v => v ? 1 : 0).join(""), n = performance.now();
          if (t !== son || n - sonT > 1000) { son = t; sonT = n; net.mk.kanal.send({ type: "broadcast", event: "tus", payload: { t } }); } }, 40); }
      else net.mk.h.tus = p => { const t = String(p && p.t || "0000"); uzak = { sol: t[0] === "1", sag: t[1] === "1", zip: t[2] === "1", vur: t[3] === "1" }; sonMesaj = performance.now(); };
    }
    const benAd = (H() && H().oyuncu() && H().oyuncu().ig) || "SEN";
    const P = { x: 230, y: YER, vx: 0, vy: 0, r: 26, renk: "#1f6feb", renk2: "#0b3d91", sac: "#3b2414", no: 10, vur: 0, ad: net ? net.ev : benAd };
    const B = { x: 570, y: YER, vx: 0, vy: 0, r: 26, renk: "#e5383b", renk2: "#8d0f12", sac: "#111", no: 9, vur: 0, ad: net ? net.mis : "BOT · " + ZOR[z] };
    const T = { x: W / 2, y: 150, vx: 0, vy: 0, r: 13, don: 0, iz: [] };
    let gol = [0, 0], sure = 60, durak = 1.4, yazi = "BAŞLA!", sars = 0, konf = [], sonGol = "0-0";
    const botHiz = [0, 150, 200, 255, 310][z], botTepki = [0, .45, .28, .16, .07][z]; let botBek = 0;
    const SEYIRCI = Array.from({ length: 260 }, (_, i) => [Math.random() * W, 40 + Math.random() * 120, ["#ffd65a", "#e5383b", "#1f6feb", "#fff", "#2fbf5b", "#ff8fb1"][i % 6], Math.random() * 6]);
    const sifirla = kim => { T.x = W / 2; T.y = 110; T.vx = kim === 0 ? 70 : -70; T.vy = 0; T.iz = []; Object.assign(P, { x: 230, y: YER, vx: 0, vy: 0 }); Object.assign(B, { x: 570, y: YER, vx: 0, vy: 0 }); durak = 1.3; };
    const golOldu = (kim) => { sars = .5; for (let i = 0; i < 90; i++) konf.push({ x: kim === 0 ? W - 60 : 60, y: 200, vx: (Math.random() - .5) * 600, vy: -200 - Math.random() * 400, r: ["#ffd65a", "#fff", kim === 0 ? "#1f6feb" : "#e5383b"][i % 3], t: 2 + Math.random() }); };
    function oyuncu(o, sol, sag, zip, vur, dt) {
      o.vx = ((+sag || 0) - (+sol || 0)) * 260; if (zip && o.y >= YER) o.vy = -540; if (!isFinite(o.x) || !isFinite(o.y)) { o.y = YER; o.vy = 0; }
      o.vy += GR * dt; o.x = Math.max(o.r + 4, Math.min(W - o.r - 4, o.x + o.vx * dt)); o.y = Math.min(YER, o.y + o.vy * dt); if (o.y >= YER) o.vy = 0;
      o.vur = vur ? .2 : Math.max(0, o.vur - dt);
    }
    function carp(o, yon) {
      for (const [cx, cy, r, guc] of [[o.x, o.y - 34, o.r, 1], [o.x + yon * 16, o.y + 10, 12, o.vur > 0 ? 2.2 : 1]]) {
        const dx = T.x - cx, dy = T.y - cy, d = Math.hypot(dx, dy);
        if (d < r + T.r && d > 0) {
          const nx = dx / d, ny = dy / d; T.x = cx + nx * (r + T.r); T.y = cy + ny * (r + T.r);
          const hiz = Math.max(300, Math.hypot(T.vx, T.vy)) * (guc > 1 ? 1.3 : .9);
          T.vx = nx * hiz + o.vx * .45 + (guc > 1 ? yon * 260 : 0); T.vy = ny * hiz - (guc > 1 ? 200 : 70);
          const m = Math.hypot(T.vx, T.vy); if (m > 1100) { T.vx *= 1100 / m; T.vy *= 1100 / m; }
        }
      }
    }
    function adam(o, yon) {
      const t = performance.now() / 1000, adim = Math.abs(o.vx) > 1 && o.y >= YER ? Math.sin(t * 18) * 7 : 0;
      x.fillStyle = "rgba(0,0,0,.28)"; x.beginPath(); x.ellipse(o.x, ZEM + 2, 26 * (1 - (YER - o.y) / 400), 6, 0, 0, 7); x.fill();
      x.fillStyle = "#f1c7a3"; x.fillRect(o.x - 10 + adim * .5, o.y + 8, 8, 14); x.fillRect(o.x + 2 - adim * .5, o.y + 8, 8, 14);
      x.fillStyle = "#fff"; x.fillRect(o.x - 11 + adim * .5, o.y + 10, 10, 8); x.fillRect(o.x + 1 - adim * .5, o.y + 10, 10, 8);
      x.fillStyle = "#111"; const ay = o.vur > 0 ? yon * 16 : 0;
      x.beginPath(); x.roundRect(o.x - 13 + adim * .5 + (yon < 0 ? ay : 0), o.y + 19, 14, 7, 3); x.fill();
      x.beginPath(); x.roundRect(o.x - 1 - adim * .5 + (yon > 0 ? ay : 0), o.y + 19, 14, 7, 3); x.fill();
      x.fillStyle = o.renk2; x.fillRect(o.x - 13, o.y - 2, 26, 12);
      x.fillStyle = o.renk; x.beginPath(); x.roundRect(o.x - 15, o.y - 20, 30, 22, 6); x.fill();
      x.fillStyle = "#fff"; x.font = "900 13px system-ui"; x.textAlign = "center"; x.fillText(o.no, o.x, o.y - 4);
      const hy = o.y - 34; x.fillStyle = "#f1c7a3"; x.beginPath(); x.arc(o.x, hy, o.r, 0, 7); x.fill();
      x.fillStyle = o.sac; x.beginPath(); x.arc(o.x, hy - 4, o.r, Math.PI * 1.05, Math.PI * 1.95); x.fill();
      const gx = Math.max(-1, Math.min(1, (T.x - o.x) / 120)), gy = Math.max(-1, Math.min(1, (T.y - hy) / 120));
      for (const ex of [-9, 9]) { x.fillStyle = "#fff"; x.beginPath(); x.arc(o.x + ex + yon * 3, hy - 2, 6, 0, 7); x.fill(); x.fillStyle = "#111"; x.beginPath(); x.arc(o.x + ex + yon * 3 + gx * 2.5, hy - 2 + gy * 2.5, 3, 0, 7); x.fill(); }
      x.strokeStyle = "#8a4b2a"; x.lineWidth = 2; x.beginPath(); x.arc(o.x + yon * 3, hy + 9, 6, .2, Math.PI - .2); x.stroke();
      x.font = "800 13px system-ui"; const ad = "@" + String(o.ad).replace(/^@/, ""), aw = x.measureText(ad).width + 14;
      x.fillStyle = o.renk2 + "dd"; x.beginPath(); x.roundRect(o.x - aw / 2, hy - o.r - 26, aw, 20, 8); x.fill(); x.fillStyle = "#fff"; x.fillText(ad, o.x, hy - o.r - 11);
    }
    DUR = dongu(dt => {
      if (net && performance.now() - sonMesaj > 8000) { DUR(); return bitir(0, "📡 Bağlantı koptu"); }
      if (misafir) { if (hd) { const l = (o, a) => { o.vx = (a[0] - o.x) / Math.max(dt, .001) * .4; o.x += (a[0] - o.x) * .45; o.y += (a[1] - o.y) * .45; if (a[2] !== undefined) o.vur = a[2]; };
          l(P, hd.P); l(B, hd.B); l(T, hd.T); gol = hd.g; sure = hd.s; durak = hd.d; yazi = hd.y; } }
      else {
        if (sure > 0 && durak <= 0) sure -= dt; durak -= dt;
        if (durak <= 0) {
          oyuncu(P, bas.sol, bas.sag, bas.zip, bas.vur, dt);
          if (net) oyuncu(B, uzak.sol ? 1 : 0, uzak.sag ? 1 : 0, uzak.zip, uzak.vur, dt);
          else { botBek -= dt;
            if (botBek <= 0) { botBek = botTepki; const tah = T.x + T.vx * .22, istek = T.x > B.x + 10 ? T.x + 40 : tah + 24;
              B._sol = istek < B.x - 8; B._sag = istek > B.x + 8; B._zip = T.y < YER - 70 && Math.abs(T.x - B.x) < 60 && z > 1; B._vur = Math.abs(T.x - B.x) < 48 && T.y > YER - 50 && T.x < B.x; }
            const bh = botHiz / 260; oyuncu(B, B._sol ? bh : 0, B._sag ? bh : 0, B._zip, B._vur, dt); }
          T.vy += GR * .6 * dt; T.x += T.vx * dt; T.y += T.vy * dt; T.vx *= .996;
          if (T.y > ZEM - T.r) { T.y = ZEM - T.r; T.vy *= -.62; T.vx *= .93; }
          if (T.y < T.r) { T.y = T.r; T.vy = Math.abs(T.vy); }
          carp(P, 1); carp(B, -1);
          const ust = ZEM - KY;
          if (T.x < KG + T.r) { if (T.y > ust) { gol[1]++; yazi = net ? "GOL KIRMIZI!" : "GOL (BOT)"; golOldu(1); sifirla(0); } else { T.x = KG + T.r; T.vx = Math.abs(T.vx) * .8; } }
          if (T.x > W - KG - T.r) { if (T.y > ust) { gol[0]++; yazi = net ? "GOL MAVİ!" : "GOOOL!"; golOldu(0); sifirla(1); } else { T.x = W - KG - T.r; T.vx = -Math.abs(T.vx) * .8; } }
        }
      }
      if (misafir && gol.join("-") !== sonGol) { golOldu(gol[0] > +sonGol.split("-")[0] ? 0 : 1); }
      sonGol = gol.join("-");
      if (net && !misafir && (++kare % 3 === 0 || sure <= 0)) net.mk.kanal.send({ type: "broadcast", event: "durum", payload: { P: [Math.round(P.x), Math.round(P.y), P.vur], B: [Math.round(B.x), Math.round(B.y), B.vur], T: [Math.round(T.x), Math.round(T.y)], g: gol, s: sure, d: durak, y: yazi } });
      T.don += (T.vx || 0) * dt / T.r; T.iz.push([T.x, T.y]); if (T.iz.length > 7) T.iz.shift();
      // ---- çizim
      sars = Math.max(0, sars - dt); x.save(); if (sars > 0) x.translate((Math.random() - .5) * 14 * sars, (Math.random() - .5) * 14 * sars);
      const g = x.createLinearGradient(0, 0, 0, ZEM); g.addColorStop(0, "#0b1d3a"); g.addColorStop(1, "#24518a"); x.fillStyle = g; x.fillRect(-10, -10, W + 20, Hh + 20);
      x.fillStyle = "#14233d"; x.fillRect(0, 30, W, 150); x.fillStyle = "#1b2f52"; for (let i = 0; i < 5; i++) x.fillRect(0, 40 + i * 28, W, 3);
      const zp = performance.now() / 1000, cos = sars > 0 || durak > 0 && yazi.startsWith("GO") ? 1 : 0;
      for (const s of SEYIRCI) { x.fillStyle = s[2]; x.beginPath(); x.arc(s[0], s[1] - Math.abs(Math.sin(zp * (cos ? 9 : 2) + s[3])) * (cos ? 7 : 1.5), 3.2, 0, 7); x.fill(); }
      for (const lx of [40, W - 40]) { x.fillStyle = "#cfd8e3"; x.fillRect(lx - 3, 0, 6, 30); x.fillStyle = "#fffbe0"; x.fillRect(lx - 22, 0, 44, 12);
        const lg = x.createRadialGradient(lx, 6, 2, lx, 6, 110); lg.addColorStop(0, "rgba(255,250,220,.55)"); lg.addColorStop(1, "rgba(255,250,220,0)"); x.fillStyle = lg; x.fillRect(lx - 110, 0, 220, 120); }
      x.fillStyle = "#0b1220"; x.fillRect(0, 180, W, 14); x.fillStyle = "#ffd65a"; x.font = "900 11px system-ui"; x.textAlign = "center";
      for (let i = 0; i < 6; i++) x.fillText("ADA MEDENİYETİ", 70 + i * 135, 191);
      for (let i = 0; i < 10; i++) { x.fillStyle = i % 2 ? "#2f9e44" : "#37b24d"; x.fillRect(i * W / 10, 194, W / 10, Hh - 194); }
      x.strokeStyle = "#ffffffcc"; x.lineWidth = 3; x.beginPath(); x.moveTo(W / 2, 194); x.lineTo(W / 2, ZEM); x.stroke();
      x.beginPath(); x.ellipse(W / 2, (194 + ZEM) / 2 + 20, 70, 30, 0, 0, 7); x.stroke();
      x.fillStyle = "#2b8a3e"; x.fillRect(0, ZEM, W, Hh - ZEM); x.fillStyle = "#ffffff55"; x.fillRect(0, ZEM, W, 3);
      for (const [gx0, yon] of [[0, 1], [W, -1]]) {
        const ust = ZEM - KY; x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(Math.min(gx0, gx0 + yon * KG), ust, KG, KY);
        x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 1; for (let i = 0; i <= KY; i += 12) { x.beginPath(); x.moveTo(gx0, ust + i); x.lineTo(gx0 + yon * KG, ust + i); x.stroke(); }
        for (let i = 0; i <= KG; i += 10) { x.beginPath(); x.moveTo(gx0 + yon * i, ust); x.lineTo(gx0 + yon * i, ZEM); x.stroke(); }
        x.fillStyle = "#fff"; x.fillRect(Math.min(gx0 + yon * KG, gx0 + yon * KG - yon * 6), ust - 3, 6, KY + 3); x.fillRect(Math.min(gx0, gx0 + yon * KG), ust - 6, KG + 3, 6);
      }
      adam(P, 1); adam(B, -1);
      T.iz.forEach(([ix, iy], i) => { x.fillStyle = `rgba(255,255,255,${i / 20})`; x.beginPath(); x.arc(ix, iy, T.r * (i / 7), 0, 7); x.fill(); });
      x.fillStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.ellipse(T.x, ZEM + 2, 12, 4, 0, 0, 7); x.fill();
      x.save(); x.translate(T.x, T.y); x.rotate(T.don); x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, T.r, 0, 7); x.fill(); x.strokeStyle = "#222"; x.lineWidth = 1.5; x.stroke();
      x.fillStyle = "#222"; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; x.beginPath(); x.arc(Math.cos(a) * 8, Math.sin(a) * 8, 3, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, 4, 0, 7); x.fill(); x.restore();
      konf = konf.filter(k2 => (k2.t -= dt) > 0); for (const k2 of konf) { k2.vy += 600 * dt; k2.x += k2.vx * dt; k2.y += k2.vy * dt; x.fillStyle = k2.r; x.fillRect(k2.x, k2.y, 6, 9); }
      x.restore();
      // skor tabelası
      x.fillStyle = "#0b1220ee"; x.beginPath(); x.roundRect(W / 2 - 170, 6, 340, 40, 12); x.fill();
      x.fillStyle = "#1f6feb"; x.beginPath(); x.roundRect(W / 2 - 166, 10, 96, 32, 9); x.fill(); x.fillStyle = "#e5383b"; x.beginPath(); x.roundRect(W / 2 + 70, 10, 96, 32, 9); x.fill();
      x.fillStyle = "#fff"; x.font = "900 13px system-ui"; x.textAlign = "center";
      const kis = s2 => { s2 = String(s2).replace(/^@/, ""); return s2.length > 11 ? s2.slice(0, 10) + "…" : s2; };
      x.fillText(kis(P.ad), W / 2 - 118, 31); x.fillText(kis(B.ad), W / 2 + 118, 31);
      x.font = "900 24px system-ui"; x.fillText(`${gol[0]} - ${gol[1]}`, W / 2, 30); x.font = "800 11px system-ui"; x.fillStyle = sure < 10 ? "#ff6b6b" : "#ffd65a"; x.fillText(`⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 43);
      if (durak > 0) { const sc = 1 + Math.max(0, durak - 1) * .6; x.save(); x.translate(W / 2, 135); x.scale(sc, sc); x.font = "900 46px system-ui"; x.lineWidth = 6; x.strokeStyle = "#0b1220"; x.strokeText(yazi, 0, 0); x.fillStyle = "#ffd65a"; x.fillText(yazi, 0, 0); x.restore(); }
      if (sure <= 0) { DUR(); const [b, o] = misafir ? [gol[1], gol[0]] : gol; bitir(b, (net ? `${gol[0]} - ${gol[1]} · ` : "") + (b > o ? "🏆 KAZANDIN!" : b === o ? "Berabere!" : "Kaybettin, tekrar dene!")); }
    });
    const eski = DUR; DUR = () => { eski(); clearInterval(gZ); NETOYUN = false; removeEventListener("keydown", kb); removeEventListener("keyup", kb); };
  }

  // ---------- CANLI MAÇ: arkadaşla gerçek zamanlı Kafa Topu (Supabase Realtime; dostluk maçı, puan yok)
  function macKanal(oda) {
    const h = {}, kanal = H().sb.channel("ada-mac-" + oda, { config: { broadcast: { self: false } } });
    for (const ev of ["durum", "tus", "hazir"]) kanal.on("broadcast", { event: ev }, m => h[ev] && h[ev](m.payload));
    return { kanal, h, hazir: new Promise(ok => kanal.subscribe(st => st === "SUBSCRIBED" && ok())) };
  }
  function macBaslat(mk, rol, ev, mis) {
    kap.querySelector("#oy-bas").textContent = `⚽ CANLI MAÇ`;
    G.innerHTML = `<div class="uyari" style="padding:6px 10px;font-size:13px">Dostluk maçı (puan yok) · @${k(ev)} 🔵 vs 🔴 @${k(mis)} · Sen: <b>${rol === "ev" ? "🔵 MAVİ (sol kale seninki)" : "🔴 KIRMIZI (sağ kale seninki)"}</b></div><div id="alan"></div>`;
    yatayYap();
    const bitir = (_, ek) => { H().sb.removeChannel(mk.kanal); kap.classList.remove("oyunda");
      G.innerHTML = `<div class="sonuc"><h2>${ek}</h2><p>Rövanş için arkadaşlar ekranından yeniden davet et.</p><button class="ana" id="oy-ark">👥 Arkadaşlar</button><button class="ana" style="background:#ffffff1c;color:#fff" id="oy-geri">← Oyunlar</button></div>`;
      G.querySelector("#oy-ark").onclick = () => arkadaslar(); geri(); };
    futbol(G.querySelector("#alan"), 2, bitir, { rol, mk, ev, mis });
  }
  async function macDavet(rakip) {
    const ben = benMi(); if (!ben) return hesapGerek();
    if (DUR) { DUR(); DUR = null; }
    kap.style.display = "flex"; kap.querySelector("#oy-bas").textContent = "⚽ CANLI MAÇ";
    const oda = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 16);
    G.innerHTML = `<div class="sonuc"><h2>⏳ @${k(rakip)} bekleniyor…</h2><p>Davet gönderildi. Arkadaşın siteyi açıksa ekranında davet çıkacak (30 sn geçerli).</p><button class="ana" style="background:#ffffff1c;color:#fff" id="m-iptal">İptal</button></div>`;
    const mk = macKanal(oda), hedef = H().sb.channel("ada-kisi-" + rakip, { config: { broadcast: { self: false } } });
    let bitti = false, tekrar = null, zaman = null;
    const kapat = () => { bitti = true; clearInterval(tekrar); clearTimeout(zaman); H().sb.removeChannel(hedef); };
    mk.h.hazir = p => { if (bitti || !p || p.ig !== rakip) return; kapat(); macBaslat(mk, "ev", ben.ig, rakip); };
    G.querySelector("#m-iptal").onclick = () => { kapat(); H().sb.removeChannel(mk.kanal); arkadaslar(); };
    await mk.hazir; await new Promise(ok => hedef.subscribe(st => st === "SUBSCRIBED" && ok()));
    if (bitti) return;
    const gonder = () => hedef.send({ type: "broadcast", event: "davet", payload: { kimden: ben.ig, oda } });
    gonder(); tekrar = setInterval(gonder, 4000);
    zaman = setTimeout(() => { if (bitti) return; kapat(); H().sb.removeChannel(mk.kanal);
      G.innerHTML = `<div class="sonuc"><h2>😕 @${k(rakip)} cevap vermedi</h2><p>Arkadaşının siteyi (haritayı) açık tutması gerekiyor. Ona “siteye gir, seni maça çağıracağım” diye yazabilirsin.</p><button class="ana" id="oy-ark">👥 Arkadaşlar</button></div>`;
      G.querySelector("#oy-ark").onclick = () => arkadaslar(); }, 30000);
  }
  async function macaKatil(oda, ev) {
    const ben = benMi(); if (!ben) return;
    if (DUR) { DUR(); DUR = null; }
    kap.style.display = "flex"; kap.querySelector("#oy-bas").textContent = "⚽ CANLI MAÇ";
    G.innerHTML = `<div class="sonuc"><h2>⏳ Maça bağlanılıyor…</h2></div>`;
    const mk = macKanal(oda); let basladi = false, t = null;
    mk.h.durum = () => { if (basladi) return; basladi = true; clearInterval(t); macBaslat(mk, "misafir", ev, ben.ig); };
    await mk.hazir;
    const yolla = () => mk.kanal.send({ type: "broadcast", event: "hazir", payload: { ig: ben.ig } });
    yolla(); t = setInterval(yolla, 700);
    setTimeout(() => { if (!basladi) { clearInterval(t); H().sb.removeChannel(mk.kanal); G.innerHTML = `<div class="sonuc"><h2>😕 Maç bulunamadı</h2><p>Davet süresi dolmuş olabilir.</p><button class="ana" id="oy-geri">← Oyunlar</button></div>`; geri(); } }, 12000);
  }
  // davetleri dinle (yalnız arkadaşlardan gelenler gösterilir)
  let davetKanal = null; const gorulen = new Set();
  setInterval(() => { const o = benMi(); if (!o || davetKanal) return;
    davetKanal = H().sb.channel("ada-kisi-" + o.ig, { config: { broadcast: { self: false } } });
    davetKanal.on("broadcast", { event: "davet" }, m => davetGeldi(m.payload)).subscribe(); }, 3000);
  async function davetGeldi(p) {
    if (!p || !/^[a-z0-9._]{1,30}$/.test(p.kimden || "") || !/^[a-z0-9]{8,20}$/.test(p.oda || "") || gorulen.has(p.oda)) return;
    gorulen.add(p.oda);
    const { data } = await H().sb.rpc("arkadaslarim"); if (!data || !data.arkadaslar.some(a => a.ig === p.kimden)) return;
    navigator.vibrate && navigator.vibrate([80, 60, 80]);
    const d = document.createElement("div");
    d.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:99999;background:#0b1220f5;border:3px solid #ffd65a;border-radius:16px;padding:14px;color:#fff;font:800 15px system-ui;text-align:center;width:min(380px,92vw)";
    d.innerHTML = `⚽ <b>@${k(p.kimden)}</b> seni canlı Kafa Topu maçına davet ediyor!<div style="display:flex;gap:8px;margin-top:10px"><button style="flex:1;padding:11px;border:0;border-radius:10px;background:#ffd65a;font-weight:900">✔ Kabul et</button><button style="flex:1;padding:11px;border:0;border-radius:10px;background:#ffffff22;color:#fff;font-weight:900">Hayır</button></div>`;
    document.body.appendChild(d);
    const [e, h] = d.querySelectorAll("button"), zm = setTimeout(() => d.remove(), 25000);
    e.onclick = () => { d.remove(); clearTimeout(zm); macaKatil(p.oda, p.kimden); };
    h.onclick = () => { d.remove(); clearTimeout(zm); };
  }

  // ---------- 2) BALIK TUTMA — geniş deniz manzarası
  function balik(alan, z, bitir) {
    const W = 800, Hh = 400, { c, x } = tuval(alan, W, Hh), DZ = 140;
    const BAL = [["Hamsi", 10, "#9fb7c9", 50], ["Çipura", 20, "#d8c98f", 25], ["Levrek", 30, "#8fb0a8", 15], ["Orkinos", 60, "#3b5b8a", 7], ["Altın Balık", 120, "#ffd34d", 3]];
    let sure = 60, skor = 0, ibre = 0, yon = 1, hedef = .5, gen = [0, .24, .18, .13, .09][z], hiz = [0, .9, 1.25, 1.6, 2.1][z], mesaj = "Ekrana dokun ya da BOŞLUK: oltayı çek!", mt = 0, sallan = 0, son = null, sayac = 0, sicra = [];
    const SURU = Array.from({ length: 9 }, (_, i) => ({ x: Math.random() * W, y: 200 + Math.random() * 150, v: (30 + Math.random() * 50) * (i % 2 ? 1 : -1), b: BAL[i % 5], s: .7 + Math.random() * .6 }));
    const KAB = Array.from({ length: 14 }, () => ({ x: Math.random() * W, y: DZ + Math.random() * 260, v: 20 + Math.random() * 30 }));
    const BULUT = [[120, 40, 1], [430, 60, .8], [680, 30, 1.2]];
    const yeni = () => { hedef = .15 + Math.random() * .7; };
    const cek = () => {
      if (sure <= 0) return;
      if (Math.abs(ibre - hedef) < gen / 2) {
        let r = Math.random() * 100, b = BAL[0]; for (const f of BAL) { if ((r -= f[3]) < 0) { b = f; break; } }
        skor += b[1]; son = b; sayac++; mesaj = `${b[0]} yakaladın! +${b[1]}`; sallan = .9;
        for (let i = 0; i < 18; i++) sicra.push({ x: 470, y: DZ, vx: (Math.random() - .5) * 200, vy: -100 - Math.random() * 200, t: .8 });
      } else { mesaj = "Kaçtı! 🐟"; son = null; }
      mt = 1.2; yeni();
    };
    c.onpointerdown = e => { e.preventDefault(); cek(); };
    const kb = e => { if (e.key === " ") { e.preventDefault(); cek(); } }; addEventListener("keydown", kb);
    function balikCiz(px, py, b, s, sag) {
      x.save(); x.translate(px, py); x.scale(sag ? s : -s, s);
      x.fillStyle = b[2]; x.beginPath(); x.ellipse(0, 0, 22, 10, 0, 0, 7); x.fill();
      x.beginPath(); x.moveTo(-18, 0); x.lineTo(-34, -10 + Math.sin(performance.now() / 120) * 3); x.lineTo(-34, 10 + Math.sin(performance.now() / 120) * 3); x.fill();
      x.fillStyle = "#fff"; x.beginPath(); x.arc(12, -3, 3.5, 0, 7); x.fill(); x.fillStyle = "#111"; x.beginPath(); x.arc(13, -3, 1.8, 0, 7); x.fill();
      x.restore();
    }
    DUR = dongu(dt => {
      const t = performance.now() / 1000;
      sure -= dt; ibre += yon * hiz * dt; if (ibre > 1) { ibre = 1; yon = -1; } if (ibre < 0) { ibre = 0; yon = 1; } mt -= dt; sallan = Math.max(0, sallan - dt);
      const g = x.createLinearGradient(0, 0, 0, DZ); g.addColorStop(0, "#ff9a5a"); g.addColorStop(1, "#ffd9a0"); x.fillStyle = g; x.fillRect(0, 0, W, DZ);
      x.fillStyle = "#fff3b0"; x.beginPath(); x.arc(650, 95, 38, 0, 7); x.fill();
      for (const b of BULUT) { const bx = (b[0] + t * 12 * b[2]) % (W + 160) - 80; x.fillStyle = "#ffffffcc"; for (const [dx, dy, r] of [[0, 0, 18], [20, -8, 22], [42, 0, 18]]) { x.beginPath(); x.arc(bx + dx, b[1] + dy, r * b[2], 0, 7); x.fill(); } }
      x.fillStyle = "#3d6b4f"; x.beginPath(); x.moveTo(0, DZ); x.lineTo(90, DZ - 50); x.lineTo(170, DZ - 20); x.lineTo(250, DZ); x.fill();
      const d = x.createLinearGradient(0, DZ, 0, Hh); d.addColorStop(0, "#2a8fd0"); d.addColorStop(.5, "#155f99"); d.addColorStop(1, "#062a48"); x.fillStyle = d; x.fillRect(0, DZ, W, Hh - DZ);
      x.fillStyle = "rgba(255,255,255,.08)"; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(300 + i * 70, DZ); x.lineTo(260 + i * 90, Hh); x.lineTo(290 + i * 90, Hh); x.fill(); }
      x.fillStyle = "#c9a36b"; x.beginPath(); x.moveTo(0, Hh); for (let i = 0; i <= W; i += 40) x.lineTo(i, Hh - 14 - Math.sin(i * .05) * 6); x.lineTo(W, Hh); x.fill();
      for (const w of [[90, 340], [720, 330], [600, 350]]) { x.strokeStyle = "#2f9e44"; x.lineWidth = 4; x.beginPath(); x.moveTo(w[0], Hh - 10); x.quadraticCurveTo(w[0] + Math.sin(t * 1.5 + w[0]) * 12, w[1], w[0] + 4, w[1] - 30); x.stroke(); }
      for (const f of SURU) { f.x += f.v * dt; if (f.x > W + 40) f.x = -40; if (f.x < -40) f.x = W + 40; balikCiz(f.x, f.y + Math.sin(t * 2 + f.x * .02) * 4, f.b, f.s, f.v > 0); }
      for (const k2 of KAB) { k2.y -= k2.v * dt; if (k2.y < DZ) { k2.y = Hh; k2.x = Math.random() * W; } x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 1.2; x.beginPath(); x.arc(k2.x + Math.sin(t * 3 + k2.y * .05) * 3, k2.y, 3, 0, 7); x.stroke(); }
      x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= W; i += 10) x.lineTo(i, DZ + Math.sin(i * .04 + t * 2) * 3); x.stroke();
      const sal = Math.sin(t * 1.6) * 3;
      x.fillStyle = "#7a4a22"; x.beginPath(); x.moveTo(250, DZ - 18 + sal); x.lineTo(420, DZ - 18 + sal); x.lineTo(395, DZ + 12 + sal); x.lineTo(270, DZ + 12 + sal); x.fill();
      x.fillStyle = "#a8692f"; x.fillRect(250, DZ - 22 + sal, 170, 6); x.fillStyle = "#fff"; x.font = "900 11px system-ui"; x.textAlign = "center"; x.fillText("ADA-1", 335, DZ + 2 + sal);
      x.fillStyle = "#1f6feb"; x.fillRect(320, DZ - 52 + sal, 22, 32); x.fillStyle = "#f1c7a3"; x.beginPath(); x.arc(331, DZ - 62 + sal, 12, 0, 7); x.fill();
      x.fillStyle = "#ffd65a"; x.beginPath(); x.ellipse(331, DZ - 70 + sal, 16, 5, 0, 0, 7); x.fill(); x.fillRect(323, DZ - 82 + sal, 16, 12);
      const ux = 470, uy = 40 + (sallan > 0 ? -10 : 0);
      x.strokeStyle = "#4a2a10"; x.lineWidth = 4; x.beginPath(); x.moveTo(338, DZ - 40 + sal); x.quadraticCurveTo(410, 30, ux, uy); x.stroke();
      const iy = sallan > 0 ? DZ + 140 - (1 - sallan / .9) * 160 : 300 + Math.sin(t * 2) * 6;
      x.strokeStyle = "#ffffffcc"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(ux, uy); x.lineTo(ux + Math.sin(t) * 3, iy); x.stroke();
      x.fillStyle = "#e5383b"; x.beginPath(); x.arc(ux, DZ + 2 + Math.sin(t * 3) * 2, 5, 0, 7); x.fill();
      if (son && sallan > 0) balikCiz(ux, iy + 8, son, 1.3 + (son[1] >= 60 ? .5 : 0), Math.sin(t * 20) > 0);
      sicra = sicra.filter(s2 => (s2.t -= dt) > 0); for (const s2 of sicra) { s2.vy += 500 * dt; s2.x += s2.vx * dt; s2.y += s2.vy * dt; x.fillStyle = "rgba(220,245,255,.9)"; x.beginPath(); x.arc(s2.x, s2.y, 3, 0, 7); x.fill(); }
      const bx = 160, bw = W - 320, by = Hh - 52;
      x.fillStyle = "#0b1220dd"; x.beginPath(); x.roundRect(bx - 12, by - 12, bw + 24, 46, 14); x.fill();
      x.fillStyle = "#26354f"; x.fillRect(bx, by, bw, 22);
      const yg = x.createLinearGradient(bx + (hedef - gen / 2) * bw, 0, bx + (hedef + gen / 2) * bw, 0); yg.addColorStop(0, "#1d8a4e"); yg.addColorStop(.5, "#3ddc97"); yg.addColorStop(1, "#1d8a4e");
      x.fillStyle = yg; x.fillRect(bx + (hedef - gen / 2) * bw, by, gen * bw, 22);
      x.fillStyle = "#ffd65a"; x.beginPath(); x.roundRect(bx + ibre * bw - 4, by - 8, 8, 38, 4); x.fill();
      x.fillStyle = "#0b1220ee"; x.beginPath(); x.roundRect(W / 2 - 160, 6, 320, 40, 12); x.fill(); x.fillStyle = "#fff"; x.font = "900 20px system-ui"; x.textAlign = "center";
      x.fillText(`🎣 ${skor} puan · ${sayac} balık · ⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 33);
      if (mt > 0 || skor === 0) { x.font = "900 22px system-ui"; x.lineWidth = 5; x.strokeStyle = "#0b1220"; x.strokeText(mesaj, W / 2, Hh - 74); x.fillStyle = son || skor === 0 ? "#ffd65a" : "#ff8a8a"; x.fillText(mesaj, W / 2, Hh - 74); }
      if (sure <= 0) { DUR(); removeEventListener("keydown", kb); bitir(skor, "🎣 Av bitti!"); }
    });
    const eski = DUR; DUR = () => { eski(); removeEventListener("keydown", kb); };
  }

  // ---------- 3) BÜYÜK HASAT — geniş çiftlik
  function hasat(alan, z, bitir) {
    const W = 800, Hh = 400, { c, x, olc } = tuval(alan, W, Hh), N = 4, HUC = 74, OX = 250, OY = 72;
    const tar = Array.from({ length: N * N }, () => ({ d: 0, t: Math.random() * 2, ot: false }));
    const buyu = [0, 3.2, 2.6, 2, 1.5][z], bekle = [0, 2.6, 1.9, 1.4, 1.0][z], otOran = [0, .1, .16, .22, .28][z];
    let sure = 60, skor = 0, efekt = [], seri = 0;
    c.onpointerdown = e => {
      e.preventDefault(); if (sure <= 0) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / olc, py = (e.clientY - r.top) / olc;
      const i = Math.floor((px - OX) / HUC), j = Math.floor((py - OY) / HUC); if (i < 0 || j < 0 || i >= N || j >= N) return;
      const h = tar[j * N + i];
      if (h.ot) { skor = Math.max(0, skor - 15); seri = 0; h.ot = false; h.d = 0; h.t = 1; efekt.push([px, py, "-15", "#ff6b6b", 1]); }
      else if (h.d === 3) { const v = h.altin ? 40 : 10; skor += v; seri++; h.d = 0; h.t = .6 + Math.random(); h.altin = false; efekt.push([px, py, "+" + v, "#ffd65a", 1]); }
    };
    DUR = dongu(dt => {
      const t = performance.now() / 1000; sure -= dt;
      for (const h of tar) { h.t -= dt;
        if (h.t <= 0) { if (h.ot) { h.ot = false; h.t = 1; }
          else if (h.d < 3) { h.d++; h.t = h.d === 3 ? bekle : buyu / 3; if (h.d === 1 && Math.random() < otOran) { h.ot = true; h.d = 0; h.t = 2.2; } if (h.d === 3) h.altin = Math.random() < .08; }
          else { h.d = 0; h.t = 1; } } }
      const g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, "#7cc8ff"); g.addColorStop(.45, "#c8ecff"); g.addColorStop(.46, "#7bc96f"); g.addColorStop(1, "#4f9a45"); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
      x.fillStyle = "#fff3b0"; x.beginPath(); x.arc(90, 60, 30, 0, 7); x.fill();
      x.fillStyle = "#5aa85a"; x.beginPath(); x.moveTo(0, 185); x.quadraticCurveTo(200, 120, 420, 180); x.quadraticCurveTo(620, 130, 800, 185); x.lineTo(800, 190); x.lineTo(0, 190); x.fill();
      // ahır
      x.fillStyle = "#b3261e"; x.fillRect(30, 170, 150, 120); x.fillStyle = "#7a1712"; x.beginPath(); x.moveTo(20, 172); x.lineTo(105, 110); x.lineTo(190, 172); x.fill();
      x.fillStyle = "#fff"; x.fillRect(80, 220, 50, 70); x.strokeStyle = "#b3261e"; x.lineWidth = 4; x.beginPath(); x.moveTo(80, 220); x.lineTo(130, 290); x.moveTo(130, 220); x.lineTo(80, 290); x.stroke();
      x.fillStyle = "#ffd65a"; x.fillRect(95, 140, 20, 20);
      // değirmen
      x.fillStyle = "#e9dcc3"; x.beginPath(); x.moveTo(690, 290); x.lineTo(705, 170); x.lineTo(735, 170); x.lineTo(750, 290); x.fill();
      x.save(); x.translate(720, 170); x.rotate(t * 1.2); x.fillStyle = "#8a5a30"; for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); x.fillRect(-4, 0, 8, 60); } x.restore();
      // çit
      x.fillStyle = "#e7c99a"; for (let i = 0; i < W; i += 22) x.fillRect(i, 300, 8, 40); x.fillRect(0, 308, W, 6); x.fillRect(0, 326, W, 6);
      // tarla
      x.fillStyle = "#5b3a1c"; x.beginPath(); x.roundRect(OX - 10, OY - 10, N * HUC + 20, N * HUC + 20, 14); x.fill();
      tar.forEach((h, n) => {
        const cx = OX + (n % N) * HUC, cy = OY + Math.floor(n / N) * HUC;
        x.fillStyle = (n + Math.floor(n / N)) % 2 ? "#8a5a30" : "#946336"; x.beginPath(); x.roundRect(cx + 3, cy + 3, HUC - 6, HUC - 6, 8); x.fill();
        x.strokeStyle = "#6e4420"; x.lineWidth = 2; for (let k2 = 1; k2 < 4; k2++) { x.beginPath(); x.moveTo(cx + 8, cy + k2 * HUC / 4); x.lineTo(cx + HUC - 8, cy + k2 * HUC / 4); x.stroke(); }
        if (h.d === 3) { x.fillStyle = h.altin ? "rgba(255,214,90,.55)" : "rgba(255,255,255,.18)"; x.beginPath(); x.arc(cx + HUC / 2, cy + HUC / 2, 30 + Math.sin(t * 6) * 3, 0, 7); x.fill(); }
        x.fillStyle = "#000"; x.font = `${h.d === 3 ? 44 + Math.sin(t * 6 + n) * 3 : 20 + h.d * 8}px system-ui`; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(h.ot ? "🌿" : h.d === 0 ? "" : h.d === 1 ? "🌱" : h.d === 2 ? "🌿" : h.altin ? "🌟" : ["🌽", "🍅", "🥕", "🍆"][n % 4], cx + HUC / 2, cy + HUC / 2);
        if (h.ot) { x.strokeStyle = "#ff3355"; x.lineWidth = 4; x.beginPath(); x.roundRect(cx + 5, cy + 5, HUC - 10, HUC - 10, 8); x.stroke(); }
      });
      efekt = efekt.filter(e => (e[4] -= dt) > 0); for (const e of efekt) { x.font = "900 26px system-ui"; x.lineWidth = 5; x.strokeStyle = "#0b1220"; x.strokeText(e[2], e[0], e[1] - (1 - e[4]) * 50); x.fillStyle = e[3]; x.fillText(e[2], e[0], e[1] - (1 - e[4]) * 50); }
      x.textBaseline = "alphabetic";
      x.fillStyle = "#0b1220dd"; x.beginPath(); x.roundRect(580, 70, 200, 150, 14); x.fill(); x.fillStyle = "#fff"; x.textAlign = "left"; x.font = "800 14px system-ui";
      x.fillText("🌽🍅🥕🍆  olgun: +10", 594, 100); x.fillText("🌟  altın ürün: +40", 594, 128); x.fillStyle = "#ff8a8a"; x.fillText("🌿 kırmızı çerçeve: -15", 594, 156);
      x.fillStyle = "#ffd65a"; x.fillText(`🔥 seri: ${seri}`, 594, 190);
      x.textAlign = "center"; x.fillStyle = "#0b1220ee"; x.beginPath(); x.roundRect(W / 2 - 130, 8, 260, 40, 12); x.fill(); x.fillStyle = "#fff"; x.font = "900 20px system-ui";
      x.fillText(`🌾 ${skor}   ⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 35);
      if (sure <= 0) { DUR(); bitir(skor, "🌾 Hasat bitti!"); }
    });
  }

  // ---------- 5) GÖKDELEN (inşaat): kayan katı tam zamanında bırak
  function gokdelen(alan, z, bitir) {
    const W = 800, Hh = 400, { c, x } = tuval(alan, W, Hh), KH = 30;
    const hiz0 = [0, 170, 220, 280, 340][z];
    let katlar = [{ x: 300, w: 200 }], akt = { x: 0, w: 200, yon: 1 }, hiz = hiz0, skor = 0, sure = 60, bitti = false, kamera = 0, parca = [], mesaj = "Dokun / BOŞLUK: katı bırak!", mt = 2, seri = 0, ruzgar = 0;
    const renkler = ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f", "#4cc9f0", "#9b5de5", "#f15bb5"];
    const birak = () => {
      if (bitti) return;
      const alt = katlar[katlar.length - 1], sol = Math.max(akt.x, alt.x), sag = Math.min(akt.x + akt.w, alt.x + alt.w), w = sag - sol;
      if (w <= 0) { parca.push({ x: akt.x, y: katlar.length, w: akt.w, vy: 0, d: 0 }); bitti = true; mesaj = "Kat düştü! 💥"; mt = 2; setTimeout(() => { DUR(); bitir(skor, `🏗️ ${katlar.length - 1} katlı gökdelen!`); }, 1300); return; }
      const tam = Math.abs(akt.x - alt.x) < 6;
      if (tam) { seri++; katlar.push({ x: alt.x, w: Math.min(220, alt.w + (seri >= 3 ? 8 : 0)) }); skor += 15; mesaj = seri >= 3 ? `MÜKEMMEL x${seri}! Kat genişledi` : "MÜKEMMEL! +15"; }
      else { seri = 0; if (akt.x < alt.x) parca.push({ x: akt.x, y: katlar.length, w: alt.x - akt.x, vy: 0, d: -1 }); else parca.push({ x: sag, y: katlar.length, w: akt.x + akt.w - sag, vy: 0, d: 1 });
        katlar.push({ x: sol, w }); skor += 10; mesaj = "+10"; }
      mt = .9; const s = katlar[katlar.length - 1]; akt = { x: katlar.length % 2 ? -s.w : W, w: s.w, yon: katlar.length % 2 ? 1 : -1 }; hiz = Math.min(hiz0 * 1.9, hiz + 6);
    };
    c.onpointerdown = e => { e.preventDefault(); birak(); };
    const kb = e => { if (e.key === " ") { e.preventDefault(); birak(); } }; addEventListener("keydown", kb);
    DUR = dongu(dt => {
      const t = performance.now() / 1000;
      if (!bitti) { sure -= dt; akt.x += akt.yon * hiz * dt; if (akt.x > W - akt.w + 60) akt.yon = -1; if (akt.x < -60) akt.yon = 1; }
      if (sure <= 0 && !bitti) { bitti = true; DUR(); return bitir(skor, `🏗️ ${katlar.length - 1} katlı gökdelen!`); }
      mt -= dt; const hedefK = Math.max(0, (katlar.length - 7) * KH); kamera += (hedefK - kamera) * Math.min(1, dt * 4);
      const yuk = Math.min(1, kamera / 1500), g = x.createLinearGradient(0, 0, 0, Hh);
      g.addColorStop(0, `rgb(${20 + 80 * (1 - yuk)},${40 + 120 * (1 - yuk)},${90 + 140 * (1 - yuk)})`); g.addColorStop(1, `rgb(${120 + 100 * (1 - yuk)},${170 + 60 * (1 - yuk)},${230})`); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
      if (yuk > .4) for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${(yuk - .4) * Math.abs(Math.sin(t + i))})`; x.fillRect((i * 97) % W, (i * 53) % 200, 2, 2); }
      for (let i = 0; i < 4; i++) { const bx = ((i * 230 + t * 15) % (W + 200)) - 100, by = 60 + i * 40 + kamera * .3 % 300; x.fillStyle = "#ffffffaa"; x.beginPath(); x.arc(bx, by, 18, 0, 7); x.arc(bx + 20, by - 6, 22, 0, 7); x.arc(bx + 42, by, 18, 0, 7); x.fill(); }
      const zemin = Hh - 30 + kamera;
      x.fillStyle = "#3d5a40"; for (let i = 0; i < 12; i++) { const h = 60 + (i * 37) % 90; x.fillRect(i * 70, zemin - h * .6, 60, h); }
      x.fillStyle = "#2b8a3e"; x.fillRect(0, zemin, W, 400);
      const katCiz = (k2, i, y) => { x.fillStyle = renkler[i % renkler.length]; x.fillRect(k2.x, y, k2.w, KH - 2); x.fillStyle = "rgba(255,255,255,.85)";
        for (let p = k2.x + 8; p < k2.x + k2.w - 12; p += 22) x.fillRect(p, y + 7, 12, 12); x.fillStyle = "rgba(0,0,0,.2)"; x.fillRect(k2.x, y + KH - 6, k2.w, 4); };
      katlar.forEach((k2, i) => katCiz(k2, i, zemin - (i + 1) * KH));
      if (!bitti) { const y = zemin - (katlar.length + 1) * KH; katCiz(akt, katlar.length, y);
        x.strokeStyle = "#333"; x.lineWidth = 2; x.beginPath(); x.moveTo(akt.x + akt.w / 2, 0); x.lineTo(akt.x + akt.w / 2, y); x.stroke(); }
      parca = parca.filter(p => p.vy < 2000); for (const p of parca) { p.vy += 900 * dt; p.yy = (p.yy || 0) + p.vy * dt; x.save(); x.translate(p.x + p.w / 2, zemin - (p.y + 1) * KH + p.yy); x.rotate(p.d * p.yy / 200); x.fillStyle = "#888"; x.fillRect(-p.w / 2, 0, p.w, KH - 2); x.restore(); }
      x.fillStyle = "#0b1220ee"; x.beginPath(); x.roundRect(W / 2 - 170, 6, 340, 40, 12); x.fill(); x.fillStyle = "#fff"; x.font = "900 19px system-ui"; x.textAlign = "center";
      x.fillText(`🏗️ ${katlar.length - 1} kat · ⭐ ${skor} · ⏱ ${Math.ceil(Math.max(0, sure))}`, W / 2, 33);
      if (mt > 0) { x.font = "900 26px system-ui"; x.lineWidth = 5; x.strokeStyle = "#0b1220"; x.strokeText(mesaj, W / 2, 90); x.fillStyle = "#ffd65a"; x.fillText(mesaj, W / 2, 90); }
    });
    const eski = DUR; DUR = () => { eski(); removeEventListener("keydown", kb); };
  }

  // ---------- 6) MUTFAK TELAŞI (aşçı): siparişteki malzemeleri sırayla seç
  function mutfak(alan, z, bitir) {
    const W = 800, Hh = 400, { c, x, olc } = tuval(alan, W, Hh);
    const MAL = [["🍞", "Ekmek"], ["🥩", "Köfte"], ["🥬", "Marul"], ["🍅", "Domates"], ["🧀", "Peynir"], ["🧅", "Soğan"], ["🥒", "Turşu"], ["🌶️", "Biber"]];
    const uzun = [0, 3, 4, 5, 6][z], sabir = [0, 14, 11, 9, 7][z];
    let sure = 60, skor = 0, siparis, adim = 0, kalan, efekt = [], musteri = 0, hata = 0, sallan = 0;
    const yeni = () => { siparis = [0, ...Array.from({ length: uzun - 2 }, () => 1 + Math.floor(Math.random() * 7)), 0]; adim = 0; kalan = sabir; musteri++; };
    yeni();
    const KUT = MAL.map((m, i) => ({ x: 40 + (i % 4) * 92, y: 200 + Math.floor(i / 4) * 92, m, i }));
    c.onpointerdown = e => {
      e.preventDefault(); if (sure <= 0) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / olc, py = (e.clientY - r.top) / olc;
      const k2 = KUT.find(b => px > b.x && px < b.x + 84 && py > b.y && py < b.y + 84); if (!k2) return;
      if (k2.i === siparis[adim]) { adim++; efekt.push([k2.x + 42, k2.y, "✔", "#3ddc97", .7]);
        if (adim >= siparis.length) { const v = 10 + uzun * 2 + Math.round(kalan); skor += v; efekt.push([600, 150, "+" + v, "#ffd65a", 1.2]); yeni(); } }
      else { hata++; sallan = .35; skor = Math.max(0, skor - 5); efekt.push([k2.x + 42, k2.y, "✖ -5", "#ff6b6b", .8]); }
    };
    DUR = dongu(dt => {
      const t = performance.now() / 1000; sure -= dt; kalan -= dt; sallan = Math.max(0, sallan - dt);
      if (kalan <= 0) { efekt.push([600, 150, "Müşteri gitti 😤", "#ff6b6b", 1.2]); yeni(); }
      x.fillStyle = "#f6e7cf"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#e9d5b5"; for (let i = 0; i < W; i += 40) for (let j = 0; j < 170; j += 40) if ((i + j) % 80 === 0) x.fillRect(i, j, 40, 40);
      x.fillStyle = "#8b5a2b"; x.fillRect(0, 170, W, 16); x.fillStyle = "#a0522d"; x.fillRect(0, 186, 420, 214);
      for (const b of KUT) { x.fillStyle = "#fff8ec"; x.beginPath(); x.roundRect(b.x, b.y, 84, 84, 14); x.fill(); x.strokeStyle = b.i === siparis[adim] && z === 1 ? "#3ddc97" : "#d9c3a0"; x.lineWidth = 3; x.stroke();
        x.fillStyle = "#000"; x.font = "42px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(b.m[0], b.x + 42, b.y + 38); x.font = "800 11px system-ui"; x.fillStyle = "#5a3a1a"; x.fillText(b.m[1], b.x + 42, b.y + 72); }
      // müşteri + sipariş balonu
      const mx = 600 + Math.sin(sallan * 40) * 8 * (sallan > 0);
      x.fillStyle = "#1f6feb"; x.fillRect(mx - 30, 240, 60, 80); x.fillStyle = "#f1c7a3"; x.beginPath(); x.arc(mx, 215, 30, 0, 7); x.fill();
      x.fillStyle = "#111"; x.beginPath(); x.arc(mx - 10, 210, 4, 0, 7); x.arc(mx + 10, 210, 4, 0, 7); x.fill();
      x.strokeStyle = "#111"; x.lineWidth = 3; x.beginPath(); kalan / sabir > .4 ? x.arc(mx, 222, 10, .2, Math.PI - .2) : x.arc(mx, 236, 10, Math.PI + .2, -.2); x.stroke();
      x.fillStyle = "#fff"; x.beginPath(); x.roundRect(450, 40, 330, 120, 16); x.fill(); x.beginPath(); x.moveTo(580, 160); x.lineTo(600, 185); x.lineTo(610, 160); x.fill();
      x.fillStyle = "#333"; x.font = "800 14px system-ui"; x.textBaseline = "alphabetic"; x.fillText(`Sipariş #${musteri}`, 615, 62);
      const bs = 300 / siparis.length; siparis.forEach((m, i) => { x.globalAlpha = i < adim ? .3 : 1; x.font = `${Math.min(40, bs * .8)}px system-ui`; x.textBaseline = "middle"; x.fillStyle = "#000"; x.fillText(MAL[m][0], 465 + bs * i + bs / 2, 105); if (i === adim) { x.strokeStyle = "#ffd65a"; x.lineWidth = 3; x.strokeRect(465 + bs * i + 4, 80, bs - 8, 50); } x.globalAlpha = 1; });
      x.fillStyle = "#ddd"; x.fillRect(470, 140, 290, 8); x.fillStyle = kalan / sabir > .4 ? "#3ddc97" : "#ff6b6b"; x.fillRect(470, 140, 290 * Math.max(0, kalan / sabir), 8);
      efekt = efekt.filter(e => (e[4] -= dt) > 0); for (const e of efekt) { x.font = "900 24px system-ui"; x.textBaseline = "alphabetic"; x.lineWidth = 4; x.strokeStyle = "#fff"; x.strokeText(e[2], e[0], e[1] - (1 - e[4]) * 40); x.fillStyle = e[3]; x.fillText(e[2], e[0], e[1] - (1 - e[4]) * 40); }
      x.textBaseline = "alphabetic"; x.fillStyle = "#0b1220ee"; x.beginPath(); x.roundRect(40, 8, 330, 40, 12); x.fill(); x.fillStyle = "#fff"; x.font = "900 19px system-ui";
      x.fillText(`🍳 ${skor} · 👥 ${musteri - 1} · ⏱ ${Math.ceil(Math.max(0, sure))}`, 205, 35);
      x.fillStyle = "#5a3a1a"; x.font = "800 13px system-ui"; x.fillText("Siparişteki malzemeleri SOLDAN SAĞA sırayla seç", 205, 150);
      if (sure <= 0) { DUR(); bitir(skor, `🍳 ${musteri - 1} müşteri doyurdun!`); }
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
    ["Ay'a ilk ayak basan insan kimdir?", ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "Galileo"]],
    ["Bir üçgenin iç açılarının toplamı kaç derecedir?", ["180", "90", "360", "270"]],
    ["Hangi organ vücudumuzda kanı temizler?", ["Böbrek", "Mide", "Kalp", "Akciğer"]],
    ["Türkiye kaç ile sahiptir?", ["81", "79", "80", "82"]],
    ["Hangi gezegen 'Kızıl Gezegen' olarak bilinir?", ["Mars", "Venüs", "Merkür", "Jüpiter"]],
    ["Dünya'nın en uzun nehri genelde hangisi kabul edilir?", ["Nil", "Fırat", "Tuna", "Ren"]],
    ["Bir yılda kaç mevsim vardır?", ["4", "2", "3", "6"]],
    ["Hangi hayvan yumurtlayan bir memelidir?", ["Ornitorenk", "Kedi", "At", "Yunus"]],
    ["Suyun kimyasal formülü nedir?", ["H2O", "CO2", "O2", "NaCl"]],
    ["Türkiye'nin en yüksek dağı hangisidir?", ["Ağrı Dağı", "Erciyes", "Uludağ", "Palandöken"]],
    ["Bir düzine kaç tanedir?", ["12", "10", "6", "20"]],
    ["Hangi renk ana renklerden biri değildir?", ["Yeşil", "Kırmızı", "Mavi", "Sarı"]],
    ["İnsan vücudunda kaç kemik vardır (yetişkin)?", ["206", "106", "300", "150"]],
    ["Hangi kıta en kalabalıktır?", ["Asya", "Avrupa", "Afrika", "Amerika"]],
    ["Fotoğraf makinesinin icadında önemli adı olan bilim insanı?", ["İbn-i Heysem", "Newton", "Edison", "Tesla"]],
    ["Ampulü yaygınlaştıran mucit kimdir?", ["Thomas Edison", "Graham Bell", "Marconi", "Watt"]],
    ["Hangi hayvan çölde uzun süre susuz kalabilir?", ["Deve", "Fil", "Zürafa", "Aslan"]],
    ["Kan grubu hangi organla ilgilidir?", ["Kan hücreleri", "Saç", "Tırnak", "Diş"]],
    ["Bir kilometre kaç metredir?", ["1000", "100", "10", "10000"]],
    ["Hangi spor dalında 'smaç' yapılır?", ["Voleybol", "Yüzme", "Atletizm", "Golf"]],
    ["Deprem sonrası binadan çıkarken ne kullanılmaz?", ["Asansör", "Merdiven", "Kapı", "Koridor"]],
    ["Yangında dumanlı ortamda nasıl ilerlenir?", ["Eğilerek / emekleyerek", "Koşarak", "Zıplayarak", "Dik yürüyerek"]],
    ["Güneş hangi yönden doğar?", ["Doğu", "Batı", "Kuzey", "Güney"]],
    ["Hangi alet depremleri ölçer?", ["Sismograf", "Termometre", "Barometre", "Pusula"]],
    ["İstanbul'un fethi hangi yılda oldu?", ["1453", "1071", "1923", "1299"]],
    ["Türkiye Cumhuriyeti hangi yıl kuruldu?", ["1923", "1920", "1938", "1919"]],
    ["Hangi hayvan en hızlı koşan kara hayvanıdır?", ["Çita", "At", "Aslan", "Tavşan"]],
    ["Gökyüzü neden mavi görünür?", ["Işığın saçılması", "Denizin yansıması", "Bulutlar", "Ozon rengi"]],
    ["Ada Medeniyeti'nde yöneticiler hangi işaretle gösterilir?", ["👑 Taç", "⭐ Yıldız", "🔥 Ateş", "💎 Elmas"]],
    ["Ada Medeniyeti'nde sorun olunca sohbete ne yazılır?", ["@adminhelp", "@yardim", "#sos", "!admin"]],
  ].filter(s => s.length === 2);
  function bilgi(alan, z, bitir) {
    const n = 10, sec = [...SORULAR].sort(() => Math.random() - .5).slice(0, n), sn = [0, 15, 12, 9, 7][z];
    let i = 0, skor = 0, dogru = 0, kalan = sn, zam = null, seri = 0;
    const goster = () => {
      if (i >= n) { clearInterval(zam); DUR = null; return bitir(skor, `🧠 ${dogru}/${n} doğru`); }
      const [s, c] = sec[i], dk = c[0], kar = [...c].sort(() => Math.random() - .5);
      kalan = sn;
      alan.innerHTML = `<div class="bil-ust"><span>Soru ${i + 1}/${n}</span><span>⭐ ${skor}</span><span>${seri >= 2 ? "🔥 " + seri + " seri" : ""}</span><span>⏱ <b id="bz">${kalan}</b></span></div><div class="bil-cub"><i id="bcub" style="width:100%"></i></div><div class="soru">${k(s)}</div><div class="sec">${kar.map(x => `<button>${k(x)}</button>`).join("")}</div>`;
      alan.querySelectorAll(".sec button").forEach(b => b.onclick = () => {
        const ok = b.textContent === dk; b.style.background = ok ? "#1d8a4e" : "#a3263a";
        if (ok) { dogru++; seri++; skor += 10 + Math.round(5 * kalan / sn); }
        else { seri = 0; alan.querySelectorAll(".sec button").forEach(x => { if (x.textContent === dk) x.style.background = "#1d8a4e"; }); }
        alan.querySelectorAll(".sec button").forEach(x => x.disabled = true);
        i++; setTimeout(goster, 900);
      });
    };
    zam = setInterval(() => { if (DIK()) return; kalan--; const e = alan.querySelector("#bz"); if (e) e.textContent = Math.max(0, kalan); const cb = alan.querySelector("#bcub"); if (cb) { cb.style.width = Math.max(0, kalan / sn * 100) + "%"; cb.style.background = kalan / sn > .4 ? "#3ddc97" : "#ff6b6b"; } if (kalan <= 0) { i++; goster(); } }, 1000);
    DUR = () => clearInterval(zam);
    goster();
  }
  window.ADA_OYUN = { ac, lobi: ig => { ac().then(() => lobiGoster(ig)); }, basBasla, basBitir, basHareket };
  const lh = decodeURIComponent(location.hash).match(/^#lobi=@?([a-z0-9._]+)/i);
  if (lh) setTimeout(() => window.ADA_OYUN.lobi(lh[1]), 1200);
})();
