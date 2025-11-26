// --- KONFIGURASI LOKASI ---
// Ganti dengan Latitude Lokasi (gunakan minimal 8 digit desimal untuk presisi tinggi)
const TARGET_LAT = -7.922944;
// Ganti dengan Longitude Lokasi (gunakan minimal 8 digit desimal untuk presisi tinggi)
const TARGET_LNG = 110.29672;
// Radius dalam meter
const MAX_RADIUS_METERS = 50;

function doGet() {
  return HtmlService.createTemplateFromFile("Index")
    .evaluate()
    .setTitle("Presensi Lokasi")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function checkLocation(userLat, userLng) {
  const distance = getDistanceFromLatLonInMeters(
    userLat,
    userLng,
    TARGET_LAT,
    TARGET_LNG
  );

  // Log untuk debug (bisa dilihat di Executions log)
  Logger.log("User Lat: " + userLat + ", User Lng: " + userLng);
  Logger.log("Target Lat: " + TARGET_LAT + ", Target Lng: " + TARGET_LNG);
  Logger.log("Distance: " + distance + "m");

  if (distance <= MAX_RADIUS_METERS) {
    // OTOMATIS: Mengambil link form tempat script ini berada
    var formUrl = FormApp.getActiveForm().getPublishedUrl();

    // Opsional: Menambahkan '?embedded=true' agar tampilan lebih bersih di iframe
    return {
      allowed: true,
      message: "Lokasi sesuai! Jarak: " + Math.round(distance) + "m.",
      url: formUrl + "?embedded=true",
      debug:
        "Koordinat Anda: " + userLat.toFixed(8) + ", " + userLng.toFixed(8),
    };
  } else {
    return {
      allowed: false,
      message:
        "Gagal: Anda di luar lokasi (" +
        Math.round(distance) +
        "m). Radius maks: " +
        MAX_RADIUS_METERS +
        "m.",
      debug:
        "Koordinat Anda: " +
        userLat.toFixed(8) +
        ", " +
        userLng.toFixed(8) +
        " | Target: " +
        TARGET_LAT.toFixed(8) +
        ", " +
        TARGET_LNG.toFixed(8),
    };
  }
}

// Rumus hitung jarak (Haversine)
function getDistanceFromLatLonInMeters(lat1, lon1, lat2, lon2) {
  var R = 6371;
  var dLat = deg2rad(lat2 - lat1);
  var dLon = deg2rad(lon2 - lon1);
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c;
  return d * 1000;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}
