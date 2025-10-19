import express from "express"
import multer from "multer"

const PORT = 8181

let upload = multer({dest: 'uploads/'});

const app = express();
app.use(express.static('public'));
app.use(express.json());

app.post('/upload', upload.single('file'), function (req, res) {
    let {body, file} = req;
    console.log({data: body.data, file});
    res.set('Refresh', `5;url=http://localhost:${PORT}/`);
    res.send({data: body.data, file});
});

app.listen(PORT, () => {
    console.log(`Server started @  http://localhost:${PORT}/`);
})