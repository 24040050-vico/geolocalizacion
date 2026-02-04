
<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>

    const status = document.getElementById("status");

    if (navigator.geolocation) {
        status.textContent = "Obteniendo ubicación...";

        navigator.geolocation.getCurrentPosition(
            function (position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                status.textContent = `Latitud: ${lat} | Longitud: ${lng}`;

                const map = L.map('map').setView([lat, lng], 15);

                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap'
                }).addTo(map);

                L.marker([lat, lng]).addTo(map)
                    .bindPopup('📍 Aquí te encuentras')
                    .openPopup();
            },
            function () {
                status.textContent = "No se pudo obtener la ubicación.";
            }
        );
    } else {
        status.textContent = "La geolocalización no es compatible con este navegador.";
    }

