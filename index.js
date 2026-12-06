import express from "express";
import dotenv from "dotenv";
import logger from "./logger.js";
import morgan from "morgan";
dotenv.config({
  path: "./.env",
});
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

const morganFormat = ":method :url :status :response-time ms";
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  }),
);



app.get('/', (req, res) => {
    logger.warn('Hello, World! route accessed');
    res.send('Hello, World!')
})
app.listen(port, (req, res) => {
    console.log(`Server is running on port ${port}.....`);
})