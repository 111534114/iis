const express = require("express");
const app = express();
const port = 3000;

app.use(express.static(__dirname)); // 提供靜態檔案
app.listen(port, () => {
    console.log(`伺服器啟動中：http://localhost:${port}`);
});