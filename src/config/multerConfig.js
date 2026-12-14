//Configurações de importação de arquivos (fotos)
import multer from "multer";
import { extname, resolve } from "path";

const aleatorio = () => {
  return Math.floor(Math.random() * 10001) + 10000;
}; //Gera um número de 10000 a 20000

export default {
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "image/png" && file.mimetype !== "image/jpeg") {
      return cb(
        new multer.MulterError(
          "O Arquivo precisa ser uma imagem (.jpg ou .png)",
        ),
      );
    }
    return cb(null, true);
  },
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, resolve(__dirname, "..", "..", "uploads", "images")); //Seta local para armazenar as fotos
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}_${aleatorio()}${extname(file.originalname)}`); //Seta configuração de nome para as fotos
    },
  }),
};
