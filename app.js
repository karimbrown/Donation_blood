import { 
  collection, 
  addDoc, 
  getDocs 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = window.db;

const form = document.getElementById("donorForm");
const donorsList = document.getElementById("donorsList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const blood = document.getElementById("blood").value;
  const phone = document.getElementById("phone").value;

  await addDoc(collection(db, "donors"), {
    name: name,
    blood: blood,
    phone: phone
  });

  alert("تم التسجيل بنجاح");
  loadDonors();
});

async function loadDonors() {
  donorsList.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "donors"));
  querySnapshot.forEach((doc) => {
    const d = doc.data();
    donorsList.innerHTML += `
      <div style="margin:10px 0; padding:10px; background:#eee">
        <b>${d.name}</b><br/>
        فصيلة الدم: ${d.blood}<br/>
        <a href="tel:${d.phone}">اتصال بالمتبرع</a>
      </div>
    `;
  });
}

loadDonors();