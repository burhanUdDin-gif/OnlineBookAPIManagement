import express from "express";
import * as controllBooks from '../controller/routesController.js';
import { validateBook } from '../middleware/validateBook.js';

export const router = express.Router();


router.get('/', controllBooks.get_all_books);


router.post('/', controllBooks.add_new_book);


router.get('/:id', controllBooks.single_by_id);


router.put('/:id', validateBook, controllBooks.update_by_id);


router.delete('/:id', controllBooks.delete_by_id);