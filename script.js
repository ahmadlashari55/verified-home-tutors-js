const tutors = [
  { name: "Ali Khan", subject: "Math", area: "Lahore", rating: 4.8 },
  { name: "Sara Ahmed", subject: "English", area: "Karachi", rating: 4.6 },
  { name: "Bilal Iqbal", subject: "Physics", area: "Islamabad", rating: 4.9 },
  { name: "Ayesha Noor", subject: "Chemistry", area: "Multan", rating: 4.7 }
];

function searchTutors() {
  const subject = document.getElementById("subjectInput").value.toLowerCase();
  const area = document.getElementById("areaInput").value.toLowerCase();
  const list = document.getElementById("tutorList");
  list.innerHTML = "";

  const filtered = tutors.filter(tutor =>
    tutor.subject.toLowerCase().includes(subject) &&
    tutor.area.toLowerCase().includes(area)
  );

  if (filtered.length === 0) {
    list.innerHTML = "<p>No tutors found.</p>";
    return;
  }

  filtered.forEach(tutor => {
    const div = document.createElement("div");
    div.className = "tutor";
    div.innerHTML = `<strong>${tutor.name}</strong> - ${tutor.subject} (${tutor.area}) ⭐ ${tutor.rating}`;
    list.appendChild(div);
  });
}

document.getElementById("verifyForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("verifyMessage").textContent = "✅ Documents uploaded successfully. Verification pending.";
});
