import fs from 'node:fs';
import FormData from 'form-data';
import fetch from 'node-fetch';

const URL = 'http://localhost:8181/upload';
const FILE_PATH = './random.bin';

const form = new FormData();
let stream = fs.createReadStream(FILE_PATH);
form.append('file', stream, 'random.bin');
form.append('data', 'test data');

const totalSize = fs.statSync(FILE_PATH).size;
let uploaded = 0;

stream.on('data', chunk => {
    uploaded += chunk.length;
    const percent = ((uploaded / totalSize) * 100).toFixed(2);
    process.stdout.write(`\rUploaded: ${percent}%`);
    if(uploaded === totalSize){
        process.stdout.write(`\r\n`);
    }
});

const res = await fetch(URL, {
    method: 'POST',
    body: form,
    headers: form.getHeaders()
});
console.log('fetch status', res.status, await res.json());

