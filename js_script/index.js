import { Bas } from './lib/bas/index.js'
import fs from 'fs'
import { readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
    
const __dirname = dirname(fileURLToPath(import.meta.url));

const t = true
const f = false;

(t||f) && (async() => {
    const f = await fs.readFileSync(__dirname + '/.env')
    const env = JSON.parse(f.toString())
    const f1 = env.PASS
    const f2 = env.PASS2;
// const testFolder = __dirname;

// fs.readdirSync(testFolder).forEach(file => {
//   // will also include directory names
//   console.log(file);
// });


(async () => {
    console.log(await eval(`
    
    import ('node:child_process').then(async (mod) => {
        let p = () => new Promise((res) => mod.exec('ls', (er, stdout) => {
            res(stdout)
        }))
        
        return await p()    })
`))

})()

    console.log(__dirname)
    fs.readFile(__dirname + '/wallet/1/data.js', async (e,d) => {
        console.log(e)
        console.log(d.toString())
        const result = await eval(d.toString()+`;
        import ('node:child_process').then(async (mod) => {
            const runner = async () => {
                let num = 0;
                let s = myMoney(); 
                let promise;
                for(let m of s){
                    
                    promise = (v) => new Promise((res) => mod.exec('go run *.go ' + v,
                        function (error, stdout, stderr) {
                            console.log('stdout: ' + stdout);
                            console.log('stderr: ' + stderr);
                            if(stderr.includes('false')) res()
                            
                            res()
                            
                            if (error !== null) {
                                 console.log('exec error: ' + error);
                            }
                        })
                    );
                    
                    await promise(Bas.decrypt(m.sig, ["${f1}", "${f2}"], .1))
                    num++
                }
                console.log('testing')
                await promise(false)
            }
            
            return await runner().then(() => {
                return 45
            })
        })

    `)
    
    console.log(result)
    
    })
    
    const path = __dirname + '/wallet/1/data.js';
    const text = await readFile(path, 'utf8');

    let ln = 0;
    let num = 1;

    const removeLines = (data, lines = []) => {
        return data
            .split('\n')
            .filter((val, idx) => lines.indexOf(idx) === -1)
            .join('\n');
    }

    const lines = text.split('/n')
    const updated = text
      .split(/\r?\n/)
      .map(line => {
        if(ln == num){
            ln++
            return '&^'
        } else {
            ln++
            return line
        }  
      })
      .map(l => l.replaceAll('&^', ''))
      .join('\n');
    console.log('ending')
    // await writeFile(path, removeLines(updated, [num]), 'utf8');
    
})()

