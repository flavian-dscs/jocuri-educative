// 📷 Scanarea codului de predare (after-school, fereastra „🚪 Pleacă”): QR-ul de pe pagina familiei („▦ QR”), cu camera
// din spate a telefonului sau a tabletei. Doar unde browserul are BarcodeDetector (Chrome pe Android); altfel codul se tastează.
// Imaginea nu pleacă nicăieri: se citește pe dispozitiv, iar camera se oprește când se închide fereastra.
import { h } from '../ui.js';
import { codDinQr } from './predare-qr.mjs';


/** Deschide camera într-o fereastră; la primul cod bun cheamă gata(cod) și se închide. */
export async function scaneazaCod(gata, dialog) {
  const det = new window.BarcodeDetector({ formats: ['qr_code'] });
  const video = h('video', { playsInline: true, muted: true, autoplay: true, class: 'g-scaner', 'aria-label': 'Imaginea camerei' });
  const stare = h('p', { class: 'g-mic', role: 'status' }, 'Țineți QR-ul de pe telefonul persoanei în fața camerei.');
  let flux = null;
  let gataDe = false;
  const opreste = () => { gataDe = true; flux?.getTracks().forEach((t) => t.stop()); };
  const dl = dialog('📷 Scanați codul de predare', video, stare);
  dl.addEventListener('close', opreste);
  try {
    flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
  } catch {
    stare.textContent = 'Camera nu se poate deschide (permisiunea a fost refuzată). Tastați codul.';
    return;
  }
  video.srcObject = flux;
  const citeste = async () => {
    if (gataDe) return;
    try {
      if (video.readyState >= 2) {
        for (const r of await det.detect(video)) {
          const cod = codDinQr(r.rawValue);
          if (cod) { opreste(); dl.close(); gata(cod); return; }
          stare.textContent = 'Acesta nu e un cod de predare sKOOLplay.';
        }
      }
    } catch {}
    setTimeout(citeste, 250);
  };
  citeste();
}
