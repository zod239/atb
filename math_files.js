// read files
import fs from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
const { Bas } = require('./lib/bas/index');

class ATBMath {
    memVal
    passwords
    
    constructor(pws){
        this.passwords = pws
    }
    
    async read(fileName) {
        const path = fileName // ;
        let text = await readFile(path, 'utf8');
        const pw = `${this.passwords.map(el => `"${el}"`)}`
        const val = eval(`${text.toString()} let sum = 0; let m = myMoney(); for(let s of m) {sum+=Number(Bas.decrypt(s.sig, [${pw}], .1))}; sum`)
        return val
    }
    
    async add(fnA, fnB) {
        const a = await this.read(fnA)
        const b = await this.read(fnB)
        
        this.memVal = a + b
        
        return this
    }
    
    async sub(fnA, fnB) {
        const a = await this.read(fnA)
        const b = await this.read(fnB)
        
        this.memVal = a - b
        
        return this
    }
    
    async gte(val1, val2) {
        if(val2){
            return val1 >= val2
        }
        
        if(!this.memVal) throw Error('no memory')
        
        return this.memVal >= val1
    }
    
    async lt(val1, val2) {
        if(val2){
            return val1 < val2
        }
        
        if(!this.memVal) throw Error('no memory')

        return this.memVal < val1
    }
    
    async render() {
        return this.memVal
    }
}

(async () => {
    const fnA = __dirname + '/wallet/5/data.js'
    const fnB = __dirname + '/wallet/1/data.js'
    
    const f = await fs.readFileSync(__dirname + '/.env')
    const env = JSON.parse(f.toString())

    const am = new ATBMath([env.PASS, env.PASS2])
    
    // get sum && get gte    
    if((await am.add(fnA, fnB)).gte(5)) {
        console.log('>')
    }
    
    if((await am.sub(fnA, fnB)).lt(1000)){
        console.log('lesser')
    }
})()
