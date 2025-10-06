const tg = window.Telegram?.WebApp;
tg?.ready();

const GAS_API_URL =
  (typeof import !== 'undefined' && import.meta?.env?.VITE_GAS_API_URL) ||
  (window.GAS_API_URL || ""); // fallback

// Helper panggil API GAS tanpa preflight (GAS tidak handle OPTIONS)
async function callGasApi(payload = {}, query = "route=api") {
  if (!GAS_API_URL) throw new Error("GAS_API_URL belum di-set");
  const res = await fetch(`${GAS_API_URL}?${query}`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" }, // hindari preflight
    body: JSON.stringify({
      ...payload,
      initData: tg?.initData || "",            // WAJIB: kirim initData mentah
      initDataUnsafe: tg?.initDataUnsafe || {} // opsional (debug)
    })
  });
  return res.json();
}

// Contoh tombol "Ping"
function wirePingButton() {
  const btn = document.getElementById("main_btn");
  if (!btn) return;
  btn.textContent = "Test API /ping";
  btn.onclick = async () => {
    try {
      const data = await callGasApi({ type: "ping" });
      alert(`PONG:\n${JSON.stringify(data, null, 2)}`);
    } catch (e) {
      alert(`Error:\n${e}`);
    }
  };
}

window.addEventListener("DOMContentLoaded", () => {
  wirePingButton();
});
