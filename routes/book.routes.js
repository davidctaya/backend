const express = require('express');
const { Book } = require('../models');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

// 📚 Obtener todos los libros (público)
router.get('/', async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener libros', error });
  }
});

// 🧩 Crear libro (solo admin)
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { title, author, price, stock, description, imageUrl } = req.body;
    const newBook = await Book.create({ title, author, price, stock, description, imageUrl });
    res.status(201).json({ message: 'Libro creado con éxito', book: newBook });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear libro', error });
  }
});

// ✏️ Editar libro (solo admin)
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Book.update(req.body, { where: { id } });
    res.json({ message: 'Libro actualizado', updated });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar libro', error });
  }
});

// ❌ Eliminar libro (solo admin)
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Book.destroy({ where: { id } });
    res.json({ message: 'Libro eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar libro', error });
  }
});

module.exports = router;
