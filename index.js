const { Bas } = require('./lib/bas/index')
const fs = require('fs')
import { readFile, writeFile } from 'node:fs/promises';

// get funds that are claimable
// store in files
// 1. repurpose to smaller denominations
// // const arrMicro = Bas.encrypt(message, [f1, f2], .1)
const t = true
const f = false;

(t||f) && (async() => {
    const f = await fs.readFileSync(__dirname + '/.env')
    const env = JSON.parse(f.toString())
    const f1 = env.PASS
    const f2 = env.PASS2

    fs.readFile(__dirname + '/wallet/1/data.js', (e,d) => {
        eval(d.toString()+`;
        var exec = require('child_process').exec;
        (async () => {
            let num = 0;
            let s = myMoney(); 
            let promise;
            for(let m of s){
                
                promise = (v) => new Promise((res) => exec('go run ap.go ' + v,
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
        })()
        
    `)
    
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

