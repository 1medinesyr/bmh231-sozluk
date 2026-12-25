let kavramlar = [];

async function kavramlariYukle() {
    const durum = document.getElementById("durum");

    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();

        durum.textContent = kavramlar.length + " kavram gösteriliyor";

    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi.";
        console.error(hata);
    }
}

kavramlariYukle();
