// Private Firebase-compatible database for the tests.
// Fixes one fault in the test package: Firebase orders list keys 0,1,2..10, the
// package ordered them as text (0,1,10,2), which made it refuse valid saves.
const H=require('firebase-server/dist/lib/firebase-hash');const crypto=require('crypto');
const num=/^(0|[1-9]\d*)$/,hash=v=>{if(v===null)return'';let s='';if(typeof v==='object'){for(const k of Object.keys(v).sort((a,b)=>{const i=num.test(a),j=num.test(b);return i&&j?a-b:i?-1:j?1:a<b?-1:1}))s+=`:${k}:${hash(v[k])}`}else{const b=Buffer.alloc(8);if(typeof v==='number')b.writeDoubleBE(v);s=`${typeof v}:${typeof v==='number'?b.toString('hex'):v}`}return crypto.createHash('sha1').update(s).digest('base64')};
H.getFirebaseHash=hash;
const F=require('firebase-server');const S=F.default||F;const s=new S(+process.argv[2],'127.0.0.1:'+process.argv[2],{});
// The name is the address phones are told to reconnect to, so it needs the port.
// admin: read whole db over http
require('http').createServer(async(q,r)=>{try{const v=await s.getValue();r.end(JSON.stringify(v))}catch(e){r.end('ERR '+e.message)}}).listen(+process.argv[2]+1,'127.0.0.1');console.log('up');
