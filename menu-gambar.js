// Ilustrasi menu Dyka Catering, dibuat dari tulisan isi tiap paket.
// Punya foto asli? Simpan sebagai IMG/menu/KODE.jpg (misal IMG/menu/EK01.jpg).
(function () {
  // Urutan penting: aturan yang lebih khusus ditaruh lebih dulu.
  var IKON = [
    [/air mineral/, '💧'], [/bandrek|bajigur|wedang/, '☕'],
    [/sambal goreng kentang/, '🥔'], [/sambal goreng krecek/, '🍲'],
    [/sambal|saus/, '🌶️'], [/martabak|pastel/, '🥟'], [/sate/, '🍢'],
    [/rendang|empal|daging/, '🥩'], [/cumi/, '🦑'], [/ikan|tongkol/, '🐟'],
    [/ayam/, '🍗'], [/telur|egg/, '🥚'], [/mie|bihun|macaroni che/, '🍜'],
    [/nasi|lontong/, '🍚'], [/kerupuk/, '🍘'], [/bakwan|perkedel|pangsit|risol|meledak|nugget/, '🧆'],
    [/sosis|hotdog/, '🌭'], [/tahu|tempe/, '🟨'], [/pisang/, '🍌'], [/jagung/, '🌽'],
    [/kacang|jengkol/, '🥜'], [/ubi/, '🍠'], [/puding|pudding/, '🍮'], [/brownies/, '🍫'],
    [/sus|schotel/, '🧁'], [/pie/, '🥧'], [/bun|roti|bolen/, '🥐'],
    [/lemper|mendem|klepon|dadar gulung/, '🍡'], [/acar|timun|lalap/, '🥒'],
    [/sayur|pakcoy|daun|kangkung|buncis|urab|gudeg|gulai|leunca/, '🥬']
  ];
  var LATAR = { EK: '#c9955c', RG: '#c9955c', BS: '#d8b26e', TM: '#4f8a3a',
    TH: '#4f8a3a', LP: '#3f7d34', LG: '#3f7d34', SB: '#e9a6a0', RS: '#9a6b45' };

  function aman(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function gambar(kode, isi) {
    var item = isi.split(',').map(function (t) { return t.trim(); })
      .filter(function (t) { return t && !/^kemasan/i.test(t); });
    var kolom = 4, lebar = 90, tinggi = 82;
    var baris = Math.ceil(item.length / kolom);
    var H = Math.max(baris, 2) * tinggi + 20;
    var atas = (H - baris * tinggi) / 2;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 ' + H + '">' +
      '<rect width="380" height="' + H + '" rx="16" fill="' + (LATAR[kode.slice(0, 2)] || '#c9955c') + '"/>';
    item.forEach(function (nama, i) {
      var diBaris = Math.min(kolom, item.length - Math.floor(i / kolom) * kolom);
      var x = (380 - diBaris * lebar) / 2 + (i % kolom) * lebar + lebar / 2;
      var y = atas + Math.floor(i / kolom) * tinggi + 30;
      var cocok = IKON.filter(function (a) { return a[0].test(nama.toLowerCase()); })[0];
      var ikon = cocok ? cocok[1] : '🍽️';
      if (/nasi kuning/i.test(nama)) ikon = '🔺';
      var label = nama.length > 16 ? nama.slice(0, 15) + '…' : nama;
      s += '<circle cx="' + x + '" cy="' + y + '" r="27" fill="#fffaf0"/>' +
        '<text x="' + x + '" y="' + (y + 11) + '" font-size="30" text-anchor="middle">' + ikon + '</text>' +
        '<rect x="' + (x - 43) + '" y="' + (y + 30) + '" width="86" height="16" rx="8" fill="#fff"/>' +
        '<text x="' + x + '" y="' + (y + 41) + '" font-size="9.5" font-family="Arial" fill="#4a2314" text-anchor="middle">' + aman(label) + '</text>';
    });
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s + '</svg>');
  }

  document.querySelectorAll('.kartu').forEach(function (kartu) {
    var harga = kartu.querySelector('.harga');
    if (!harga) return;
    var kode = harga.dataset.kode;
    var isi = harga.nextElementSibling.textContent;
    var img = document.createElement('img');
    img.alt = kartu.querySelector('h3').textContent + ' (' + kode + '): ' + isi;
    img.loading = 'lazy';
    img.style.cssText = 'width:100%;height:220px;object-fit:contain;margin-bottom:12px';
    img.onerror = function () { img.onerror = null; img.src = gambar(kode, isi); };
    img.src = 'IMG/menu/' + kode + '.jpg';
    kartu.insertBefore(img, kartu.firstChild);
  });
})();
