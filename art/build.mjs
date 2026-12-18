import { alpine, passingPines } from './landscape.mjs'
import { dunes, sand, glacier, humid, ocean, aurora } from './horizons.mjs'
import { observation } from './observation.mjs'
import { baggage } from './luggage.mjs'
import { berth } from './sleeper.mjs'
import { greenhouse } from './garden.mjs'
import { postal } from './post.mjs'
import { signals } from './signal.mjs'

// Room walls and weather are separate so the windows can scroll at different speeds.
const works = [
  ['observation',observation,'winter',alpine,'pines',passingPines],
  ['luggage',baggage,'dunes',dunes,'sand',sand],
  ['sleeper',berth,'glacier',glacier,'pines',passingPines],
  ['garden',greenhouse,'humid',humid],
  ['post',postal,'ocean',ocean],
  ['signal',signals,'aurora',aurora],
]
const requested=process.argv.slice(2)
for(const [id,room,name,landscape,near,foreground] of works){
  if(requested.length && !requested.includes(id))continue
  const sky=landscape(), inside=room()
  sky.save('public/art/'+name+'.png')
  inside.save('public/art/'+id+'.png')
  if(foreground){
    const a=foreground()
    a.save('public/art/'+near+'.png')
    sky.stamp(a,0,0)
  }
  sky.stamp(inside,0,0)
  sky.save('node_modules/.cache/evernight/'+id+'.png')
  console.log('Painted',id)
}
