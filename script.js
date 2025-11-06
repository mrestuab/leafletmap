// Inisialisasi peta
var map = L.map('map').setView([-6.917882, 107.490587], 11); 

// Tambahkan layer peta dasar dari OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Tambahkan marker dan popup
var marker = L.marker([-6.917882, 107.490587]).addTo(map);
marker.bindPopup("<b>Batujajar</b><br>Rumah Restu.").openPopup();
