import Note from "../models/Note.js";


export async function getNotes(req,res) {
    try{
        const notes = await Note.find();
        res.status(200).json(notes);

    }catch (error){
        console.log("error in getting notes",error);
        
        res.status(500).json({message:"Internal sever error"})
    }
}
export async function createNote(req,res) {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }
        
        const newNote = new Note({
            title,
            content
        });
        
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.log("Error creating note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function updateNote(req,res) {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            { title, content },
            { new: true }
        );
        
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        
        res.status(200).json(updatedNote);
    } catch (error) {
        console.log("Error updating note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function deleteNote(req,res) {
    try {
        const { id } = req.params;
        
        const deletedNote = await Note.findByIdAndDelete(id);
        
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        console.log("Error deleting note:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}