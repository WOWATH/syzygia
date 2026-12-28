// The first landscape is the sea. Each print after the gift has one stop.
// Adjust the horizontal phone crop and vertical wide crop independently.
(() => {
 // The same file supplies asset names to the local tools and labels to the page.
 let text;
 if(typeof module!=='undefined'){
  const book=require('./copy-core.cjs');
  const copy=require('node:fs').existsSync(book.config)?book.read():book.defaults;
  text=key=>copy[key];
 }else text=window.blueText;
 const places = [
  ['sea-wide','gift',50,50,'#089dc1'],
  ['station','first',37,44,'#ffa858'],
  ['stars','gold',25,35,'#cd97fc'],
  ['lagoon','solo',35,45,'#09bcd6'],
  ['castle','knight',36,43,'#867af3'],
  ['apothecary','blue',33,48,'#33c6ad'],
  ['village','snow',49,47,'#ffb59e'],
  ['clover','luck',38,51,'#9dcd4e'],
  ['carnival','pink',32,43,'#ff80ab'],
  ['wisteria','violet',50,45,'#c791ff'],
  ['hearth','ginger',31,49,'#ff943d'],
  ['bakery','cake',41,62,'#ff8273']
 ].map(([id,print,x,y,color])=>({id,name:text('scene.'+print),x,y,color,image:'assets/'+id+'.webp'}));
 if(typeof module!=='undefined')module.exports=places;
 else window.places=places;
})();
