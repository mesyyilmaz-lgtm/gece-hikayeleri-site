// Ada Medeniyeti — hesap, giriş ve Instagram yorum koduyla doğrulama (1. aşama)
// Instagram şifresi ASLA istenmez. Şifre, oyuncunun kendi belirlediği "Ada şifresi"dir; Supabase Auth'ta özetlenmiş (hash) saklanır.
(() => {
  const SB_URL = "https://zcyxeijusplncvgayhus.supabase.co";
  const SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjeXhlaWp1c3BsbmN2Z2F5aHVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzI5MzIsImV4cCI6MjExMjUwODkzMn0.LVRNX0LircuqsYm7Ey9hK9ml-fgxd2l9onRba4yRf8Q";          // herkese açık anahtar (güvenli; yetkiler veritabanı kurallarında)
  const FN = SB_URL + "/functions/v1/hesap";
  const sb = window.supabase.createClient(SB_URL, SB_ANON, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "ada-oturum" } });
  const eposta = ig => `${ig}@oyuncu.adamedeniyeti.com`;
  const temiz = t => (t || "").trim().replace(/^@+/, "").toLowerCase();
  const k = t => (t || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let OYUNCU = null, NABIZ = null;

  // ---------- arayüz iskeleti
  const st = document.createElement("style");
  st.textContent = `
  #hesap-btn { flex:none; font:800 13px system-ui,sans-serif; color:#201200; background:#ffd65a; border:0; padding:7px 12px; border-radius:20px; white-space:nowrap; }
  #hesap-btn.uyari { background:#ff8a3d; color:#fff; }
  #hesap { position:fixed; inset:0; z-index:30; background:#04182acc; display:none; align-items:flex-end; justify-content:center; }
  #hesap .kutu { width:min(520px,100%); max-height:92vh; overflow-y:auto; background:#0b1220; border:3px solid #ffd65a; border-radius:22px 22px 0 0; padding:18px 18px calc(18px + env(safe-area-inset-bottom)); }
  @media (min-width:700px) { #hesap { align-items:center; } #hesap .kutu { border-radius:22px; } }
  #hesap h2 { margin:0 0 6px; color:#ffd65a; font-size:22px; }
  #hesap p { margin:6px 0; font-size:15px; line-height:1.4; font-weight:600; }
  #hesap label { display:block; margin:10px 0 4px; font-weight:800; font-size:14px; }
  #hesap input { width:100%; font-size:17px; font-weight:700; padding:12px 14px; border-radius:14px; border:2px solid #ffffff40; background:#fff; color:#111; outline:none; }
  #hesap input:focus { border-color:#ffd65a; }
  #hesap button.ana { width:100%; margin-top:14px; padding:14px; font:900 16px system-ui,sans-serif; border:0; border-radius:14px; background:#ffd65a; color:#201200; }
  #hesap button.ana:disabled { opacity:.6; }
  #hesap button.ikincil, #hesap a.ikincil { display:block; width:100%; margin-top:8px; padding:12px; font:800 14px system-ui,sans-serif; border:2px solid #ffffff40; border-radius:14px; background:none; color:#fff; text-align:center; text-decoration:none; }
  #hesap .bag { color:#9fd3ff; text-decoration:underline; cursor:pointer; font-weight:800; }
  #hesap .kapat { float:right; background:none; border:0; color:#fff; font-size:26px; font-weight:900; line-height:1; }
  #hesap .kod { font:900 34px ui-monospace,monospace; letter-spacing:3px; text-align:center; background:#ffd65a; color:#201200; border-radius:14px; padding:12px; margin:10px 0; user-select:all; }
  #hesap .hata { background:#5a1020; border:1px solid #ff6b81; color:#ffd7de; padding:9px 12px; border-radius:12px; font-weight:700; margin-top:10px; display:none; }
  #hesap .bilgi { background:#103a2a; border:1px solid #3ddc97; color:#d6ffea; padding:9px 12px; border-radius:12px; font-weight:700; margin-top:10px; }
  #hesap .adim { background:#ffffff10; border-radius:12px; padding:10px 12px; margin:8px 0; font-weight:700; }
  #hesap .rozet { display:inline-block; background:#185cc8; padding:5px 10px; border-radius:10px; font-weight:800; margin:3px 4px 3px 0; font-size:14px; }
  #hesap .rozet.y { background:linear-gradient(90deg,#7b2ff7,#c32bac); } #hesap .rozet.u { background:#c8501e; }
  #hesap .not { color:#9aa4b2; font-size:12.5px; }`;
  document.head.appendChild(st);
  const kap = document.createElement("div"); kap.id = "hesap"; kap.innerHTML = `<div class="kutu"></div>`;
  document.body.appendChild(kap);
  const kutu = kap.querySelector(".kutu");
  kap.addEventListener("pointerdown", e => { if (e.target === kap) kapat(); });
  const btn = document.createElement("button"); btn.id = "hesap-btn"; btn.textContent = "👤 Giriş / Kayıt"; btn.onclick = () => ac();
  const bar = document.getElementById("ust-dugmeler");
  const ekle = () => { const b = document.getElementById("ust-dugmeler"); if (b && !b.contains(btn)) b.prepend(btn); };
  new MutationObserver(ekle).observe(bar, { childList: true }); ekle();

  function kapat() { kap.style.display = "none"; }
  function goster(html) { kutu.innerHTML = `<button class="kapat" aria-label="Kapat">×</button>` + html; kutu.querySelector(".kapat").onclick = kapat; kap.style.display = "flex"; }
  function hataYaz(m) { const h = kutu.querySelector(".hata"); if (h) { h.textContent = m; h.style.display = "block"; } }
  async function fn(govde, jwt) {
    const r = await fetch(FN, { method: "POST", headers: { "Content-Type": "application/json", apikey: SB_ANON, ...(jwt ? { Authorization: "Bearer " + jwt } : {}) }, body: JSON.stringify(govde) });
    let d = {}; try { d = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error(d.mesaj || "Bağlantı sorunu, tekrar dene.");
    return d;
  }
  const meşgul = (b, v, metin) => { b.disabled = v; if (metin) b.textContent = metin; };
  const sonBolum = () => (typeof V !== "undefined" && V && V.bolumler && V.bolumler.length) ? V.bolumler[V.bolumler.length - 1] : { url: "https://www.instagram.com/adamedeniyeti/", ad: "son bölüm" };

  // ---------- ekranlar
  function ac() { OYUNCU ? (OYUNCU.dogrulandi ? profil() : dogrulaEkrani()) : giris(); }

  function giris(onIg = "") {
    goster(`<h2>👤 Ada hesabına giriş</h2>
      <p class="not">Instagram şifreni ASLA isteme­yiz. Burada yalnız Ada Medeniyeti için belirlediğin şifre kullanılır.</p>
      <label>Instagram kullanıcı adın</label><input id="h-ig" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="@kullaniciadin" value="${k(onIg)}">
      <label>Ada şifren</label><input id="h-sf" type="password" autocomplete="current-password" placeholder="••••••••">
      <div class="hata"></div>
      <button class="ana" id="h-git">Giriş yap</button>
      <button class="ikincil" id="h-kayit">Hesabım yok — kayıt ol</button>
      <p style="text-align:center;margin-top:12px"><span class="bag" id="h-unut">Şifremi unuttum</span></p>`);
    const b = kutu.querySelector("#h-git");
    const yap = async () => {
      const ig = temiz(kutu.querySelector("#h-ig").value), sf = kutu.querySelector("#h-sf").value;
      if (!ig || !sf) return hataYaz("Kullanıcı adını ve şifreni yaz.");
      meşgul(b, true, "Giriş yapılıyor…");
      const { error } = await sb.auth.signInWithPassword({ email: eposta(ig), password: sf });
      if (error) { meşgul(b, false, "Giriş yap"); return hataYaz("Kullanıcı adı ya da şifre yanlış."); }
      await yukle(); ac();
    };
    b.onclick = yap; kutu.querySelector("#h-sf").onkeydown = e => { if (e.key === "Enter") yap(); };
    kutu.querySelector("#h-kayit").onclick = () => kayit(temiz(kutu.querySelector("#h-ig").value));
    kutu.querySelector("#h-unut").onclick = () => sifreUnut(temiz(kutu.querySelector("#h-ig").value));
  }

  function kayit(onIg = "") {
    goster(`<h2>🏝️ Ada hesabı oluştur</h2>
      <div class="adim">1️⃣ Kullanıcı adını yaz ve bir <b>Ada şifresi</b> belirle (Instagram şifren DEĞİL).</div>
      <div class="adim">2️⃣ Sana verilen kodu Instagram'dan son bölümün altına yorum olarak yaz.</div>
      <div class="adim">3️⃣ "Kontrol et"e bas, hesabın doğrulansın. Evin ve mesleğin hesabına bağlanır.</div>
      <label>Instagram kullanıcı adın</label><input id="h-ig" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="@kullaniciadin" value="${k(onIg)}">
      <label>Ada şifresi (en az 8 karakter)</label><input id="h-sf" type="password" autocomplete="new-password" placeholder="••••••••">
      <label>Ada şifresi (tekrar)</label><input id="h-sf2" type="password" autocomplete="new-password" placeholder="••••••••">
      <div class="hata"></div>
      <button class="ana" id="h-ol">Hesabı oluştur</button>
      <button class="ikincil" id="h-giris">Zaten hesabım var — giriş yap</button>`);
    const b = kutu.querySelector("#h-ol");
    b.onclick = async () => {
      const ig = temiz(kutu.querySelector("#h-ig").value), sf = kutu.querySelector("#h-sf").value, sf2 = kutu.querySelector("#h-sf2").value;
      if (!/^[a-z0-9._]{1,30}$/.test(ig)) return hataYaz("Instagram kullanıcı adını doğru yaz (harf, rakam, nokta, alt çizgi).");
      if (sf.length < 8) return hataYaz("Şifre en az 8 karakter olmalı.");
      if (sf !== sf2) return hataYaz("İki şifre aynı değil.");
      meşgul(b, true, "Oluşturuluyor…");
      try {
        await fn({ islem: "kayit", ig, sifre: sf });
        const { error } = await sb.auth.signInWithPassword({ email: eposta(ig), password: sf });
        if (error) throw new Error("Hesap oluştu ama giriş yapılamadı, giriş ekranından dene.");
        await yukle(); dogrulaEkrani();
      } catch (e) { meşgul(b, false, "Hesabı oluştur"); hataYaz(e.message); }
    };
    kutu.querySelector("#h-giris").onclick = () => giris(temiz(kutu.querySelector("#h-ig").value));
  }

  function dogrulaEkrani(mesaj = "") {
    const sbo = sonBolum();
    goster(`<h2>✅ Hesabını doğrula</h2>
      <p>Bu kodu <b>@${k(OYUNCU.ig)}</b> hesabından, Ada Medeniyeti'nin <b>son bölümüne yorum</b> olarak yaz:</p>
      <div class="kod" id="h-kod">${k(OYUNCU.dogrulama_kodu)}</div>
      <button class="ikincil" id="h-kopya">📋 Kodu kopyala</button>
      <a class="ikincil" href="${sbo.url}" target="_blank" rel="noopener">▶ Son bölümü aç ve yorum yaz</a>
      <p class="not">Kodu yalnız @${k(OYUNCU.ig)} hesabının sahibi yazabilir; böylece başkası senin adınla hesap açamaz. Doğrulanmayan hesaplar 24 saatte silinir.</p>
      ${mesaj ? `<div class="bilgi">${mesaj}</div>` : ""}<div class="hata"></div>
      <button class="ana" id="h-kontrol">Yorumu yazdım — kontrol et</button>
      <p style="text-align:center;margin-top:12px"><span class="bag" id="h-yenikod">Yeni kod al</span> · <span class="bag" id="h-cik">Çıkış yap</span></p>`);
    kutu.querySelector("#h-kopya").onclick = async () => { try { await navigator.clipboard.writeText(OYUNCU.dogrulama_kodu); kutu.querySelector("#h-kopya").textContent = "✔ Kopyalandı"; } catch (e) {} };
    kutu.querySelector("#h-cik").onclick = cikis;
    kutu.querySelector("#h-yenikod").onclick = async () => { const { data } = await sb.rpc("yeni_kod"); if (data) { OYUNCU.dogrulama_kodu = data; dogrulaEkrani("Yeni kod hazır. Bu kodu yaz."); } };
    const b = kutu.querySelector("#h-kontrol");
    b.onclick = async () => {
      meşgul(b, true, "Yorumlar kontrol ediliyor…");
      try {
        const { data: { session } } = await sb.auth.getSession();
        const d = await fn({ islem: "dogrula" }, session.access_token);
        if (d.dogrulandi) { await yukle(); profil("🎉 Hesabın doğrulandı! Artık Ada'nın resmî oyuncususun."); }
        else { meşgul(b, false, "Yorumu yazdım — kontrol et"); hataYaz("Kodu içeren yorumunu henüz bulamadım. Yorumun gönderildiyse 20 saniye sonra tekrar dene."); }
      } catch (e) { meşgul(b, false, "Yorumu yazdım — kontrol et"); hataYaz(e.message); }
    };
  }

  async function profil(mesaj = "") {
    const { data: p } = await sb.from("profiller").select("*").eq("id", OYUNCU.id).maybeSingle();
    const rol = OYUNCU.rol === "sahip" ? `<span class="rozet y">👑 ADA KURUCUSU</span>` : OYUNCU.rol === "yonetici" ? `<span class="rozet y">👑 ADA YÖNETİCİSİ</span>` : "";
    const ev = p && p.x != null;
    goster(`<h2>👤 @${k(OYUNCU.ig)}</h2>
      ${mesaj ? `<div class="bilgi">${mesaj}</div>` : ""}
      <p>${rol}<span class="rozet">✅ Doğrulanmış oyuncu</span>${p && p.meslek ? `<span class="rozet">💼 ${k(p.meslek)}</span>` : ""}${p && p.mahalle ? `<span class="rozet">🏠 ${k(p.mahalle)}</span>` : ""}</p>
      ${ev ? "" : `<p class="not">Haritada henüz evin yok. Son bölüme "takip ettim + istediğin meslek" yorumu yaz; bir sonraki güncellemede evin burada olur.</p>`}
      <p class="not">Hesap: ${new Date(OYUNCU.olusturma).toLocaleDateString("tr")} · ${p && p.vatandas_kayit ? "Vatandaşlık: " + new Date(p.vatandas_kayit).toLocaleDateString("tr") : ""}</p>
      ${ev ? `<button class="ana" id="h-ev">${OYUNCU.rol === "sahip" ? "🏰 Villama git" : "🏠 Haritada evime git"}</button>` : ""}
      <div class="adim">🎮 Oyunlar, puanlar, mağaza ve lobi sıradaki aşamalarda bu hesaba eklenecek.</div>
      <button class="ikincil" id="h-cik">Çıkış yap</button>`);
    kutu.querySelector("#h-cik").onclick = cikis;
    const evb = kutu.querySelector("#h-ev");
    if (evb) evb.onclick = () => { kapat(); if (OYUNCU.rol === "sahip" && typeof olayVilla === "function") return olayVilla(); const e = V.evler.find(x => x.a.toLowerCase() === "@" + OYUNCU.ig); if (e) bul(e); };
  }

  function sifreUnut(onIg = "") {
    goster(`<h2>🔑 Şifreni sıfırla</h2>
      <p>Kullanıcı adını yaz; sana bir kod vereceğiz. Kodu o hesaptan son bölüme yorum olarak yazınca yeni şifreni belirleyebilirsin.</p>
      <label>Instagram kullanıcı adın</label><input id="h-ig" autocapitalize="none" spellcheck="false" placeholder="@kullaniciadin" value="${k(onIg)}">
      <div class="hata"></div><button class="ana" id="h-iste">Kod al</button>
      <button class="ikincil" id="h-geri">Girişe dön</button>`);
    kutu.querySelector("#h-geri").onclick = () => giris(temiz(kutu.querySelector("#h-ig").value));
    const b = kutu.querySelector("#h-iste");
    b.onclick = async () => {
      const ig = temiz(kutu.querySelector("#h-ig").value); if (!ig) return hataYaz("Kullanıcı adını yaz.");
      meşgul(b, true, "Hazırlanıyor…");
      try { const d = await fn({ islem: "sifre_iste", ig }); sessionStorage.setItem("ada-sifirla", JSON.stringify({ ig, ...d })); sifreYeni(); }
      catch (e) { meşgul(b, false, "Kod al"); hataYaz(e.message); }
    };
  }
  function sifreYeni() {
    const r = JSON.parse(sessionStorage.getItem("ada-sifirla") || "null"); if (!r) return sifreUnut();
    const sbo = sonBolum();
    goster(`<h2>🔑 Yeni şifre</h2>
      <p>Bu kodu <b>@${k(r.ig)}</b> hesabından son bölüme yorum olarak yaz (1 saat geçerli):</p>
      <div class="kod">${k(r.kod)}</div>
      <a class="ikincil" href="${sbo.url}" target="_blank" rel="noopener">▶ Son bölümü aç ve yorum yaz</a>
      <label>Yeni Ada şifresi (en az 8 karakter)</label><input id="h-sf" type="password" autocomplete="new-password">
      <label>Yeni şifre (tekrar)</label><input id="h-sf2" type="password" autocomplete="new-password">
      <div class="hata"></div><button class="ana" id="h-yenile">Yorumu yazdım — şifremi değiştir</button>`);
    const b = kutu.querySelector("#h-yenile");
    b.onclick = async () => {
      const sf = kutu.querySelector("#h-sf").value, sf2 = kutu.querySelector("#h-sf2").value;
      if (sf.length < 8) return hataYaz("Şifre en az 8 karakter olmalı."); if (sf !== sf2) return hataYaz("İki şifre aynı değil.");
      meşgul(b, true, "Yorumlar kontrol ediliyor…");
      try {
        const d = await fn({ islem: "sifre_yenile", ig: r.ig, nonce: r.nonce, sifre: sf });
        if (!d.yenilendi) { meşgul(b, false, "Yorumu yazdım — şifremi değiştir"); return hataYaz("Kodu içeren yorumunu henüz bulamadım. Biraz sonra tekrar dene."); }
        sessionStorage.removeItem("ada-sifirla");
        await sb.auth.signInWithPassword({ email: eposta(r.ig), password: sf }); await yukle(); profil("🔑 Şifren değiştirildi ve giriş yapıldı.");
      } catch (e) { meşgul(b, false, "Yorumu yazdım — şifremi değiştir"); hataYaz(e.message); }
    };
  }

  async function cikis() { await sb.auth.signOut(); OYUNCU = null; guncelle(); kapat(); }

  // ---------- oturum
  async function yukle() {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { OYUNCU = null; guncelle(); return; }
    const { data } = await sb.from("oyuncular").select("id,ig,dogrulandi,dogrulama_kodu,rol,olusturma").eq("id", session.user.id).maybeSingle();
    OYUNCU = data || null; guncelle();
  }
  function guncelle() {
    btn.classList.toggle("uyari", !!(OYUNCU && !OYUNCU.dogrulandi));
    btn.textContent = !OYUNCU ? "👤 Giriş / Kayıt" : OYUNCU.dogrulandi ? (OYUNCU.rol !== "oyuncu" ? "👑 @" : "👤 @") + OYUNCU.ig : "⚠️ Doğrula";
    clearInterval(NABIZ);
    if (OYUNCU && OYUNCU.dogrulandi) { sb.rpc("buradayim"); NABIZ = setInterval(() => document.visibilityState === "visible" && sb.rpc("buradayim"), 60000); }
  }
  sb.auth.onAuthStateChange((olay) => { if (olay === "SIGNED_OUT") { OYUNCU = null; guncelle(); } });
  window.ADA_HESAP = { ac, sb, oyuncu: () => OYUNCU };
  yukle();
})();
