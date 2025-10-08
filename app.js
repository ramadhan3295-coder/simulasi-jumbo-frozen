const dataPaket = {
  enduser: {
    eceran: [
      { nama: "Paket jumbo frozen 4", pcs: 4, beli: 7200, jual: 10000 },
      { nama: "Paket jumbo frozen 6", pcs: 6, beli: 10800, jual: 15000 },
      { nama: "Paket jumbo frozen 8", pcs: 8, beli: 14400, jual: 20000 },
      { nama: "Paket jumbo frozen 10", pcs: 10, beli: 18000, jual: 25000 }
    ],
    perpack: [
      { nama: "Paket jumbo frozen 50", pcs: 50, beli: 90000, jual: 115000 },
      { nama: "Paket jumbo frozen 100", pcs: 100, beli: 180000, jual: 230000 },
      { nama: "Paket jumbo frozen 200", pcs: 200, beli: 360000, jual: 440000 },
      { nama: "Paket jumbo frozen 300", pcs: 300, beli: 540000, jual: 660000 },
      { nama: "Paket jumbo frozen 500", pcs: 500, beli: 900000, jual: 1150000 },
      { nama: "Paket jumbo frozen 1000", pcs: 1000, beli: 1800000, jual: 2100000 }
    ]
  },
  reseller: {
    eceran: [
      { nama: "Paket jumbo frozen 4", pcs: 4, beli: 7200, jual: 8000 },
      { nama: "Paket jumbo frozen 6", pcs: 6, beli: 10800, jual: 12000 },
      { nama: "Paket jumbo frozen 8", pcs: 8, beli: 14400, jual: 16000 },
      { nama: "Paket jumbo frozen 10", pcs: 10, beli: 18000, jual: 20000 }
    ],
    perpack: [
      { nama: "Paket jumbo frozen 50", pcs: 50, beli: 90000, jual: 105000 },
      { nama: "Paket jumbo frozen 100", pcs: 100, beli: 180000, jual: 210000 },
      { nama: "Paket jumbo frozen 200", pcs: 200, beli: 360000, jual: 400000 },
      { nama: "Paket jumbo frozen 300", pcs: 300, beli: 540000, jual: 660000 },
      { nama: "Paket jumbo frozen 500", pcs: 500, beli: 900000, jual: 950000 },
      { nama: "Paket jumbo frozen 1000", pcs: 1000, beli: 1800000, jual: 1900000 }
    ]
  }
};

const jenisPembeli = document.getElementById("jenisPembeli");
const jenisPaket = document.getElementById("jenisPaket");
const paketSelect = document.getElementById("paket");
const infoPaket = document.getElementById("infoPaket");
const notif = document.getElementById("notif");
const totalProfitBox = document.getElementById("totalProfitBox");

function showNotif(msg, type = "success") {
  notif.textContent = msg;
  notif.className = `notif ${type}`;
  notif.style.display = "block";
  setTimeout(() => notif.style.display = "none", 2500);
}

function updatePaket() {
  const pembeli = jenisPembeli.value;
  const tipe = jenisPaket.value;
  const paketList = dataPaket[pembeli][tipe];
  paketSelect.innerHTML = "";
  paketList.forEach(p => {
    const opt = document.createElement("option");
    opt.textContent = p.nama;
    paketSelect.appendChild(opt);
  });
  tampilkanInfo();
}

function tampilkanInfo() {
  const pembeli = jenisPembeli.value;
  const tipe = jenisPaket.value;
  const paket = dataPaket[pembeli][tipe].find(p => p.nama === paketSelect.value);
  if (!paket) return;
  const hargaPerPcs = Math.round(paket.jual / paket.pcs);
  infoPaket.style.display = "block";
  infoPaket.innerHTML = `
    <b>Harga Penjualan Pack:</b><br>
    Harga penjualan pack (patokan): Rp ${paket.jual.toLocaleString()}<br>
    Harga per pcs (saran jual): Rp ${hargaPerPcs.toLocaleString()}
  `;
}

function tambahData() {
  const pembeliText = jenisPembeli.options[jenisPembeli.selectedIndex].text;
  const tipeText = jenisPaket.options[jenisPaket.selectedIndex].text;
  const pembeliVal = jenisPembeli.value;
  const tipeVal = jenisPaket.value;
  const paket = dataPaket[pembeliVal][tipeVal].find(p => p.nama === paketSelect.value);
  const hargaJual = Number(document.getElementById("hargaJualPack").value);
  if (!hargaJual) return showNotif("Isi harga penjualan pack dulu!", "error");

  const rows = document.querySelectorAll("#rekapTable tbody tr");
  for (let r of rows) {
    const namaPaket = r.children[2].innerText;
    if (namaPaket === paket.nama && r.children[0].innerText === pembeliText && r.children[1].innerText === tipeText) {
      return showNotif("Data ini sudah ada di rekap!", "error");
    }
  }

  const hargaPerPcs = Math.round(hargaJual / paket.pcs);
  const profit = hargaJual - paket.beli;

  const tbody = document.querySelector("#rekapTable tbody");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${pembeliText}</td>
    <td>${tipeText}</td>
    <td>${paket.nama}</td>
    <td>${paket.pcs}</td>
    <td>Rp ${paket.beli.toLocaleString()}</td>
    <td>Rp ${hargaJual.toLocaleString()}</td>
    <td>Rp ${hargaPerPcs.toLocaleString()}</td>
    <td data-profit="${profit}">Rp ${profit.toLocaleString()}</td>
    <td><button class="delete-btn" onclick="hapusBaris(this)">Hapus</button></td>
  `;
  tbody.appendChild(tr);
  updateTotalProfit();
  showNotif("Data berhasil ditambahkan!");
}

function hapusBaris(btn) {
  btn.closest("tr").remove();
  updateTotalProfit();
  showNotif("Data berhasil dihapus!");
}

function updateTotalProfit() {
  let total = 0;
  document.querySelectorAll("#rekapTable tbody tr td[data-profit]").forEach(td => {
    total += Number(td.dataset.profit);
  });
  totalProfitBox.textContent = `Total Profit Bersih: Rp ${total.toLocaleString()}`;
}

jenisPembeli.addEventListener("change", updatePaket);
jenisPaket.addEventListener("change", updatePaket);
paketSelect.addEventListener("change", tampilkanInfo);
window.onload = updatePaket;