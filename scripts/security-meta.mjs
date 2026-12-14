// GitHub Pages cannot set response headers. Protect all maintained pages
// with a CSP meta policy; frame-ancestors must still be set at the CDN edge.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
for(const file of ['dist/index.html','dist/agent-team-fit/index.html',
 'dist/notes/index.html','dist/notes/same-commit-two-answers/index.html',
 'dist/notes/correcting-my-error-bound/index.html','dist/notes/tools-that-say-what-they-change/index.html',
 'dist/retired/privi/index.html','dist/retired/aislelens/index.html',
 'dist/accuracy/index.html','dist/accuracy/sample/index.html','dist/accuracy/sample/launch-check/index.html','dist/lessons/index.html','dist/retired/index.html','dist/about/index.html']){
 let html=readFileSync(file,'utf8');
 const hashes=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
  .filter(m=>!m[1].includes('src='))
  .map(m=>"'sha256-"+createHash('sha256').update(m[2]).digest('base64')+"'");
 const policy=`default-src 'self'; script-src 'self' ${hashes.join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests`;
 html=html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="strict-origin-when-cross-origin">');
 writeFileSync(file,html);
}
console.log('CSP added to all fourteen maintained pages; inline scripts use hashes.');
