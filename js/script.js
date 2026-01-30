document.addEventListener("DOMContentLoaded", () => {
  const welcomeNameEl = document.getElementById("welcomeName");
  const form = document.getElementById("messageForm");
  const resultText = document.getElementById("resultText");

  // default greeting
  if (welcomeNameEl) welcomeNameEl.textContent = "Friend";

  // default result
  if (resultText) {
    resultText.textContent =
      "Current time : -\n\n" +
      "Name : -\n" +
      "Email : -\n" +
      "Phone : -\n" +
      "Message : -";
  }

  function isValidEmail(email) {
    // validasi ringan yang aman untuk tugas ini
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function normalizePhone(phone) {
    return phone.replace(/\s+/g, "").trim();
  }

  function isValidPhone(phone) {
    // boleh +62 atau 08..., hanya angka & +
    if (!/^\+?\d+$/.test(phone)) return false;
    // panjang wajar
    return phone.length >= 10 && phone.length <= 15;
  }

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const phoneRaw = document.getElementById("phoneInput").value;
    const phone = normalizePhone(phoneRaw);
    const message = document.getElementById("messageInput").value.trim();

    // validation
    if (!name) return alert("Name wajib diisi.");
    if (!email) return alert("Email wajib diisi.");
    if (!isValidEmail(email)) return alert("Format email tidak valid.");
    if (!phone) return alert("Phone Number wajib diisi.");
    if (!isValidPhone(phone)) return alert("Phone Number tidak valid (10-15 digit, hanya angka / +).");
    if (!message) return alert("Message wajib diisi.");

    // update welcome name
    if (welcomeNameEl) welcomeNameEl.textContent = name;

    // show on right box
    const now = new Date().toString();
    if (resultText) {
      resultText.textContent =
        `Current time : ${now}\n\n` +
        `Name : ${name}\n` +
        `Email : ${email}\n` +
        `Phone : ${phone}\n` +
        `Message : ${message}`;
    }
  });
});
