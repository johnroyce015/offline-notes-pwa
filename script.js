// App Logic: Save, display, and delete notes using LocalStorage
const noteInput = document.getElementById("note-input");
const saveBtn = document.getElementById("save-btn");
const notesList = document.getElementById("notes-list");

function loadNotes() {
  const notes = JSON.parse(localStorage.getItem("offline-notes")) || [];
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note";

    // Create a span for the note text
    const textSpan = document.createElement("span");
    textSpan.textContent = note;

    // Create the delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Tell the button to delete this specific note when clicked
    deleteBtn.onclick = () => deleteNote(index);

    div.appendChild(textSpan);
    div.appendChild(deleteBtn);
    notesList.appendChild(div);
  });
}

function deleteNote(index) {
  const notes = JSON.parse(localStorage.getItem("offline-notes")) || [];
  // Remove 1 item at the specific index
  notes.splice(index, 1);
  // Save the updated array back to local storage
  localStorage.setItem("offline-notes", JSON.stringify(notes));
  // Refresh the display
  loadNotes();
}

saveBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (text) {
    const notes = JSON.parse(localStorage.getItem("offline-notes")) || [];
    notes.push(text);
    localStorage.setItem("offline-notes", JSON.stringify(notes));
    noteInput.value = "";
    loadNotes();
  }
});

loadNotes();

// Register the Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) =>
        console.log("ServiceWorker registered successfully."),
      )
      .catch((error) =>
        console.log("ServiceWorker registration failed:", error),
      );
  });
}
