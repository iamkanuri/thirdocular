// Stop a build that still carries a placeholder meant to be replaced before publishing.
import {readFileSync} from 'node:fs';
const marker='STRIPE_PAYMENT_LINK_PLACEHOLDER';
for(const file of ['accuracy/index.html']){
 if(readFileSync(file,'utf8').replace(/<!--[\s\S]*?-->/g,'').includes(marker)){
  console.error(`${file} still contains ${marker}. Add the Stripe payment link before building.`);
  process.exit(1);
 }
}
