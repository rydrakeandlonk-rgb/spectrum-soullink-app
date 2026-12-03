const STATE_ID = "platinum-soul-link";
const SCHEMA = "spectrum.pokemon-soul-link.v1";
const POKEMON_SPECIES = [{"id":1,"slug":"bulbasaur"},{"id":2,"slug":"ivysaur"},{"id":3,"slug":"venusaur"},{"id":4,"slug":"charmander"},{"id":5,"slug":"charmeleon"},{"id":6,"slug":"charizard"},{"id":7,"slug":"squirtle"},{"id":8,"slug":"wartortle"},{"id":9,"slug":"blastoise"},{"id":10,"slug":"caterpie"},{"id":11,"slug":"metapod"},{"id":12,"slug":"butterfree"},{"id":13,"slug":"weedle"},{"id":14,"slug":"kakuna"},{"id":15,"slug":"beedrill"},{"id":16,"slug":"pidgey"},{"id":17,"slug":"pidgeotto"},{"id":18,"slug":"pidgeot"},{"id":19,"slug":"rattata"},{"id":20,"slug":"raticate"},{"id":21,"slug":"spearow"},{"id":22,"slug":"fearow"},{"id":23,"slug":"ekans"},{"id":24,"slug":"arbok"},{"id":25,"slug":"pikachu"},{"id":26,"slug":"raichu"},{"id":27,"slug":"sandshrew"},{"id":28,"slug":"sandslash"},{"id":29,"slug":"nidoran-f"},{"id":30,"slug":"nidorina"},{"id":31,"slug":"nidoqueen"},{"id":32,"slug":"nidoran-m"},{"id":33,"slug":"nidorino"},{"id":34,"slug":"nidoking"},{"id":35,"slug":"clefairy"},{"id":36,"slug":"clefable"},{"id":37,"slug":"vulpix"},{"id":38,"slug":"ninetales"},{"id":39,"slug":"jigglypuff"},{"id":40,"slug":"wigglytuff"},{"id":41,"slug":"zubat"},{"id":42,"slug":"golbat"},{"id":43,"slug":"oddish"},{"id":44,"slug":"gloom"},{"id":45,"slug":"vileplume"},{"id":46,"slug":"paras"},{"id":47,"slug":"parasect"},{"id":48,"slug":"venonat"},{"id":49,"slug":"venomoth"},{"id":50,"slug":"diglett"},{"id":51,"slug":"dugtrio"},{"id":52,"slug":"meowth"},{"id":53,"slug":"persian"},{"id":54,"slug":"psyduck"},{"id":55,"slug":"golduck"},{"id":56,"slug":"mankey"},{"id":57,"slug":"primeape"},{"id":58,"slug":"growlithe"},{"id":59,"slug":"arcanine"},{"id":60,"slug":"poliwag"},{"id":61,"slug":"poliwhirl"},{"id":62,"slug":"poliwrath"},{"id":63,"slug":"abra"},{"id":64,"slug":"kadabra"},{"id":65,"slug":"alakazam"},{"id":66,"slug":"machop"},{"id":67,"slug":"machoke"},{"id":68,"slug":"machamp"},{"id":69,"slug":"bellsprout"},{"id":70,"slug":"weepinbell"},{"id":71,"slug":"victreebel"},{"id":72,"slug":"tentacool"},{"id":73,"slug":"tentacruel"},{"id":74,"slug":"geodude"},{"id":75,"slug":"graveler"},{"id":76,"slug":"golem"},{"id":77,"slug":"ponyta"},{"id":78,"slug":"rapidash"},{"id":79,"slug":"slowpoke"},{"id":80,"slug":"slowbro"},{"id":81,"slug":"magnemite"},{"id":82,"slug":"magneton"},{"id":83,"slug":"farfetchd"},{"id":84,"slug":"doduo"},{"id":85,"slug":"dodrio"},{"id":86,"slug":"seel"},{"id":87,"slug":"dewgong"},{"id":88,"slug":"grimer"},{"id":89,"slug":"muk"},{"id":90,"slug":"shellder"},{"id":91,"slug":"cloyster"},{"id":92,"slug":"gastly"},{"id":93,"slug":"haunter"},{"id":94,"slug":"gengar"},{"id":95,"slug":"onix"},{"id":96,"slug":"drowzee"},{"id":97,"slug":"hypno"},{"id":98,"slug":"krabby"},{"id":99,"slug":"kingler"},{"id":100,"slug":"voltorb"},{"id":101,"slug":"electrode"},{"id":102,"slug":"exeggcute"},{"id":103,"slug":"exeggutor"},{"id":104,"slug":"cubone"},{"id":105,"slug":"marowak"},{"id":106,"slug":"hitmonlee"},{"id":107,"slug":"hitmonchan"},{"id":108,"slug":"lickitung"},{"id":109,"slug":"koffing"},{"id":110,"slug":"weezing"},{"id":111,"slug":"rhyhorn"},{"id":112,"slug":"rhydon"},{"id":113,"slug":"chansey"},{"id":114,"slug":"tangela"},{"id":115,"slug":"kangaskhan"},{"id":116,"slug":"horsea"},{"id":117,"slug":"seadra"},{"id":118,"slug":"goldeen"},{"id":119,"slug":"seaking"},{"id":120,"slug":"staryu"},{"id":121,"slug":"starmie"},{"id":122,"slug":"mr-mime"},{"id":123,"slug":"scyther"},{"id":124,"slug":"jynx"},{"id":125,"slug":"electabuzz"},{"id":126,"slug":"magmar"},{"id":127,"slug":"pinsir"},{"id":128,"slug":"tauros"},{"id":129,"slug":"magikarp"},{"id":130,"slug":"gyarados"},{"id":131,"slug":"lapras"},{"id":132,"slug":"ditto"},{"id":133,"slug":"eevee"},{"id":134,"slug":"vaporeon"},{"id":135,"slug":"jolteon"},{"id":136,"slug":"flareon"},{"id":137,"slug":"porygon"},{"id":138,"slug":"omanyte"},{"id":139,"slug":"omastar"},{"id":140,"slug":"kabuto"},{"id":141,"slug":"kabutops"},{"id":142,"slug":"aerodactyl"},{"id":143,"slug":"snorlax"},{"id":144,"slug":"articuno"},{"id":145,"slug":"zapdos"},{"id":146,"slug":"moltres"},{"id":147,"slug":"dratini"},{"id":148,"slug":"dragonair"},{"id":149,"slug":"dragonite"},{"id":150,"slug":"mewtwo"},{"id":151,"slug":"mew"},{"id":152,"slug":"chikorita"},{"id":153,"slug":"bayleef"},{"id":154,"slug":"meganium"},{"id":155,"slug":"cyndaquil"},{"id":156,"slug":"quilava"},{"id":157,"slug":"typhlosion"},{"id":158,"slug":"totodile"},{"id":159,"slug":"croconaw"},{"id":160,"slug":"feraligatr"},{"id":161,"slug":"sentret"},{"id":162,"slug":"furret"},{"id":163,"slug":"hoothoot"},{"id":164,"slug":"noctowl"},{"id":165,"slug":"ledyba"},{"id":166,"slug":"ledian"},{"id":167,"slug":"spinarak"},{"id":168,"slug":"ariados"},{"id":169,"slug":"crobat"},{"id":170,"slug":"chinchou"},{"id":171,"slug":"lanturn"},{"id":172,"slug":"pichu"},{"id":173,"slug":"cleffa"},{"id":174,"slug":"igglybuff"},{"id":175,"slug":"togepi"},{"id":176,"slug":"togetic"},{"id":177,"slug":"natu"},{"id":178,"slug":"xatu"},{"id":179,"slug":"mareep"},{"id":180,"slug":"flaaffy"},{"id":181,"slug":"ampharos"},{"id":182,"slug":"bellossom"},{"id":183,"slug":"marill"},{"id":184,"slug":"azumarill"},{"id":185,"slug":"sudowoodo"},{"id":186,"slug":"politoed"},{"id":187,"slug":"hoppip"},{"id":188,"slug":"skiploom"},{"id":189,"slug":"jumpluff"},{"id":190,"slug":"aipom"},{"id":191,"slug":"sunkern"},{"id":192,"slug":"sunflora"},{"id":193,"slug":"yanma"},{"id":194,"slug":"wooper"},{"id":195,"slug":"quagsire"},{"id":196,"slug":"espeon"},{"id":197,"slug":"umbreon"},{"id":198,"slug":"murkrow"},{"id":199,"slug":"slowking"},{"id":200,"slug":"misdreavus"},{"id":201,"slug":"unown"},{"id":202,"slug":"wobbuffet"},{"id":203,"slug":"girafarig"},{"id":204,"slug":"pineco"},{"id":205,"slug":"forretress"},{"id":206,"slug":"dunsparce"},{"id":207,"slug":"gligar"},{"id":208,"slug":"steelix"},{"id":209,"slug":"snubbull"},{"id":210,"slug":"granbull"},{"id":211,"slug":"qwilfish"},{"id":212,"slug":"scizor"},{"id":213,"slug":"shuckle"},{"id":214,"slug":"heracross"},{"id":215,"slug":"sneasel"},{"id":216,"slug":"teddiursa"},{"id":217,"slug":"ursaring"},{"id":218,"slug":"slugma"},{"id":219,"slug":"magcargo"},{"id":220,"slug":"swinub"},{"id":221,"slug":"piloswine"},{"id":222,"slug":"corsola"},{"id":223,"slug":"remoraid"},{"id":224,"slug":"octillery"},{"id":225,"slug":"delibird"},{"id":226,"slug":"mantine"},{"id":227,"slug":"skarmory"},{"id":228,"slug":"houndour"},{"id":229,"slug":"houndoom"},{"id":230,"slug":"kingdra"},{"id":231,"slug":"phanpy"},{"id":232,"slug":"donphan"},{"id":233,"slug":"porygon2"},{"id":234,"slug":"stantler"},{"id":235,"slug":"smeargle"},{"id":236,"slug":"tyrogue"},{"id":237,"slug":"hitmontop"},{"id":238,"slug":"smoochum"},{"id":239,"slug":"elekid"},{"id":240,"slug":"magby"},{"id":241,"slug":"miltank"},{"id":242,"slug":"blissey"},{"id":243,"slug":"raikou"},{"id":244,"slug":"entei"},{"id":245,"slug":"suicune"},{"id":246,"slug":"larvitar"},{"id":247,"slug":"pupitar"},{"id":248,"slug":"tyranitar"},{"id":249,"slug":"lugia"},{"id":250,"slug":"ho-oh"},{"id":251,"slug":"celebi"},{"id":252,"slug":"treecko"},{"id":253,"slug":"grovyle"},{"id":254,"slug":"sceptile"},{"id":255,"slug":"torchic"},{"id":256,"slug":"combusken"},{"id":257,"slug":"blaziken"},{"id":258,"slug":"mudkip"},{"id":259,"slug":"marshtomp"},{"id":260,"slug":"swampert"},{"id":261,"slug":"poochyena"},{"id":262,"slug":"mightyena"},{"id":263,"slug":"zigzagoon"},{"id":264,"slug":"linoone"},{"id":265,"slug":"wurmple"},{"id":266,"slug":"silcoon"},{"id":267,"slug":"beautifly"},{"id":268,"slug":"cascoon"},{"id":269,"slug":"dustox"},{"id":270,"slug":"lotad"},{"id":271,"slug":"lombre"},{"id":272,"slug":"ludicolo"},{"id":273,"slug":"seedot"},{"id":274,"slug":"nuzleaf"},{"id":275,"slug":"shiftry"},{"id":276,"slug":"taillow"},{"id":277,"slug":"swellow"},{"id":278,"slug":"wingull"},{"id":279,"slug":"pelipper"},{"id":280,"slug":"ralts"},{"id":281,"slug":"kirlia"},{"id":282,"slug":"gardevoir"},{"id":283,"slug":"surskit"},{"id":284,"slug":"masquerain"},{"id":285,"slug":"shroomish"},{"id":286,"slug":"breloom"},{"id":287,"slug":"slakoth"},{"id":288,"slug":"vigoroth"},{"id":289,"slug":"slaking"},{"id":290,"slug":"nincada"},{"id":291,"slug":"ninjask"},{"id":292,"slug":"shedinja"},{"id":293,"slug":"whismur"},{"id":294,"slug":"loudred"},{"id":295,"slug":"exploud"},{"id":296,"slug":"makuhita"},{"id":297,"slug":"hariyama"},{"id":298,"slug":"azurill"},{"id":299,"slug":"nosepass"},{"id":300,"slug":"skitty"},{"id":301,"slug":"delcatty"},{"id":302,"slug":"sableye"},{"id":303,"slug":"mawile"},{"id":304,"slug":"aron"},{"id":305,"slug":"lairon"},{"id":306,"slug":"aggron"},{"id":307,"slug":"meditite"},{"id":308,"slug":"medicham"},{"id":309,"slug":"electrike"},{"id":310,"slug":"manectric"},{"id":311,"slug":"plusle"},{"id":312,"slug":"minun"},{"id":313,"slug":"volbeat"},{"id":314,"slug":"illumise"},{"id":315,"slug":"roselia"},{"id":316,"slug":"gulpin"},{"id":317,"slug":"swalot"},{"id":318,"slug":"carvanha"},{"id":319,"slug":"sharpedo"},{"id":320,"slug":"wailmer"},{"id":321,"slug":"wailord"},{"id":322,"slug":"numel"},{"id":323,"slug":"camerupt"},{"id":324,"slug":"torkoal"},{"id":325,"slug":"spoink"},{"id":326,"slug":"grumpig"},{"id":327,"slug":"spinda"},{"id":328,"slug":"trapinch"},{"id":329,"slug":"vibrava"},{"id":330,"slug":"flygon"},{"id":331,"slug":"cacnea"},{"id":332,"slug":"cacturne"},{"id":333,"slug":"swablu"},{"id":334,"slug":"altaria"},{"id":335,"slug":"zangoose"},{"id":336,"slug":"seviper"},{"id":337,"slug":"lunatone"},{"id":338,"slug":"solrock"},{"id":339,"slug":"barboach"},{"id":340,"slug":"whiscash"},{"id":341,"slug":"corphish"},{"id":342,"slug":"crawdaunt"},{"id":343,"slug":"baltoy"},{"id":344,"slug":"claydol"},{"id":345,"slug":"lileep"},{"id":346,"slug":"cradily"},{"id":347,"slug":"anorith"},{"id":348,"slug":"armaldo"},{"id":349,"slug":"feebas"},{"id":350,"slug":"milotic"},{"id":351,"slug":"castform"},{"id":352,"slug":"kecleon"},{"id":353,"slug":"shuppet"},{"id":354,"slug":"banette"},{"id":355,"slug":"duskull"},{"id":356,"slug":"dusclops"},{"id":357,"slug":"tropius"},{"id":358,"slug":"chimecho"},{"id":359,"slug":"absol"},{"id":360,"slug":"wynaut"},{"id":361,"slug":"snorunt"},{"id":362,"slug":"glalie"},{"id":363,"slug":"spheal"},{"id":364,"slug":"sealeo"},{"id":365,"slug":"walrein"},{"id":366,"slug":"clamperl"},{"id":367,"slug":"huntail"},{"id":368,"slug":"gorebyss"},{"id":369,"slug":"relicanth"},{"id":370,"slug":"luvdisc"},{"id":371,"slug":"bagon"},{"id":372,"slug":"shelgon"},{"id":373,"slug":"salamence"},{"id":374,"slug":"beldum"},{"id":375,"slug":"metang"},{"id":376,"slug":"metagross"},{"id":377,"slug":"regirock"},{"id":378,"slug":"regice"},{"id":379,"slug":"registeel"},{"id":380,"slug":"latias"},{"id":381,"slug":"latios"},{"id":382,"slug":"kyogre"},{"id":383,"slug":"groudon"},{"id":384,"slug":"rayquaza"},{"id":385,"slug":"jirachi"},{"id":386,"slug":"deoxys"},{"id":387,"slug":"turtwig"},{"id":388,"slug":"grotle"},{"id":389,"slug":"torterra"},{"id":390,"slug":"chimchar"},{"id":391,"slug":"monferno"},{"id":392,"slug":"infernape"},{"id":393,"slug":"piplup"},{"id":394,"slug":"prinplup"},{"id":395,"slug":"empoleon"},{"id":396,"slug":"starly"},{"id":397,"slug":"staravia"},{"id":398,"slug":"staraptor"},{"id":399,"slug":"bidoof"},{"id":400,"slug":"bibarel"},{"id":401,"slug":"kricketot"},{"id":402,"slug":"kricketune"},{"id":403,"slug":"shinx"},{"id":404,"slug":"luxio"},{"id":405,"slug":"luxray"},{"id":406,"slug":"budew"},{"id":407,"slug":"roserade"},{"id":408,"slug":"cranidos"},{"id":409,"slug":"rampardos"},{"id":410,"slug":"shieldon"},{"id":411,"slug":"bastiodon"},{"id":412,"slug":"burmy"},{"id":413,"slug":"wormadam"},{"id":414,"slug":"mothim"},{"id":415,"slug":"combee"},{"id":416,"slug":"vespiquen"},{"id":417,"slug":"pachirisu"},{"id":418,"slug":"buizel"},{"id":419,"slug":"floatzel"},{"id":420,"slug":"cherubi"},{"id":421,"slug":"cherrim"},{"id":422,"slug":"shellos"},{"id":423,"slug":"gastrodon"},{"id":424,"slug":"ambipom"},{"id":425,"slug":"drifloon"},{"id":426,"slug":"drifblim"},{"id":427,"slug":"buneary"},{"id":428,"slug":"lopunny"},{"id":429,"slug":"mismagius"},{"id":430,"slug":"honchkrow"},{"id":431,"slug":"glameow"},{"id":432,"slug":"purugly"},{"id":433,"slug":"chingling"},{"id":434,"slug":"stunky"},{"id":435,"slug":"skuntank"},{"id":436,"slug":"bronzor"},{"id":437,"slug":"bronzong"},{"id":438,"slug":"bonsly"},{"id":439,"slug":"mime-jr"},{"id":440,"slug":"happiny"},{"id":441,"slug":"chatot"},{"id":442,"slug":"spiritomb"},{"id":443,"slug":"gible"},{"id":444,"slug":"gabite"},{"id":445,"slug":"garchomp"},{"id":446,"slug":"munchlax"},{"id":447,"slug":"riolu"},{"id":448,"slug":"lucario"},{"id":449,"slug":"hippopotas"},{"id":450,"slug":"hippowdon"},{"id":451,"slug":"skorupi"},{"id":452,"slug":"drapion"},{"id":453,"slug":"croagunk"},{"id":454,"slug":"toxicroak"},{"id":455,"slug":"carnivine"},{"id":456,"slug":"finneon"},{"id":457,"slug":"lumineon"},{"id":458,"slug":"mantyke"},{"id":459,"slug":"snover"},{"id":460,"slug":"abomasnow"},{"id":461,"slug":"weavile"},{"id":462,"slug":"magnezone"},{"id":463,"slug":"lickilicky"},{"id":464,"slug":"rhyperior"},{"id":465,"slug":"tangrowth"},{"id":466,"slug":"electivire"},{"id":467,"slug":"magmortar"},{"id":468,"slug":"togekiss"},{"id":469,"slug":"yanmega"},{"id":470,"slug":"leafeon"},{"id":471,"slug":"glaceon"},{"id":472,"slug":"gliscor"},{"id":473,"slug":"mamoswine"},{"id":474,"slug":"porygon-z"},{"id":475,"slug":"gallade"},{"id":476,"slug":"probopass"},{"id":477,"slug":"dusknoir"},{"id":478,"slug":"froslass"},{"id":479,"slug":"rotom"},{"id":480,"slug":"uxie"},{"id":481,"slug":"mesprit"},{"id":482,"slug":"azelf"},{"id":483,"slug":"dialga"},{"id":484,"slug":"palkia"},{"id":485,"slug":"heatran"},{"id":486,"slug":"regigigas"},{"id":487,"slug":"giratina"},{"id":488,"slug":"cresselia"},{"id":489,"slug":"phione"},{"id":490,"slug":"manaphy"},{"id":491,"slug":"darkrai"},{"id":492,"slug":"shaymin"},{"id":493,"slug":"arceus"}];

export function defaultPokemonState() {
  return {
    schema: SCHEMA, game: "Pokemon Platinum",
    trainers: [
      { id: "trainer-1", name: "Player 1", party: [null,null,null,null,null,null] },
      { id: "trainer-2", name: "Player 2", party: [null,null,null,null,null,null] },
      { id: "trainer-3", name: "Player 3", party: [null,null,null,null,null,null] }
    ],
    locations: [], encounters: [], pokemon: []
  };
}
const json = (data, status=200, headers={}) => Response.json(data, {status, headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...headers}});
const validId = v => typeof v === "string" && /^[a-zA-Z0-9_-]{1,80}$/.test(v);
const clean = (v,n) => typeof v === "string" ? v.trim().slice(0,n) : "";

export function applyLinkedDeaths(state) {
  const deadEncounters = new Set(state.pokemon.filter(p=>p.status==="dead").map(p=>p.encounter_id));
  const cascaded = [];
  for (const p of state.pokemon) if (deadEncounters.has(p.encounter_id) && p.status!=="dead") { p.status="dead"; cascaded.push(p.id); }
  for (const t of state.trainers) t.party=t.party.map(id => state.pokemon.find(p=>p.id===id)?.status!=="alive" ? null : id);
  return cascaded;
}

export function moveLinkedGroup(state, encounterId, slot) {
  const members = state.pokemon.filter(p => p.encounter_id === encounterId);
  if (!members.length) return "This Soul Link has no Pokémon.";
  if (members.some(p => p.status === "dead")) return "A dead Soul Link cannot be moved.";
  if (slot !== null && (!Number.isInteger(slot) || slot < 0 || slot > 5)) return "Choose a party slot from 1 to 6.";

  // If a destination slot is occupied, box every member of each displaced link,
  // not just the Pokémon occupying that one trainer's slot.
  if (slot !== null) {
    const displacedLinks = new Set();
    for (const trainer of state.trainers) {
      const displacedId = trainer.party[slot];
      if (!displacedId || members.some(member => member.id === displacedId)) continue;
      const displaced = state.pokemon.find(p => p.id === displacedId);
      if (displaced && displaced.encounter_id !== encounterId) displacedLinks.add(displaced.encounter_id);
    }
    for (const displacedLinkId of displacedLinks) {
      for (const partner of state.pokemon.filter(p => p.encounter_id === displacedLinkId)) {
        const owner = state.trainers.find(t => t.id === partner.trainer_id);
        if (owner) owner.party = owner.party.map(id => id === partner.id ? null : id);
        if (partner.status !== "dead") partner.status = "boxed";
      }
    }
  }

  for (const member of members) {
    const trainer = state.trainers.find(t => t.id === member.trainer_id);
    if (!trainer) continue;
    trainer.party = trainer.party.map(id => id === member.id ? null : id);
    if (slot === null) {
      if (member.status !== "dead") member.status = "boxed";
    } else {
      member.status = "alive";
      trainer.party[slot] = member.id;
    }
  }
  return null;
}

export function validatePokemonState(s, previous=null) {
  if (!s || s.schema!==SCHEMA || !Array.isArray(s.trainers) || s.trainers.length<1 || s.trainers.length>6 ||
      !Array.isArray(s.locations) || s.locations.length>300 || !Array.isArray(s.encounters) || s.encounters.length>300 ||
      !Array.isArray(s.pokemon) || s.pokemon.length>600) return "Invalid or oversized Soul Link state.";
  const tids=s.trainers.map(t=>t.id), lids=s.locations.map(x=>x.id), eids=s.encounters.map(x=>x.id), pids=s.pokemon.map(x=>x.id);
  const unique=a=>new Set(a).size===a.length;
  if (!unique(tids)||tids.some(x=>!validId(x)) || s.trainers.some(t=>!clean(t.name,40)||!Array.isArray(t.party)||t.party.length!==6)) return "Trainer data is invalid.";
  const keys=s.locations.map(x=>clean(x.name,80).toLowerCase().replace(/\s+/g," "));
  if (!unique(lids)||!unique(keys)||keys.some(x=>!x)||lids.some(x=>!validId(x))) return "Location names and IDs must be unique.";
  if (!unique(eids)||!unique(s.encounters.map(e=>e.location_id))||eids.some(x=>!validId(x))||s.encounters.some(e=>!lids.includes(e.location_id))) return "Each location can have only one valid encounter group.";
  if (!unique(pids)||pids.some(x=>!validId(x))) return "Pokémon IDs must be unique and valid.";
  const em=new Map(s.encounters.map(e=>[e.id,e])), pm=new Map(s.pokemon.map(p=>[p.id,p]));
  for (const p of s.pokemon) {
    if (!tids.includes(p.trainer_id)||!Number.isInteger(Number(p.species_id))||p.species_id<1||p.species_id>493||
      !["alive","boxed","dead"].includes(p.status)||!em.has(p.encounter_id)||em.get(p.encounter_id).location_id!==p.location_id||
      (p.nickname!=null&&String(p.nickname).length>40)||(p.species_name!=null&&String(p.species_name).length>40)) return "A Pokémon record is invalid.";
  }
  for (const e of s.encounters) {
    if (!Array.isArray(e.outcomes)||!unique(e.outcomes.map(o=>o.trainer_id))||e.outcomes.some(o=>!tids.includes(o.trainer_id)||!["available","caught","failed"].includes(o.status))) return "Encounter outcomes are invalid.";
    for (const o of e.outcomes) {
      if (o.status==="caught") { const p=pm.get(o.pokemon_id); if(!p||p.encounter_id!==e.id||p.trainer_id!==o.trainer_id)return "Caught outcomes must link to the matching Pokémon."; }
      else if(o.pokemon_id)return "Only caught outcomes may reference a Pokémon.";
    }
  }
  for (const p of s.pokemon) {
    const outcome=em.get(p.encounter_id)?.outcomes.find(o=>o.trainer_id===p.trainer_id);
    if(!outcome||outcome.status!=="caught"||outcome.pokemon_id!==p.id)return "Every Pokémon must remain attached to its original caught encounter.";
  }
  for(const t of s.trainers){const used=t.party.filter(Boolean);if(!unique(used))return "A Pokémon cannot occupy multiple party slots.";for(const id of used){const p=pm.get(id);if(!p||p.trainer_id!==t.id||p.status!=="alive")return "Only active, living Pokémon owned by this trainer can be in their party.";}}
  if(previous){
    const old=new Map(previous.pokemon.map(p=>[p.id,p])), next=new Set(pids), nextEnc=new Set(eids);
    for(const p of s.pokemon){const p0=old.get(p.id);if(p0&&(p0.status==="dead"&&p.status!=="dead"||p0.trainer_id!==p.trainer_id||p0.encounter_id!==p.encounter_id||p0.location_id!==p.location_id||Number(p0.species_id)!==Number(p.species_id)))return "A dead Pokémon cannot be revived; its trainer, species and original encounter are permanent.";}
    const removedEncounters=new Set(previous.encounters.filter(e=>!nextEnc.has(e.id)).map(e=>e.id));
    if(previous.pokemon.some(p=>!next.has(p.id)&&!removedEncounters.has(p.encounter_id)))return "A Pokémon can only be deleted together with its entire Soul Link.";
    if([...removedEncounters].some(id=>s.pokemon.some(p=>p.encounter_id===id)))return "A Soul Link must be deleted as a complete group.";
    const nextLocations=new Set(lids);
    if(previous.locations.some(location=>!nextLocations.has(location.id)&&s.encounters.some(e=>e.location_id===location.id)))return "A location cannot be deleted while its encounter remains.";
  }
  return null;
}

async function readState(db) {
  const row=await db.prepare("SELECT state_json,version,updated_at FROM pokemon_soul_link_state WHERE state_id = ?").bind(STATE_ID).first();
  if(!row)return {state:defaultPokemonState(),version:0,updated_at:null};
  let state;try{state=JSON.parse(row.state_json);}catch{throw new Error("Stored Soul Link state is invalid.");}
  return {state,version:Number(row.version||1),updated_at:Number(row.updated_at||0)};
}

const CONTROL_CENTER_ORIGIN = "https://spectrum-control-center.rydrakeandlonk.workers.dev";
const SOULLINK_APPLICATION_ID = "spectrum-pokemon-soul-link";

function sessionCookie(request) {
  for (const part of String(request.headers.get("Cookie") || "").split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() === "spectrum_session") return part.slice(separator + 1).trim();
  }
  return null;
}

async function hashSessionToken(token) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function requirePokemonEditorIdentity(request, env) {
  if (!env.CONTROL_DB) return json({ error: "Control Center database is not configured." }, 503);
  const token = sessionCookie(request);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return json({ error: "Control Center authentication required." }, 401);

  const now = Math.floor(Date.now() / 1000);
  const session = await env.CONTROL_DB.prepare(`
    SELECT s.twitch_user_id, m.status AS member_status, m.membership_type
    FROM sessions s
    JOIN members m ON m.twitch_user_id = s.twitch_user_id
    WHERE s.token_hash = ?
      AND s.revoked_at IS NULL
      AND s.expires_at > ?
  `).bind(await hashSessionToken(token), now).first();

  if (!session || session.member_status !== "active") {
    return json({ error: "Your Control Center session is no longer active. Sign in again." }, 401);
  }

  const application = await env.CONTROL_DB.prepare(`
    SELECT a.status AS app_status, maa.access_mode,
      EXISTS (
        SELECT 1 FROM guest_access g
        WHERE g.twitch_user_id = m.twitch_user_id
          AND g.status = 'active' AND g.access_enabled = 1
          AND g.expires_at > ?
      ) AS guest_active
    FROM applications a
    JOIN members m ON m.twitch_user_id = ?
    LEFT JOIN member_app_access maa
      ON maa.twitch_user_id = m.twitch_user_id AND maa.app_id = a.app_id
    WHERE a.app_id = ?
  `).bind(now, session.twitch_user_id, SOULLINK_APPLICATION_ID).first();

  if (!application || application.app_status !== "active") {
    return json({ error: "Pokémon Soul Link is not registered in the Control Center." }, 503);
  }
  const isGuest = session.membership_type === "guest";
  if (isGuest
      ? !(Number(application.guest_active) === 1 && application.access_mode === "allow")
      : application.access_mode === "deny") {
    return json({ error: "Your Spectrum account does not have Pokémon Soul Link access." }, 403);
  }

  return { twitch_user_id: String(session.twitch_user_id) };
}

export async function handlePokemonApi(request,env,url) {
  if(url.pathname!=="/api/admin/pokemon/state")return json({error:"Not found"},404);
  const identity = await requirePokemonEditorIdentity(request, env);
  if (identity instanceof Response) return identity;
  if(request.method==="GET")return json(await readState(env.CONTROL_DB));
  if(request.method!=="PUT")return json({error:"Method not allowed"},405);
  if(request.headers.get("Origin")!==CONTROL_CENTER_ORIGIN)return json({error:"Invalid request origin."},403);
  if(!(request.headers.get("Content-Type")||"").toLowerCase().startsWith("application/json"))return json({error:"JSON required."},415);
  const raw=await request.text();if(raw.length>262144)return json({error:"Tracker state exceeds 256 KB."},413);
  let body;try{body=JSON.parse(raw);}catch{return json({error:"Invalid JSON."},400);}
  const expected=Number(body.version);if(!Number.isInteger(expected)||expected<0)return json({error:"Invalid version."},400);
  const current=await readState(env.CONTROL_DB);
  if(current.version!==expected)return json({error:"Tracker changed since it was loaded. Reload before saving.",conflict:true,version:current.version},409);
  const next=body.state, cascaded=applyLinkedDeaths(next);
  const invalid=validatePokemonState(next,current.version?current.state:null);
  if(invalid)return json({error:invalid},400);
  const encoded=JSON.stringify(next);
  if(current.version&&encoded===JSON.stringify(current.state))return json({success:true,version:current.version,unchanged:true,death_cascade:[]});
  const now=Math.floor(Date.now()/1000);
  const result=await env.CONTROL_DB.prepare("INSERT INTO pokemon_soul_link_state (state_id,state_json,version,updated_at,updated_by) VALUES (?,?,1,?,?) ON CONFLICT(state_id) DO UPDATE SET state_json=excluded.state_json,version=pokemon_soul_link_state.version+1,updated_at=excluded.updated_at,updated_by=excluded.updated_by WHERE pokemon_soul_link_state.version = ?")
    .bind(STATE_ID,encoded,now,String(identity.twitch_user_id),expected).run();
  if(Number(result.meta?.changes||0)!==1)return json({error:"Another save completed first. Reload before saving.",conflict:true},409);
  try { if (globalThis.caches?.default) await globalThis.caches.default.delete(new Request(new URL("/api/pokemon/overlay",url.origin))); } catch {}
  return json({success:true,version:expected+1,updated_at:now,death_cascade:cascaded});
}

export async function handlePokemonSpeciesApi(request, env) {
  if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
  const identity = await requirePokemonEditorIdentity(request, env);
  if (identity instanceof Response) return identity;
  return json({ species: POKEMON_SPECIES });
}

export async function handlePokemonOverlayApi(request,env) {
  if(request.method!=="GET")return json({error:"Method not allowed"},405);
  const cache=globalThis.caches?.default;
  const cacheKey=new Request(new URL("/api/pokemon/overlay",request.url).toString());
  if(cache){try{const cached=await cache.match(cacheKey);if(cached)return cached;}catch{}}
  const current=await readState(env.CONTROL_DB);
  const trainers=current.state.trainers.map(t=>({id:t.id,name:t.name,party:t.party.map(id=>{const p=current.state.pokemon.find(x=>x.id===id);return p&&p.status==="alive"?{species_id:Number(p.species_id),nickname:p.nickname||"",species_name:p.species_name||""}:null;})}));
  const response=json({game:current.state.game,version:current.version,trainers},200,{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, OPTIONS","Cache-Control":"public, max-age=10, s-maxage=30"});
  if(cache){try{await cache.put(cacheKey,response.clone());}catch{}}
  return response;
}

const PAGE = String.raw`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>Pokémon Soul Link · Spectrum</title><style>
:root{color-scheme:dark;font-family:Inter,system-ui,sans-serif;background:#171521;color:#f5f2fa;--p:#211e2e;--b:#393247;--m:#aaa3bb;--a:#a78bfa}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 70% 0%,#34254b,transparent 40%),#171521}header{padding:20px max(20px,calc((100% - 1100px)/2));border-bottom:1px solid var(--b);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}a{color:var(--a);text-decoration:none}main{max-width:1100px;margin:auto;padding:24px 20px 60px}h1{margin:0;font-size:28px}.muted{color:var(--m);font-size:13px}.bar{display:flex;gap:8px;flex-wrap:wrap}button{background:#302a40;border:1px solid var(--b);border-radius:8px;color:white;padding:9px 12px;cursor:pointer}button.primary{background:#7854bd}.card{background:var(--p);border:1px solid var(--b);border-radius:12px;padding:14px;margin:12px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}.field{display:grid;gap:4px;margin:8px 0}.field label{font-size:12px;color:var(--m)}input,select{background:#171521;color:white;border:1px solid var(--b);border-radius:7px;padding:8px;min-width:0;width:100%}.party{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.slot{font-size:10px;color:var(--m)}.table{width:100%;border-collapse:collapse;min-width:650px}.table th,.table td{padding:9px;border-bottom:1px solid var(--b);text-align:left;font-size:13px}.table-wrap{overflow:auto;border:1px solid var(--b);border-radius:10px}.notice{background:#35252b;border-left:3px solid #ee7b7b;padding:10px;border-radius:6px;font-size:12px;margin:15px 0}img.sprite{width:44px;height:40px;object-fit:contain;image-rendering:pixelated;vertical-align:middle}.status{color:var(--m);font-size:13px;min-height:22px}
</style></head><body><header><a href="/" target="_top">SPECTRUM <span class="muted">/ CONTROL CENTER / POKÉMON</span></a><div class="bar"><a href="/pokemon/overlay" target="_blank"><button>OBS Overlay</button></a><button id="reload">Reload</button><button class="primary" id="save">Save changes</button></div></header><main><h1>Platinum Soul Link</h1><div class="muted">Shared encounter locations, linked Pokémon and active parties.</div><div class="notice">If one caught Pokémon dies, every caught Pokémon from that encounter dies too — including boxed partners and Pokémon owned by other trainers. Failed encounters do not create Pokémon.</div><div id="status" class="status">Loading…</div><section class="card"><h2>Trainers & parties</h2><div id="trainers" class="grid"></div><button id="add-trainer">Add trainer</button></section><section class="card"><h2>Encounter locations</h2><button id="add-location">Add route / location</button><div id="locations"></div></section><section class="card"><h2>Pokémon collection</h2><div id="collection" class="grid"></div></section></main>
<script>
(function(){'use strict';var api='/api/admin/pokemon/state',s=null,v=0,dirty=false,$=function(x){return document.getElementById(x)},id=function(p){return p+'-'+Math.random().toString(36).slice(2,9)+'-'+Date.now().toString(36)},esc=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},pOf=function(x){return s.pokemon.find(function(p){return p.id===x})},msg=function(x){$('status').textContent=x},mark=function(){dirty=true;msg('Unsaved changes')};
async function req(method,body){var headers={};if(method!=='GET')headers['Content-Type']='application/json';var r=await fetch(api,{method:method,credentials:'same-origin',headers:headers,body:body?JSON.stringify(body):undefined}),d=await r.json().catch(function(){return {}});if(r.status===401)throw Error('Your Control Center session has expired. Sign in again.');if(!r.ok)throw Error(d.error||'Request failed');return d}
function render(){var trainers=$('trainers');trainers.innerHTML=s.trainers.map(function(t){var slots=t.party.map(function(pid,i){return '<div class="slot">Slot '+(i+1)+'<select data-party="'+t.id+'" data-slot="'+i+'"><option value="">Empty</option>'+s.pokemon.filter(function(p){return p.trainer_id===t.id&&p.status==='alive'}).map(function(p){return '<option value="'+p.id+'" '+(pid===p.id?'selected':'')+'>'+esc(p.nickname||p.species_name||('#'+p.species_id))+'</option>'}).join('')+'</select></div>'}).join('');return '<div class="card"><div class="field"><label>Trainer</label><input data-name="'+t.id+'" value="'+esc(t.name)+'"></div><div class="party">'+slots+'</div></div>'}).join('');
trainers.querySelectorAll('[data-name]').forEach(function(el){el.onchange=function(){s.trainers.find(function(t){return t.id===el.dataset.name}).name=el.value.trim().slice(0,40)||'Trainer';mark()}});
trainers.querySelectorAll('[data-party]').forEach(function(el){el.onchange=function(){var t=s.trainers.find(function(x){return x.id===el.dataset.party}),i=Number(el.dataset.slot),x=el.value||null;if(x&&t.party.some(function(z,j){return j!==i&&z===x})){msg('That Pokémon is already in another party slot.');el.value=t.party[i]||'';return}t.party[i]=x;mark()}});
var rows='';s.locations.forEach(function(l){var e=s.encounters.find(function(x){return x.location_id===l.id});if(!e){e={id:id('enc'),location_id:l.id,outcomes:s.trainers.map(function(t){return {trainer_id:t.id,status:'available'}})};s.encounters.push(e)}rows+='<tr><td><b>'+esc(l.name)+'</b><br><button data-rename="'+l.id+'">Rename</button></td>';s.trainers.forEach(function(t){var o=e.outcomes.find(function(x){return x.trainer_id===t.id});if(!o){o={trainer_id:t.id,status:'available'};e.outcomes.push(o)}rows+='<td><select data-outcome="'+e.id+'" data-trainer="'+t.id+'"><option value="available" '+(o.status==='available'?'selected':'')+'>Available</option><option value="caught" '+(o.status==='caught'?'selected':'')+'>Caught</option><option value="failed" '+(o.status==='failed'?'selected':'')+'>Failed</option></select></td>'})});$('locations').innerHTML='<div class="table-wrap"><table class="table"><tr><th>Location</th>'+s.trainers.map(function(t){return '<th>'+esc(t.name)+'</th>'}).join('')+'</tr>'+rows+'</table></div>';
$('locations').querySelectorAll('[data-rename]').forEach(function(el){el.onclick=function(){var l=s.locations.find(function(x){return x.id===el.dataset.rename}),n=prompt('Rename location',l.name);if(n&&n.trim()){l.name=n.trim().slice(0,80);mark();render()}}});
$('locations').querySelectorAll('[data-outcome]').forEach(function(el){el.onchange=function(){var e=s.encounters.find(function(x){return x.id===el.dataset.outcome}),o=e.outcomes.find(function(x){return x.trainer_id===el.dataset.trainer}),next=el.value;if(o.status==='caught'&&next!=='caught'){el.value='caught';msg('Caught encounter history is permanent.');return}if(next==='caught'&&o.status!=='caught'){var n=Number(prompt('National Dex number (1–493):','25'));if(!Number.isInteger(n)||n<1||n>493){el.value=o.status;return}var p={id:id('pkmn'),trainer_id:o.trainer_id,species_id:n,species_name:(prompt('Species name (e.g. Pikachu):','')||'').trim().slice(0,40),nickname:(prompt('Nickname (optional):','')||'').slice(0,40),status:'alive',encounter_id:e.id,location_id:e.location_id};s.pokemon.push(p);o.pokemon_id=p.id}else if(o.pokemon_id){s.pokemon=s.pokemon.filter(function(p){return p.id!==o.pokemon_id});o.pokemon_id=null}o.status=next;mark();render()}});
var groups={};s.pokemon.forEach(function(p){(groups[p.encounter_id]||(groups[p.encounter_id]=[])).push(p)});$('collection').innerHTML=Object.keys(groups).length?Object.keys(groups).map(function(eid){var members=groups[eid],loc=s.locations.find(function(l){return l.id===members[0].location_id}),dead=members.some(function(p){return p.status==='dead'});return '<div class="card"><h3>🔗 '+esc(loc?loc.name:'Encounter link')+'</h3><div class="muted">One linked set · '+members.length+' caught Pokémon · '+(dead?'Dead link':members.every(function(p){return p.status==='boxed'})?'Boxed':'Active / mixed')+'</div>'+members.map(function(p){return '<div style="padding:8px 0;border-bottom:1px solid var(--b)"><img class="sprite" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iv/platinum/'+p.species_id+'.png"> <b>'+esc(p.nickname||p.species_name||('Pokémon #'+p.species_id))+'</b><span class="muted"> · '+esc(s.trainers.find(function(t){return t.id===p.trainer_id})?.name||'')+' · '+esc(p.status)+'</span></div>'}).join('')+'<div class="bar" style="margin-top:10px"><select data-link-slot="'+eid+'" '+(dead?'disabled':'')+'><option value="">Choose shared party slot…</option>'+[1,2,3,4,5,6].map(function(n){return '<option value="'+(n-1)+'">Slot '+n+' for every trainer in this link</option>'}).join('')+'</select><button data-move-link="'+eid+'" '+(dead?'disabled':'')+'>Move link to party</button><button data-box-link="'+eid+'" '+(dead?'disabled':'')+'>Move entire link to boxes</button></div></div>'}).join(''):'<p class="muted">Caught Pokémon will appear here. The link is created automatically when the first Pokémon is added to an encounter.</p>';
$('collection').querySelectorAll('[data-move-link]').forEach(function(el){el.onclick=function(){var sel=$('collection').querySelector('[data-link-slot="'+el.dataset.moveLink+'"]'),slot=sel.value;if(slot===''){msg('Choose a shared party slot first.');return}var members=s.pokemon.filter(function(p){return p.encounter_id===el.dataset.moveLink}),conflicts=[];members.forEach(function(p){var t=s.trainers.find(function(x){return x.id===p.trainer_id}),occupied=t.party[Number(slot)];if(occupied&&occupied!==p.id)conflicts.push(pOf(occupied))});if(conflicts.length&&!confirm('This will move the existing Pokémon in the selected slots to their boxes. Continue?'))return;members.forEach(function(p){var t=s.trainers.find(function(x){return x.id===p.trainer_id});t.party=t.party.map(function(x){return x===p.id?null:x});var old=t.party[Number(slot)];if(old){var displaced=pOf(old);if(displaced)displaced.status='boxed'}p.status='alive';t.party[Number(slot)]=p.id});mark();render()}});$('collection').querySelectorAll('[data-box-link]').forEach(function(el){el.onclick=function(){if(!confirm('Move every Pokémon in this link to its trainer’s box?'))return;s.pokemon.filter(function(p){return p.encounter_id===el.dataset.boxLink}).forEach(function(p){var t=s.trainers.find(function(x){return x.id===p.trainer_id});t.party=t.party.map(function(x){return x===p.id?null:x});if(p.status!=='dead')p.status='boxed'});mark();render()}});
}
async function load(){msg('Loading…');var d=await req('GET');s=d.state;v=d.version;dirty=false;render();msg('Loaded · version '+v)}
$('add-trainer').onclick=function(){if(s.trainers.length>=6){msg('Maximum six trainers.');return}var n=prompt('Trainer name:','Player '+(s.trainers.length+1));if(!n||!n.trim())return;s.trainers.push({id:id('trainer'),name:n.trim().slice(0,40),party:[null,null,null,null,null,null]});mark();render()};
$('add-location').onclick=function(){var n=prompt('Platinum route or location name:');if(!n||!n.trim())return;var k=n.trim().toLowerCase().replace(/\s+/g,' ');if(s.locations.some(function(l){return l.name.toLowerCase().replace(/\s+/g,' ')===k})){msg('That location already exists.');return}var l={id:id('loc'),name:n.trim().slice(0,80),notes:''};s.locations.push(l);s.encounters.push({id:id('enc'),location_id:l.id,outcomes:s.trainers.map(function(t){return {trainer_id:t.id,status:'available'}})});mark();render()};
$('reload').onclick=function(){if(dirty&&!confirm('Discard unsaved changes?'))return;load().catch(function(e){msg(e.message)})};
$('save').onclick=async function(){if(!dirty){msg('No changes to save.');return}$('save').disabled=true;msg('Saving…');try{var d=await req('PUT',{version:v,state:s});v=d.version;dirty=false;render();msg(d.death_cascade.length?'Saved · '+d.death_cascade.length+' linked partner(s) also marked dead.':'Saved · version '+v)}catch(e){msg(e.message)}finally{$('save').disabled=false}};
load().catch(function(e){msg(e.message)});
})();
</script></body></html>`;

const OVERLAY = String.raw`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}html,body{margin:0;background:transparent;color:white;font-family:Inter,system-ui,sans-serif}.team{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:8px}.trainer{background:rgba(20,17,30,.9);border:1px solid #9b7bd1;border-radius:10px;padding:9px}.name{font-weight:800;margin-bottom:5px}.party{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.slot{background:#ffffff12;border-radius:6px;display:flex;align-items:center;gap:3px;min-width:0}.slot img{width:42px;height:38px;object-fit:contain;image-rendering:pixelated}.slot span{font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.empty{opacity:.18}.empty:after{content:"—";padding:8px}</style></head><body><div id="team" class="team"></div><script>(async function(){async function draw(){try{var r=await fetch('/api/pokemon/overlay',{cache:'no-store'});if(!r.ok)throw Error();var d=await r.json();document.getElementById('team').innerHTML=d.trainers.map(function(t){return '<section class="trainer"><div class="name">'+String(t.name).replace(/[&<>"]/g,'')+'</div><div class="party">'+t.party.map(function(p){return p?'<div class="slot"><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iv/platinum/'+Number(p.species_id)+'.png"><span>'+String(p.nickname||p.species_name||('#'+p.species_id)).replace(/[&<>"]/g,'')+'</span></div>':'<div class="slot empty"></div>'}).join('')+'</div></section>'}).join('')}catch(e){}}await draw();setInterval(draw,30000)})();</script></body></html>`;

export function pokemonEditorPage(){return new Response(PAGE,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'self'; img-src 'self' https://raw.githubusercontent.com; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; frame-ancestors https://spectrum-control-center.rydrakeandlonk.workers.dev"}})}
export function pokemonOverlayPage(){return new Response(OVERLAY,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'self'; img-src 'self' https://raw.githubusercontent.com; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; frame-ancestors *"}})}
