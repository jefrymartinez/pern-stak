const pool = require('../db');

const GetAllPost = async (req,res,next) =>{
    try {
        const AllPost = await pool.query('SELECT * FROM post');
        res.json(AllPost.rows);
    } catch (error) {
        next(error);
    }
}

const tareaEspecifica  = async (req,res,next) =>{
    try {
    const {id} = req.params;
     const result = await pool.query('SELECT * FROM post WHERE id = $1',[id]);
     
     if (result.rows.length === 0) return res.status(404).json({
        message: 'tarea no encontrada'
     });

     return res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};



const CrearPost = async (req,res,next) =>{
    const {title,description2} = req.body
    try {
        
        const resultado = await pool.query("INSERT INTO post (title,descripcion) VALUES ($1,$2 ) RETURNING * ",[
        title,
        description2
    ]);
    res.json(resultado.rows[0]);
    } catch (error) {
        next(error);
    }

}

const EliminarPost = async (req,res,next) =>{
    const {id} = req.params

    try {
    const resultado = await pool.query("DELETE FROM post WHERE id = $1 ", [id])
    if (resultado.rowCount === 0) return res.status(404).json({
        message : "post no encontrado"
    });
   return res.sendStatus(204);
    } catch (error) {
        next(error);
    }
}


const EditarPost = async (req,res,next) =>{
    try {
        const {id} = req.params
    const {title,description2} = req.body

   const result =  await pool.query("UPDATE post SET title = $1,  descripcion = $2 WHERE id = $3 RETURNING *",
        [title,description2,id]
    )
    
    if (result.rows.length === 0)
        return res.status(404).json({
            message: "post no encontrada"
    })
    return res.json(result.rows[0])
    } catch (error) {
        next(error);
    }
}


module.exports  = {
    GetAllPost,
    CrearPost,
    EliminarPost,
    EditarPost,
    tareaEspecifica
}