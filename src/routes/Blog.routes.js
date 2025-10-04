const { Router } = require('express');
const pool = require('../db');
const {GetAllPost,CrearPost,EliminarPost,EditarPost,tareaEspecifica} = require('../controllers/Blog.Controller');

const router = Router();

router.get('/mostrarTodo',GetAllPost);

router.get('/tareaEspecifica/:id',tareaEspecifica);

router.post('/Publicar',CrearPost);

router.delete('/eliminar/:id',EliminarPost);

router.put('/editar/:id',EditarPost);

module.exports = router;