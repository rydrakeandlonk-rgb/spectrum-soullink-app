import test from "node:test";
import assert from "node:assert/strict";
import { defaultPokemonState, applyLinkedDeaths, moveLinkedGroup, validatePokemonState, handlePokemonApi } from "../src/soul-link.js";

function linkedState() {
  const state=defaultPokemonState();
  state.trainers=[{id:"t1",name:"One",party:["p1",null,null,null,null,null]},{id:"t2",name:"Two",party:["p2",null,null,null,null,null]}];
  state.locations=[{id:"l1",name:"Route 1"}];
  state.encounters=[{id:"e1",location_id:"l1",outcomes:[{trainer_id:"t1",status:"caught",pokemon_id:"p1"},{trainer_id:"t2",status:"caught",pokemon_id:"p2"}]}];
  state.pokemon=[
    {id:"p1",trainer_id:"t1",species_id:25,species_name:"Pikachu",nickname:"Spark",status:"alive",encounter_id:"e1",location_id:"l1"},
    {id:"p2",trainer_id:"t2",species_id:16,species_name:"Pidgey",nickname:"Wing",status:"alive",encounter_id:"e1",location_id:"l1"}
  ];
  return state;
}

test("default state starts with three empty trainers",()=>{
  const state=defaultPokemonState();
  assert.equal(state.trainers.length,3);
  assert.ok(state.trainers.every(t=>t.party.length===6 && t.party.every(x=>x===null)));
});

test("linked death cascades to every partner and clears parties",()=>{
  const state=linkedState();
  state.pokemon[0].status="dead";
  const cascaded=applyLinkedDeaths(state);
  assert.deepEqual(cascaded,["p2"]);
  assert.ok(state.pokemon.every(p=>p.status==="dead"));
  assert.ok(state.trainers.every(t=>t.party.every(x=>x===null)));
});

test("moving a link moves all partners into the same slot",()=>{
  const state=linkedState();
  assert.equal(moveLinkedGroup(state,"e1",2),null);
  assert.equal(state.trainers[0].party[2],"p1");
  assert.equal(state.trainers[1].party[2],"p2");
  assert.equal(validatePokemonState(state),null);
});

test("moving one member into a slot boxes every member of any displaced Soul Link",()=>{
  const state=linkedState();
  state.trainers.push({id:"t3",name:"Three",party:["p3",null,null,null,null,null]});
  state.locations.push({id:"l2",name:"Route 2"});
  state.encounters.push({id:"e2",location_id:"l2",outcomes:[{trainer_id:"t3",status:"caught",pokemon_id:"p3"}]});
  state.pokemon.push({id:"p3",trainer_id:"t3",species_id:1,species_name:"Bulbasaur",status:"alive",encounter_id:"e2",location_id:"l2"});
  assert.equal(moveLinkedGroup(state,"e1",0),null);
  assert.equal(state.trainers[0].party[0],"p1");
  assert.equal(state.trainers[1].party[0],"p2");
  assert.equal(state.trainers[2].party[0],null);
  assert.equal(state.pokemon.find(p=>p.id==="p3").status,"boxed");
  assert.equal(validatePokemonState(state),null);
});

test("moving a link to boxes clears its party slots",()=>{
  const state=linkedState();
  assert.equal(moveLinkedGroup(state,"e1",null),null);
  assert.ok(state.trainers.every(t=>t.party.every(x=>x===null)));
  assert.ok(state.pokemon.every(p=>p.status==="boxed"));
});

test("editor API rejects requests without the central Control Center session", async()=>{
  const request=new Request("https://pokemon-soulink-app.rydrakeandlonk.workers.dev/api/admin/pokemon/state");
  const response=await handlePokemonApi(request,{CONTROL_DB:{}},new URL(request.url));
  assert.equal(response.status,401);
  assert.match((await response.json()).error,/Control Center authentication required/);
});
