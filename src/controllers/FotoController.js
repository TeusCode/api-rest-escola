import multer from "multer";
import multerConfig from "../config/multerConfig.js";

import Foto from "../models/Foto.js";
import Aluno from "../models/Aluno.js";

const upload = multer(multerConfig).single("foto");

class FotoController {
  async store(req, res) {
    //Executa o multer
    return upload(req, res, async (error) => {
      if (error) {
        return res.status(400).json({
          erros: [error.code || error.message],
        });
      }

      try {
        // Agora o Multer já processou o formulário.
        const { aluno_id } = req.body;

        const aluno = await Aluno.findByPk(aluno_id);

        if (!aluno) {
          return res.status(404).json({
            erros: ["Aluno não existe!"],
          });
        }

        const { filename, originalname } = req.file;

        const fotoBanco = await Foto.create({ originalname, filename, aluno_id });

        return res.json(fotoBanco);
      } catch (error) {
        return res.status(400).json({
          erros: [error.message],
        });
      }
    });
  }
}

export default new FotoController();
