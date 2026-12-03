import { handlePokemonApi, handlePokemonOverlayApi, pokemonEditorPage, pokemonOverlayPage } from "./soul-link.js";

const json=(data,status=200,headers={})=>Response.json(data,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...headers}});

export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(request.method==="GET" && url.pathname==="/health") return json({ok:true,service:"spectrum-soullink-app",status:"ready",databaseBindingConfigured:Boolean(env.CONTROL_DB),editorAuthenticationConfigured:Boolean(env.SOULLINK_ADMIN_TOKEN)});
    if(request.method==="GET" && url.pathname==="/") return Response.redirect(new URL("/app",url),302);
    if(request.method==="GET" && url.pathname==="/app") return pokemonEditorPage();
    if(request.method==="GET" && url.pathname==="/overlay") return pokemonOverlayPage();
    if(url.pathname==="/api/admin/pokemon/state") return handlePokemonApi(request,env,url,null);
    if(url.pathname==="/api/pokemon/overlay") return handlePokemonOverlayApi(request,env);
    if(request.method==="OPTIONS" && url.pathname==="/api/pokemon/overlay") return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"86400"}});
    return json({error:"Not found"},404);
  }
};