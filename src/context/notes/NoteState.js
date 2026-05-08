import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
  const host ="https:localhost:5000"
  const notesIntial = [
    {
      _id: "69fb2a4ec9a251e6d9aed887",
      user: "69fb121ac1cc59591cd22afe",
      title: "My Title",
      description: "Please wakr up early",
      tag: "personal",
      date: "2026-05-06T11:47:26.097Z",
      __v: 0,
    },
    {
      _id: "69fc538c88404a550ca45eed",
      user: "69fb121ac1cc59591cd22afe",
      title: "My Title 2",
      description: "Please wakr up early 2",
      tag: "personal",
      date: "2026-05-07T08:55:40.183Z",
      __v: 0,
    },
  ];
  const [notes, setNotes] = useState(notesIntial);

  //Add a Note
  const addNote =async (title, description, tag)=>{
 //API call
    const response =await  fetch(`${host}/api/notes/addnote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjliYjEyMWFjMWNjNTk1OTFjZDIyYWZlIn0sImlhdCI6MTY4NjE3ODQ5Nn0.8mLh8qH9a2e7uXoVh3iKzqgXoWl8v9nPzTt2b9w'
      },
      body: JSON.stringify({title, description, tag})
    });
    //Logic to add in client
  console.log("Adding a new note");
    const note={
      _id: "69fc538c883j4a550ca45eed",
      user: "69fb121ac1cc59591cd22afe",
      title: title,
      description: description,
      tag: tag,
      date: "2026-05-07T08:55:40.183Z",
      __v: 0,
    };
    setNotes(notes.concat(note))
  }
  //Delete a Note
  const deleteNote = (id)=>{
  //TODO: API Call
    console.log("Deleting the note with id" + id);
    const newNotes = notes.filter((note)=>{return note._id!==id});
    setNotes(newNotes)
  }
  //Edit a Note
  const editNote =async (id,title,description,tag)=>{
    //API call
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjliYjEyMWFjMWNjNTk1OTFjZDIyYWZlIn0sImlhdCI6MTY4NjE3ODQ5Nn0.8mLh8qH9a2e7uXoVh3iKzqgXoWl8v9nPzTt2b9w'
      },
      body: JSON.stringify({title, description, tag})
    });
    const json = await response.json();
    //Logic to edit in client
    for (let index = 0; index < notes.length; index++) {
      const element = notes[index];
      if(element._id ===id){
        element.title = title;
        element.description = description;
        element.tag = tag;
      }
      
    }
  }

  return (
    <NoteContext.Provider value={{ notes, addNote, deleteNote, editNote }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
