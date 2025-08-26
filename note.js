let notes = JSON.parse(localStorage.getItem("notes")) || [];

export async function addNote(text) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!text) reject(new Error("Note cannot be empty!"));
      const note = { id: Date.now(), text, createdAt: new Date().toISOString() };
      notes.push(note);
      localStorage.setItem("notes", JSON.stringify(notes));
      resolve(note);
    }, 1000);
  });
}

export function deleteNote(id) {
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) throw new Error("Note not found!");
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
}

// NEW CODE: Clear all notes
export function clearAllNotes() {
  notes = [];
  localStorage.setItem("notes", JSON.stringify(notes));
}

export function displayNotes() {
  const noteList = document.getElementById("noteList");
  const todayFilter = document.getElementById("todayFilter");
  let filteredNotes = notes;

  // NEW CODE: Filter notes for today only if checkbox is checked
  if (todayFilter && todayFilter.checked) {
    const today = new Date().toISOString().split('T')[0];
    filteredNotes = notes.filter(note => note.createdAt.split('T')[0] === today);
  }

  noteList.innerHTML = filteredNotes.map(({ id, text, createdAt }) => `
    <li style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background-color: #fff; border: 1px solid #ccc; border-radius: 4px; margin-bottom: 10px;">
      <span>${text} <small>(${new Date(createdAt).toLocaleString()})</small></span>
      <button onclick="window.deleteNote(${id})" style="padding: 5px 10px; background-color: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;">Delete</button>
    </li>
  `).join("");
}