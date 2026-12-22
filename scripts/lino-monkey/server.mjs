import http from 'node:http';import{readFile,writeFile,mkdir}from'node:fs/promises';import{join,extname}from'node:path';
const D=import.meta.dirname,T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png'};
http.createServer(async(q,r)=>{try{const u=new URL(q.url,'http://x');if(q.method==='POST'){const ch=[];for await(const c of q)ch.push(c);
if(u.pathname==='/frame'){const c=u.searchParams.get('clip').replace(/[^\w-]/g,''),n=String(+u.searchParams.get('n')).padStart(4,'0');await mkdir(join(D,'frames',c),{recursive:true});await writeFile(join(D,'frames',c,n+'.png'),Buffer.concat(ch));}else console.log(Buffer.concat(ch).toString().slice(0,300));r.end('ok');return}
const f=u.pathname.replace(/\.\./g,'');const b=await readFile(join(D,f));r.writeHead(200,{'content-type':T[extname(f)]||'text/plain','cache-control':'no-store'});r.end(b)}catch(e){r.writeHead(500);r.end(String(e))}}).listen(5191,'127.0.0.1');
