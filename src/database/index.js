//CARREGA OS MODULES E MONTA OS RELACIONAMENTOS

import Sequelize from "sequelize";
import databaseConfig from "../config/database";
import Aluno from "../models/Aluno";
import User from "../models/User";
import Foto from "../models/Foto";

const models = [Aluno, User, Foto];

const connection = new Sequelize(databaseConfig); //Criando o objeto de conexão com o banco

//Modelo.init(objetoDeConexão); Registrando modelo no Sequilize
models.forEach((model) => model.init(connection)); //CARREGA OS MODEL
models.forEach(
  (model) => model.associate && model.associate(connection.models),
); //Se a funcção estatica model.associate existir ele vai conectar 
