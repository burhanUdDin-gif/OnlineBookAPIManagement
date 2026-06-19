import { Book } from '../model/database.js';

export const get_all_books = async (req, res) => {
    try{
        const all_books = await Book.find().sort({createdAt: -1});
        res.json(all_books);
    }catch(err) {
        res.status(500).json({error: err.message});
    }
}

export const add_new_book = async (req, res) => {
    try{
        const add_book = Book(req.body);
        await add_book.save();
        res.json(add_book);
    }catch(err) {
        res.status(500).json({error: err.message});
    }
}

export const single_by_id = async (req, res) => {
    try{
        const single_book = await Book.findById(req.params.id);
        if(!single_book) {
            return res.status(404).json({message: "404 page not found"});
        }
        res.json(single_book);
    }catch(err) {
        res.status(500).json({error: err.message});
    }
}


export const update_by_id = async (req, res, next) => {
    try {
        const updated_book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated_book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json(updated_book);
    } catch (err) {
        next(err);
    }
}


export const delete_by_id = async (req, res) => {
    try{
        const delete_book = await Book.findByIdAndDelete(req.params.id);
        if(!delete_book) {
            res.status(404).json({message: "Book Not found"});
        }
        res.json({message: "Book Deleted Successfully"});
    }catch(err) {
        res.status(500).json({error: err.message});
    }
}