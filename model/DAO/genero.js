/******************************************************************************
 * Objetivo: Arquivo responsável pelo CRUD de dados no MySQL referente ao filme
 * Data: 01/10/2025
 * Autor: Marcel
 * Versão: 1.0
*****************************************************************************/
/*
    Exemplos de dependencias para conexão com o BD
        Bancos de Dados relacionais
            Sequelize   -> Foi utilizado em muitos projetos desde o inicio do node
            Prisma      -> É uma dependencia atual que trabalha com BD (MYSQL, PostgreSQL, SQL Server) (SQL ou ORM)
                npm install prisma --save           -> Instalar o prisma (Conexão com o Database)
                npm install @prisma/client --save   -> Instalar o cliente do prisma (Executar scripts SQL no BD)
                npx prisma init                     -> Prompt de comando para inicializar o prisma no projeto 
                npx prisma migrate dev              -> Realiza o sincronismo entre o prisma e o BD (CUIDADO,
                                                    nesse processo você poderá perder dados reais do BD, pois
                                                    ele pega e cria as tabelas programadas no ORM schema.prisma)
                npx prisma generate                 -> Apenas realiza o sincronismo entre o prima e o BD, geralmente
                                                    usamos para rodar o projeto em um PC novo 

            Knex        -> É uma dependencia atual que trabalha com MYSQL

        Banco De Dados Não Relacional    
            Mongoose    -> É uma dependencia para o Mongo DB (Não relacional)


        
*/

const knex = require('knex');
const knexConfig = require('../database_config/knexfile');

// Carrega a configuração 'development'
const knexDatabase = knex(knexConfig.development);

//Import da dependencia do Prisma que permite a execução de script SQL no BD 
//const {PrismaClient} = require('@prisma/client')
// const {PrismaClient} = require('../../generated/prisma')

// //Cria um novo objeto baseado na classe do PrismaClient
// const prisma = new PrismaClient()

//$queryRawUnsafe() -> permite executar um script SQL 
    //de uma varável e que retorna valores do banco (SELECT)
//$executeRawUnsafe() -> permite executar um script SQL 
    //de uma varável e que NÃO retorna dados do banco (INSERT, UPDATE E DELETE)

//$queryRaw() -> permite executar um script SQL 
    //SEM estar em uma varável e que retorna valores do banco (SELECT) e
    // faz tratamentos de seguranção contra SQL Injection

//$executeRaw() -> permite executar um script SQL 
    //SEM estar em uma varável e que NÃO retorna dados do banco (INSERT, UPDATE E DELETE)
    // faz tratamentos de seguranção contra SQL Injection

//Retorna uma lista de todos os filmes do banco de dados
const getSelectAllGenders = async function(){
    try {
        //Script SQL
        let sql = `select * from tbl_genero order by id desc`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)

        //console.log(Array.isArray(result))
        if(Array.isArray(result[0]))
            return result
        else
            return false

    } catch (error) {
        //console.log(error)
        return false
    }
}

//Retorna um filme filtrando pelo ID do banco de dados
const getSelectByIdGender = async function(id){
    try {
        //Script SQL
        let sql = `select * from tbl_genero where id=${id}`
        
        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)

        //console.log(Array.isArray(result))
        if(Array.isArray(result[0]))
            return result
        else
            return false

    } catch (error) {
        //console.log(error)
        return false
    }
}

//Retorna o último ID gerado no BD
const getSelectLastID = async function(){
    try {
        //script SQL para retornar apenas o último ID do BD
        let sql = `select id from tbl_genero order by id desc limit 1`

        //Encaminha para o BD o srcipt SQL
        let result = await knexDatabase.raw(sql)
 
        if(Array.isArray(result))
            return Number(result[0][0].id)
        else
            return false

    } catch (error) {

        return false
    }
}

//Insere um filme novo no banco de dados
const setInsertGenders = async function(genero){
    try {
        let sql = `insert into tbl_genero (	nome)
                    values( '${genero.nome}')`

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

//Altera um filme no banco de dados
const setUpdateGenders = async function(genero){
    try {
        let sql = `update tbl_genero set 
                        nome                = '${genero.nome}'
                        
                    
                    where id = ${genero.id}`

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

//Exclui um filme pelo ID no banco de dados
const setDeleteGenders = async function(id){
    try {
        //Script SQL
        let sql = `delete from tbl_genero where id=${id}`
        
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
    getSelectAllGenders,
    getSelectByIdGender,
    setInsertGenders,
    setUpdateGenders,
    getSelectLastID,
    setDeleteGenders
} 