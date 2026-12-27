// Distances north are positive here and on the atlas. Three.js uses negative Z.
export const sites={
  elder:[40,129.83], chest:[38.21,127.12], entrance:[20,145], summit:[20,185],
  Ravenfield:[142,206], 'Ancient Ruins':[150,144], Highmarket:[132,110],
  Seabrook:[164,74], 'Western Woods':[-150,170], 'South Fen':[-142,58]
};
export const routes=[
  [sites.summit,[40,208],[88,220],sites.Ravenfield,[146,180],sites['Ancient Ruins'],[150,131],[132,123],sites.Highmarket,[132,96],[162,88],sites.Seabrook],
  [sites.summit,[-28,207],[-96,213],[-150,188],sites['Western Woods'],[-154,114],sites['South Fen']]
];
export const chapters=[
  ['The Forgotten Valley','Ask an innkeeper, the smith and a shopkeeper about the roads.'],
  ["The Old Man’s Secret",'Find Alden in Moon Lodge, the northern round cottage in Mistwatch.'],
  ['The Hidden Passage','Follow the road north of Mistwatch to the sun seal.'],
  ['Beyond the Mountains','Walk through the mountain into daylight.'],
  ['A Stranger in Ravenfield','Follow the eastern road and speak to the guard at Ravenfield.'],
  ['Echoes of the Kingdom','Read the stone in the Ancient Ruins south of Ravenfield.'],
  ['The Road Home','Return to Alden in Moon Lodge with the warning.'],
  ['The Valley Remembers','The road is open. The valley wards must stay lit.']
];
const clues={
  Innkeeper:'All roads eventually lead back here.',
  Smith:'People have tried crossing the mountains. Few returned.',
  Shopkeeper:'There was a kingdom beyond these mountains once. Or so the stories say.'
};
export function createJourney(){
  const heard=new Set(),seen=new Set();
  let stage=0,permission=false,draught=false,apples=1,coins=5,selected=false;
  const note=text=>({title:chapters[stage][0],text});
  return {
    get stage(){return stage;},get map(){return stage>=2;},get open(){return stage>=3;},
    get apples(){return apples;},get coins(){return coins;},get selected(){return selected;},
    get objective(){
      if(stage===0)return 'Ask the '+Object.keys(clues).filter(k=>!heard.has(k)).join(' · ');
      if(stage===1&&permission)return 'Take the map from the brass-bound chest in Moon Lodge.';
      return chapters[stage][1];
    },
    seen,
    get items(){
      const slots=['Map','Torch','Bow & Arrow','Shield','Sword',...Array(apples).fill('Apple')];
      if(draught)slots.push('Wolfbane');
      return slots;
    },
    reward(){
      if(this.items.length>=16)return false;
      draught=true;
      return true;
    },
    drink(){
      if(!draught)return;
      draught=false;
      return {title:'Wolfbane',text:'You drink the healing draught. Health restored.',heal:true};
    },
    selectApple(){selected=apples>0;return selected;},
    eat(){
      if(!selected||!apples)return;
      selected=false;apples--;
      return {title:'Apple',text:'Health restored.',heal:true};
    },
    takeApple(){
      const title='Market';
      if(this.items.length>=16)return {title,text:'Pack full. Use an item first.'};
      apples++;
      return {title,text:'Apple tucked into your pack.',packed:true};
    },
    buy(title){
      if(this.items.length>=16)return {title,text:'Pack full. Use an item first.'};
      if(!coins)return {title,text:'Out of coins? Hunt wolves for the bounty.'};
      coins--;apples++;
      return {title,text:'Apple packed. Choose Apple in Inventory, then Interact to eat. Coins left · '+coins};
    },
    bounty(){coins++;},
    hear(role){
      if(!clues[role]||heard.has(role))return;
      heard.add(role);
      if(heard.size===3)stage=1;
      return {title:role+' · '+heard.size+' / 3',text:clues[role]+(stage===1?' Ask Alden at Moon Lodge in northern Mistwatch.':' Nobody has left in generations.')};
    },
    elder(){
      if(stage===6){stage++;return note('The wards still hold. We can travel by day, but the valley must stay guarded at night.');}
      if(stage===0)return note('There is a way out. I know because I came through it. First, ask the villagers about the roads.');
      if(stage===1){permission=true;return {title:'Alden · There is a way out. I know because I came through it.',text:'Take it. Follow the mountain path. And when you reach the other side, remember us.'};}
      return note(this.objective);
    },
    chest(){
      if(!permission)return note('Ask Alden before taking anything from his chest.');
      if(stage===1){stage++;return {title:'Escape the Valley',text:'Map found. Open Inventory and choose Map to see the mountain path.'};}
      return note(this.objective);
    },
    seal(){
      if(stage<2)return note('A carved slot matches a folded sheet of parchment. '+this.objective);
      if(stage===2)stage++;
      return note(this.objective);
    },
    visit(x,d){
      if(stage===3&&d>=185){stage++;seen.add('Eastern Marches');return note(this.objective);}
      if(stage<4)return;
      for(const name of ['Ravenfield','Western Woods','South Fen','Ancient Ruins','Highmarket','Seabrook']){
        const [a,b]=sites[name];
        if(!seen.has(name)&&Math.hypot(x-a,d-b)<32){
          seen.add(name);return {title:name,text:'Added to your map. '+this.objective};
        }
      }
    },
    guard(){
      if(stage===4)stage++;
      return {title:'Nessa · Ravenfield',text:'The crown sealed your pass to shelter the valley. Read the broken oath stone south of our walls.'};
    },
    stone(){
      if(stage===5)stage++;
      return {title:'The last royal decree',text:'The night took the kingdom. We sealed the pass to save our people. Keep the wards alight. Tell Alden.'};
    }
  };
}
