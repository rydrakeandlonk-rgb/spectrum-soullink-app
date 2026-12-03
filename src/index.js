import { handlePokemonApi, handlePokemonOverlayApi, handlePokemonSpeciesApi, pokemonEditorPage, pokemonOverlayPage, requirePokemonEditorIdentity } from "./soul-link.js";

const json=(data,status=200,headers={})=>Response.json(data,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...headers}});

export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(request.method==="GET" && url.pathname==="/health") return json({ok:true,service:"spectrum-soullink-app",status:"ready",databaseBindingConfigured:Boolean(env.CONTROL_DB),centralSessionAuthConfigured:Boolean(env.CONTROL_DB)});
    if(request.method==="GET" && url.pathname==="/") return Response.redirect(new URL("/app",url),302);
    if(request.method==="GET" && url.pathname==="/app") {
      const identity=await requirePokemonEditorIdentity(request,env);
      if(identity instanceof Response) {
        if(identity.status===401) return Response.redirect("https://spectrum-control-center.rydrakeandlonk.workers.dev/auth/login",302);
        return identity;
      }
      return pokemonEditorPage();
    }
    if(request.method==="GET" && url.pathname==="/overlay") return pokemonOverlayPage();
    if(url.pathname==="/api/admin/pokemon/state") return handlePokemonApi(request,env,url);
    if(url.pathname==="/api/admin/pokemon/species") return handlePokemonSpeciesApi(request,env);
    if(url.pathname==="/api/pokemon/overlay") return handlePokemonOverlayApi(request,env);
    if(request.method==="OPTIONS" && url.pathname==="/api/pokemon/overlay") return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"86400"}});
    return json({error:"Not found"},404);
  }
};