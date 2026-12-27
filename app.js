const WA_NUMBER = "6289518540790"; // Ganti dengan nomor WA kamu (diawali 62)

const KATALOG = [
  {
    id: "mlbb",
    nama: "Mobile Legends",
    paket: [
      { label: "86 Diamonds", harga: 22000 },
      { label: "172 Diamonds", harga: 44000 },
      { label: "Weekly Diamond Pass", harga: 29000 }
    ]
  },
  {
    id: "ff",
    nama: "Free Fire",
    paket: [
      { label: "70 Diamonds", harga: 10000 },
      { label: "140 Diamonds", harga: 20000 },
      { label: "355 Diamonds", harga: 52000 }
    ]
  },
  {
    id: "gi",
    nama: "Genshin Impact",
    paket: [
      { label: "60 Genesis Crystals", harga: 16000 },
      { label: "300+30 Crystals", harga: 79000 },
      { label: "Blessing of the Welkin Moon", harga: 79000 }
    ]
  }
];

let gameTerpilih = KATALOG[0];
let paketTerpilih = KATALOG[0].paket[0];

const gameListEl = document.getElementById("game-list");
const paketListEl = document.getElementById("paket-list");
const totalHargaEl = document.getElementById("total-harga");
const btnPesanEl = document.getElementById("btn-pesan");

const formatRupiah = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(angka);

function renderGame() {
  gameListEl.innerHTML = "";
  KATALOG.forEach((game) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `item-btn ${game.id === gameTerpilih.id ? "aktif" : ""}`;
    btn.innerHTML = `<strong>${game.nama}</strong><small>${game.paket.length} paket</small>`;
    btn.onclick = () => {
      gameTerpilih = game;
      paketTerpilih = game.paket[0];
      renderGame();
      renderPaket();
      updateTotal();
    };
    gameListEl.appendChild(btn);
  });
}

function renderPaket() {
  paketListEl.innerHTML = "";
  gameTerpilih.paket.forEach((paket) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `item-btn ${paket.label === paketTerpilih.label ? "aktif" : ""}`;
    btn.innerHTML = `<strong>${paket.label}</strong><small>${formatRupiah(paket.harga)}</small>`;
    btn.onclick = () => {
      paketTerpilih = paket;
      renderPaket();
      updateTotal();
    };
    paketListEl.appendChild(btn);
  });
}

function updateTotal() {
  totalHargaEl.textContent = formatRupiah(paketTerpilih.harga);
}

btnPesanEl.onclick = () => {
  const userId = document.getElementById("user-id").value.trim();
  const zoneId = document.getElementById("zone-id").value.trim();
  const metode = document.getElementById("metode-bayar").value;

  if (!userId) {
    alert("Isi User ID / UID dulu ya.");
    return;
  }

  const pesan = [
    "Halo NEOXTRIXX TOPUP, saya mau order:",
    `Game: ${gameTerpilih.nama}`,
    `Paket: ${paketTerpilih.label}`,
    `User ID: ${userId}`,
    zoneId ? `Zone/Server: ${zoneId}` : null,
    `Pembayaran: ${metode}`,
    `Total: ${formatRupiah(paketTerpilih.harga)}`
  ]
    .filter(Boolean)
    .join("\n");

  const url = `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(pesan)}`;
window.location.href = url;
};
renderGame();
renderPaket();
updateTotal();