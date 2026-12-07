/* =====================================================
   ARC.BIAS - script.js (dipakai bersama oleh semua halaman)
   Pengaturan toko, grup, member, kategori, harga, dan ulasan ada di bagian PUSAT PENGATURAN.
   Daftar foto produk ada di images.js (dimuat sebelum file ini).
   ===================================================== */
/* =====================================================
   PUSAT PENGATURAN – EDIT BAGIAN INI UNTUK UBAH ISI TOKO
   ===================================================== */
const SHOP={
  nama:"ARC.BIAS",
  wa:"6282147586091",              // nomor WhatsApp toko (format 62, tanpa + atau 0 di depan)
  tiktok:"https://www.tiktok.com/@arc.biass",
  ig:"https://www.instagram.com/arc.biass",   // Instagram (kosongkan jika tidak dipakai)
  market:"https://shopee.co.id/arc.biass",     // Shopee (kosongkan jika tidak dipakai)
  bayar:["QRIS: admin kirim kode QR lewat chat","Transfer bank / e-wallet: GANTI dengan nomor rekeningmu"],  // tampil setelah pesanan dikirim
  jam:"Setiap hari, 09.00 – 21.00 WIB",
  ongkir:"Ongkir dihitung admin sesuai alamat kamu (JNE, J&T, SiCepat, Shopee Express)."
};
/* Tambah/kurangi grup di sini. Format: [nama, warna] */
const GRUP=[["BabyMonster","#ffb8c8"],["Treasure","#a9d6ff"],["NCT Dream","#b9ecc9"],["CORTIS","#ffe3a1"],["LNGSHOT","#dcc8ff"],["BTS","#c8b8ff"],["BLACKPINK","#ff9fc8"],["aespa","#b3c7ff"],["Boy Next Door","#d6e8a0"],["ATEEZ","#a8e6e0"],["EXO","#e3e3f0"],["SEVENTEEN","#f7c6e0"],["HEARTS2HEARTS","#ffc9e6"],["ILLIT","#f3d6ff"],["IVE","#ffd9f0"],["ENHYPEN","#f5c9a8"],["RIIZE","#ffd8a8"],["TXT","#c9d6ff"],["Stray Kids","#ffb3b3"]];
/* Variasi member per grup. Grup yang belum diisi tidak punya pilihan member. Tambah grup lain dengan format yang sama. */
const MEMBER={
"Treasure":["Hyunsuk","Jihoon","Yoshi","Junkyu","Jaehyuk","Asahi","Doyoung","Haruto","Jeongwoo","Junghwan"],
"BabyMonster":["Ruka","Pharita","Ahyeon","Asa","Rami","Rora","Chiquita"],
"CORTIS":["Martin","James","Juhoon","Seonghyeon","Keonho"],
"NCT Dream":["Jeno","Jaemin","Haechan","Renjun","Chenle","Jisung","Mark"],
"HEARTS2HEARTS":["Jiwoo","Carmen","Yuha","Juun","A-na","Stella","Ian","Ye-on"],
"aespa":["Karina","Giselle","Winter","Ningning"],
"BLACKPINK":["Jisoo","Jennie","Rose","Lisa"],
"BTS":["RM","Taehyung","Jin","Suga","Jimin","J-hope","Jungkook"],
"LNGSHOT":["Woojin","Ohyul","Ryul","Louis"],
"Boy Next Door":["Sungho","Riwoo","Jaehyun","Taesan","Leehan","Woonhak"],
"SEVENTEEN":["S.Coups","Jeonghan","Joshua","Jun","Hoshi","Wonwoo","Woozi","DK","Mingyu","The8","Seungkwan","Vernon","Dino"],
"ENHYPEN":["Jungwon","Jay","Jake","Sunghoon","Sunoo","Ni-ki"],
"TXT":["Soobin","Yeonjun","Beomgyu","Taehyun","Hueningkai"],
"IVE":["Yujin","Gaeul","Rei","Wonyoung","Liz","Leeseo"],
"RIIZE":["Shotaro","Eunseok","Sungchan","Wonbin","Sohee","Anton"],
"ATEEZ":["Hongjoong","Seonghwa","Yunho","Yeosang","San","Mingi","Wooyoung","Jongho"],
"EXO":["Xiumin","Suho","Lay","Baekhyun","Chen","Chanyeol","D.O","Kai","Sehun"],
"Stray Kids":["Bangchan","Lee Know","Changbin","Hyunjin","Han","Felix","Seungmin","I.N"],
"ILLIT":["Yunah","Minju","Moka","Iroha","Wonhee"]
/* Grup yang belum punya member: tambahkan di atas dengan format yang sama */
};
/* Tambah kategori baru (poster, photocard deco, dll) di sini: k=kode, n=nama, p=harga */
/* Subkategori: grup dibagi Girl Group / Boy Group. Grup perempuan didaftar di GIRL, sisanya otomatis Boy Group (cek ALD1) */
const SUB_GRUP=[["girl","Girl Group"],["boy","Boy Group"]];
const GIRL=["BabyMonster","BLACKPINK","aespa","HEARTS2HEARTS","ILLIT","IVE"];
const tipe=g=>GIRL.includes(g)?"girl":"boy";
/* Other Merchandise: isi produk di sini. Contoh: {nama:"Poster BTS A3",sub:"poster",p:25000,d:"Poster glossy A3.",img:"foto/poster-bts.jpg"} (sub: poster / photocard) */
const LAIN=[];
/* Kategori & harga resmi. isi = keterangan isi paket */
const KATEGORI=[
 {k:"keychain",n:"Keychain",p:35000,subs:SUB_GRUP,d:"Gantungan kunci akrilik dua sisi dengan desain lucu. Cocok untuk tas, kunci, dan pouch. Ukuran kurang lebih 5 cm."},
 {k:"pin",n:"Deco Pin",p:21000,isi:"isi 2 pcs / paket",subs:SUB_GRUP,d:"Satu paket berisi 2 pin kecil untuk dekor tas, jaket, topi, dan lanyard. Bebas mix and match."},
 {k:"mirror",n:"Hand Mirror",p:32000,isi:"isi 1 pcs",subs:SUB_GRUP,d:"Satu cermin saku bulat yang pas masuk tas kecil. Gambar tajam dan anti pudar."},
 {k:"other",n:"Other Merchandise",subs:[["poster","Poster"],["photocard","Photocard Deco"]],d:"Merchandise KPop lainnya."}
];
/* Template deskripsi produk. {GRUP} otomatis diganti nama grup (huruf besar), daftar member diambil dari MEMBER. Edit teks di sini untuk mengubah semua produk sekaligus. */
const DESKRIPSI={
 keychain:{judul:"Gantungan Kunci K-POP {GRUP}",intro:"Buat kamu yang suka koleksi merchandise K-POP, khususnya {GRUP}, gantungan kunci ini cocok banget buat nambah koleksi atau dipakai sehari-hari. Desainnya simple dan lucu.",detail:["Bahan: Acrylic tebal","Ukuran: ± 5 cm","Tahan air &amp; awet","Desain cantik dan menarik","Cetakan HD, warna tajam &amp; tidak mudah pudar","Ring gantungan kuat dan tidak mudah lepas"]},
 pin:{judul:"PIN DECO {GRUP}",intro:"Buat kamu yang suka koleksi merchandise K-POP, khususnya {GRUP}, Pin Deco hadir buat menambah koleksi kamu. Desainnya simple dan lucu.",detail:["Ukuran: 44mm","Glossy Lamination","Cetakan HD, warna tajam &amp; tidak mudah pudar"]},
 mirror:{judul:"HANDMIRROR {GRUP}",intro:"Buat kamu yang suka koleksi merchandise K-POP, khususnya {GRUP}, handmirror ini cocok banget buat dibawa traveling, atau sekolah sehari-hari. Desainnya simple dan lucu.",detail:["Glossy Lamination","Cetakan HD, warna tajam &amp; tidak mudah pudar"]}
};
const DESKRIPSI_UMUM={penutup:"Cocok dijadikan hadiah atau pelengkap koleksi merch favorit kamu. Kalau stok masih ada, langsung checkout sebelum kehabisan.",catatan:["Mohon isi alamat lengkap dan nomor HP aktif agar pengiriman berjalan lancar.","Paket dapat dikembalikan kurir jika data tidak jelas.","Kami tidak bertanggung jawab atas keterlambatan atau retur akibat data tidak lengkap."],salam:"Thank you and happy shopping Love!"};
/* ---------- ALAMAT ANTAR HALAMAN (setiap halaman = satu file HTML) ---------- */
const URL_={
 produk:(k,s)=>"product.html"+(k&&k!=="all"?"?k="+k+(s&&s!=="all"?"&s="+s:""):""),
 item:id=>"product.html?item="+encodeURIComponent(id)
};
const PAGE=document.body.dataset.page;
/* Ulasan awal (contoh). Ganti dengan ulasan pembeli asli. s = bintang 1–5, p = id produk (opsional) */
const ULASAN=[
 {n:"h*****1",s:5,t:"Yippiee ganci Romi dan som udah sampaii, lucuu bangett plss lomo nya cakep bangett omoo dikasih free photo id juga thank youu kakk gabakal bosen jajan disini hihihi",m:"Keychain TREASURE",d:"2026-10-14",p:["keychain-treasure"]},
 {n:"is lost",s:5,t:"Jaehyuk dan jeongwo sampai dengan selamat. Terimakasih kakkk",m:"Keychain TREASURE – Jaehyuk dan Jeongwoo",d:"2026-10-13",p:["keychain-treasure"]},
 {n:"l*****l",s:5,t:"gancinya lucu bgt. aku kira kecil ternyata lumayan gede. baguss banget kak, terimakasih",m:"Keychain TREASURE",d:"2026-10-06",p:["keychain-treasure"]},
 {n:"l*****l",s:5,t:"kacanya gede bgt kak, pinya juga lucu banget. dikasih freebies banyak bgt kak. doyoung semua lagi hihihihi. makasih kak",m:"Paket Hand Mirror + Pin Deco TREASURE – Doyoung",d:"2026-10-06",p:["mirror-treasure","pin-treasure"]},
 {n:"f*****",s:5,t:"pin nya lucuu bangett plss, bisa taro di tas dan warnanya juga baguss yeyy, thank you kak",m:"Pin Deco TREASURE – Asahi",d:"2026-09-30",p:["pin-treasure"]},
 {n:"@*****@",s:5,t:"Woah worth it banget si, keychainnya lucu sesuai ekspektasi mana freebiesnya BANYAK BANGET lagi tysm seller",m:"Keychain HEARTS2HEARTS – Jiwoo",d:"2026-09-12",p:["keychain-hearts2hearts"]},
 {n:"smt.a",s:5,t:"Barang sampe dengan selamat. Freebiesnya juga banyak bangett heheee tencuu kakkk",m:"Keychain TREASURE – Yoshi",d:"2026-09-01",p:["keychain-treasure"],u:1},
 {n:"Pembeli Shopee",s:5,t:"Sesuai sama yg di foto, Bakal order lagi sih ini",m:"Keychain TREASURE",d:"2026-09-01",p:["keychain-treasure"],u:1},
 {n:"C*****i",s:5,t:"Designnya unik & lucu terus sesuai kantong harganya",m:"Keychain TREASURE",d:"2026-09-01",p:["keychain-treasure"],u:1},
 {n:"A*****e",s:5,t:"Cuma beli 1 ya karna coba coba aja, harganya juga murah kan, ternyataa lucuu bangggwwweett pliiisss, dikasih freebies jugak, nanti bakal repeat order sih, muaach",m:"Keychain TREASURE",d:"2026-08-30",p:["keychain-treasure"]},
 {n:"vavaull",s:5,t:"LUMASS lucu dan menggemaskan. bahan nya juga baguss, hd pulak dia",m:"Keychain TREASURE",d:"2026-08-30",p:["keychain-treasure"]},
 {n:"n*****y",s:5,t:"Yoshi nya udah sampai dengan selamat, lucuuu bangettt dapet freebies sebanyak ini mana adminnya ramah banget lagii tingkyuu",m:"Keychain TREASURE – Yoshi",d:"2026-08-14",p:["keychain-treasure"],u:1},
 {n:"Pembeli Shopee",s:5,t:"GEMES BANGEETTT SUKAAAAAA!!! Plis jualan terus ya kaakkk, next konser ak mau order banyak buat freebies",m:"Keychain TREASURE",d:"2026-08-08",p:["keychain-treasure"],u:1},
 {n:"Pembeli Shopee",s:5,t:"udh 2× beli disini.. semuanya okee bngtt",m:"Keychain TREASURE – Junkyu",d:"2026-07-15",p:["keychain-treasure"],u:1},
 {n:"Harumii",s:5,t:"bagus, sesuai request aku, makasih kak",m:"Keychain TREASURE – Haruto",d:"2026-06-22",p:["keychain-treasure"]},
 {n:"Pembeli Shopee",s:5,t:"BAGUSSS BGT TERUS PENGIRIMAN NYA CEPET PULA",m:"Keychain TREASURE – Junghwan",d:"2026-06-04",p:["keychain-treasure"],u:1}
];
/* u:1 = ulasan umum tentang toko (ikut tampil di produk lain). p = id produk yang diulas. */
/* ===================================================== */

const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"");
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const $=s=>document.querySelector(s);
const PRODUK=KATEGORI.filter(c=>c.k!=="other").flatMap(c=>GRUP.map(([g,w])=>({id:c.k+"-"+slug(g),k:c.k,kn:c.n,g,w,p:c.p,isi:c.isi||"",sub:tipe(g),d:c.d,nama:c.n+" "+g,m:MEMBER[g]||[]}))).concat(LAIN.map(x=>({id:"other-"+slug(x.nama),k:"other",kn:"Other Merchandise",g:x.nama,w:"#ffd6e5",p:x.p,isi:x.isi||"",sub:x.sub,d:x.d||"",nama:x.nama,m:[]})));
LAIN.forEach(x=>{if(x.img)IMAGES["other-"+slug(x.nama)]=x.img});
const AKTIF=KATEGORI.filter(c=>PRODUK.some(p=>p.k===c.k));
/* Hand mirror NCT Dream: satu foto katalog dipakai untuk semua variasi member */
MEMBER["NCT Dream"].forEach(m=>{IMAGES["mirror-nctdream-"+slug(m)]=IMAGES["mirror-nctdream-all"]});
MEMBER["BTS"].forEach(m=>{IMAGES["mirror-bts-"+slug(m)]=IMAGES["mirror-bts-all"]});
const byId=id=>PRODUK.find(p=>p.id===id);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cart=store.get("arc_cart",{}),mine=store.get("arc_rev",[]),swipers=[],ui={q:1,m:""};

function art(p,m){
 const im=IMAGES[p.id+"-"+slug(m||"")]||IMAGES[p.id];
 if(im)return`<img src="${im}" alt="${p.nama}" loading="lazy">`;
 const w=p.w,t=p.g.length>9?13:16;
 const shape={
  keychain:`<circle cx="100" cy="30" r="14" fill="none" stroke="#8a9bbd" stroke-width="5"/><path d="M100 44v26" stroke="#8a9bbd" stroke-width="4"/><rect x="45" y="70" width="110" height="105" rx="26" fill="#fff"/><rect x="55" y="80" width="90" height="85" rx="20" fill="${w}"/>`,
  mirror:`<rect x="88" y="130" width="24" height="60" rx="12" fill="#fff"/><circle cx="100" cy="85" r="68" fill="#fff"/><circle cx="100" cy="85" r="56" fill="${w}"/>`,
  pin:`<circle cx="100" cy="100" r="72" fill="#fff"/><circle cx="100" cy="100" r="60" fill="${w}"/><circle cx="100" cy="100" r="50" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 5"/>`
 }[p.k]||`<rect x="40" y="40" width="120" height="120" rx="20" fill="${w}"/>`;
 const cy=p.k==="keychain"?128:p.k==="mirror"?90:104;
 return`<svg viewBox="0 0 200 200" role="img" aria-label="${p.nama}"><rect width="200" height="200" fill="#e9f5ff"/>${shape}<text x="100" y="${cy}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${t}" fill="#26365a">${p.g}</text><text x="100" y="${cy+16}" text-anchor="middle" font-size="${m?14:11}" font-weight="${m?700:400}" fill="#26365a" opacity="${m?1:.6}">${m||"ARC.BIAS"}</text></svg>`;
}
function descHTML(p){
 const D=DESKRIPSI[p.k],U=DESKRIPSI_UMUM;
 if(!D)return`<p>${p.d}</p>`;
 const G=p.g.toUpperCase(),t=s=>s.replace(/\{GRUP\}/g,G);
 const ml=p.m.length?(p.m.length>1?p.m.slice(0,-1).join(", ")+", dan "+p.m[p.m.length-1]:p.m[0])+".":"";
 return`<p><b>${t(D.judul)}</b></p><p>${t(D.intro)}</p><h4>Detail Produk:</h4><ul>${D.detail.map(x=>`<li>${x}</li>`).join("")}</ul>${ml?`<h4>Pilihan Member:</h4><p>Tersedia untuk semua member ${G}:</p><p>${ml}</p>`:""}<p>${U.penutup}</p><h4>Catatan Penting:</h4><ul>${U.catatan.map(x=>`<li>${x}</li>`).join("")}</ul><p>${U.salam}</p>`;
}
function card(p){return`<article class="card"><a href="${URL_.item(p.id)}"><div class="art">${art(p)}</div><h3>${p.nama}</h3><div class="meta">${p.kn}${p.m.length?" · "+p.m.length+" member":""}</div></a><div class="price">${rp(p.p)}${p.isi?` <small>/ ${p.isi}</small>`:""}</div>${p.m.length?`<a class="add" href="${URL_.item(p.id)}" style="display:block;text-align:center">Pilih member</a>`:`<button class="add" data-add="${p.id}"><i class="fa-solid fa-plus"></i> Keranjang</button>`}</article>`}
const avg=l=>l.length?(l.reduce((a,b)=>a+b.s,0)/l.length):0;
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));
function revsFor(id){
 const own=mine.filter(r=>r.p===id),spec=ULASAN.filter(r=>(r.p||[]).includes(id)),umum=ULASAN.filter(r=>r.u&&!spec.includes(r));
 return[...own,...spec,...umum];
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const BLN=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const tgl=d=>{const[y,m,k]=d.split("-");return+k+" "+BLN[m-1]+" "+y};
const revCard=r=>`<div class="rev"><div class="who"><div class="av">${esc(r.n[0].toUpperCase())}</div><div><b>${esc(r.n)}</b><div class="stars">${stars(r.s)}</div></div></div><p>${esc(r.t)}</p>${(r.m||r.d)?`<small class="rm">${[r.m?esc(r.m):"",r.d?tgl(r.d):""].filter(Boolean).join(" · ")}</small>`:""}</div>`;
/* ---------- ULASAN: tampil sedikit + See More ---------- */
const RFIRST={u:6,d:3},RSTEP=6,rs={u:6,d:3,id:"",k:"",f:1e9};
const revList=k=>k==="u"?[...mine,...ULASAN]:revsFor(rs.id);
function revBlock(k){
 const l=revList(k),show=l.slice(0,rs[k]),rest=l.length-show.length,f=rs.k===k?rs.f:1e9;
 return`<div class="cols3">${show.map((r,i)=>revCard(r).replace('class="rev"',`class="rev${i>=f?" pop":""}"`)).join("")}</div>${l.length>RFIRST[k]?`<p style="text-align:center;margin-top:16px">${rest>0?`<button class="btn alt" data-rmore="${k}">See More (+${Math.min(RSTEP,rest)})</button>`:`<button class="btn ghost" data-rless="${k}">See Less</button>`}</p>`:""}`;
}


/* ---------- HALAMAN YANG DIRENDER DARI DATA ---------- */
const PAGES={
 produk(arg,arg2){
  const c=KATEGORI.find(x=>x.k===arg);
  cs={k:c?arg:"all",sub:c&&c.subs.some(s=>s[0]===arg2)?arg2:"all",g:"all",q:"",lim:{},fresh:null};
  return`<section><div class="wrap"><h2 class="h2">Semua Produk</h2><p class="sub">Cari langsung atau pilih kategori favoritmu.</p><div class="sb"><i class="fa-solid fa-magnifying-glass"></i><input id="q" type="search" placeholder="Cari grup, member, atau produk…" autocomplete="off" aria-label="Cari produk"></div><div id="cat">${catHTML()}</div></div></section>`;
 },
 item(id){
  const p=byId(id);if(!p)return PAGES.produk();
  const rv=revsFor(id);rs.id=id;rs.d=RFIRST.d;rs.k="";ui.q=1;ui.m="";
  return`<section><div class="wrap"><p class="sub"><a href="product.html">← Semua produk</a></p>
  <div class="detail"><div class="art" id="mart">${art(p)}</div><div>
   <h1 class="h2">${p.nama}</h1><div class="stars">${stars(avg(rv))} <span style="color:var(--soft);font-size:.9rem">(${rv.length} ulasan)</span></div>
   <div class="bigp" style="margin:10px 0">${rp(p.p)}<small style="font-size:1rem;color:var(--soft);font-family:Nunito,sans-serif">${p.isi?" / "+p.isi:""}</small></div>
   ${p.m.length?`<h3>Pilih member</h3><div class="chips" id="mem" style="margin:8px 0 16px">${p.m.map(m=>`<button class="chip" data-m="${m}" data-mp="${p.id}">${m}</button>`).join("")}</div>`:""}
   <h3>Deskripsi</h3><div class="desc">${descHTML(p)}</div>
   <div class="qty"><button data-q="-1" aria-label="Kurangi">−</button><span id="qv">1</span><button data-q="1" aria-label="Tambah">+</button></div>
   <p style="margin-top:16px"><button class="btn" data-addq="${p.id}">Masukkan keranjang</button> <button class="btn alt" data-buy="${p.id}">Beli langsung</button></p>
  </div></div>
  <div style="margin-top:44px"><h2 class="h2">Ulasan produk</h2><p class="sub">${ULASAN.some(r=>(r.p||[]).includes(id))?"Dari pembeli "+p.nama+".":"Ulasan pembeli ARC.BIAS."}</p><div id="rv-d">${revBlock("d")}</div>
   <div class="box" style="margin-top:22px"><h3>Tulis ulasanmu</h3><form class="form" id="rf" data-p="${p.id}"><input name="n" placeholder="Nama kamu" required maxlength="24"><select name="s"><option value="5">★★★★★ Suka banget</option><option value="4">★★★★ Bagus</option><option value="3">★★★ Biasa</option><option value="2">★★ Kurang</option><option value="1">★ Kecewa</option></select><textarea name="t" rows="3" placeholder="Ceritakan pengalamanmu" required maxlength="300"></textarea><button class="btn">Kirim ulasan</button></form></div></div>
  </div></section>`;
 }
};
/* ---------- CHECKOUT ---------- */
const lines=()=>Object.keys(cart).filter(k=>cart[k]>0&&byId(k.split("|")[0])).map(k=>{const[i,m]=k.split("|"),p=byId(i);return{k,p,m,nama:p.nama+(m?" – "+m:"")+(p.isi?" ("+p.isi+")":""),q:cart[k],h:p.p,s:p.p*cart[k]}});
const sum=l=>l.reduce((a,b)=>a+b.s,0);
PAGES.checkout=()=>{
 const l=lines();
 if(!l.length)return`<section><div class="wrap"><h2 class="h2">Checkout</h2><p class="sub">Keranjangmu masih kosong.</p><a class="btn" href="product.html">Pilih produk</a></div></section>`;
 return`<section><div class="wrap"><h2 class="h2">Checkout</h2><p class="sub">Isi data pengiriman. Pesananmu dikirim ke admin lewat WhatsApp.</p>
 <div class="co"><form class="form" id="cf" style="max-width:none">
  <div><label for="n">Nama penerima</label><input id="n" name="n" required maxlength="40"></div>
  <div><label for="hp">Nomor WhatsApp</label><input id="hp" name="hp" required inputmode="tel" pattern="[0-9+ ]{9,16}" placeholder="08xxxxxxxxxx"></div>
  <div><label for="al">Alamat lengkap</label><textarea id="al" name="alamat" rows="3" required maxlength="250" placeholder="Jalan, RT/RW, kelurahan, kecamatan"></textarea></div>
  <div><label for="ko">Kota/Kabupaten dan kode pos</label><input id="ko" name="kota" required maxlength="60"></div>
  <div><label for="ek">Ekspedisi</label><select id="ek" name="ekspedisi"><option>JNE</option><option>J&amp;T</option><option>SiCepat</option><option>Shopee Express</option></select></div>
  <div><label for="by">Metode pembayaran</label><select id="by" name="bayar"><option>QRIS</option><option>Transfer bank</option><option>E-wallet (DANA / OVO / GoPay)</option></select></div>
  <div><label for="ct">Catatan (opsional)</label><input id="ct" name="catatan" maxlength="120"></div>
  <button class="btn">Kirim pesanan</button></form>
 <div class="box"><h3>Ringkasan pesanan</h3>${l.map(x=>`<div class="sum"><span>${x.nama} ×${x.q}</span><b>${rp(x.s)}</b></div>`).join("")}<div class="sum"><span>Ongkir</span><span>dihitung admin</span></div><div class="sum" style="border:0"><b>Total barang</b><b class="bigp" style="font-size:1.4rem">${rp(sum(l))}</b></div><p class="sub" style="margin:8px 0 0;font-size:.9rem">${SHOP.ongkir}</p></div></div></div></section>`;
};
function invoice(o){
 const J=window.jspdf;if(!J)return toast("Plugin invoice belum termuat, cek internet");
 const doc=new J.jsPDF(),c=s=>String(s).replace(/–/g,"-");let y=20;
 doc.setFontSize(18);doc.text("ARC.BIAS - Invoice",14,y);y+=9;
 doc.setFontSize(10);doc.text("No: "+o.no+"   Tanggal: "+o.tgl,14,y);y+=7;
 doc.text(c("Penerima: "+o.d.n+" ("+o.d.hp+")"),14,y);y+=6;
 const al=doc.splitTextToSize(c("Alamat: "+o.d.alamat+", "+o.d.kota),180);doc.text(al,14,y);y+=al.length*5+3;
 doc.text("Ekspedisi: "+o.d.ekspedisi+"   Pembayaran: "+c(o.d.bayar),14,y);y+=10;
 o.l.forEach(x=>{doc.text(c(x.nama)+" x"+x.q,14,y);doc.text(rp(x.s),196,y,{align:"right"});y+=6});
 y+=4;doc.setFontSize(12);doc.text("Total barang (belum ongkir)",14,y);doc.text(rp(o.tot),196,y,{align:"right"});
 doc.setFontSize(9);doc.text("Terima kasih telah belanja di ARC.BIAS!",14,y+14);
 doc.save(o.no+".pdf");
}
function placeOrder(f){
 const l=lines(),d=Object.fromEntries(f),tot=sum(l);
 const no="ARC-"+new Date().toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.floor(1000+Math.random()*9000);
 const o={no,d,l:l.map(({nama,q,h,s})=>({nama,q,h,s})),tot,tgl:new Date().toLocaleString("id-ID")};
 Swal.fire({title:"Kirim pesanan?",html:`<div style="text-align:left">${l.map(x=>`${x.nama} ×${x.q}`).join("<br>")}<hr><b>Total barang ${rp(tot)}</b><br><small>Ongkir menyusul dari admin</small></div>`,showCancelButton:true,confirmButtonText:"Ya, kirim ke WhatsApp",cancelButtonText:"Cek lagi",confirmButtonColor:"#ff8fb7"}).then(r=>{
  if(!r.isConfirmed)return;
  const all=store.get("arc_orders",[]);all.unshift(o);store.set("arc_orders",all);
  const msg=`Halo ARC.BIAS, saya mau pesan (No. ${no}):\n${o.l.map(x=>`- ${x.nama} x${x.q} = ${rp(x.s)}`).join("\n")}\n\nTotal barang: ${rp(tot)}\nNama: ${d.n}\nWhatsApp: ${d.hp}\nAlamat: ${d.alamat}, ${d.kota}\nEkspedisi: ${d.ekspedisi}\nPembayaran: ${d.bayar}\nCatatan: ${d.catatan||"-"}`;
  window.open(`https://wa.me/${SHOP.wa}?text=${encodeURIComponent(msg)}`,"_blank");
  cart={};drawCart();
  Swal.fire({icon:"success",title:"Pesanan "+no,html:"WhatsApp sudah terbuka. Kirim pesannya, lalu bayar sesuai arahan admin.<br><br><small>"+SHOP.bayar.join("<br>")+"</small>",showDenyButton:true,denyButtonText:"Unduh invoice PDF",confirmButtonText:"Selesai",confirmButtonColor:"#ff8fb7",denyButtonColor:"#8ec5f5"}).then(x=>{if(x.isDenied)invoice(o);location.href="index.html"});
 });
}
/* ---------- KATALOG: filter + Show More ---------- */
const FIRST=4,STEP=8;   // tampil awal 4 produk per kategori, tiap klik Show More bertambah 8
let cs={k:"all",sub:"all",g:"all",q:"",lim:{},fresh:null};
const hay=p=>(p.nama+" "+p.g+" "+p.m.join(" ")+" "+p.kn).toLowerCase();
const filt=c=>PRODUK.filter(p=>p.k===c.k&&(cs.sub==="all"||p.sub===cs.sub)&&(cs.g==="all"||p.g===cs.g)&&(!cs.q||cs.q.toLowerCase().split(/\s+/).every(w=>hay(p).includes(w))));
const chip=(on,a,x)=>`<button class="chip ${on?"on":""}" aria-pressed="${on}" ${a}>${on?"✓ ":""}${x}</button>`;
function catHTML(){
 const cur=KATEGORI.find(c=>c.k===cs.k),cats=cur?[cur]:KATEGORI;
 const subs=cur?cur.subs:[],grps=cur&&cur.k!=="other"?GRUP.filter(([g])=>cs.sub==="all"||tipe(g)===cs.sub):[];
 let h=`<div class="chips scroll">${chip(!cur,'data-k="all"',"All Products")}${KATEGORI.map(c=>chip(cs.k===c.k,`data-k="${c.k}"`,c.n)).join("")}</div>`;
 if(subs.length)h+=`<div class="chips scroll">${chip(cs.sub==="all",'data-s="all"',"Semua")}${subs.map(([s,n])=>chip(cs.sub===s,`data-s="${s}"`,n)).join("")}</div>`;
 if(grps.length)h+=`<div class="gsel"><label for="gs">Grup</label><select id="gs"><option value="all">Semua grup (${grps.length})</option>${grps.map(([g])=>`<option ${cs.g===g?"selected":""}>${g}</option>`).join("")}</select></div>`;
 const body=cats.map(c=>{
  const l=filt(c),n=cs.lim[c.k]||FIRST,show=l.slice(0,n),rest=l.length-show.length,f=cs.fresh&&cs.fresh.k===c.k?cs.fresh.from:1e9;
  const empty=PRODUK.some(p=>p.k===c.k)?"Belum ada produk untuk pilihan ini.":`Koleksi ${c.n} segera hadir. Mau request? <a href="https://wa.me/${SHOP.wa}?text=${encodeURIComponent("Halo ARC.BIAS, saya mau request "+c.n)}" target="_blank" rel="noopener"><b>Chat admin</b></a>`;
  if(cs.q&&!l.length)return"";
  return`<div class="catsec"><div class="row"><h3 class="h2" style="font-size:1.5rem">${c.n}</h3><span class="sub" style="margin:0">${l.length?`Menampilkan ${show.length} dari ${l.length} produk`:""}</span></div>
  ${l.length?`<div class="grid">${show.map((p,i)=>card(p).replace('class="card"',`class="card${i>=f?" pop":""}"`)).join("")}</div>`:`<div class="box">${empty}</div>`}
  ${l.length>FIRST?`<p style="text-align:center;margin-top:16px">${rest>0?`<button class="btn alt" data-more="${c.k}">Show More (+${Math.min(STEP,rest)})</button>`:`<button class="btn ghost" data-less="${c.k}">Show Less</button>`}</p>`:""}</div>`;
 }).join("");
 return h+(body||(cs.q?`<div class="box" style="margin-top:20px">Tidak ada hasil untuk “${cs.q.replace(/[<>&"]/g,"")}”. Coba nama grup atau member lain.</div>`:""));
}
const drawCat=()=>{$("#cat").innerHTML=catHTML()};
/* ---------- KERANJANG ---------- */
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),1800)}
function drawCart(){
 const l=lines();
 $("#cc").textContent=l.reduce((a,b)=>a+b.q,0);
 $("#items").innerHTML=l.length?l.map(x=>`<div class="ci"><div class="art">${art(x.p,x.m)}</div><div><b>${x.nama}</b><br>${rp(x.h)}</div><div class="qty"><button data-c="${x.k}" data-d="-1">−</button><span>${x.q}</span><button data-c="${x.k}" data-d="1">+</button></div></div>`).join(""):`<p class="sub">Keranjangmu masih kosong. Yuk pilih bias dulu!</p>`;
 $("#tot").textContent=rp(sum(l));
 store.set("arc_cart",cart);
}
function add(id,n=1,m=""){const k=id+(m?"|"+m:"");cart[k]=(cart[k]||0)+n;drawCart();toast("Masuk keranjang: "+byId(id).nama+(m?" – "+m:""))}
function openC(o){$("#drawer").classList.toggle("open",o);$("#veil").classList.toggle("on",o)}
document.addEventListener("click",e=>{
 const t=e.target.closest("button,a");if(!t)return;
 if(t.classList.contains("ddt")&&(matchMedia("(max-width:860px)").matches||!matchMedia("(hover:hover)").matches)){e.preventDefault();t.parentElement.classList.toggle("open");return}
 if(t.closest("#nav")&&t.tagName==="A"){$("#nav").classList.remove("open");document.querySelectorAll(".dd.open").forEach(d=>d.classList.remove("open"));t.blur()}
 if(t.id==="sbtn"){$("#nav").classList.remove("open");const q=$("#q");if(q)q.focus();else location.href="product.html?cari=1"}
 if(t.dataset.add)add(t.dataset.add);
 if(t.dataset.addq||t.dataset.buy){const id=t.dataset.addq||t.dataset.buy;if(byId(id).m.length&&!ui.m)return toast("Pilih member dulu ya");add(id,ui.q,ui.m);ui.q=1;if($("#qv"))$("#qv").textContent=1;if(t.dataset.buy)location.href="checkout.html"}
 if(t.dataset.m){ui.m=t.dataset.m;document.querySelectorAll("#mem .chip").forEach(c=>c.classList.toggle("on",c===t));$("#mart").innerHTML=art(byId(t.dataset.mp),ui.m)}
 if(t.dataset.q){ui.q=Math.max(1,ui.q+ +t.dataset.q);$("#qv").textContent=ui.q}
 if(t.dataset.c){cart[t.dataset.c]=Math.max(0,cart[t.dataset.c]+ +t.dataset.d);drawCart()}
 if(t.dataset.rmore){const k=t.dataset.rmore;rs.k=k;rs.f=rs[k];rs[k]+=RSTEP;$("#rv-"+k).innerHTML=revBlock(k)}
 if(t.dataset.rless){const k=t.dataset.rless;rs[k]=RFIRST[k];rs.k="";$("#rv-"+k).innerHTML=revBlock(k);$("#rv-"+k).scrollIntoView({behavior:"smooth"})}
 if(t.dataset.k){cs={k:t.dataset.k,sub:"all",g:"all",q:cs.q,lim:{},fresh:null};history.replaceState(null,"",location.pathname+(cs.k==="all"?"":"?k="+cs.k));drawCat()}
 if(t.dataset.s){cs.sub=t.dataset.s;cs.g="all";cs.lim={};cs.fresh=null;history.replaceState(null,"",location.pathname+"?k="+cs.k+(cs.sub==="all"?"":"&s="+cs.sub));drawCat()}
 if(t.dataset.g){cs.g=t.dataset.g;cs.lim={};cs.fresh=null;drawCat()}
 if(t.dataset.more){const k=t.dataset.more,n=cs.lim[k]||FIRST;cs.fresh={k,from:n};cs.lim[k]=n+STEP;drawCat()}
 if(t.dataset.less){cs.lim[t.dataset.less]=FIRST;cs.fresh=null;drawCat();$("#cat").scrollIntoView({behavior:"smooth"})}
});
$("#cartbtn").onclick=()=>openC(true);
document.addEventListener("input",e=>{if(e.target.id==="q"){cs.q=e.target.value.trim();cs.lim={};cs.fresh=null;drawCat()}});
document.addEventListener("change",e=>{if(e.target.id==="gs"){cs.g=e.target.value;cs.lim={};cs.fresh=null;drawCat()}});$("#closec").onclick=$("#veil").onclick=()=>openC(false);
$("#burger").onclick=()=>$("#nav").classList.toggle("open");
$("#checkout").onclick=()=>{if(!lines().length)return toast("Keranjang masih kosong");openC(false);location.href="checkout.html"};
document.addEventListener("submit",e=>{
 if(e.target.id==="cf"){e.preventDefault();return placeOrder(new FormData(e.target))}
 if(e.target.id!=="rf")return;e.preventDefault();
 const f=new FormData(e.target);
 mine.unshift({n:f.get("n").trim(),s:+f.get("s"),t:f.get("t").trim(),p:e.target.dataset.p,d:new Date().toISOString().slice(0,10)});
 store.set("arc_rev",mine);toast("Terima kasih atas ulasanmu!");initProduk();window.scrollTo(0,0);
});

/* ---------- BERANDA (index.html) ---------- */
function initHome(){
 $("#home-sliders").innerHTML=AKTIF.map(c=>`<section style="padding-bottom:10px"><div class="wrap"><div class="row"><div><h2 class="h2">${c.n}</h2><p class="sub">${c.p?"Semua "+rp(c.p)+(c.isi?" ("+c.isi+")":"")+". ":""}Geser untuk lihat lainnya.</p></div><a class="btn ghost" href="${URL_.produk(c.k)}">Lihat semua</a></div>
  <div class="swiper sw-${c.k}"><div class="swiper-wrapper">${PRODUK.filter(p=>p.k===c.k).map(p=>`<div class="swiper-slide">${card(p)}</div>`).join("")}</div><div class="swiper-button-prev"></div><div class="swiper-button-next"></div><div class="swiper-pagination"></div></div></div></section>`).join("");
 const hp=[byId("keychain-babymonster"),byId("keychain-treasure"),byId("mirror-treasure")];
 $("#hero-stack").innerHTML=hp.map(p=>`<div class="pc"><div class="art" style="border-radius:12px;overflow:hidden">${art(p)}</div><small>${rp(p.p)}</small></div>`).join("");
 $("#home-rating").textContent="Rata-rata "+avg(ULASAN).toFixed(1)+" dari 5.";
 $("#home-rev").innerHTML=ULASAN.slice(0,3).map(revCard).join("");
 if(window.Swiper)AKTIF.forEach(c=>swipers.push(new Swiper(".sw-"+c.k,{slidesPerView:1.7,spaceBetween:14,grabCursor:true,rewind:true,autoplay:{delay:2800,pauseOnMouseEnter:true,disableOnInteraction:false},navigation:{nextEl:`.sw-${c.k} .swiper-button-next`,prevEl:`.sw-${c.k} .swiper-button-prev`},pagination:{el:`.sw-${c.k} .swiper-pagination`,clickable:true},breakpoints:{600:{slidesPerView:2.6},900:{slidesPerView:3.6},1150:{slidesPerView:4.6}}})));
}
/* ---------- PRODUK (product.html, product.html?k=keychain&s=girl, product.html?item=id) ---------- */
function initProduk(){
 const q=new URLSearchParams(location.search),it=q.get("item"),p=it&&byId(it);
 $("#app").innerHTML=p?PAGES.item(it):PAGES.produk(q.get("k"),q.get("s"));
 if(p)document.title=p.nama+" – ARC.BIAS";
 if(q.get("cari")&&$("#q"))$("#q").focus();
}
/* ---------- ULASAN (ulasan.html) ---------- */
function initUlasan(){
 const all=[...mine,...ULASAN];rs.u=RFIRST.u;rs.k="";
 $("#ulasan-sum").innerHTML=`<span class="stars">${stars(avg(all))}</span> ${avg(all).toFixed(1)} dari 5, ${all.length} ulasan. Mau ulas produk? Buka halaman produknya dan isi form di bawah deskripsi.`;
 $("#rv-u").innerHTML=revBlock("u");
}
/* ---------- TENTANG (tentang.html) ---------- */
function initTentang(){
 $("#st-grup").textContent=GRUP.length;$("#st-produk").textContent=PRODUK.length;
 $("#st-harga").textContent=rp(Math.min(...KATEGORI.filter(c=>c.p).map(c=>c.p)));
}
/* ---------- CHECKOUT (checkout.html) ---------- */
function initCheckout(){$("#app").innerHTML=PAGES.checkout()}

/* ---------- ISI TEKS DARI PUSAT PENGATURAN (SHOP) ---------- */
document.querySelectorAll("[data-shop]").forEach(e=>{e.innerHTML=SHOP[e.dataset.shop]});
document.querySelectorAll("[data-shop-href]").forEach(a=>{const k=a.dataset.shopHref,v=k==="wa"?"https://wa.me/"+SHOP.wa:SHOP[k];v?a.href=v:a.remove()});
drawCart();
({home:initHome,produk:initProduk,ulasan:initUlasan,tentang:initTentang,checkout:initCheckout}[PAGE]||(()=>{}))();
