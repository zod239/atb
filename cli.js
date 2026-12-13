import fs from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
const { Bas } = require('./lib/bas/index');

const denom = process.argv[2];
const amount = process.argv[3];

(async () => {
    
    for(let m = 0; m < Number(amount); m++){
        const path = __dirname + `/wallet/${denom}/data.js`;
        let text;
        let name = '~zod'
        
        try {
            text = await readFile(path, 'utf8');
        } catch(err){
            const crafted = `function* myMoney(owner = {name: '${name}'}) {
}
            `
            text = crafted
            await writeFile(path, crafted, 'utf8');
        }
        
        const lines = text.split('\n')
        const f = await fs.readFileSync(__dirname + '/.env')
        const env = JSON.parse(f.toString())
        const f1 = env.PASS
        const f2 = env.PASS2
        const message = denom
        const arrMicro = Bas.encrypt(message, [f1, f2], 0.1)
        const dataMoney = `\tyield {tags: [{time: ${Date.now()}}, {history: []}], sig: [${arrMicro}]}`
        lines.splice(1,0,dataMoney)
        const updated = lines.join('\n')
        await writeFile(path, updated, 'utf8');
    }
})()
