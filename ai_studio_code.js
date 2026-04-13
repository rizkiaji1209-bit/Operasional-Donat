// GANTI DENGAN URL YANG ANDA SALIN TADI
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbykwWanItNKC94QJ87H5RIJ4i7mCBCJ3XWXhDHBs5qbQdf7So_fCKc0MsTZK6amPA/exec";

function simpan(namaHalaman) {
  let dataToSend = [];
  let sheetTarget = "";

  if (namaHalaman === 'Pre-Order') {
    sheetTarget = "PreOrder";
    dataToSend = [
      document.getElementById('po-tgl').value,
      document.querySelector('input[placeholder="Nama lengkap"]').value,
      document.querySelector('input[placeholder="08xx-xxxx-xxxx"]').value,
      document.querySelector('input[placeholder="Mis: XI IPA 2"]').value,
      document.querySelector('input[placeholder="Nama kamu"]').value,
      document.getElementById('po-total').textContent,
      document.getElementById('po-status').value
    ];
  } 
  else if (namaHalaman === 'Laporan Harian') {
    sheetTarget = "Laporan";
    dataToSend = [
      document.getElementById('lap-tgl').value,
      document.querySelector('#laporan input[placeholder="Nama kamu"]').value,
      document.getElementById('lap-total').textContent,
      document.getElementById('lap-catatan').value
    ];
  }
  else if (namaHalaman === 'Rekap Komisi') {
    sheetTarget = "Komisi";
    dataToSend = [
      document.getElementById('k-periode').value,
      document.getElementById('grand-total').textContent
    ];
  }

  // Tampilkan loading di toast
  showToast("Sedang menyimpan...");

  // Kirim data ke Google Sheets menggunakan Fetch API
  fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({
      sheetName: sheetTarget,
      data: dataToSend
    })
  })
  .then(response => {
    showToast(namaHalaman + " berhasil disimpan ke Sheets!");
    // Opsional: resetForm(idHalaman);
  })
  .catch(error => {
    console.error('Error:', error);
    showToast("Gagal menyimpan data.");
  });
}