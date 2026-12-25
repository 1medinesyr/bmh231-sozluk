let kavramlar = [];

async function kavramlariYukle() {
    const durum = document.getElementById("durum");

    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();
        kartlariCiz(kavramlar);

        durum.textContent = kavramlar.length + " kavram gösteriliyor";

    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi.";
        console.error(hata);
    }
} 
function kartlariCiz(liste) {
    const alan = document.getElementById("kartlar");
    alan.innerHTML = "";

    liste.forEach(function(kavram) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim;

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = " " + kavram.ingilizce;
        baslik.appendChild(ingilizce);

        const hafta = document.createElement("p");
        hafta.className = "etiket";
        hafta.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.textContent = "Örnek: " + kavram.ornek;

        kart.appendChild(baslik);
        kart.appendChild(hafta);
        kart.appendChild(tanim);
        kart.appendChild(ornek);

        alan.appendChild(kart);
    });
}
const arama = document.getElementById("arama");

arama.addEventListener("input", function() {
    const aranan = arama.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function(kavram) {
        return kavram.terim.toLocaleLowerCase("tr").includes(aranan) ||
               kavram.tanim.toLocaleLowerCase("tr").includes(aranan);
    });

    kartlariCiz(sonuc);

    document.getElementById("durum").textContent =
        sonuc.length + " kavram gösteriliyor";
});
let seciliHafta = null;

const dugmeler = document.querySelectorAll(".araclar button");

dugmeler.forEach(function(dugme) {
    dugme.addEventListener("click", function() {
        const yazi = dugme.textContent.trim();

        if (yazi === "Tümü") {
            seciliHafta = null;
        } else {
            seciliHafta = Number(yazi.replace("Hafta ", ""));
        }

        const sonuc = kavramlar.filter(function(kavram) {
            return seciliHafta === null || kavram.hafta === seciliHafta;
        });

        kartlariCiz(sonuc);

        document.getElementById("durum").textContent =
            sonuc.length + " kavram gösteriliyor";
    });
});
kavramlariYukle();
