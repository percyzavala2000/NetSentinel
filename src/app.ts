import { Server } from './presentation/Server.js';

(async ()=>{
  await main();

})();

function main(){
  console.log('Starting NetSentinel..');
  Server.start();
}