const stops=[
 ['mill','Water Mill','#91e8c3','Willow Mill · Follow the water from the timber flume to the wheel.'],
 ['space','Space Station Approach','#96ceff','Line up with the docking bay as the station turns above the planet.'],
 ['fair','The Fair','#ffb488','Carousel horses, striped tents and the big wheel at dusk.'],
 ['city','City Wheel','#efacff','Ride above the river as the city lights come on.'],
 ['meadow','The Meadow','#f7d981','Watch the wheat ripple beside a brook and a working windmill.']
]
let selected=stops.find(s=>s[0]===location.hash.slice(1))||stops[0]
window.vrOpening={
 title:'GUBBINS',tag:'MOVING WORLDS',color:selected[2],desc:selected[3],footer:'GUBBINS / FIVE SCENES',
 controls:'Choose a scene and press Start. Drag to orbit and scroll or pinch to zoom. City Wheel starts with a ride. Drag to explore from outside. Reset view restarts the ride or docking approach. Use Menu to switch scenes. In a compatible headset, enter VR and look around.',
 playURL:()=> 'play.html?scene='+selected[0],
 setup(menu){
  const choices=document.createElement('div'),preview=document.createElement('iframe')
  preview.title='Scene preview';preview.tabIndex=-1
  document.body.prepend(preview)
  choices.id='choices';menu.querySelector('nav').before(choices)
  function choose(stop){
   selected=stop
   history.replaceState(null,'','#'+stop[0])
   document.documentElement.style.setProperty('--accent',stop[2])
   menu.querySelector('p').textContent=stop[3]
   preview.src=window.vrOpening.playURL()+'&preview'
   Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',stops[i]===stop))
  }
  stops.forEach((stop,i)=>{
   const b=document.createElement('button')
   b.innerHTML='<b>0'+(i+1)+'</b> '+stop[1]
   b.onclick=()=>choose(stop)
   choices.append(b)
  })
  choose(selected)
 }
}
