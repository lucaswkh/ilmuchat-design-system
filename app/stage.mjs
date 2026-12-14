import {copyFileSync,cpSync} from 'node:fs'
copyFileSync('dist/index.html','../index.html')
cpSync('dist/assets','../assets',{recursive:true})
