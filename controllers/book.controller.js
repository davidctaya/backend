const { Book } = require("../models");

// Crear libro (solo admin)
exports.createBook = async (req, res) => {
  try {
    const { title, author, price, description, stock, imageUrl } = req.body;
    const newBook = await Book.create({ title, author, price, description, stock, imageUrl });
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: "Error al crear el libro", error });
  }
};

// Obtener todos los libros
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los libros", error });
  }
};

// Obtener un libro por ID
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Libro no encontrado" });
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el libro", error });
  }
};

// Actualizar libro (solo admin)
exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Book.update(req.body, { where: { id } });

    if (!updated) return res.status(404).json({ message: "Libro no encontrado" });
    const updatedBook = await Book.findByPk(id);
    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el libro", error });
  }
};

// Eliminar libro (solo admin)
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Book.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ message: "Libro no encontrado" });
    res.json({ message: "Libro eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el libro", error });
  }
};
