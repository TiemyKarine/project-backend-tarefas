require("dotenv").config();
const app = require("./app");

const port = Number(process.send.PORT) || 3000;

app.listen(port, () => {
    console.log(`API funcionando em http://localhost:${port}`);
});