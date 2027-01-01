/* DE-CHI'S STOCK LIST: edit this file to change what the shop shows.
   price: naira per unit, e.g. price: 4500. Leave null to show "Ask for price".
   colours: name, photo in the img folder, dot colour, fabric code.
   use: which filters it appears under: women, men, bridal, everyday. */
/* bulk: true shows the bulk prices line for tailors and fashion schools, false hides it. */
const SHOP = { phone: '2348039316046', bulk: true };

const PHOTOS = [
  { id:'floral-jacquard', name:'Floral metallic jacquard', info:'Raised flowers with gold leaves running across a white ground. Nine colours.', use:['women','bridal'], unit:'yard', price:null,
    colours:[['Emerald','green','#0f8a78','DC-101'],['Purple','purple','#4a1fc4','DC-102'],['Royal blue','royal','#1f2fc0','DC-103'],['Sky blue','sky','#1d8fd6','DC-104'],['Black','black','#1c1c1e','DC-105'],['Gold','gold','#c9a13a','DC-106'],['Burnt orange','orange','#d9541e','DC-107'],['Peach','peach','#e0a878','DC-108'],['Pink','pink','#dc92aa','DC-109']] },
  { id:'sunburst-jacquard', name:'Sunburst jacquard', info:'Fine pleated rays under a raised flower, with a soft shine.', use:['women','bridal'], unit:'yard', price:null,
    colours:[['Champagne gold','champagne','#d9b98c','DC-201'],['White silver','white','#e3e5ea','DC-202']] },
  { id:'paisley-brocade', name:'Gold paisley brocade', info:'White paisley on a shining gold ground.', use:['women','men'], unit:'yard', price:null, colours:[['Gold and white','paisley','#c8b57c','DC-301']] },
  { id:'geo-jacquard', name:'Royal geometric jacquard', info:'Royal blue satin face with silver woven shapes.', use:['women','men'], unit:'yard', price:null, colours:[['Royal blue','geo','#1b3fd0','DC-401']] },
  { id:'paisley-embroidered', name:'Paisley embroidered lace', info:'Thick yellow embroidery on a pale ground.', use:['women'], unit:'yard', price:null, colours:[['Yellow','paisleylace','#d6cc1c','DC-501']] },
  { id:'rose-shimmer', name:'Red rose shimmer', info:'Black roses on embossed red with a fine glitter.', use:['women'], unit:'yard', price:null, colours:[['Red and black','roses','#d01522','DC-601']] },
  { id:'swirl-metallic', name:'Ivory swirl metallic', info:'Quiet gold swirls woven into ivory.', use:['women','men','bridal'], unit:'yard', price:null, colours:[['Ivory gold','swirl','#d8cba8','DC-701']] },
  { id:'polka', name:'Black polka dot', info:'Bold black dots on a speckled white ground.', use:['women','everyday'], unit:'yard', price:null, colours:[['Black and white','dots','#26282d','DC-801']] }
];

/* These use drawn pictures until real photos are added to the img folder. */
const MATERIALS = [
  ['lace','Lace',['women','men','bridal'],'Aso ebi, gowns, buba and iro'],
  ['damask','Damask',['women','men'],'Agbada, wrappers and gele'],
  ['aso-oke','Aso oke',['women','men','bridal'],'Traditional weddings, gele and fila'],
  ['ankara','Ankara (Hitarget wax)',['women','men','everyday'],'Gowns, shirts and two-piece sets'],
  ['senator','Senator material',['men'],'Senator tops, trousers and kaftans'],
  ['linen','Linen',['men','women','everyday'],'Shirts, trousers and easy dresses'],
  ['crepe','Crepe',['women','bridal','everyday'],'Fitted gowns and skirts'],
  ['chiffon','Chiffon',['women','bridal'],'Blouses, overlays and sleeves'],
  ['satin-shiny','Satin, shining face',['women','bridal'],'Evening gowns and robes'],
  ['satin-dull','Satin, dull face',['women','bridal'],'Bridesmaids and fitted gowns'],
  ['duchess','Duchess satin',['women','bridal'],'Structured bridal gowns'],
  ['mikado','Mikado',['bridal'],'Ball gowns and clean bridal shapes'],
  ['suede','Suede',['women','men','everyday'],'Jackets, skirts and trims'],
  ['jeans','Jeans',['women','men','everyday'],'Trousers, jackets and skirts']
].map(([id,name,use,info]) => ({ id, name, use, info, unit:'yard', price:null, drawn:true, colours:[] }));

const MORE = ['Jokonso','Polen','Vintage','Bale materials'].map(n => ({ id:'x-'+n.toLowerCase().replace(/ /g,'-'), name:n, use:['women','men','bridal','everyday'], unit:'yard', price:null, colours:[] }));

const TRIMS = [['zips','Zips','Tell us the length and colour'],['beads','Beads','Tell us the colour and size'],['lining','Lining','Matched to your fabric'],['satin-trim','Satin','For facing, binding and finishing'],['trimmings','Trimmings','Laces, braids and edges'],['other','Something else','Describe it and we will check the shop']]
  .map(([id,name,info]) => ({ id:'t-'+id, name, info, use:[], unit:id==='lining'||id==='satin-trim'||id==='trimmings'?'yard':'piece', price:null, colours:[] }));
