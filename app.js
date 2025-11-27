// Referencias
const $ = (sel) => document.querySelector(sel);

const permisoSpan = $("#permiso");
const latSpan = $("#lat");
const lngSpan = $("#lng");
const accSpan = $("#acc");
const timestampSpan = $("#timestamp");
const mensajeP = $("#mensaje");
const linkMaps = $("#link-maps");
const btnUbicacion = $("#btn-ubicacion");
const btnDetener = $("#btn-detener");

let watchId = null;

// Permissions API
if ("permissions" in navigator) {
  navigator.permissions.query({ name: "geolocation" }).then(res => {
    permisoSpan.textContent = res.state;
    res.onchange = () => permisoSpan.textContent = res.state;
  });
}

// Formato fecha
const formatTimestamp = (ts) => new Date(ts).toLocaleString();

// Success
function onPositionSuccess(pos) {
  const { latitude, longitude, accuracy } = pos.coords;

  latSpan.textContent = latitude.toFixed(6);
  lngSpan.textContent = longitude.toFixed(6);
  accSpan.textContent = accuracy.toFixed(2);
  timestampSpan.textContent = formatTimestamp(pos.timestamp);

  linkMaps.href = `https://www.google.com/maps?q=${latitude},${longitude}`;
  linkMaps.style.display = "inline-block";
  mensajeP.textContent = "Ubicación actualizada.";
}

// Error
function onPositionError(error) {
  mensajeP.textContent = "Error: " + error.message;
}

// Opciones
const geoOptions = {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 0
};

// Botón ubicación
btnUbicacion.addEventListener("click", () => {
  mensajeP.textContent = "Obteniendo ubicación...";

  navigator.geolocation.getCurrentPosition(onPositionSuccess, onPositionError, geoOptions);

  if (watchId === null) {
    watchId = navigator.geolocation.watchPosition(onPositionSuccess, onPositionError, geoOptions);
    btnDetener.disabled = false;
  }
});

// Botón detener
btnDetener.addEventListener("click", () => {
  navigator.geolocation.clearWatch(watchId);
  watchId = null;
  btnDetener.disabled = true;
  mensajeP.textContent = "Seguimiento detenido.";
});

// SW
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(r => console.log("SW registrado:", r.scope));
  });
}
