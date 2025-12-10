/******************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD de dados no MySQL referente ao 
 *              relacionamento entre filme e genero
 * Data: 05/11/2025
 * Autor: Marcel
 * Versão: 1.0
*****************************************************************************/

const knex = require('knex');
const knexConfig = require('../database_config/knexfile');

// Carrega a configuração 'development'
const knexDatabase = knex(knexConfig.development);

//Import da dependencia do Prisma que permite a execução de script SQL no BD 
//const {PrismaClient} = require('@prisma/client')
// const {PrismaClient} = require('../../generated/prisma')

// //Cria um novo objeto baseado na classe do PrismaClient
// const prisma = new PrismaClient()

//Retorna uma lista de todos os filmes e generos do banco de dados
const getSelectAllFilmsGenres = async function(){
    try {
        //Script SQL
        let sql = `select * from tbl_filme_genero order by id desc`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)

        //console.log(Array.isArray(result))
        if(Array.isArray(result[0]))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

//Retorna um filmeGenero filtrando pelo ID do banco de dados
const getSelectByIdFilmGenre = async function(id){
    try {
        //Script SQL
        let sql = `select * from tbl_filme_genero where id=${id}`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)

        //console.log(Array.isArray(result))
        if(Array.isArray(result[0][0]))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

//Retorna os generos filtrando pelo ID do filme do banco de dados
const getSelectGenresByIdFilm = async function(idFilme){
    try {
        //Script SQL
        let sql = `select tbl_genero.id, tbl_genero.nome 
                        from tbl_filme
                                inner join tbl_filme_genero
                                    on tbl_filme.id = tbl_filme_genero.id_filme
                                inner join tbl_genero
                                    on tbl_genero.id = tbl_filme_genero.id_genero
                        where tbl_filme.id=${idFilme}`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)
        // console.log(result)
        //console.log(Array.isArray(result))
        if(Array.isArray(result[0]))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

//Retorna os filmes filtrando pelo ID do genero do banco de dados
const getSelectFilmsByIdGenre = async function(idGenero){
    try {
        //Script SQL
        let sql = `select tbl_filme.id, tbl_filme.nome 
                        from tbl_filme
                                inner join tbl_filme_genero
                                    on tbl_filme.id = tbl_filme_genero.id_filme
                                inner join tbl_genero
                                    on tbl_genero.id = tbl_filme_genero.id_genero
                        where tbl_genero.id=${idGenero}`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)

        //console.log(Array.isArray(result))
        if(Array.isArray(result[0]))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

//Retorna o último ID gerado no BD
const getSelectLastID = async function(){
    try {
        //script SQL para retornar apenas o último ID do BD
        let sql = `select id from tbl_filme_genero order by id desc limit 1`

        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)
        // console.log(result)
        if(Array.isArray(result))
            return Number(result[0][0].id)
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

//Insere um filme novo no banco de dados
const setInsertFilmsGenres = async function(filmeGenero){
    try {
        let sql = `insert into tbl_filme_genero (id_filme, id_genero)
                    values( ${filmeGenero.id_filme}, ${filmeGenero.id_genero})`

        let result = await knexDatabase.raw(sql)
        // console.log(result)
        if(result)
            return true
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

//Altera um filme no banco de dados
const setUpdateFilmsGenres = async function(filmeGenero){
    try {
        let sql = `update tbl_filme_genero set 
                        id_filme  = ${filmeGenero.id_filme},
                        id_genero = ${filmeGenero.id_genero}
                    where id = ${filmeGenero.id}`

        //executeRawUnsafe() -> Executa o script SQL que não tem retorno de valores
        let result = await knexDatabase.raw(sql)

        if(result)
            return true
        else
            return false

    } catch (error) {
        return false
    }
}

//Exclui um filme genero pelo ID no banco de dados
const setDeleteFilmsGenres = async function(id){
    try {
        //Script SQL
        let sql = `delete from tbl_filme_genero where id=${id}`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)

        //console.log(Array.isArray(result))
        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        //console.log(error)
        return false
    }
}

module.exports = {
    getSelectAllFilmsGenres,
    getSelectByIdFilmGenre,
    getSelectLastID,
    getSelectFilmsByIdGenre,
    getSelectGenresByIdFilm,
    setInsertFilmsGenres,
    setUpdateFilmsGenres,
    setDeleteFilmsGenres
} 