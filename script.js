const input=document.getElementById('users_input');
let user_input=localStorage.getItem('users_input')||'';
const notes_list=document.getElementById('noteslist')
input.value=user_input;
input.value="";
input.addEventListener('change',function(e){
    localStorage.setItem('users_input',e.target.value);
})
const form=document.getElementById('notes-form');
const notes=JSON.parse(localStorage.getItem('notes'))||[];
form.addEventListener('submit',function(e){
    e.preventDefault();
    if (input.value==""){
        alert('Please enter a valid note!')
    }
    const note={
        content:e.target.elements.content.value
    }
    notes.push(note);
    localStorage.setItem('notes',JSON.stringify(notes));
    Display();
})
Display()
function Display(){
    notes_list.innerHTML=[];
    notes.forEach(note => {
        const note_item=document.createElement('li');
        note_item.innerHTML=`<input type='text' style='outline:none;border:none;' value=${note.content} readonly>`;
        notes_list.appendChild(note_item);
    });
}
Display();