const video = document.getElementById('video');
const captureBtn = document.getElementById('captureBtn');
const gallery = document.getElementById('gallery');
const statusMsg = document.getElementById('statusMsg');

let stream = null;

async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false,
    });
    video.srcObject = stream;
    captureBtn.disabled = false;
    statusMsg.textContent = 'Presiona el botón para capturar';
  } catch (err) {
    statusMsg.textContent = 'No se pudo acceder a la cámara. Revisa los permisos.';
    captureBtn.disabled = true;
  }
}

function formatTimestamp(date) {
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }) + ' ' + date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function capturePhoto() {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0);

  const now = new Date();
  const timestamp = now.getFullYear()
    + String(now.getMonth() + 1).padStart(2, '0')
    + String(now.getDate()).padStart(2, '0') + '_'
    + String(now.getHours()).padStart(2, '0')
    + String(now.getMinutes()).padStart(2, '0')
    + String(now.getSeconds()).padStart(2, '0');

  canvas.toBlob((blob) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `FotoEvidencia_${timestamp}.jpg`;
    link.click();
    URL.revokeObjectURL(link.href);
  }, 'image/jpeg', 0.92);

  const imageData = canvas.toDataURL('image/jpeg', 0.92);

  const card = document.createElement('div');
  card.className = 'gallery-card';

  const img = document.createElement('img');
  img.src = imageData;
  img.alt = 'Foto capturada';

  const timeEl = document.createElement('div');
  timeEl.className = 'timestamp';
  timeEl.textContent = formatTimestamp(now);

  card.appendChild(img);
  card.appendChild(timeEl);
  gallery.prepend(card);
}

captureBtn.addEventListener('click', capturePhoto);

startCamera();
