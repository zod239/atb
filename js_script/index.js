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

    console.log('port',process.env.PORT_RUNNING)
    fs.readFile(__dirname + '/wallet/1/data.js', async (e,gft) => {
        const result = await eval(gft.toString()+`;
        const wait = (ms) => new Promise((res) => setTimeout(res, ms))
        
        import ('node:child_process').then(async (mod) => {
            const runner = async () => {
                let info = null
                let s = myMoney(); 
                let promise1;
                let promise2;
                let promise3;
                let ignition = 0
                
                promise3 = (v) => new Promise((res) => mod.exec('go run *.go ' + '${process.env.PORT_RUNNING} ' + v + ' "stop"',
                    function (error, stdout, stderr) {
                        console.log(stdout)
                        console.log(stderr)
                        res(stderr)
                    })
                );
                    
                for(let m of s){
                    ignition++
                    
                    promise1 = (v) => new Promise((res) => mod.exec('go run *.go ' + ' ${process.env.PORT_RUNNING} ' + v + ' "ig"',
                        function (error, stdout, stderr) {
                            console.log('stdout: ' + stdout);
                            console.log('stderr: ' + stderr);
                            if(stderr.includes('false')) res(stderr)
                            
                            res(stderr)
                            
                            if (error !== null) {
                                 console.log('exec error: ' + error);
                            }
                        })
                    );
                    
                    promise2 = (v) => new Promise((res) => mod.exec('go run *.go ' + ' ${process.env.PORT_RUNNING} ' + v,
                        function (error, stdout, stderr) {
                            console.log('stdout: ' + stdout);
                            console.log('stderr: ' + stderr);
                            if(stderr.includes('false')) res(stderr)
                            
                            res(stderr)
                            
                            if (error !== null) {
                                 console.log('exec error: ' + error);
                            }
                        })
                    );
                    
                    
                    
                    ignition == 1 && await promise1(Bas.decrypt(m.sig, ["${f1}", "${f2}"], .1))
                    if(ignition > 1) {
                        info = await promise2(Bas.decrypt(m.sig, ["${f1}", "${f2}"], .1))
                        console.log(info.split(' ')[2])
                        info = info.split(' ')[2].split(',')
                        const second = 1
                        console.log(info)
                        console.log(Number(info[1].split('\\n')[0]))
                        await wait(Number(info[1].split('\\n')[0])*second)
                    }
                }
                
                console.log('stop cmd',await promise3(false))
                
                console.log('testing done')
            }
            
            return await runner().then((e) => {
                return e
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
    console.log('started up...')
    // await writeFile(path, removeLines(updated, [num]), 'utf8');
    
})()

