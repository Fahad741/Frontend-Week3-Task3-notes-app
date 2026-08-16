const noteTitle = document.querySelector("#noteTitle");
const noteContent = document.querySelector("#noteContent");
const addNoteBtn = document.querySelector("#addNoteBtn");

const titleError = document.querySelector("#titleError");
const contentError = document.querySelector("#contentError");

const searchInput = document.querySelector("#searchInput");
const notesContainer = document.querySelector("#notesContainer");

let notes = [];
let editNoteId = null;

addNoteBtn.addEventListener("click",()=>{
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    titleError.textContent = "";
    contentError.textContent = "";
    if(title === ""){
        titleError.textContent = "Please enter a note tilte.";
        return;
    }
    if(content === ""){
        contentError.textContent = "Please enter note content.";
        return;
    }

   if(editNoteId !== null){
    const note = notes.find((item)=>item.id===editNoteId);
    note.title=title;
    note.content=content;
    note.lastEdited=new Date().toLocaleString();
    editNoteId = null;
    addNoteBtn.textContent = "Add Note";
   }
   else{
    const newNote = {
        id:Date.now(),
        title:title,
        content:content,
        lastEdited:new Date().toLocaleString()
    }
    notes.push(newNote);
}
saveNotes();
    displayNotes();
    noteTitle.value = "";
    noteContent.value= "";
    console.log(notes);
});

function displayNotes(notesToDisplay = notes){
    notesContainer.innerHTML ="";
    if(notesToDisplay.length===0){
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No notes found";
        emptyMessage.classList.add("empty-message");
        notesContainer.appendChild(emptyMessage);
        return;
    }
    notesToDisplay.forEach((note) => {
        const noteCard = document.createElement("div");
        noteCard.classList.add("note-card");

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const lastEdited = document.createElement("small");
        lastEdited.textContent = `Last edited: ${note.lastEdited} `;

        const actions = document.createElement("div");
        actions.classList.add("note-actions");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit"
        editBtn.classList.add("edit-btn");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        noteCard.appendChild(title);
        noteCard.appendChild(content);
        noteCard.appendChild(lastEdited);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        noteCard.appendChild(actions);

        notesContainer.appendChild(noteCard);
        deleteBtn.addEventListener("click",()=>{
    notes = notes.filter((item)=>item.id!==note.id);
    saveNotes();
    displayNotes();
   })

   editBtn.addEventListener("click",()=>{
    noteTitle.value = note.title;
    noteContent.value =note.content;
    editNoteId =note.id;
    addNoteBtn.textContent= "Update Note";
   })
    
    });



   
}


searchInput.addEventListener("input",()=>{
    const searchText = searchInput.value.toLowerCase().trim();
    const filteredNotes = notes.filter((note)=>{
        return(
            note.title.toLowerCase().includes(searchText)||
            note.content.toLowerCase().includes(searchText)
        );
    });
    displayNotes(filteredNotes);
})

function saveNotes(){
    localStorage.setItem("notes",JSON.stringify(notes));
}

function loadNotes(){
    const savedNotes = localStorage.getItem("notes");
    if(savedNotes){
        notes = JSON.parse(savedNotes);
        displayNotes();
    }
}
loadNotes();