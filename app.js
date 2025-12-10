/***********************************************************************************************
 * Objetivo: Arquivo responsável pelas requisições da API do projeto da locadora de Filmes
 * Data: 07/10/2025
 * Autor: Marcel
 * Versão: 1.0
 ***********************************************************************************************/

//Import das bibliotecas para criar a API
const express       = require('express')
const cors          = require('cors')
const bodyParser    = require('body-parser')

//Cria um objeto especialista no formato JSON para receber os dados do body (POST E PUT)
const bodyParserJSON = bodyParser.json()


//Cria o objeto app para criar a API
const app = express()

//Porta
const PORT = process.PORT || 8080

//Configurações do cors
app.use((request, response, next) =>{
    response.header('Access-Control-Allow-Origin', '*')
    response.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    
    app.use(cors())
    next()
})

//Import das controller da API
const controllerFilme = require('./controller/filme/controller_filme.js')

//Endpoint para o CRUD de Filmes

//Retorna a lista de filmes
app.get('/v1/locadora/filme', cors(), async function(request, response){
    //Chama a função da controller para retornar todos os filmes
    let filme = await controllerFilme.listarFilmes()
 
    response.status(filme.status_code)
    response.json(filme)
})

//Retorna um filme filtrando pelo ID
app.get('/v1/locadora/filme/:id', cors(), async function(request, response){

    //Recebe o ID enviado na requisição via parametro
    let idFilme = request.params.id
   

    //Chama a função da controller para retornar todos os filmes
    let filme = await controllerFilme.buscarFilmeId(idFilme)
 
    response.status(filme.status_code)
    response.json(filme)
})

//Insere um novo filme no BD
app.post('/v1/locadora/filme', cors(), bodyParserJSON, async function(request, response){
    //Recebe o objeto JSON pelo body da requisição
    let dadosBody = request.body

    //Recebe o content type da requisição
    let contentType = request.headers['content-type']

    //Chama a função da controller para inserir o filme, enviamos os dados do body e o content-type
    let filme = await controllerFilme.inserirFilme(dadosBody, contentType)

    response.status(filme.status_code)
    response.json(filme)


})

app.put('/v1/locadora/filme/:id', cors(), bodyParserJSON, async function(request, response){
    //Recebe os dados do body
    let dadosBody = request.body

    //Recebe o id do filme encaminhado pela URL
    let idFilme   = request.params.id

    //Recebe o content-type da requisição
    let contentType = request.headers['content-type']

    //Chama a função para atualizar o filme
    let filme = await controllerFilme.atualizarFilme(dadosBody, idFilme, contentType)

    response.status(filme.status_code)
    response.json(filme)
})

//Exclui o filme filtrando pelo ID
app.delete('/v1/locadora/filme/:id', cors(), async function(request, response){
    
    //Recebe o ID encaminhado via parametro na requisição
    let idFilme = request.params.id

    //Chama a função para listar os filmes do BD
    let filme = await controllerFilme.excluirFilme(idFilme)
    //console.log(filme)
    response.status(filme.status_code)
    response.json(filme)
})




//Retorna a lista de todos os filmes
app.get('/v1/locadora/genero', cors(), async function(request, response){
    
    //Chama a função para listar os filmes do BD
    let genero = await controllerGenero.listarGeneros()
    //console.log(filme)
    response.status(genero.status_code)
    response.json(genero)
})

//Retorna o filme filtrando pelo ID
app.get('/v1/locadora/genero/:id', cors(), async function(request, response){
    
    //Recebe o ID encaminhado via parametro na requisição
    let idGenero = request.params.id

    //Chama a função para listar os filmes do BD
    let genero = await controllerGenero.buscarGeneroId(idGenero)
    //console.log(filme)
    response.status(genero.status_code)
    response.json(genero)
})

//Insere um novo Filme
app.post('/v1/locadora/genero', cors(), bodyParserJSON, async function(request, response){
    //Recebe os dados do body da requisição (Se você utilizar o bodyParser, é obrigatório ter no endPoint)
    let dadosBody = request.body

    //Recebe o tipo de dados da requisição (JSON ou XML ou ....)
    let contentType = request.headers['content-type']

    //Chama a função da controller para inserir o novo filme, encaminha os dados e o content-type 
    let genero = await controllerGenero.inserirGenero(dadosBody, contentType)

    response.status(genero.status_code)
    response.json(genero)
})

//Atualiza um filme existente
app.put('/v1/locadora/genero/:id', cors(), bodyParserJSON, async function(request, response){
    //Recebe o ID do filme
    let idgenero = request.params.id

    //Recebe os dados a serem atualizados
    let dadosBody = request.body

    //Recebe o content-type da requisição
    let contentType = request.headers['content-type']

    //chama a função para atualizar o filme e encaminha os dados, o id e o content-type
    let genero = await controllerFilme.atualizarGenero(dadosBody, idGenero, contentType)

    response.status(genero.status_code)
    response.json(genero)
})

//Retorna o filme filtrando pelo ID
app.delete('/v1/locadora/genero/:id', cors(), async function(request, response){
    
    //Recebe o ID encaminhado via parametro na requisição
    let idGenero = request.params.id

    //Chama a função para listar os filmes do BD
    let genero = await controllerGenero.excluirGenero(idGenero)
    //console.log(filme)
    response.status(genero.status_code)
    response.json(genero)
})

app.listen(PORT, function(){
    console.log('API aguardando requisições!!!')
})