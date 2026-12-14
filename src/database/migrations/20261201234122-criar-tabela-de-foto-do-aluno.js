//INSTRUÇÕES PARA CRIAR A ESTRUTURA FISICA

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("fotos", {
      id: {
        type: Sequelize.INTEGER, //Tipo de dado
        allowNull: false, //Valor vazio
        autoIncrement: true, //Gerar um número sempre que insere um novo registro
        primaryKey: true,
      },
      originalname: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      filename: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      aluno_id: {
        //Chave estrangeira
        type: Sequelize.INTEGER,
        allowNull: true,
        reference: {
          //Referencia outra tabela "alunos"
          model: "alunos",
          key: "id", //Coluna de referência
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("fotos");
  },
};
