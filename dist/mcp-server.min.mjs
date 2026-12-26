#!/usr/bin/env node
import U from"node:fs";import ue from"node:os";import $ from"node:path";import Me from"node:crypto";var Pe="cmp_session";function Le(){return Me.randomBytes(32).toString("hex")}function Ae(t){let n=String(t||"").trim();if(!n)return"";if(n.length<=8)return"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";let e=n.slice(0,Math.min(4,n.indexOf("-")>0?n.indexOf("-")+1:3)),o=n.slice(-4);return`${e}\u2022\u2022\u2022\u2022${o}`}function rt(t,n){if(typeof t!="string"||typeof n!="string")return!1;let e=Buffer.from(t,"utf8"),o=Buffer.from(n,"utf8");return e.length===0||e.length!==o.length?!1:Me.timingSafeEqual(e,o)}function at(t){let n={};if(!t||typeof t!="string")return n;for(let e of t.split(";")){let o=e.indexOf("=");if(o<=0)continue;let r=e.slice(0,o).trim(),i=e.slice(o+1).trim();if(r)try{n[r]=decodeURIComponent(i)}catch{n[r]=i}}return n}function Te(t){return`${Pe}=${encodeURIComponent(t)}; HttpOnly; SameSite=Strict; Path=/`}function te(t,n,e={}){let o=e.port?String(e.port):null,r=String(t.headers?.host||"").trim().toLowerCase();if(r){let g=o?new Set([`127.0.0.1:${o}`,`localhost:${o}`,`[::1]:${o}`]):null;if(!(g?g.has(r):/^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(r)))return{ok:!1,status:403,reason:"Invalid Host header (loopback required)"}}let i=String(t.headers?.origin||"").trim().toLowerCase();if(i){let g=!1;try{let l=new URL(i);g=l.protocol==="http:"&&(l.hostname==="127.0.0.1"||l.hostname==="localhost"||l.hostname==="[::1]")&&(!o||l.port===o)}catch{g=!1}if(!g)return{ok:!1,status:403,reason:"Cross-origin request forbidden"}}let s=String(t.headers?.["x-cmp-token"]||"").trim(),d=String(t.headers?.authorization||"").trim(),a=d.toLowerCase().startsWith("bearer ")?d.slice(7).trim():"",c=at(t.headers?.cookie||""),p=String(c[Pe]||"").trim(),u="";if(e.allowQueryToken)try{let g=new URL(t.url||"/","http://127.0.0.1");u=String(g.searchParams.get("token")||"").trim()}catch{u=""}let m=s||a||p||u;return!m||!rt(m,n)?{ok:!1,status:401,reason:"Missing or invalid dashboard authentication token"}:{ok:!0,status:200,usedQueryToken:!!(!s&&!a&&!p&&u)}}var Oe=[{id:"lnc-agents-hub",label:"LNC Agents Hub (Unified Gateway)",defaultName:"LNC Agents Hub",baseUrl:"https://agents-hub.lengoc.me/v1",protocol:"auto",hint:"Central LNC Agents Hub \u2014 raw chat models from CPA/LiteLLM + full token & cache-hit metering"},{id:"cliproxyapi",label:"CLIProxyAPI (CPA)",defaultName:"CLIProxyAPI Gateway",baseUrl:"http://localhost:8317",protocol:"auto",hint:"Supports both /v1/messages, /v1/chat/completions, /v1/models, and /v1beta/models"},{id:"openrouter",label:"OpenRouter",defaultName:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",protocol:"openai",hint:"Unified OpenAI-compatible API across 200+ frontier & open-weight models"},{id:"openai",label:"OpenAI",defaultName:"OpenAI",baseUrl:"https://api.openai.com/v1",protocol:"openai",hint:"Official OpenAI Chat Completions & Models endpoint"},{id:"gemini",label:"Google Gemini",defaultName:"Google Gemini",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",protocol:"openai",hint:"Official Gemini OpenAI-compatible endpoint"},{id:"deepseek",label:"DeepSeek",defaultName:"DeepSeek API",baseUrl:"https://api.deepseek.com/v1",protocol:"openai",hint:"Official DeepSeek API"},{id:"groq",label:"Groq",defaultName:"Groq Cloud",baseUrl:"https://api.groq.com/openai/v1",protocol:"openai",hint:"Ultra-low-latency OpenAI-compatible inference"},{id:"litellm",label:"LiteLLM Proxy",defaultName:"LiteLLM",baseUrl:"http://localhost:4000",protocol:"auto",hint:"Self-hosted LiteLLM proxy supporting OpenAI and Anthropic routes"},{id:"ollama",label:"Ollama (Local)",defaultName:"Ollama Local",baseUrl:"http://localhost:11434/v1",protocol:"openai",hint:"Local Ollama models on port 11434 (API key optional)"},{id:"lmstudio",label:"LM Studio (Local)",defaultName:"LM Studio",baseUrl:"http://localhost:1234/v1",protocol:"openai",hint:"Local LM Studio server on port 1234"},{id:"custom",label:"Custom Endpoint",defaultName:"Custom Provider",baseUrl:"https://api.example.com/v1",protocol:"auto",hint:"Any OpenAI-compatible (/v1/chat/completions) or Anthropic-compatible (/v1/messages) API"}],pe=["low","medium","high","xhigh","max"];var Ee=[{id:"claude-opus-4-6",label:"Claude Opus (High Capability)"},{id:"claude-sonnet-4-6",label:"Claude Sonnet (Balanced)"},{id:"claude-haiku-4-5-20251001",label:"Claude Haiku (Fast)"}];function G(t,n=null){let e=typeof t=="string"?{id:t}:t||{},o=String(e.id||"").trim(),r=/^claude-(opus|sonnet|haiku|3|4|5)/i.test(o);if(!n)return e.isNativeSub===!0&&r?{autoModeCompatible:!0,recommendedPermissionMode:"auto"}:{autoModeCompatible:!1,recommendedPermissionMode:"acceptEdits"};let i=String(n.baseUrl||"").trim().toLowerCase();return(i==="https://api.anthropic.com"||i.startsWith("https://api.anthropic.com/"))&&r?{autoModeCompatible:!0,recommendedPermissionMode:"auto"}:{autoModeCompatible:!1,recommendedPermissionMode:"acceptEdits"}}function H(t,n){let e=String(t||"").trim().replace(/\/+$/,"");if(!e)throw new Error("Provider baseUrl is empty");let o="/"+String(n||"").trim().replace(/^\/+/,"");return/\/(v1|openai)$/i.test(e)&&o.startsWith("/v1/")?e+o.slice(3):/\/v1beta$/i.test(e)&&o.startsWith("/v1beta/")?e+o.slice(7):/\/v1$/i.test(e)&&o.startsWith("/v1beta/")?e.replace(/\/v1$/i,"")+o:e+o}function D(t){let n=typeof t=="string"?{id:t}:t||{};if(n.reasoning===!1||n.supports_reasoning===!1||n.reasoning_type==="none"||n.reasoningType==="none")return{reasoningType:"none",effortLevels:[],defaultEffort:"medium"};let e=n.effortLevels||n.effort_levels||n.reasoning_efforts||n.supported_effort_levels||n.capabilities?.effort_levels;if(Array.isArray(e)&&e.length>0){let o=e.map(r=>String(r).toLowerCase().trim()).filter(Boolean);return{reasoningType:"effort",effortLevels:o,defaultEffort:n.defaultEffort||n.default_effort||(o.includes("medium")?"medium":o[0])}}return{reasoningType:"effort",effortLevels:[...pe],defaultEffort:n.defaultEffort||"medium"}}function j(t){let n=typeof t=="string"?{id:t}:t||{},e=String(n.id||"").trim().toLowerCase(),o=Number(n.inputTokenLimit||n.contextWindow||n.context_window||n.context_length||n.max_context_length||n.max_input_tokens||n.top_provider?.context_length||n.runtime?.max_input_tokens||0),r=Number(n.autoCompactLimit||n.auto_compact_token_limit||n.runtime?.auto_compact_token_limit||0),i=Number(n.outputTokenLimit||n.maxOutputTokens||n.max_completion_tokens||n.max_output_tokens||n.top_provider?.max_completion_tokens||0),s=o>0?o:0;s<=0&&(e.includes("gemini-")||e.includes("1m")||e.includes("qwen3")&&e.includes("max")?s=1048576:e.includes("claude-opus")||e.includes("claude-sonnet")?s=2e5:e.includes("gpt-5")||e.includes("gpt-6")||e.includes("o3")||e.includes("o4")?s=272e3:e.includes("swe-2")||e.includes("kimi")||e.includes("minimax")?s=262144:e.includes("deepseek")||e.includes("llama")||e.includes("mistral")||e.includes("qwen")?s=131072:s=2e5);let d=r>0?Math.min(s,r):Math.round(s*.9),a=i>0?i:64e3;return{contextWindow:s,autoCompactLimit:d,maxOutputTokens:a}}var st=new Set(["tts","stt","audio_speech","audio_transcription","speech","transcription","embedding","embeddings","rerank","image","image_generation","video","video_generation","moderation","classify","classifier","guardrail"]),it=new Set(["chat","code","reasoning","vision","text","multimodal"]),dt=/(^|[-_/:])(tts|stt|whisper|transcribe|embed|embedding|rerank|bge-|gte-|e5-|dall-e|imagen|flux|sdxl|stable-diffusion|midjourney|sora|veo|kling|moderation|omni-moderation|prompt-guard|prompt-injection|shieldgemma|kokoro|piper|bark|elevenlabs|speech|audio-preview)/i;function lt(t){if(!t||typeof t!="object")return!1;let n=Array.isArray(t.capabilities)?t.capabilities.map(r=>String(r||"").toLowerCase().trim()).filter(Boolean):[];if(n.length>0)return n.some(r=>it.has(r));let e=String(t.capability||t.mode||t.type||"").toLowerCase().trim();if(e&&st.has(e))return!1;let o=String(t.id||t.name||"").replace(/^models\//i,"").trim();return!(!o||dt.test(o))}function Ie(t,n,e){let o=new Map,r=Array.isArray(n?.models)?n.models:[];for(let a of r){if(!a||!a.name)continue;let c=String(a.name).replace(/^models\//i,"").trim();c&&(o.set(c,a),o.set(c.toLowerCase(),a))}let i=[];Array.isArray(t?.data)?i=t.data:Array.isArray(t?.models)?i=t.models.map(a=>({...a,id:a.id||String(a.name||"").replace(/^models\//i,"")})):Array.isArray(t)&&(i=t);let s=new Set,d=[];for(let a of i){if(!a||!lt(a))continue;let c=String(a.id||a.name||"").replace(/^models\//i,"").trim();if(!c||s.has(c.toLowerCase()))continue;s.add(c.toLowerCase());let p=o.get(c)||o.get(c.toLowerCase())||null,u={...a,id:c,inputTokenLimit:p?.inputTokenLimit||a.inputTokenLimit,outputTokenLimit:p?.outputTokenLimit||a.outputTokenLimit},m=j(u),g=D(u),l=G(u,e);d.push({id:c,name:String(a.display_name||p?.displayName||c).trim(),ownedBy:String(a.provider_slug||a.owned_by||(c.includes("/")?c.split("/")[0]:e.name||e.id)),providerId:e.id,providerName:e.name||e.id,contextWindow:m.contextWindow,autoCompactLimit:m.autoCompactLimit,maxOutputTokens:m.maxOutputTokens,reasoningType:g.reasoningType,effortLevels:g.effortLevels,defaultEffort:g.defaultEffort,autoModeCompatible:l.autoModeCompatible,recommendedPermissionMode:l.recommendedPermissionMode})}if(d.length===0&&r.length>0)for(let a of r){let c=String(a?.name||"").replace(/^models\//i,"").trim();if(!c||s.has(c.toLowerCase()))continue;s.add(c.toLowerCase());let p=j({...a,id:c}),u=D({...a,id:c}),m=G({...a,id:c},e);d.push({id:c,name:String(a.displayName||c).trim(),ownedBy:e.name||e.id,providerId:e.id,providerName:e.name||e.id,contextWindow:p.contextWindow,autoCompactLimit:p.autoCompactLimit,maxOutputTokens:p.maxOutputTokens,reasoningType:u.reasoningType,effortLevels:u.effortLevels,defaultEffort:u.defaultEffort,autoModeCompatible:m.autoModeCompatible,recommendedPermissionMode:m.recommendedPermissionMode})}return d}function Be(){return process.env.CMP_CONFIG_PATH&&String(process.env.CMP_CONFIG_PATH).trim()?$.resolve(String(process.env.CMP_CONFIG_PATH).trim()):$.join(ue.homedir(),".claude","multi-provider.json")}function Re(){return process.env.CMP_CLAUDE_SETTINGS_PATH&&String(process.env.CMP_CLAUDE_SETTINGS_PATH).trim()?$.resolve(String(process.env.CMP_CLAUDE_SETTINGS_PATH).trim()):$.join(ue.homedir(),".claude","settings.json")}function ct(){let t=String(process.env.CMP_PROVIDER_BASE_URL||"").trim(),n=String(process.env.CMP_PROVIDER_API_KEY||"").trim(),e=String(process.env.CMP_PROVIDER_NAME||"Primary Gateway").trim(),o=String(process.env.CMP_PROVIDER_PROTOCOL||"auto").trim().toLowerCase(),r=String(process.env.CMP_DEFAULT_MODEL||"").trim(),i=Number(process.env.CMP_DASHBOARD_PORT)||18320,s=Number(process.env.CMP_GATEWAY_PORT)||18329,d=[];t&&d.push({id:"default-provider",name:e||"Primary Gateway",baseUrl:t.replace(/\/+$/,""),apiKey:n,protocol:["auto","openai","anthropic"].includes(o)?o:"auto",enabled:!0});let a=[];if(r&&d.length>0){let c=j(r),p=D(r),u=G(r,d[0]);a.push({id:r,name:r,providerId:d[0].id,providerName:d[0].name,behavesAs:"claude-opus-4-6",contextWindow:c.contextWindow,autoCompactLimit:c.autoCompactLimit,maxOutputTokens:c.maxOutputTokens,reasoningType:p.reasoningType,effortLevels:p.effortLevels,defaultEffort:p.defaultEffort,autoModeCompatible:u.autoModeCompatible,recommendedPermissionMode:u.recommendedPermissionMode,placement:"main",pinnedAgent:!1,enabled:!0})}return{version:1,dashboardPort:i,gatewayPort:s,gatewayEnabled:!0,syncCliPicker:!1,customModelsFirst:!0,unifiedModelOrder:[],subModelPlacement:{},subModelSeenAt:{},defaultModel:r||"",defaultBehavesAs:"claude-opus-4-6",providers:d,customModels:a,cachedCatalogModels:[]}}function pt(t,n=0){let e=String(t?.id||`provider-${n+1}`).trim()||`provider-${n+1}`,o=String(t?.name||e).trim(),r=String(t?.baseUrl||"").trim().replace(/\/+$/,""),i=String(t?.protocol||"auto").trim().toLowerCase();return{id:e,name:o,baseUrl:r,apiKey:typeof t?.apiKey=="string"?t.apiKey.trim():"",protocol:["auto","openai","anthropic"].includes(i)?i:"auto",enabled:t?.enabled!==!1}}function ut(t,n){let e=String(t?.id||"").trim();if(!e)return null;let o=j(t),r=D(t),i=String(t?.providerId||"").trim(),s=n.get(i)||Array.from(n.values())[0]||null,d=G(t,s);return{id:e,name:String(t?.name||e).trim(),providerId:s?s.id:i||"default-provider",providerName:s?s.name:String(t?.providerName||"Provider"),behavesAs:String(t?.behavesAs||"claude-opus-4-6").trim(),contextWindow:Number(t?.contextWindow)>0?Number(t.contextWindow):o.contextWindow,autoCompactLimit:Number(t?.autoCompactLimit)>0?Number(t.autoCompactLimit):o.autoCompactLimit,maxOutputTokens:Number(t?.maxOutputTokens)>0?Number(t.maxOutputTokens):o.maxOutputTokens,reasoningType:t?.reasoningType||r.reasoningType,effortLevels:Array.isArray(t?.effortLevels)?t.effortLevels:r.effortLevels,defaultEffort:String(t?.defaultEffort||r.defaultEffort),autoModeCompatible:typeof t?.autoModeCompatible=="boolean"?t.autoModeCompatible:d.autoModeCompatible,recommendedPermissionMode:String(t?.recommendedPermissionMode||d.recommendedPermissionMode),placement:["main","more","hide"].includes(t?.placement)?t.placement:t?.enabled===!1?"hide":"main",pinnedAgent:!!t?.pinnedAgent,enabled:t?.placement==="hide"?!1:t?.enabled!==!1}}function z(t){let n=ct(),e=t&&typeof t=="object"?t:{},o=Array.isArray(e.providers)?e.providers:n.providers,r=[],i=new Set;for(let l=0;l<o.length;l++){let f=pt(o[l],l);!f.baseUrl&&!f.name||(i.has(f.id)&&(f.id=`${f.id}-${l+1}`),i.add(f.id),r.push(f))}if(n.providers.length>0){let l=n.providers[0],f=r.find(b=>b.id===l.id||b.baseUrl===l.baseUrl);!f&&r.length===0?r.push(l):f&&!f.apiKey&&l.apiKey&&(f.apiKey=l.apiKey)}let s=new Map(r.map(l=>[l.id,l])),d=Array.isArray(e.customModels)?e.customModels:n.customModels,a=[],c=new Set;for(let l of d){let f=ut(l,s);if(!f)continue;let b=`${f.providerId}::${f.id.toLowerCase()}`;c.has(b)||(c.add(b),a.push(f))}let p=Array.isArray(e.cachedCatalogModels)?e.cachedCatalogModels.filter(l=>l&&l.id).map(l=>{let f=j(l),b=D(l),_=s.get(String(l.providerId||""))||null,w=G(l,_);return{id:String(l.id).trim(),name:String(l.name||l.id).trim(),ownedBy:String(l.ownedBy||l.owned_by||l.providerName||""),providerId:String(l.providerId||""),providerName:String(l.providerName||""),contextWindow:Number(l.contextWindow)>0?Number(l.contextWindow):f.contextWindow,autoCompactLimit:Number(l.autoCompactLimit)>0?Number(l.autoCompactLimit):f.autoCompactLimit,maxOutputTokens:Number(l.maxOutputTokens)>0?Number(l.maxOutputTokens):f.maxOutputTokens,reasoningType:l.reasoningType||b.reasoningType,effortLevels:Array.isArray(l.effortLevels)?l.effortLevels:b.effortLevels,defaultEffort:l.defaultEffort||b.defaultEffort,autoModeCompatible:typeof l.autoModeCompatible=="boolean"?l.autoModeCompatible:w.autoModeCompatible,recommendedPermissionMode:String(l.recommendedPermissionMode||w.recommendedPermissionMode)}}):[],u={};if(e.subModelPlacement&&typeof e.subModelPlacement=="object")for(let[l,f]of Object.entries(e.subModelPlacement))l&&["main","more","hide"].includes(f)&&(u[l]=f);let m={};if(e.subModelSeenAt&&typeof e.subModelSeenAt=="object")for(let[l,f]of Object.entries(e.subModelSeenAt)){let b=Number(f);l&&Number.isFinite(b)&&b>0&&(m[l]=b)}let g=Array.isArray(e.unifiedModelOrder)?Array.from(new Set(e.unifiedModelOrder.map(l=>String(l||"").trim()).filter(Boolean))):[];return{version:1,dashboardPort:Number(e.dashboardPort)>0?Number(e.dashboardPort):n.dashboardPort,gatewayPort:Number(e.gatewayPort)>0?Number(e.gatewayPort):n.gatewayPort,gatewayEnabled:e.gatewayEnabled!==!1,syncCliPicker:!!e.syncCliPicker,customModelsFirst:e.customModelsFirst!==!1,unifiedModelOrder:g,subModelPlacement:u,subModelSeenAt:m,defaultModel:String(e.defaultModel??n.defaultModel??"").trim(),defaultBehavesAs:String(e.defaultBehavesAs||"claude-opus-4-6").trim(),providers:r,customModels:a,cachedCatalogModels:p}}function M(t){let n=t||Be();try{if(U.existsSync(n)){let o=JSON.parse(U.readFileSync(n,"utf8"));return z(o)}}catch{}let e=z({});try{je(n,e)}catch{}return e}function je(t,n){let e=$.dirname(t);U.mkdirSync(e,{recursive:!0,mode:448});let o=`${t}.${process.pid}.${Date.now()}.tmp`,r=JSON.stringify(n,null,2)+`
`;U.writeFileSync(o,r,{encoding:"utf8",mode:384});try{U.chmodSync(o,384)}catch{}U.renameSync(o,t)}function q(t,n){let e=n||Be(),o=M(e),r=new Map(o.providers.map(d=>[d.id,d.apiKey||""])),i={...o,...t||{}};Array.isArray(t?.providers)&&(i.providers=t.providers.map((d,a)=>{let c=String(d?.id||`provider-${a+1}`).trim(),p=r.get(c)||"",u=typeof d?.apiKey=="string"?d.apiKey.trim():"",m=u.includes("\u2022\u2022\u2022\u2022"),g=p;return d?.clearApiKey===!0?g="":u&&!m&&(g=u),{...d,id:c,apiKey:g}}));let s=z(i);return je(e,s),s}function J(t){let n=z(t);return{...n,providers:n.providers.map(e=>{let o=!!(e.apiKey&&e.apiKey.length>0);return{id:e.id,name:e.name,baseUrl:e.baseUrl,protocol:e.protocol,enabled:e.enabled,hasApiKey:o,apiKeyMasked:o?Ae(e.apiKey):""}})}}function oe(t,n,e=""){let o=z(t),r=o.providers.filter(m=>m.enabled!==!1&&m.baseUrl);if(r.length===0)throw new Error("No enabled LLM providers configured. Run /mp:settings or use mp_configure_provider first.");let i=String(n||o.defaultModel||"").replace(/\[(1|2)m\]$/i,"").trim();if(i||(i=o.customModels.find(g=>g.enabled!==!1)?.id||o.cachedCatalogModels[0]?.id||""),!i)throw new Error("No target model specified and no default model configured.");let s=i.toLowerCase(),d=o.customModels.find(m=>m.enabled!==!1&&m.id.toLowerCase()===s&&(!e||m.providerId===e)),a=d?null:o.cachedCatalogModels.find(m=>m.id.toLowerCase()===s&&(!e||m.providerId===e)),c=e||d?.providerId||a?.providerId||"",p=r.find(m=>m.id===c)||r[0],u=d||a||{id:i,name:i,providerId:p.id,providerName:p.name,...j(i),...D(i)};return{modelId:d?.id||a?.id||i,provider:p,modelMeta:u}}var mt=[{id:"claude-opus-5-5",name:"Opus 5.5",defaultPlacement:"main",contextWindow:2e5},{id:"claude-sonnet-5-5",name:"Sonnet 5.5",defaultPlacement:"main",contextWindow:2e5},{id:"claude-fable-5-1",name:"Fable 5.1",defaultPlacement:"main",contextWindow:2e5},{id:"claude-haiku-5-5",name:"Haiku 5.5",defaultPlacement:"main",contextWindow:2e5},{id:"claude-haiku-4-5-20251001",name:"Haiku 4.5",defaultPlacement:"more",contextWindow:2e5},{id:"claude-sonnet-4-6",name:"Sonnet 4.6",defaultPlacement:"more",contextWindow:2e5},{id:"claude-opus-4-6",name:"Opus 4.6",defaultPlacement:"more",contextWindow:2e5}],Ne=72*3600*1e3;function Ue(t,n=0){return t==="main"?"main":t==="hide"||t==="hidden"?"hide":t==="more"||t==="overflow"?"more":n<4?"main":"more"}function ft(){let t=$.join(ue.homedir(),".claude"),n=$.join(t,"live_upstream_sub_models.json");try{if(U.existsSync(n)){let e=JSON.parse(U.readFileSync(n,"utf8"));if(Array.isArray(e?.models)&&e.models.length>0)return e.models.filter(o=>o&&o.id).map((o,r)=>({id:String(o.id).trim(),name:String(o.name||o.id).trim(),defaultPlacement:Ue(o.defaultPlacement,r),contextWindow:Number(o.contextWindow)||2e5}))}}catch{}try{let e=$.join(t,"cache","model-catalog");if(U.existsSync(e)){let o=U.readdirSync(e).filter(r=>r.endsWith("-ccd.json")||r==="published.json");for(let r of o){let i=JSON.parse(U.readFileSync($.join(e,r),"utf8")),d=(Array.isArray(i?._lncUpstreamOrigModels)?i._lncUpstreamOrigModels:Array.isArray(i?.models)?i.models:[]).filter(a=>a&&a.id&&!a._claudePatchedCpa&&!a._lncPinned);if(d.length>0)return d.map((a,c)=>({id:String(a.id).trim(),name:String(a.short_name||a.name||a.id).trim(),defaultPlacement:Ue(a.section,c),contextWindow:Number(a.context_window||a.runtime?.max_input_tokens)||2e5}))}}}catch{}return mt.map(e=>({...e}))}function $e(t,n){let e=z(t),o=ft(),r=new Set(o.map(l=>l.id)),i=Date.now(),s={...e.subModelSeenAt||{}},d=Object.keys(s).length===0,a=!1,c={...e.subModelPlacement||{}};for(let l of Object.keys(c))r.has(l)||(delete c[l],a=!0);for(let l of Object.keys(s))r.has(l)||(delete s[l],a=!0);let p=(e.unifiedModelOrder||[]).filter(l=>{if(l.startsWith("sub::")){let f=l.slice(5);if(!r.has(f))return a=!0,!1}return!0}),u=[];for(let l of o)if(!s[l.id]){s[l.id]=d?i-Ne-1e3:i,a=!0;let f=`sub::${l.id}`;!d&&!p.includes(f)&&u.push(f)}if(u.length>0&&p.length>0)if(e.customModelsFirst!==!1){let l=p.findIndex(f=>f.startsWith("sub::"));l>=0?p.splice(l,0,...u):p.push(...u)}else p=[...u,...p];let m=e;a&&(m=q({...e,subModelPlacement:c,subModelSeenAt:s,unifiedModelOrder:p},n));let g=o.map(l=>({...l,placement:m.subModelPlacement?.[l.id]||l.defaultPlacement||"main",isNew:!!(s[l.id]&&i-s[l.id]<Ne)}));return{config:m,liveSubModels:g}}import{execFile as xe}from"node:child_process";import Y from"node:fs";import wt from"node:http";import we from"node:path";import gt from"node:http";import bt from"node:https";import V from"node:crypto";var ne=new Map;function fe(t,n){t&&(n==="openai"||n==="anthropic")&&ne.set(String(t).toLowerCase(),n)}function re(t,{method:n="GET",headers:e={},body:o=null,timeoutMs:r=45e3}={}){return new Promise((i,s)=>{let d;try{d=new URL(t)}catch(m){return s(new Error(`Invalid upstream URL "${t}": ${m.message}`))}let a=d.protocol==="https:"?bt:gt,c=o==null?null:Buffer.isBuffer(o)?o:Buffer.from(typeof o=="string"?o:JSON.stringify(o),"utf8"),p={...e};c&&!p["Content-Length"]&&!p["content-length"]&&(p["Content-Length"]=String(c.length));let u=a.request(d,{method:n,headers:p,timeout:r},m=>{let g=[];m.on("data",l=>g.push(l)),m.on("end",()=>{let l=Buffer.concat(g).toString("utf8"),f=null;try{f=l?JSON.parse(l):null}catch{f=null}i({status:m.statusCode||200,headers:m.headers,data:f,rawText:l})})});u.on("error",s),u.on("timeout",()=>{u.destroy(new Error(`Request timed out after ${r}ms`))}),c&&c.length>0&&u.write(c),u.end()})}function ae(t){let n=String(t?.baseUrl||"").toLowerCase(),e=String(t?.id||"").toLowerCase(),o=String(t?.preset||"").toLowerCase(),r=String(t?.apiKey||"").trim();return n.includes("agents-hub.lengoc.me")||n.includes("agents-hub.")||n.includes(":8380")||e.includes("lnc-agents-hub")||e.includes("lnc_hub")||o==="lnc-agents-hub"||r.startsWith("lnc_conn_")||r.startsWith("lnc_k_")}function Q(t,n={}){let e={Accept:"application/json",...n},o=String(t?.apiKey||"").trim();return o&&(e.Authorization=`Bearer ${o}`,e["x-api-key"]=o),ae(t)&&(!e["X-LNC-App-Id"]&&!e["x-lnc-app-id"]&&(e["X-LNC-App-Id"]=String(t?.appId||"claude-mp")),!e["X-LNC-Client"]&&!e["x-lnc-client"]&&(e["X-LNC-Client"]="claude-multi-provider")),e}function me(t){return typeof t=="string"?t:Array.isArray(t)?t.map(n=>typeof n=="string"?n:n?.type==="text"&&typeof n.text=="string"?n.text:"").filter(Boolean).join(`
`):""}function ge(t,n,e=null,{includeReasoningEffort:o=!0}={}){let r=[];if(t?.system){let d=me(t.system).trim();d&&r.push({role:"system",content:d})}let i=Array.isArray(t?.messages)?t.messages:[];for(let d of i)if(!(!d||!d.role)){if(typeof d.content=="string"){r.push({role:d.role,content:d.content});continue}if(Array.isArray(d.content))if(d.role==="assistant"){let a=[],c=[];for(let u of d.content)u&&(u.type==="text"&&typeof u.text=="string"?a.push(u.text):u.type==="tool_use"&&c.push({id:u.id||`call_${V.randomBytes(6).toString("hex")}`,type:"function",function:{name:u.name,arguments:JSON.stringify(u.input||{})}}));let p={role:"assistant",content:a.length>0?a.join(`
`):c.length>0?null:""};c.length>0&&(p.tool_calls=c),r.push(p)}else{let a=[];for(let c of d.content)if(c){if(c.type==="tool_result"){let p=typeof c.content=="string"?c.content:me(c.content)||JSON.stringify(c.content??"");r.push({role:"tool",tool_call_id:c.tool_use_id||"call_unknown",content:p})}else if(c.type==="text"&&typeof c.text=="string")a.push({type:"text",text:c.text});else if(c.type==="image"&&c.source)if(c.source.type==="base64"&&c.source.data){let p=c.source.media_type||"image/png";a.push({type:"image_url",image_url:{url:`data:${p};base64,${c.source.data}`}})}else c.source.type==="url"&&c.source.url&&a.push({type:"image_url",image_url:{url:c.source.url}})}a.length===1&&a[0].type==="text"?r.push({role:"user",content:a[0].text}):a.length>0&&r.push({role:"user",content:a})}}let s={model:n,messages:r,stream:!!t?.stream};if(s.stream&&(s.stream_options={include_usage:!0}),Number(t?.max_tokens)>0&&(s.max_tokens=Number(t.max_tokens)),typeof t?.temperature=="number"&&(s.temperature=t.temperature),typeof t?.top_p=="number"&&(s.top_p=t.top_p),Array.isArray(t?.stop_sequences)&&t.stop_sequences.length>0&&(s.stop=t.stop_sequences),o&&e?.reasoningType!=="none"){let d=t?.output_config?.effort||t?.reasoning_effort||(t?.thinking?.type==="enabled"?"high":"");if(d){let a={low:"low",medium:"medium",high:"high",xhigh:"high",max:"high"};a[d]&&(s.reasoning_effort=a[d])}}return Array.isArray(t?.tools)&&t.tools.length>0&&(s.tools=t.tools.map(d=>({type:"function",function:{name:d.name,description:d.description||"",parameters:d.input_schema||{type:"object",properties:{}}}})),t.tool_choice&&(t.tool_choice.type==="any"?s.tool_choice="required":t.tool_choice.type==="auto"?s.tool_choice="auto":t.tool_choice.type==="none"?s.tool_choice="none":t.tool_choice.type==="tool"&&t.tool_choice.name&&(s.tool_choice={type:"function",function:{name:t.tool_choice.name}}))),s}function be(t,n){let e=Array.isArray(t?.choices)?t.choices[0]:null,o=e?.message||{},r=[],i=o.reasoning_content||o.reasoning||"";if(typeof i=="string"&&i.trim()&&r.push({type:"thinking",thinking:i}),typeof o.content=="string"&&o.content.length>0)r.push({type:"text",text:o.content});else if(Array.isArray(o.content))for(let g of o.content)g?.type==="text"&&typeof g.text=="string"&&r.push({type:"text",text:g.text});let s=Array.isArray(o.tool_calls)?o.tool_calls:[];for(let g of s){if(!g?.function?.name)continue;let l={};try{l=g.function.arguments?JSON.parse(g.function.arguments):{}}catch{l={raw:String(g.function.arguments||"")}}r.push({type:"tool_use",id:g.id||`toolu_${V.randomBytes(8).toString("hex")}`,name:g.function.name,input:l})}r.length===0&&r.push({type:"text",text:""});let d="end_turn";e?.finish_reason==="tool_calls"||s.length>0?d="tool_use":e?.finish_reason==="length"&&(d="max_tokens");let a=Number(t?.usage?.prompt_tokens)||0,c=Number(t?.usage?.prompt_tokens_details?.cached_tokens??t?.usage?.cached_tokens)||0,p=Number(t?.usage?.cache_creation_input_tokens)||0,m={input_tokens:c>0?Math.max(0,a-c):a,output_tokens:Number(t?.usage?.completion_tokens)||0};return c>0&&(m.cache_read_input_tokens=c),p>0&&(m.cache_creation_input_tokens=p),{id:t?.id?String(t.id).replace(/^chatcmpl-/,"msg_"):`msg_${V.randomBytes(10).toString("hex")}`,type:"message",role:"assistant",model:n||t?.model||"custom-model",content:r,stop_reason:d,stop_sequence:null,usage:m}}function he(t,n,e=null){if(!t||typeof t!="object")return t;let o=JSON.parse(JSON.stringify(t));if(o.model=n,e&&Array.isArray(e.effortLevels)&&(e.reasoningType==="none"||e.effortLevels.length===0?(delete o.thinking,o.output_config&&delete o.output_config.effort):o.output_config?.effort&&!e.effortLevels.includes(o.output_config.effort)&&(o.output_config.effort=e.effortLevels[e.effortLevels.length-1]||"high")),Array.isArray(o.messages))for(let r of o.messages)r&&typeof r=="object"&&"name"in r&&delete r.name;if(String(n).toLowerCase().startsWith("devin/")&&o.system){let r=me(o.system).trim();if(r&&Array.isArray(o.messages)&&o.messages.length>0){let i={type:"text",text:`<system-instructions>
${r}
</system-instructions>`},s=o.messages[0];typeof s.content=="string"?s.content=[i,{type:"text",text:s.content}]:Array.isArray(s.content)&&(s.content=[i,...s.content]),o.system="You are a helpful software engineering assistant. Follow all instructions inside <system-instructions>."}}return o}function ye(t){let n=String(t?.protocol||"auto").toLowerCase();if(n==="openai"||n==="anthropic")return n;let e=String(t?.baseUrl||"").toLowerCase();return ne.has(e)?ne.get(e):e.includes("openrouter.ai")||e.includes("api.openai.com")||e.includes("generativelanguage.googleapis.com")||e.includes("api.deepseek.com")||e.includes("api.groq.com")||e.includes(":11434")||e.includes(":1234")||e.endsWith("/openai")?"openai":"anthropic"}async function He(t,n=2e4){let e=Q(t),o=ae(t),r=H(t.baseUrl,o?"/v1/models?capability=chat&model_format=bare":"/v1/models"),i=H(t.baseUrl,"/v1beta/models"),[s,d]=await Promise.all([re(r,{method:"GET",headers:e,timeoutMs:n}).catch(c=>({status:0,data:null,error:c.message})),o?Promise.resolve({status:0,data:null}):re(i,{method:"GET",headers:e,timeoutMs:8e3}).catch(()=>({status:0,data:null}))]);if((s.status<200||s.status>=300)&&(d.status<200||d.status>=300)){let c=s.data?.error?.message||s.error||s.rawText?.slice(0,200)||`HTTP ${s.status}`;throw new Error(`Failed to fetch models from ${t.name||t.baseUrl}: ${c}`)}let a=Ie(s.data,d.data,t);return{status:s.status||d.status||200,models:a}}async function X(t,{model:n,providerId:e="",messages:o=null,prompt:r="",system:i="",effort:s="",maxTokens:d=4096,temperature:a=void 0,timeoutMs:c=9e4}={}){let{modelId:p,provider:u,modelMeta:m}=oe(t,n,e),g={model:p,max_tokens:Number(d)>0?Number(d):4096,messages:Array.isArray(o)&&o.length>0?o:[{role:"user",content:String(r||"")}]};i&&(g.system=String(i)),typeof a=="number"&&(g.temperature=a),s&&(g.output_config={effort:String(s).toLowerCase()});let l=ye(u),f=Date.now(),b=async(y=!0)=>{let x=H(u.baseUrl,"/v1/chat/completions"),S=ge(g,p,m,{includeReasoningEffort:y}),L=await re(x,{method:"POST",headers:Q(u,{"Content-Type":"application/json"}),body:S,timeoutMs:c});return L.status===400&&y&&S.reasoning_effort?b(!1):{res:L,protocolUsed:"openai"}},_=async()=>{let y=H(u.baseUrl,"/v1/messages"),x=he(g,p,m);return{res:await re(y,{method:"POST",headers:Q(u,{"Content-Type":"application/json","anthropic-version":"2023-06-01"}),body:x,timeoutMs:c}),protocolUsed:"anthropic"}},w;l==="openai"?(w=await b(!0),(w.res.status===404||w.res.status===405)&&u.protocol==="auto"&&(w=await _())):(w=await _(),(w.res.status===404||w.res.status===405||w.res.status===501)&&u.protocol==="auto"&&(w=await b(!0)));let C=Date.now()-f,{res:k,protocolUsed:v}=w;if(k.status>=200&&k.status<300&&k.data){u.protocol==="auto"&&ne.set(u.baseUrl.toLowerCase(),v);let y=v==="openai"?be(k.data,p):k.data,x=[],S=[];for(let L of y.content||[])L?.type==="text"&&L.text?x.push(L.text):L?.type==="thinking"&&L.thinking&&S.push(L.thinking);return{ok:!0,status:k.status,model:p,providerId:u.id,providerName:u.name,protocol:v,latencyMs:C,text:x.join(`
`).trim(),thinking:S.join(`
`).trim(),usage:y.usage||{input_tokens:0,output_tokens:0},message:y}}let h=k.data?.error?.message||(typeof k.data?.error=="string"?k.data.error:"")||k.rawText?.slice(0,400)||`Upstream returned HTTP ${k.status}`;return{ok:!1,status:k.status||502,model:p,providerId:u.id,providerName:u.name,protocol:v,latencyMs:C,error:h}}function De(t,n,e){return new Promise(o=>{let r=`msg_${V.randomBytes(10).toString("hex")}`;n.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache, no-transform",Connection:"keep-alive"});let i=(v,h)=>{n.write(`event: ${v}
data: ${JSON.stringify(h)}

`)};i("message_start",{type:"message_start",message:{id:r,type:"message",role:"assistant",model:e,content:[],stop_reason:null,stop_sequence:null,usage:{input_tokens:0,output_tokens:0}}});let s="",d=null,a=-1,c="end_turn",p=0,u=0,m=0,g=0,l=!1,f=0,b=new Map,_=!1,w=()=>{d!==null&&a>=0&&(i("content_block_stop",{type:"content_block_stop",index:a}),d=null)},C=()=>{if(_)return;_=!0,w();for(let[,x]of b)i("content_block_stop",{type:"content_block_stop",index:x});b.clear(),a<0&&(a=0,i("content_block_start",{type:"content_block_start",index:0,content_block:{type:"text",text:""}}),i("content_block_stop",{type:"content_block_stop",index:0}));let v=m>0?Math.max(0,p-m):p,h=l?u:f,y={input_tokens:v,output_tokens:h};m>0&&(y.cache_read_input_tokens=m),g>0&&(y.cache_creation_input_tokens=g),i("message_delta",{type:"message_delta",delta:{stop_reason:c,stop_sequence:null},usage:y}),i("message_stop",{type:"message_stop"}),n.end(),o({ok:!0,inputTokens:v,outputTokens:h,cachedTokens:m,cacheCreationTokens:g})},k=v=>{if(v==="[DONE]"){C();return}let h;try{h=JSON.parse(v)}catch{return}if(h.usage){Number(h.usage.prompt_tokens)>0&&(p=Number(h.usage.prompt_tokens)),Number(h.usage.completion_tokens)>=0&&h.usage.completion_tokens!==void 0&&(u=Number(h.usage.completion_tokens),l=!0);let L=Number(h.usage.prompt_tokens_details?.cached_tokens??h.usage.cached_tokens)||0;L>0&&(m=L);let B=Number(h.usage.cache_creation_input_tokens)||0;B>0&&(g=B)}let y=Array.isArray(h.choices)?h.choices[0]:null;if(!y)return;y.finish_reason==="tool_calls"?c="tool_use":y.finish_reason==="length"?c="max_tokens":y.finish_reason==="stop"&&(c="end_turn");let x=y.delta||{},S=x.reasoning_content||x.reasoning||"";if(S&&(d!=="thinking"&&(w(),a+=1,d="thinking",i("content_block_start",{type:"content_block_start",index:a,content_block:{type:"thinking",thinking:""}})),i("content_block_delta",{type:"content_block_delta",index:a,delta:{type:"thinking_delta",thinking:S}})),typeof x.content=="string"&&x.content.length>0&&(d!=="text"&&(w(),a+=1,d="text",i("content_block_start",{type:"content_block_start",index:a,content_block:{type:"text",text:""}})),f+=1,i("content_block_delta",{type:"content_block_delta",index:a,delta:{type:"text_delta",text:x.content}})),Array.isArray(x.tool_calls)){w(),c="tool_use";for(let L of x.tool_calls){let B=L.index??0,I=b.get(B);I===void 0&&(a+=1,I=a,b.set(B,I),i("content_block_start",{type:"content_block_start",index:I,content_block:{type:"tool_use",id:L.id||`toolu_${V.randomBytes(6).toString("hex")}`,name:L.function?.name||"tool",input:{}}})),L.function?.arguments&&i("content_block_delta",{type:"content_block_delta",index:I,delta:{type:"input_json_delta",partial_json:L.function.arguments}})}}};t.on("data",v=>{s+=v.toString("utf8");let h=s.split(/\r?\n/);s=h.pop()||"";for(let y of h){let x=y.trim();x.startsWith("data:")&&k(x.slice(5).trim())}}),t.on("end",()=>{s.trim().startsWith("data:")&&k(s.trim().slice(5).trim()),C()}),t.on("error",()=>{C()})})}import ve from"node:http";import Ge from"node:https";var Fe=100,se=[];function F(t){let n=Number(t.cachedTokens)||0;se.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,time:new Date().toISOString(),model:String(t.model||"unknown"),provider:String(t.provider||"unknown"),protocol:String(t.protocol||"auto"),surface:String(t.surface||"gateway"),status:Number(t.status)||200,latencyMs:Number(t.latencyMs)||0,inputTokens:Number(t.inputTokens)||0,outputTokens:Number(t.outputTokens)||0,cachedTokens:n,cacheCreationTokens:Number(t.cacheCreationTokens)||0,cacheHit:n>0}),se.length>Fe&&(se.length=Fe)}function ze(){return se.slice()}function ht(t,n=32*1024*1024){return new Promise((e,o)=>{let r=[],i=0;t.on("data",s=>{if(i+=s.length,i>n)return t.destroy(new Error("Request payload too large")),o(new Error("Request payload too large"));r.push(s)}),t.on("end",()=>e(Buffer.concat(r))),t.on("error",o)})}function N(t,n,e){let o=Buffer.from(JSON.stringify(e),"utf8");t.writeHead(n,{"Content-Type":"application/json; charset=utf-8","Content-Length":String(o.length)}),t.end(o)}function Ke(t,n,e,o,r,i="",s=!1){return new Promise(d=>{let a;try{a=new URL(t)}catch(m){return r.headersSent||N(r,502,{type:"error",error:{type:"api_error",message:m.message}}),d({status:502})}let c=a.protocol==="https:"?Ge:ve,p={...e,host:a.host};delete p["content-length"],o&&o.length>0&&(p["content-length"]=String(o.length));let u=c.request(a,{method:n,headers:p},m=>{let g=m.statusCode||200;if(s&&(g===404||g===405||g===501))return m.resume(),d({status:g,interceptedFallback:!0});let l={...m.headers};String(m.headers["content-type"]||"").includes("text/event-stream")&&i?(delete l["content-length"],r.writeHead(g,l),m.on("data",b=>{try{let _=b.toString("utf8");if(_.includes('"message_start"')){let w=_.replace(/"model"\s*:\s*"([^"]+)"/g,(C,k)=>k===`devin/${i}`||k.endsWith(`/${i}`)?`"model":"${i}"`:C);r.write(Buffer.from(w,"utf8"));return}}catch{}r.write(b)}),m.on("end",()=>{r.end(),d({status:g})})):(r.writeHead(g,l),m.pipe(r),m.on("end",()=>d({status:g})))});u.on("error",m=>{r.headersSent?r.end():N(r,502,{type:"error",error:{type:"api_error",message:`Upstream gateway error: ${m.message}`}}),d({status:502})}),o&&o.length>0&&u.write(o),u.end()})}function We(t,n,e,o,r){return new Promise(i=>{let s=H(t.baseUrl,"/v1/chat/completions"),d;try{d=new URL(s)}catch(l){return N(r,502,{type:"error",error:{type:"api_error",message:l.message}}),i({status:502})}let a=!!n?.stream,c=ge(n,e,o,{includeReasoningEffort:!0}),p=Buffer.from(JSON.stringify(c),"utf8"),u=d.protocol==="https:"?Ge:ve,m=Q(t,{"Content-Type":"application/json",Accept:a?"text/event-stream":"application/json","Content-Length":String(p.length)}),g=u.request(d,{method:"POST",headers:m},async l=>{let f=l.statusCode||200;if(a&&f>=200&&f<300){let _=await De(l,r,e);return i({status:200,inputTokens:_?.inputTokens||0,outputTokens:_?.outputTokens||0,cachedTokens:_?.cachedTokens||0,cacheCreationTokens:_?.cacheCreationTokens||0})}let b=[];l.on("data",_=>b.push(_)),l.on("end",()=>{let _=Buffer.concat(b).toString("utf8"),w=null;try{w=JSON.parse(_)}catch{w=null}if(f>=200&&f<300&&w){let k=be(w,e);return N(r,200,k),i({status:200,inputTokens:k.usage?.input_tokens||0,outputTokens:k.usage?.output_tokens||0,cachedTokens:k.usage?.cache_read_input_tokens||0,cacheCreationTokens:k.usage?.cache_creation_input_tokens||0})}let C=w?.error?.message||_.slice(0,400)||`Upstream returned HTTP ${f}`;N(r,f||502,{type:"error",error:{type:"api_error",message:C}}),i({status:f||502})})});g.on("error",l=>{r.headersSent?r.end():N(r,502,{type:"error",error:{type:"api_error",message:`OpenAI upstream connection failed: ${l.message}`}}),i({status:502})}),g.write(p),g.end()})}async function qe({host:t="127.0.0.1",port:n=void 0,configPath:e=void 0}={}){let o=Date.now(),r=M(e),i=Number(n!==void 0?n:r.gatewayPort||18329),s=ve.createServer(async(a,c)=>{try{let p=a.url||"/",u=p.split("?")[0];if(u==="/health"&&a.method==="GET"){let g=M(e);return N(c,200,{ok:!0,service:"claude-multi-provider-gateway",host:t,port:s.address()?.port||i,uptimeSec:Math.round((Date.now()-o)/1e3),rssMb:Math.round(process.memoryUsage().rss/(1024*1024)*10)/10,providersCount:g.providers.filter(l=>l.enabled!==!1).length,enabledModelsCount:g.customModels.filter(l=>l.enabled!==!1).length})}if(u==="/v1/models"&&a.method==="GET"){let g=M(e),l=g.customModels.filter(b=>b.enabled!==!1),f=l.length>0?l:g.cachedCatalogModels;return N(c,200,{object:"list",data:f.map(b=>({id:b.id,object:"model",created:1735689600,owned_by:b.providerName||"custom-provider",display_name:b.name||b.id,context_window:b.contextWindow,auto_compact_limit:b.autoCompactLimit}))})}let m=a.method==="POST"||a.method==="PUT"||a.method==="PATCH"?await ht(a):null;if(u==="/v1/messages"&&a.method==="POST"&&m){let g;try{g=JSON.parse(m.toString("utf8"))}catch{return N(c,400,{type:"error",error:{type:"invalid_request_error",message:"Invalid JSON body in /v1/messages"}})}let l=M(e),f=String(g?.model||"").replace(/\[(1|2)m\]$/i,"").trim(),b=/^claude-(opus|sonnet|haiku|3|4|5)/i.test(f);if(l.customModels.find(v=>v.enabled!==!1&&v.id.toLowerCase()===f.toLowerCase())||!b){let v;try{v=oe(l,f)}catch(K){return N(c,400,{type:"error",error:{type:"invalid_request_error",message:K.message}})}let{modelId:h,provider:y,modelMeta:x}=v,S=ye(y),L=Date.now(),B=200,I={};if(S==="openai"){let K=await We(y,g,h,x,c);B=K.status,I=K}else{let K=H(y.baseUrl,"/v1/messages"),ot=he(g,h,x),nt=Buffer.from(JSON.stringify(ot),"utf8"),W={"content-type":"application/json",accept:a.headers.accept||(g?.stream?"text/event-stream":"application/json"),"anthropic-version":a.headers["anthropic-version"]||"2023-06-01"};a.headers["anthropic-beta"]&&(W["anthropic-beta"]=a.headers["anthropic-beta"]),y.apiKey&&(W.authorization=`Bearer ${y.apiKey}`,W["x-api-key"]=y.apiKey),ae(y)&&(W["x-lnc-app-id"]=String(y.appId||"claude-mp"),W["x-lnc-client"]="claude-multi-provider");let Ce=y.protocol==="auto",ee=await Ke(K,"POST",W,nt,c,h,Ce);if(ee.interceptedFallback){S="openai",fe(y.baseUrl,"openai");let _e=await We(y,g,h,x,c);B=_e.status,I=_e}else Ce&&ee.status>=200&&ee.status<300&&fe(y.baseUrl,"anthropic"),B=ee.status}F({model:h,provider:y.name,protocol:S,surface:"gateway",status:B,latencyMs:Date.now()-L,inputTokens:I.inputTokens||0,outputTokens:I.outputTokens||0,cachedTokens:I.cachedTokens||0,cacheCreationTokens:I.cacheCreationTokens||0});return}let w=Date.now(),C=process.env.CMP_ANTHROPIC_PASSTHROUGH_URL||"https://api.anthropic.com",k=await Ke(`${C.replace(/\/+$/,"")}${p}`,"POST",a.headers,m,c);F({model:f||"claude",provider:"Anthropic Official",protocol:"anthropic",surface:"passthrough",status:k.status,latencyMs:Date.now()-w});return}return N(c,404,{type:"error",error:{type:"not_found_error",message:`Unknown gateway route: ${a.method} ${u}`}})}catch(p){c.headersSent?c.end():N(c,500,{type:"error",error:{type:"api_error",message:p.message}})}});await new Promise((a,c)=>{s.once("error",c),s.listen(i,t,()=>{s.removeListener("error",c),a()})});let d=s.address().port;return{server:s,host:t,port:d,url:`http://${t}:${d}`,close:()=>new Promise(a=>s.close(()=>a()))}}import E from"node:fs";import yt from"node:os";import O from"node:path";function ie(t=null,n=""){let e=t||M(),o=n||Re(),r=O.dirname(o);E.mkdirSync(r,{recursive:!0});let i={};if(E.existsSync(o)){let p=E.readFileSync(o,"utf8");E.writeFileSync(`${o}.bak`,p,"utf8");try{i=JSON.parse(p)||{}}catch{i={}}}let s=(e.customModels||[]).filter(p=>p&&p.id&&p.enabled!==!1),d=[],a=new Set,c={...i.modelSettings||{}};for(let p of s){let u=String(p.id).trim();if(!u||a.has(u.toLowerCase()))continue;a.add(u.toLowerCase());let m=j(p),g=Number(p.autoCompactLimit)>0?Number(p.autoCompactLimit):m.autoCompactLimit;d.push({model:u,label:String(p.name||u).trim(),behavesAs:String(p.behavesAs||e.defaultBehavesAs||"claude-opus-4-6").trim()});let l=Math.min(1e6,Math.max(1e5,g+33e3));c[u]={...c[u]||{},autoCompactWindow:l}}return i.modelPicker={options:d,replaceBuiltInOptions:!1},i.modelSettings=c,E.writeFileSync(o,JSON.stringify(i,null,2)+`
`,"utf8"),{ok:!0,settingsPath:o,syncedCount:d.length,gatewayEnvHint:`ANTHROPIC_BASE_URL=http://127.0.0.1:${e.gatewayPort||18329}`}}function vt(t=""){if(t)return[O.resolve(t)];let n=yt.homedir(),e=process.platform;if(e==="darwin")return[O.join(n,"Library","Application Support","Claude","claude_desktop_config.json")];if(e==="win32"){let o=process.env.APPDATA||O.join(n,"AppData","Roaming"),r=process.env.LOCALAPPDATA||O.join(n,"AppData","Local"),i=[O.join(o,"Claude","claude_desktop_config.json")],s=O.join(r,"Claude-Data");if(E.existsSync(s))try{for(let d of E.readdirSync(s,{withFileTypes:!0}))d.isDirectory()&&d.name.toLowerCase().startsWith("claude_")&&i.push(O.join(s,d.name,"claude_desktop_config.json"))}catch{}return i}return[O.join(process.env.XDG_CONFIG_HOME||O.join(n,".config"),"Claude","claude_desktop_config.json")]}function xt(t){let n=t;for(let e=0;e<4;e++){if(E.existsSync(O.join(n,"package.json")))return n;n=O.dirname(n)}return O.resolve(t,"..","..")}function Je({explicitConfigPath:t="",pluginRoot:n=xt(import.meta.dirname),serverName:e="claude-multi-provider"}={}){let o=vt(t),r=O.join(n,"dist","mcp-server.min.mjs"),i=O.join(n,"src","mcp-server.mjs"),s=E.existsSync(i)?i:r,d=[];for(let a of o){let c=O.dirname(a);E.mkdirSync(c,{recursive:!0});let p={};if(E.existsSync(a)){let u=E.readFileSync(a,"utf8");E.writeFileSync(`${a}.bak`,u,"utf8");try{p=JSON.parse(u)||{}}catch{p={}}}(!p.mcpServers||typeof p.mcpServers!="object")&&(p.mcpServers={}),p.mcpServers[e]={command:process.execPath,args:[s]},E.writeFileSync(a,JSON.stringify(p,null,2)+`
`,"utf8"),d.push(a)}return{ok:!0,serverName:e,updatedPaths:d}}function Ve({csrfToken:t,gatewayPort:n}){return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Claude Multi-Provider \u2014 Settings & Model Catalog</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <link rel="alternate icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" href="/favicon.png" />
  <style>
    :root {
      --bg-app: #faf9f5;
      --bg-sidebar: #f3f1ea;
      --bg-card: #ffffff;
      --bg-subtle: rgba(24, 24, 27, 0.04);
      --bg-hover: rgba(24, 24, 27, 0.06);
      --border: rgba(24, 24, 27, 0.13);
      --border-strong: rgba(24, 24, 27, 0.28);
      --text-main: #18181b;
      --text-muted: #62605b;
      --accent: #c96442;
      --accent-hover: #b55636;
      --accent-soft: rgba(201, 100, 66, 0.12);
      --ok: #16a34a;
      --ok-soft: rgba(22, 163, 74, 0.12);
      --err: #dc2626;
      --err-soft: rgba(220, 38, 38, 0.1);
      --radius: 10px;
      --radius-sm: 7px;
      --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg-app: #171719;
        --bg-sidebar: #1e1e21;
        --bg-card: #222226;
        --bg-subtle: rgba(255, 255, 255, 0.045);
        --bg-hover: rgba(255, 255, 255, 0.08);
        --border: rgba(255, 255, 255, 0.12);
        --border-strong: rgba(255, 255, 255, 0.26);
        --text-main: #f4f3ee;
        --text-muted: #a1a09a;
        --accent: #d97757;
        --accent-hover: #e28769;
        --accent-soft: rgba(217, 119, 87, 0.16);
      }
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      max-width: 100%;
      overflow-x: hidden;
      background: var(--bg-app);
      color: var(--text-main);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.45;
      -webkit-font-smoothing: antialiased;
    }
    .layout {
      display: grid;
      grid-template-columns: 248px minmax(0, 1fr);
      min-height: 100vh;
    }
    .sidebar {
      background: var(--bg-sidebar);
      border-right: 1px solid var(--border);
      padding: 20px 14px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .brand {
      padding: 4px 8px;
      display: flex;
      align-items: center;
      gap: 11px;
    }
    .brand-mark {
      width: 38px;
      height: 38px;
      border-radius: 9px;
      overflow: hidden;
      flex-shrink: 0;
    }
    .brand-mark img {
      width: 100%;
      height: 100%;
      display: block;
    }
    .brand-title {
      font-size: 15px;
      font-weight: 600;
      letter-spacing: -0.01em;
      line-height: 1.2;
    }
    .brand-sub {
      font-size: 11.5px;
      color: var(--text-muted);
      margin-top: 2px;
      white-space: nowrap;
    }
    .nav-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .nav-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-main);
      font-family: inherit;
      font-size: 13.5px;
      padding: 8px 10px;
      border-radius: 8px;
      cursor: pointer;
      text-align: left;
      transition: background 0.12s ease;
      min-height: 36px;
    }
    .nav-btn:hover { background: var(--bg-hover); }
    .nav-btn.active {
      background: var(--bg-card);
      border-color: var(--border);
      font-weight: 500;
      box-shadow: var(--shadow-sm);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 1px 7px;
      border-radius: 999px;
      font-size: 11px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-muted);
      white-space: nowrap;
    }
    .badge.ok {
      color: var(--ok);
      background: var(--ok-soft);
      border-color: rgba(22, 163, 74, 0.28);
    }
    .badge.accent {
      color: var(--accent);
      background: var(--accent-soft);
      border-color: rgba(201, 100, 66, 0.3);
    }
    .badge.sub-pill {
      color: #4f46e5;
      background: rgba(79, 70, 229, 0.1);
      border-color: rgba(79, 70, 229, 0.26);
      font-weight: 600;
    }
    .badge.new-pill {
      color: #059669;
      background: rgba(16, 185, 129, 0.14);
      border-color: rgba(16, 185, 129, 0.32);
      font-weight: 700;
    }
    .seg-group {
      display: inline-flex;
      border: 1px solid var(--border-strong);
      border-radius: 7px;
      overflow: hidden;
      background: var(--bg-subtle);
    }
    .seg-btn {
      border: none;
      border-right: 1px solid var(--border);
      background: transparent;
      color: var(--text-muted);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 500;
      padding: 4px 9px;
      cursor: pointer;
    }
    .seg-btn:last-child { border-right: none; }
    .seg-btn.active {
      background: var(--bg-card);
      color: var(--text-main);
      font-weight: 600;
    }
    .main {
      padding: 0 32px 48px;
      max-width: 1040px;
      width: 100%;
      min-width: 0;
    }
    /* Frozen Sticky Header (lnc-plugin-ui-standard v2.2) */
    .live-bar {
      position: sticky;
      top: 0;
      z-index: 40;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 10px 14px;
      margin: 16px 0 20px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--bg-card);
      box-shadow: 0 8px 18px -14px rgba(15, 23, 42, 0.22);
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: var(--ok);
      display: inline-block;
      flex-shrink: 0;
    }
    .pane-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }
    .pane-title {
      font-size: 19px;
      font-weight: 600;
      margin: 0 0 4px 0;
      letter-spacing: -0.01em;
    }
    .pane-desc {
      font-size: 13px;
      color: var(--text-muted);
      margin: 0;
    }
    .toast {
      padding: 10px 14px;
      border-radius: 8px;
      margin-bottom: 16px;
      font-size: 13px;
      border: 1px solid var(--border);
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .toast.visible { display: flex; }
    .toast.ok { background: var(--ok-soft); border-color: rgba(22, 163, 74, 0.3); }
    .toast.err { background: var(--err-soft); border-color: rgba(220, 38, 38, 0.35); color: var(--err); }
    .card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      margin-bottom: 14px;
      box-shadow: var(--shadow-sm);
    }
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }
    .field label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      color: var(--text-muted);
      margin-bottom: 5px;
    }
    .input, .select {
      width: 100%;
      padding: 8px 10px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--bg-app);
      color: var(--text-main);
      font-family: inherit;
      font-size: 13px;
      min-height: 36px;
      outline: none;
    }
    .input:focus, .select:focus {
      border-color: var(--accent);
    }
    .btn-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 13px;
      min-height: 36px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--bg-card);
      color: var(--text-main);
      font-family: inherit;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.12s ease, border-color 0.12s ease;
      white-space: nowrap;
    }
    .btn:hover:not(:disabled) { background: var(--bg-hover); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    .btn.primary:hover:not(:disabled) {
      background: var(--accent-hover);
      border-color: var(--accent-hover);
    }
    .btn.sm {
      padding: 4px 10px;
      min-height: 30px;
      font-size: 12px;
    }
    .preset-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 16px;
    }
    .preset-chip {
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text-main);
      font-size: 12px;
      cursor: pointer;
      min-height: 30px;
    }
    .preset-chip:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .model-list {
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--bg-card);
      overflow: hidden;
    }
    .model-row {
      border-bottom: 1px solid var(--border);
    }
    .model-row:last-child { border-bottom: none; }
    .model-row-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      flex-wrap: wrap;
    }
    .model-row-drawer {
      padding: 14px 16px;
      border-top: 1px dashed var(--border);
      background: var(--bg-subtle);
    }
    .effort-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .effort-chip {
      padding: 4px 9px;
      border-radius: 6px;
      border: 1px solid var(--border-strong);
      background: transparent;
      color: var(--text-muted);
      font-size: 12px;
      cursor: pointer;
    }
    .effort-chip.on {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--text-main);
      font-weight: 500;
    }
    .empty-state {
      text-align: center;
      padding: 32px 18px;
      border: 1px dashed var(--border-strong);
      border-radius: var(--radius);
      color: var(--text-muted);
      background: var(--bg-card);
    }
    pre.code-box {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px;
      overflow-x: auto;
      font-size: 12px;
      margin: 8px 0 0;
    }
    table.log-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.5px;
    }
    table.log-table th, table.log-table td {
      text-align: left;
      padding: 8px 10px;
      border-bottom: 1px solid var(--border);
    }
    .table-wrap {
      width: 100%;
      overflow-x: auto;
    }
    @media (max-width: 768px) {
      .layout {
        grid-template-columns: 1fr;
      }
      .sidebar {
        border-right: none;
        border-bottom: 1px solid var(--border);
        padding: 12px 14px;
        gap: 10px;
      }
      .nav-list {
        flex-direction: row;
        overflow-x: auto;
        padding-bottom: 2px;
      }
      .nav-btn {
        width: auto;
        flex-shrink: 0;
      }
      .main {
        padding: 16px 14px 36px;
      }
      .grid-2, .grid-3 {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <div class="layout">
    <aside class="sidebar" aria-label="Settings sections">
      <div class="brand">
        <div class="brand-mark">
          <img src="/favicon.svg" alt="Claude Multi-Provider" />
        </div>
        <div>
          <div class="brand-title" style="display:flex;align-items:center;gap:6px;">
            <span>Multi-Provider</span>
            <span class="badge" id="appVersionPill">v1.3.0</span>
          </div>
          <div class="brand-sub">Claude Plugin &amp; Gateway</div>
        </div>
      </div>
      <nav class="nav-list" role="tablist">
        <button type="button" class="nav-btn active" data-tab="providers" role="tab" aria-selected="true">
          <span>LLM Providers</span>
          <span class="badge" id="nav-count-providers">0</span>
        </button>
        <button type="button" class="nav-btn" data-tab="catalog" role="tab" aria-selected="false">
          <span>Model Catalog</span>
          <span class="badge" id="nav-count-models">0</span>
        </button>
        <button type="button" class="nav-btn" data-tab="integration" role="tab" aria-selected="false">
          <span>Claude Integration</span>
          <span class="badge ok">MCP</span>
        </button>
      </nav>
    </aside>

    <main class="main">
      <div class="live-bar" id="live-gateway-bar">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span class="status-dot"></span>
          <span id="live-bar-text" style="font-size:13px;">Loading Multi-Provider state...</span>
        </div>
        <div class="btn-row">
          <button type="button" class="btn sm" id="btn-refresh-state">Refresh</button>
          <button type="button" class="btn sm primary" id="btn-save-top">Save &amp; Apply</button>
        </div>
      </div>

      <div id="toast-box" class="toast" role="status" aria-live="polite">
        <span id="toast-msg"></span>
        <button type="button" class="btn sm" id="toast-close">Dismiss</button>
      </div>

      <section id="pane-providers" data-pane="providers"></section>
      <section id="pane-catalog" data-pane="catalog" hidden></section>
      <section id="pane-integration" data-pane="integration" hidden></section>
    </main>
  </div>

  <script>
    const BOOT = ${JSON.stringify({csrfToken:t,gatewayPort:n,presets:Oe,behavesAsOptions:Ee,effortLevels:pe}).replace(/</g,"\\u003c")};
    if (window.location.search.includes("token=")) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    let appState = {
      config: { providers: [], customModels: [], cachedCatalogModels: [], customModelsFirst: true, unifiedModelOrder: [], subModelPlacement: {}, defaultModel: "", gatewayPort: BOOT.gatewayPort },
      liveSubModels: [],
      gatewayRunning: false,
      gatewayUrl: "",
      logs: []
    };
    let activeTab = "providers";
    let unifiedFilter = "all";
    let catalogSearch = "";
    let catalogProviderFilter = "all";
    let catalogStatusFilter = "all";
    const expandedModels = new Set();

    function esc(v) {
      return String(v ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function showToast(msg, kind = "ok") {
      const box = document.getElementById("toast-box");
      const text = document.getElementById("toast-msg");
      box.className = "toast visible " + (kind === "err" ? "err" : "ok");
      text.textContent = msg;
    }

    document.getElementById("toast-close").addEventListener("click", () => {
      document.getElementById("toast-box").className = "toast";
    });

    async function apiCall(path, method = "GET", body = null) {
      const headers = { "X-CMP-Token": BOOT.csrfToken };
      if (body !== null) headers["Content-Type"] = "application/json";
      const res = await fetch(path, {
        method,
        headers,
        body: body !== null ? JSON.stringify(body) : undefined
      });
      const data = await res.json().catch(() => ({ ok: false, error: "Invalid JSON response" }));
      if (!res.ok || data.ok === false) {
        throw new Error(data.error || ("HTTP " + res.status));
      }
      return data;
    }

    function updateBadgesAndBar() {
      const cfg = appState.config || {};
      const provCount = (cfg.providers || []).length;
      const enabledModels = (cfg.customModels || []).filter(m => m.enabled !== false).length;
      document.getElementById("nav-count-providers").textContent = String(provCount);
      document.getElementById("nav-count-models").textContent = String(enabledModels);

      const gwText = appState.gatewayRunning
        ? "Gateway active on " + appState.gatewayUrl + " \xB7 " + enabledModels + " enabled model(s)"
        : "MCP Bridge ready \xB7 " + provCount + " provider(s) configured";
      document.getElementById("live-bar-text").textContent = gwText;
    }

    function switchTab(tab) {
      activeTab = tab;
      document.querySelectorAll(".nav-btn").forEach(btn => {
        const isAct = btn.dataset.tab === tab;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-selected", isAct ? "true" : "false");
      });
      document.querySelectorAll("[data-pane]").forEach(sec => {
        sec.hidden = sec.dataset.pane !== tab;
      });
      renderActivePane();
    }

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    function addPresetProvider(presetId) {
      const preset = BOOT.presets.find(p => p.id === presetId) || BOOT.presets[0];
      const list = appState.config.providers || [];
      const slug = preset.id + "-" + (list.length + 1);
      list.push({
        id: slug,
        name: preset.defaultName,
        baseUrl: preset.baseUrl,
        protocol: preset.protocol,
        enabled: true,
        hasApiKey: false,
        apiKeyMasked: "",
        apiKey: ""
      });
      appState.config.providers = list;
      renderProvidersPane();
      updateBadgesAndBar();
    }

    function renderProvidersPane() {
      const host = document.getElementById("pane-providers");
      const providers = appState.config.providers || [];

      const presetHtml = BOOT.presets.map(p =>
        '<button type="button" class="preset-chip" data-preset="' + esc(p.id) + '">+ ' + esc(p.label) + '</button>'
      ).join("");

      let cardsHtml = "";
      if (providers.length === 0) {
        cardsHtml = '<div class="empty-state">' +
          '<p style="font-weight:500;color:var(--text-main);margin:0 0 6px;">No providers configured</p>' +
          '<p style="margin:0 0 14px;font-size:13px;">Select a preset above or add a custom gateway URL.</p>' +
          '<button type="button" class="btn primary" id="btn-empty-add-cpa">+ Add Provider</button>' +
          '</div>';
      } else {
        cardsHtml = providers.map((p, idx) => {
          const keyBadge = p.hasApiKey
            ? '<span class="badge ok">Stored (' + esc(p.apiKeyMasked) + ')</span>'
            : '<span class="badge">No API key stored</span>';
          return '<div class="card" data-prov-idx="' + idx + '">' +
            '<div class="card-head">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<strong>' + esc(p.name || p.id) + '</strong>' +
                keyBadge +
                '<span class="badge">' + esc((p.protocol || "auto").toUpperCase()) + '</span>' +
              '</div>' +
              '<div class="btn-row">' +
                '<label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;cursor:pointer;">' +
                  '<input type="checkbox" data-prov-field="enabled" data-idx="' + idx + '" ' + (p.enabled !== false ? "checked" : "") + ' /> Enabled' +
                '</label>' +
                '<button type="button" class="btn sm" data-action="fetch-prov" data-idx="' + idx + '">Fetch Models</button>' +
                '<button type="button" class="btn sm" data-action="remove-prov" data-idx="' + idx + '">Remove</button>' +
              '</div>' +
            '</div>' +
            '<div class="grid-2">' +
              '<div class="field">' +
                '<label>Provider Name</label>' +
                '<input class="input" type="text" data-prov-field="name" data-idx="' + idx + '" value="' + esc(p.name) + '" placeholder="e.g. CLIProxyAPI Gateway" />' +
              '</div>' +
              '<div class="field">' +
                '<label>Base URL</label>' +
                '<input class="input" type="url" data-prov-field="baseUrl" data-idx="' + idx + '" value="' + esc(p.baseUrl) + '" placeholder="https://openrouter.ai/api/v1" />' +
              '</div>' +
              '<div class="field">' +
                '<label>API Key</label>' +
                '<input class="input" type="password" autocomplete="off" data-prov-field="apiKey" data-idx="' + idx + '" value="' + esc(p.apiKey || "") + '" placeholder="' + (p.hasApiKey ? "Leave blank to keep stored key" : "Enter API key (optional for local)") + '" />' +
              '</div>' +
              '<div class="field">' +
                '<label>Wire Protocol</label>' +
                '<select class="select" data-prov-field="protocol" data-idx="' + idx + '">' +
                  '<option value="auto" ' + (p.protocol === "auto" ? "selected" : "") + '>Auto Detect (Recommended)</option>' +
                  '<option value="openai" ' + (p.protocol === "openai" ? "selected" : "") + '>OpenAI (/v1/chat/completions)</option>' +
                  '<option value="anthropic" ' + (p.protocol === "anthropic" ? "selected" : "") + '>Anthropic (/v1/messages)</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join("");
      }

      host.innerHTML =
        '<div class="pane-header">' +
          '<div>' +
            '<h1 class="pane-title">LLM Providers</h1>' +
            '<p class="pane-desc">OpenAI &amp; Anthropic endpoints \xB7 Stored locally (0600, masked).</p>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn" id="btn-fetch-all">Fetch All Models</button>' +
            '<button type="button" class="btn primary" id="btn-save-providers">Save Providers</button>' +
          '</div>' +
        '</div>' +
        '<div class="preset-bar" aria-label="Quick add provider presets">' + presetHtml + '</div>' +
        cardsHtml;

      host.querySelectorAll("[data-preset]").forEach(btn => {
        btn.addEventListener("click", () => addPresetProvider(btn.dataset.preset));
      });
      const emptyBtn = host.querySelector("#btn-empty-add-cpa");
      if (emptyBtn) emptyBtn.addEventListener("click", () => addPresetProvider("cliproxyapi"));

      host.querySelectorAll("[data-prov-field]").forEach(el => {
        el.addEventListener("input", () => {
          const idx = Number(el.dataset.idx);
          const f = el.dataset.provField;
          if (!appState.config.providers[idx]) return;
          if (el.type === "checkbox") appState.config.providers[idx][f] = el.checked;
          else appState.config.providers[idx][f] = el.value;
        });
      });

      host.querySelectorAll('[data-action="remove-prov"]').forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.idx);
          appState.config.providers.splice(idx, 1);
          renderProvidersPane();
          updateBadgesAndBar();
        });
      });

      host.querySelectorAll('[data-action="fetch-prov"]').forEach(btn => {
        btn.addEventListener("click", async () => {
          const idx = Number(btn.dataset.idx);
          const prov = appState.config.providers[idx];
          if (!prov) return;
          btn.disabled = true;
          btn.textContent = "Fetching...";
          try {
            await persistConfig(false);
            const res = await apiCall("/api/fetch-models", "POST", { providerId: prov.id });
            appState = { ...appState, ...res };
            updateBadgesAndBar();
            renderProvidersPane();
            showToast("Fetched " + res.fetchedCount + " model(s) from " + prov.name + ".");
          } catch (err) {
            showToast(err.message, "err");
            btn.disabled = false;
            btn.textContent = "Fetch Models";
          }
        });
      });

      host.querySelector("#btn-fetch-all")?.addEventListener("click", async (ev) => {
        const b = ev.currentTarget;
        b.disabled = true;
        b.textContent = "Fetching...";
        try {
          await persistConfig(false);
          const res = await apiCall("/api/fetch-models", "POST", {});
          appState = { ...appState, ...res };
          updateBadgesAndBar();
          renderProvidersPane();
          showToast("Fetched " + res.fetchedCount + " total model(s) across enabled providers.");
        } catch (err) {
          showToast(err.message, "err");
        } finally {
          b.disabled = false;
          b.textContent = "Fetch All Models";
        }
      });

      host.querySelector("#btn-save-providers")?.addEventListener("click", () => persistConfig(true));
    }

    function ensureCustomModelEntry(catItem) {
      const list = appState.config.customModels || [];
      let found = list.find(m => m.id.toLowerCase() === catItem.id.toLowerCase() && m.providerId === catItem.providerId);
      if (!found) {
        found = {
          id: catItem.id,
          name: catItem.name || catItem.id,
          providerId: catItem.providerId || (appState.config.providers[0]?.id || "default-provider"),
          providerName: catItem.providerName || (appState.config.providers[0]?.name || "Provider"),
          behavesAs: "claude-opus-4-6",
          contextWindow: catItem.contextWindow || 200000,
          autoCompactLimit: catItem.autoCompactLimit || 180000,
          maxOutputTokens: catItem.maxOutputTokens || 64000,
          reasoningType: catItem.reasoningType || "effort",
          effortLevels: Array.isArray(catItem.effortLevels) ? [...catItem.effortLevels] : [...BOOT.effortLevels],
          defaultEffort: catItem.defaultEffort || "medium",
          enabled: true
        };
        list.push(found);
        appState.config.customModels = list;
      }
      return found;
    }

    function buildUnifiedMasterRows() {
      const cfg = appState.config || {};
      const subMap = cfg.subModelPlacement || {};
      const subRows = (appState.liveSubModels || []).map(sm => ({
        key: "sub::" + sm.id,
        kind: "sub",
        id: sm.id,
        name: sm.name || sm.id,
        sourceLabel: "Sub \xB7 Claude",
        isNew: Boolean(sm.isNew),
        contextWindow: sm.contextWindow || 200000,
        placement: subMap[sm.id] || sm.placement || sm.defaultPlacement || "main"
      }));
      const customRows = (cfg.customModels || []).map(cm => ({
        key: "custom::" + cm.providerId + "::" + cm.id,
        kind: "custom",
        id: cm.id,
        providerId: cm.providerId,
        name: cm.name || cm.id,
        sourceLabel: "Custom \xB7 " + (cm.providerName || cm.providerId || "Provider"),
        isNew: false,
        contextWindow: cm.contextWindow || 200000,
        placement: cm.placement || (cm.enabled === false ? "hide" : "main")
      }));
      const base = cfg.customModelsFirst !== false ? [...customRows, ...subRows] : [...subRows, ...customRows];
      const byKey = new Map(base.map(r => [r.key, r]));
      const ordered = [];
      for (const k of (cfg.unifiedModelOrder || [])) {
        if (byKey.has(k)) {
          ordered.push(byKey.get(k));
          byKey.delete(k);
        }
      }
      for (const r of byKey.values()) ordered.push(r);
      return ordered;
    }

    function renderCatalogPane() {
      const host = document.getElementById("pane-catalog");
      const providers = appState.config.providers || [];
      const masterRows = buildUnifiedMasterRows();
      const counts = {
        all: masterRows.length,
        main: masterRows.filter(r => r.placement === "main").length,
        more: masterRows.filter(r => r.placement === "more").length,
        hide: masterRows.filter(r => r.placement === "hide").length
      };
      const visibleMaster = masterRows.filter(r => unifiedFilter === "all" ? true : r.placement === unifiedFilter);
      const masterHtml = visibleMaster.length === 0
        ? '<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:13px;">No models in this placement view.</div>'
        : '<div class="model-list">' + visibleMaster.map((r, idx) => {
            const ctxK = Math.round((Number(r.contextWindow) || 200000) / 1000) + "k";
            return '<div class="model-row">' +
              '<div class="model-row-head">' +
                '<div style="display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap;">' +
                  '<span class="badge" style="min-width:24px;justify-content:center;">' + (idx + 1) + '</span>' +
                  '<strong>' + esc(r.name) + '</strong>' +
                  '<span class="badge ' + (r.kind === "sub" ? "sub-pill" : "accent") + '">' + esc(r.sourceLabel) + '</span>' +
                  (r.kind === "sub" || r.autoModeCompatible
                    ? '<span class="badge ok" title="Supports Anthropic server-side Auto Mode safeguards (safeguard_results)">Auto Mode \u2713</span>'
                    : '<span class="badge" title="Non-Claude upstream: after 2027-02-16 use Hybrid --agentic (Claude Orchestrator) or acceptEdits (/mp:permissions)">Hybrid / acceptEdits</span>') +
                  (r.isNew ? '<span class="badge new-pill">NEW</span>' : '') +
                  '<code style="font-size:11.5px;color:var(--text-muted);">' + esc(r.id) + ' \xB7 Ctx ' + esc(ctxK) + '</code>' +
                '</div>' +
                '<div class="btn-row">' +
                  '<button type="button" class="btn sm" title="Move to top" data-master-move="top" data-mkey="' + esc(r.key) + '">\u2912</button>' +
                  '<button type="button" class="btn sm" title="Move up" data-master-move="up" data-mkey="' + esc(r.key) + '">\u2191</button>' +
                  '<button type="button" class="btn sm" title="Move down" data-master-move="down" data-mkey="' + esc(r.key) + '">\u2193</button>' +
                  '<div class="seg-group">' +
                    '<button type="button" class="seg-btn ' + (r.placement === "main" ? "active" : "") + '" data-master-place="main" data-mkey="' + esc(r.key) + '">Main</button>' +
                    '<button type="button" class="seg-btn ' + (r.placement === "more" ? "active" : "") + '" data-master-place="more" data-mkey="' + esc(r.key) + '">More</button>' +
                    '<button type="button" class="seg-btn ' + (r.placement === "hide" ? "active" : "") + '" data-master-place="hide" data-mkey="' + esc(r.key) + '">Hide</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join("") + '</div>';

      const unifiedCardHtml =
        '<div class="card">' +
          '<div class="card-head">' +
            '<div>' +
              '<strong style="font-size:15px;">Unified Master List (Sub \xB7 Claude + Custom)</strong>' +
              '<div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live upstream subscription discovery (auto-adds new Sub models with NEW badge, auto-prunes retired Sub models). Auto Mode cutoff 2027-02-16: native Sub \xB7 Claude supports server-side <code>safeguard_results</code>; custom models run best via <code>/mp:use &lt;model&gt; --agentic</code> (Claude Orchestrator) or <code>/mp:permissions apply</code> (<code>acceptEdits</code>).</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
            '<div class="seg-group">' +
              '<button type="button" class="seg-btn ' + (unifiedFilter === "all" ? "active" : "") + '" data-ufilter="all">All (' + counts.all + ')</button>' +
              '<button type="button" class="seg-btn ' + (unifiedFilter === "main" ? "active" : "") + '" data-ufilter="main">Main List (' + counts.main + ')</button>' +
              '<button type="button" class="seg-btn ' + (unifiedFilter === "more" ? "active" : "") + '" data-ufilter="more">More models (' + counts.more + ')</button>' +
              '<button type="button" class="seg-btn ' + (unifiedFilter === "hide" ? "active" : "") + '" data-ufilter="hide">Hidden (' + counts.hide + ')</button>' +
            '</div>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn sm" id="btn-u-custom-first">Custom first</button>' +
              '<button type="button" class="btn sm" id="btn-u-sub-first">Sub first</button>' +
              '<button type="button" class="btn sm" id="btn-u-keep1">Keep 1 Sub</button>' +
              '<button type="button" class="btn sm" id="btn-u-restore">Restore Sub</button>' +
            '</div>' +
          '</div>' +
          masterHtml +
        '</div>';
      const customMap = new Map();
      for (const cm of (appState.config.customModels || [])) {
        customMap.set(cm.providerId + "::" + cm.id.toLowerCase(), cm);
      }

      const unified = [];
      const seenKeys = new Set();
      for (const cm of (appState.config.customModels || [])) {
        const k = cm.providerId + "::" + cm.id.toLowerCase();
        seenKeys.add(k);
        unified.push({ ...cm, isConfigured: true });
      }
      for (const cat of (appState.config.cachedCatalogModels || [])) {
        const k = cat.providerId + "::" + cat.id.toLowerCase();
        if (seenKeys.has(k)) continue;
        seenKeys.add(k);
        unified.push({ ...cat, enabled: false, isConfigured: false });
      }

      const q = catalogSearch.trim().toLowerCase();
      const filtered = unified.filter(item => {
        if (catalogProviderFilter !== "all" && item.providerId !== catalogProviderFilter) return false;
        if (catalogStatusFilter === "enabled" && !item.enabled) return false;
        if (q && !item.id.toLowerCase().includes(q) && !String(item.name || "").toLowerCase().includes(q)) return false;
        return true;
      });

      const provOpts = '<option value="all">All Providers</option>' + providers.map(p =>
        '<option value="' + esc(p.id) + '" ' + (catalogProviderFilter === p.id ? "selected" : "") + '>' + esc(p.name) + '</option>'
      ).join("");

      const defaultModelOpts = '<option value="">Auto (First Enabled Model)</option>' +
        (appState.config.customModels || []).filter(m => m.enabled !== false).map(m =>
          '<option value="' + esc(m.id) + '" ' + (appState.config.defaultModel === m.id ? "selected" : "") + '>' + esc(m.name || m.id) + ' (' + esc(m.providerName) + ')</option>'
        ).join("");

      let listHtml = "";
      if (filtered.length === 0) {
        listHtml = '<div class="empty-state">' +
          '<p style="font-weight:500;color:var(--text-main);margin:0 0 6px;">No models match the current filter</p>' +
          '<p style="margin:0;font-size:13px;">Add a custom model ID manually below or click "Fetch All Models" in LLM Providers.</p>' +
        '</div>';
      } else {
        listHtml = '<div class="model-list">' + filtered.slice(0, 250).map(item => {
          const rowKey = item.providerId + "::" + item.id;
          const isExp = expandedModels.has(rowKey);
          const ctxK = Math.round((Number(item.contextWindow) || 200000) / 1000) + "k";
          const cmpK = Math.round((Number(item.autoCompactLimit) || 180000) / 1000) + "k";

          let drawerHtml = "";
          if (isExp) {
            const levels = Array.isArray(item.effortLevels) ? item.effortLevels : [];
            const chips = BOOT.effortLevels.map(lvl =>
              '<button type="button" class="effort-chip ' + (levels.includes(lvl) ? "on" : "") + '" data-effort-key="' + esc(rowKey) + '" data-lvl="' + esc(lvl) + '">' + esc(lvl) + '</button>'
            ).join("");
            const behavesOpts = BOOT.behavesAsOptions.map(b =>
              '<option value="' + esc(b.id) + '" ' + (item.behavesAs === b.id ? "selected" : "") + '>' + esc(b.label) + '</option>'
            ).join("");

            drawerHtml = '<div class="model-row-drawer">' +
              '<div class="grid-3">' +
                '<div class="field">' +
                  '<label>Display Name</label>' +
                  '<input class="input" type="text" data-model-field="name" data-key="' + esc(rowKey) + '" value="' + esc(item.name || item.id) + '" />' +
                '</div>' +
                '<div class="field">' +
                  '<label>Context Window (tokens)</label>' +
                  '<input class="input" type="number" min="4096" step="1000" data-model-field="contextWindow" data-key="' + esc(rowKey) + '" value="' + esc(item.contextWindow || 200000) + '" />' +
                '</div>' +
                '<div class="field">' +
                  '<label>Auto-Compact Threshold (90% default)</label>' +
                  '<input class="input" type="number" min="4096" step="1000" data-model-field="autoCompactLimit" data-key="' + esc(rowKey) + '" value="' + esc(item.autoCompactLimit || 180000) + '" />' +
                '</div>' +
              '</div>' +
              '<div class="grid-2" style="margin-top:12px;">' +
                '<div class="field">' +
                  '<label>Reasoning Effort Levels</label>' +
                  '<div class="effort-chips">' + chips + '</div>' +
                '</div>' +
                '<div class="field">' +
                  '<label>Claude CLI Capability Profile (behavesAs)</label>' +
                  '<select class="select" data-model-field="behavesAs" data-key="' + esc(rowKey) + '">' + behavesOpts + '</select>' +
                '</div>' +
              '</div>' +
            '</div>';
          }

          return '<div class="model-row">' +
            '<div class="model-row-head">' +
              '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex-wrap:wrap;">' +
                '<input type="checkbox" aria-label="Enable ' + esc(item.id) + '" data-toggle-model="' + esc(rowKey) + '" ' + (item.enabled ? "checked" : "") + ' />' +
                '<strong style="word-break:break-all;">' + esc(item.name || item.id) + '</strong>' +
                (item.name && item.name !== item.id ? '<code style="font-size:12px;color:var(--text-muted);">' + esc(item.id) + '</code>' : '') +
                '<span class="badge accent">' + esc(item.providerName || item.providerId) + '</span>' +
                (item.autoModeCompatible
                  ? '<span class="badge ok" title="Supports Anthropic server-side Auto Mode safeguards">Auto Mode \u2713</span>'
                  : '<span class="badge" title="Use Hybrid --agentic or /mp:permissions (acceptEdits) instead of Auto Mode after 2027-02-16">Hybrid / acceptEdits</span>') +
                '<span class="badge">Ctx ' + esc(ctxK) + ' \xB7 Compact ' + esc(cmpK) + '</span>' +
              '</div>' +
              '<div class="btn-row">' +
                '<button type="button" class="btn sm" data-test-model="' + esc(rowKey) + '">Test</button>' +
                '<button type="button" class="btn sm" data-expand-model="' + esc(rowKey) + '">' + (isExp ? "Hide Options" : "Configure") + '</button>' +
              '</div>' +
            '</div>' +
            drawerHtml +
          '</div>';
        }).join("") + '</div>';
      }

      host.innerHTML =
        '<div class="pane-header">' +
          '<div>' +
            '<h1 class="pane-title">Model Catalog</h1>' +
            '<p class="pane-desc">Unified order &amp; placement across Sub \xB7 Claude and Custom Provider models.</p>' +
          '</div>' +
          '<button type="button" class="btn primary" id="btn-save-catalog">Save Catalog</button>' +
        '</div>' +
        unifiedCardHtml +
        '<div class="card">' +
          '<div class="grid-3">' +
            '<div class="field">' +
              '<label>Default Model</label>' +
              '<select class="select" id="sel-default-model">' + defaultModelOpts + '</select>' +
            '</div>' +
            '<div class="field">' +
              '<label>Add Custom Model ID</label>' +
              '<input class="input" type="text" id="inp-manual-model" placeholder="e.g. gpt-4.1, gemini-2.5-pro" />' +
            '</div>' +
            '<div class="field">' +
              '<label>Provider</label>' +
              '<div style="display:flex;gap:6px;">' +
                '<select class="select" id="sel-manual-prov">' +
                  providers.map(p => '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>').join("") +
                '</select>' +
                '<button type="button" class="btn" id="btn-add-manual">Add</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card" style="padding:12px 14px;">' +
          '<div class="grid-3">' +
            '<input class="input" type="search" id="inp-cat-search" placeholder="Search model ID or display name..." value="' + esc(catalogSearch) + '" />' +
            '<select class="select" id="sel-cat-prov">' + provOpts + '</select>' +
            '<select class="select" id="sel-cat-status">' +
              '<option value="all" ' + (catalogStatusFilter === "all" ? "selected" : "") + '>All Models (' + unified.length + ')</option>' +
              '<option value="enabled" ' + (catalogStatusFilter === "enabled" ? "selected" : "") + '>Enabled Only</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        listHtml;

      host.querySelector("#sel-default-model")?.addEventListener("change", (ev) => {
        appState.config.defaultModel = ev.target.value;
      });
      host.querySelector("#inp-cat-search")?.addEventListener("input", (ev) => {
        catalogSearch = ev.target.value;
        renderCatalogPane();
        const input = document.getElementById("inp-cat-search");
        if (input) { input.focus(); input.setSelectionRange(catalogSearch.length, catalogSearch.length); }
      });
      host.querySelector("#sel-cat-prov")?.addEventListener("change", (ev) => {
        catalogProviderFilter = ev.target.value;
        renderCatalogPane();
      });
      host.querySelector("#sel-cat-status")?.addEventListener("change", (ev) => {
        catalogStatusFilter = ev.target.value;
        renderCatalogPane();
      });

      host.querySelector("#btn-add-manual")?.addEventListener("click", () => {
        const idVal = document.getElementById("inp-manual-model").value.trim();
        const provId = document.getElementById("sel-manual-prov").value;
        if (!idVal) return showToast("Enter a model ID first.", "err");
        const prov = providers.find(p => p.id === provId) || providers[0];
        if (!prov) return showToast("Configure at least one LLM Provider first.", "err");
        const cm = ensureCustomModelEntry({ id: idVal, name: idVal, providerId: prov.id, providerName: prov.name });
        cm.enabled = true;
        renderCatalogPane();
        updateBadgesAndBar();
      });

      const findUnifiedByKey = (rk) => unified.find(u => (u.providerId + "::" + u.id) === rk);

      host.querySelectorAll("[data-toggle-model]").forEach(chk => {
        chk.addEventListener("change", () => {
          const item = findUnifiedByKey(chk.dataset.toggleModel);
          if (!item) return;
          const cm = ensureCustomModelEntry(item);
          cm.enabled = chk.checked;
          updateBadgesAndBar();
          renderCatalogPane();
        });
      });

      host.querySelectorAll("[data-expand-model]").forEach(btn => {
        btn.addEventListener("click", () => {
          const rk = btn.dataset.expandModel;
          const item = findUnifiedByKey(rk);
          if (item) ensureCustomModelEntry(item);
          if (expandedModels.has(rk)) expandedModels.delete(rk);
          else expandedModels.add(rk);
          renderCatalogPane();
        });
      });

      host.querySelectorAll("[data-model-field]").forEach(el => {
        el.addEventListener("change", () => {
          const item = findUnifiedByKey(el.dataset.key);
          if (!item) return;
          const cm = ensureCustomModelEntry(item);
          const f = el.dataset.modelField;
          if (f === "contextWindow") {
            cm.contextWindow = Math.max(4096, Number(el.value) || 200000);
            cm.autoCompactLimit = Math.round(cm.contextWindow * 0.9);
            renderCatalogPane();
          } else if (f === "autoCompactLimit") {
            cm.autoCompactLimit = Math.max(4096, Number(el.value) || 180000);
          } else {
            cm[f] = el.value;
          }
        });
      });

      host.querySelectorAll("[data-effort-key]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = findUnifiedByKey(btn.dataset.effortKey);
          if (!item) return;
          const cm = ensureCustomModelEntry(item);
          const lvl = btn.dataset.lvl;
          const set = new Set(Array.isArray(cm.effortLevels) ? cm.effortLevels : []);
          if (set.has(lvl)) set.delete(lvl);
          else set.add(lvl);
          cm.effortLevels = BOOT.effortLevels.filter(x => set.has(x));
          cm.reasoningType = cm.effortLevels.length > 0 ? "effort" : "none";
          renderCatalogPane();
        });
      });

      host.querySelectorAll("[data-test-model]").forEach(btn => {
        btn.addEventListener("click", async () => {
          const item = findUnifiedByKey(btn.dataset.testModel);
          if (!item) return;
          btn.disabled = true;
          btn.textContent = "Testing...";
          try {
            await persistConfig(false);
            const res = await apiCall("/api/test-model", "POST", { model: item.id, providerId: item.providerId });
            showToast("[" + res.model + " \xB7 " + res.latencyMs + "ms] " + (res.reply || "OK"));
          } catch (err) {
            showToast("Test failed: " + err.message, "err");
          } finally {
            btn.disabled = false;
            btn.textContent = "Test";
          }
        });
      });

      host.querySelectorAll("[data-ufilter]").forEach(btn => {
        btn.addEventListener("click", () => {
          unifiedFilter = btn.dataset.ufilter;
          renderCatalogPane();
        });
      });
      host.querySelector("#btn-u-custom-first")?.addEventListener("click", () => {
        appState.config.customModelsFirst = true;
        const rows = buildUnifiedMasterRows();
        appState.config.unifiedModelOrder = [
          ...rows.filter(r => r.kind === "custom").map(r => r.key),
          ...rows.filter(r => r.kind === "sub").map(r => r.key)
        ];
        renderCatalogPane();
      });
      host.querySelector("#btn-u-sub-first")?.addEventListener("click", () => {
        appState.config.customModelsFirst = false;
        const rows = buildUnifiedMasterRows();
        appState.config.unifiedModelOrder = [
          ...rows.filter(r => r.kind === "sub").map(r => r.key),
          ...rows.filter(r => r.kind === "custom").map(r => r.key)
        ];
        renderCatalogPane();
      });
      host.querySelector("#btn-u-keep1")?.addEventListener("click", () => {
        const subMap = { ...(appState.config.subModelPlacement || {}) };
        (appState.liveSubModels || []).forEach((sm, i) => {
          subMap[sm.id] = i === 0 ? "main" : "hide";
        });
        appState.config.subModelPlacement = subMap;
        renderCatalogPane();
      });
      host.querySelector("#btn-u-restore")?.addEventListener("click", () => {
        appState.config.subModelPlacement = {};
        renderCatalogPane();
      });
      host.querySelectorAll("[data-master-place]").forEach(btn => {
        btn.addEventListener("click", () => {
          const mkey = btn.dataset.mkey;
          const place = btn.dataset.masterPlace;
          if (mkey.startsWith("sub::")) {
            const subId = mkey.slice(5);
            appState.config.subModelPlacement = { ...(appState.config.subModelPlacement || {}), [subId]: place };
          } else if (mkey.startsWith("custom::")) {
            const rest = mkey.slice(8);
            const sep = rest.indexOf("::");
            const pId = rest.slice(0, sep);
            const mId = rest.slice(sep + 2);
            const cm = (appState.config.customModels || []).find(x => x.providerId === pId && x.id === mId);
            if (cm) {
              cm.placement = place;
              cm.enabled = place !== "hide";
            }
          }
          updateBadgesAndBar();
          renderCatalogPane();
        });
      });
      host.querySelectorAll("[data-master-move]").forEach(btn => {
        btn.addEventListener("click", () => {
          const mkey = btn.dataset.mkey;
          const dir = btn.dataset.masterMove;
          const order = buildUnifiedMasterRows().map(r => r.key);
          const idx = order.indexOf(mkey);
          if (idx < 0) return;
          if (dir === "top" && idx > 0) {
            order.splice(idx, 1);
            order.unshift(mkey);
          } else if (dir === "up" && idx > 0) {
            [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
          } else if (dir === "down" && idx < order.length - 1) {
            [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]];
          }
          appState.config.unifiedModelOrder = order;
          renderCatalogPane();
        });
      });

      host.querySelector("#btn-save-catalog")?.addEventListener("click", () => persistConfig(true));
    }

    function renderIntegrationPane() {
      const host = document.getElementById("pane-integration");
      const gwPort = appState.config.gatewayPort || BOOT.gatewayPort || 18329;
      const logs = appState.logs || [];

      const logsRows = logs.length === 0
        ? '<tr><td colspan="6" style="color:var(--text-muted);text-align:center;padding:18px;">No model calls recorded in this session yet.</td></tr>'
        : logs.slice(0, 25).map(l =>
            '<tr>' +
              '<td>' + esc(new Date(l.time).toLocaleTimeString()) + '</td>' +
              '<td><code>' + esc(l.model) + '</code></td>' +
              '<td>' + esc(l.provider) + '</td>' +
              '<td>' + esc(l.protocol) + '</td>' +
              '<td><span class="badge ' + (l.status < 400 ? "ok" : "") + '">HTTP ' + esc(l.status) + '</span></td>' +
              '<td>' + esc(l.latencyMs) + ' ms</td>' +
            '</tr>'
          ).join("");

      host.innerHTML =
        '<div class="pane-header">' +
          '<div>' +
            '<h1 class="pane-title">Claude Integration</h1>' +
            '<p class="pane-desc">One-click registration for Claude Desktop &amp; Claude Code CLI.</p>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card">' +
            '<h3 style="margin:0 0 6px;font-size:15px;">Claude Desktop (MCP)</h3>' +
            '<p style="margin:0 0 12px;font-size:13px;color:var(--text-muted);">Adds <code>claude-multi-provider</code> to <code>claude_desktop_config.json</code> (with <code>.bak</code> backup).</p>' +
            '<button type="button" class="btn primary" id="btn-install-desktop">Register in Claude Desktop</button>' +
          '</div>' +
          '<div class="card">' +
            '<h3 style="margin:0 0 6px;font-size:15px;">Claude Code CLI (<code>/model</code> Picker)</h3>' +
            '<p style="margin:0 0 12px;font-size:13px;color:var(--text-muted);">Syncs enabled models &amp; 90% auto-compact limits to <code>~/.claude/settings.json</code> (Gateway <code>:' + esc(gwPort) + '</code>).</p>' +
            '<button type="button" class="btn" id="btn-sync-cli">Sync CLI Settings</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin:0 0 6px;font-size:15px;">Quick Commands</h3>' +
          '<pre class="code-box">/plugin install mp --marketplace lengoc-me/claude-multi-provider\\n/mp:use &lt;model&gt;  \xB7  /mp:off  \xB7  /mp:settings  \xB7  /mp:models  \xB7  /mp:ask &lt;model&gt; &lt;prompt&gt;\\nANTHROPIC_BASE_URL=http://127.0.0.1:' + esc(gwPort) + ' claude</pre>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head">' +
            '<h3 style="margin:0;font-size:15px;">Recent Requests</h3>' +
            '<span class="badge">Metadata only \xB7 0 prompts logged</span>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="log-table">' +
              '<thead><tr><th>Time</th><th>Model</th><th>Provider</th><th>Protocol</th><th>Status</th><th>Latency</th></tr></thead>' +
              '<tbody>' + logsRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';

      host.querySelector("#btn-install-desktop")?.addEventListener("click", async (ev) => {
        const b = ev.currentTarget;
        b.disabled = true;
        try {
          const res = await apiCall("/api/install-desktop", "POST", {});
          showToast("Updated Claude Desktop config: " + (res.updatedPaths || []).join(", "));
        } catch (err) {
          showToast(err.message, "err");
        } finally {
          b.disabled = false;
        }
      });

      host.querySelector("#btn-sync-cli")?.addEventListener("click", async (ev) => {
        const b = ev.currentTarget;
        b.disabled = true;
        try {
          await persistConfig(false);
          const res = await apiCall("/api/sync-cli", "POST", {});
          showToast("Synced " + res.syncedCount + " model(s) to " + res.settingsPath);
        } catch (err) {
          showToast(err.message, "err");
        } finally {
          b.disabled = false;
        }
      });
    }

    function renderActivePane() {
      if (activeTab === "providers") renderProvidersPane();
      else if (activeTab === "catalog") renderCatalogPane();
      else renderIntegrationPane();
    }

    async function loadState() {
      try {
        const data = await apiCall("/api/state", "GET");
        appState = data;
        updateBadgesAndBar();
        renderActivePane();
      } catch (err) {
        showToast("Failed to load state: " + err.message, "err");
      }
    }

    async function persistConfig(notify = true) {
      const res = await apiCall("/api/save", "POST", appState.config);
      appState = { ...appState, ...res };
      updateBadgesAndBar();
      renderActivePane();
      if (notify) showToast("Configuration saved.");
    }

    document.getElementById("btn-refresh-state").addEventListener("click", loadState);
    document.getElementById("btn-save-top").addEventListener("click", () => persistConfig(true));

    loadState();
  </script>
</body>
</html>`}function de(t,n=8*1024*1024){return new Promise((e,o)=>{let r=[],i=0;t.on("data",s=>{if(i+=s.length,i>n)return t.destroy(new Error("Payload too large")),o(new Error("Payload too large"));r.push(s)}),t.on("end",()=>{let s=Buffer.concat(r).toString("utf8").trim();if(!s)return e({});try{e(JSON.parse(s))}catch{o(new Error("Malformed JSON request body"))}}),t.on("error",o)})}function P(t,n,e,o={}){let r=Buffer.from(JSON.stringify(e),"utf8");t.writeHead(n,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Content-Length":String(r.length),...o}),t.end(r)}function Qe(t){try{let n=new URL(t);return n.protocol!=="http:"&&n.protocol!=="https:"?!1:(process.platform==="win32"?xe("rundll32.exe",["url.dll,FileProtocolHandler",n.toString()],{windowsHide:!0},()=>{}):process.platform==="darwin"?xe("open",[n.toString()],()=>{}):xe("xdg-open",[n.toString()],()=>{}),!0)}catch{return!1}}async function ke(t,n="",e=void 0){let o=(t.providers||[]).filter(p=>p&&p.baseUrl&&(n?p.id===n:p.enabled!==!1));if(o.length===0)throw new Error("No enabled providers with a valid Base URL to fetch from.");let r=(t.cachedCatalogModels||[]).filter(p=>!o.some(u=>u.id===p.providerId)),i=0,s=new Map,d=[];for(let p of o)try{let{models:u}=await He(p);i+=u.length,r=r.concat(u);for(let m of u)s.set(`${p.id}::${m.id.toLowerCase()}`,m)}catch(u){d.push(u.message)}if(i===0&&d.length>0)throw new Error(d.join("; "));let a=(t.customModels||[]).map(p=>{let u=s.get(`${p.providerId}::${p.id.toLowerCase()}`);if(!u)return p;let m=Number(p.contextWindow)||0,g=Number(p.autoCompactLimit)||0,l=g===Math.round(m*.9),f=u.contextWindow||m;return{...p,contextWindow:f,autoCompactLimit:l?Math.round(f*.9):g,maxOutputTokens:u.maxOutputTokens||p.maxOutputTokens}});return{saved:q({...t,customModels:a,cachedCatalogModels:r},e),fetchedCount:i,warnings:d}}async function Xe({host:t="127.0.0.1",port:n=void 0,sessionToken:e=Le(),configPath:o=void 0,settingsPath:r=void 0,desktopConfigPath:i=void 0,mcpDispatcher:s=null,getGatewayInfo:d=()=>({running:!1,url:""})}={}){let a=Date.now(),c=M(o),p=Number(n!==void 0?n:c.dashboardPort||18320),u=()=>{let f=M(o),{config:b,liveSubModels:_}=$e(f,o),w=d();return{ok:!0,version:"1.4.0",config:J(b),liveSubModels:_,gatewayRunning:!!w?.running,gatewayUrl:w?.url||`http://127.0.0.1:${b.gatewayPort||18329}`,logs:ze()}},m=wt.createServer(async(f,b)=>{let _=m.address()?.port||p;try{let C=(f.url||"/").split("?")[0];if(C==="/health"&&f.method==="GET"){let v=M(o);return P(b,200,{ok:!0,service:"claude-multi-provider-dashboard",version:"1.4.0",uptimeSec:Math.round((Date.now()-a)/1e3),rssMb:Math.round(process.memoryUsage().rss/(1024*1024)*10)/10,providersConfigured:v.providers.length,enabledModels:v.customModels.filter(h=>h.enabled!==!1).length})}let k=(...v)=>{let h=import.meta.dirname;for(let y=0;y<4;y++){let x=we.join(h,...v);if(Y.existsSync(x))return x;h=we.dirname(h)}return we.resolve(import.meta.dirname,"..","..",...v)};if(C==="/favicon.svg"&&f.method==="GET"){let v=k("assets","icon.svg");if(Y.existsSync(v)){let h=Y.readFileSync(v);return b.writeHead(200,{"Content-Type":"image/svg+xml; charset=utf-8","Cache-Control":"public, max-age=86400","Content-Length":String(h.length)}),b.end(h)}}if((C==="/favicon.ico"||C==="/favicon.png")&&f.method==="GET"){let v=k(".claude-plugin","icon.png");if(Y.existsSync(v)){let h=Y.readFileSync(v);return b.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public, max-age=86400","Content-Length":String(h.length)}),b.end(h)}return b.writeHead(204),b.end()}if((C==="/"||C==="/admin")&&f.method==="GET"){let v=te(f,e,{port:_,allowQueryToken:!0});if(!v.ok)return P(b,v.status,{ok:!1,error:v.reason});let h=M(o),y=Ve({csrfToken:e,gatewayPort:h.gatewayPort||18329}),x=Buffer.from(y,"utf8"),S={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'","Content-Length":String(x.length)};return v.usedQueryToken&&(S["Set-Cookie"]=Te(e)),b.writeHead(200,S),b.end(x)}if(C==="/mcp"){let v=te(f,e,{port:_,allowQueryToken:!1});if(!v.ok)return P(b,v.status,{jsonrpc:"2.0",id:null,error:{code:-32001,message:v.reason}});if(!s)return P(b,503,{jsonrpc:"2.0",id:null,error:{code:-32603,message:"MCP dispatcher not attached"}});if(f.method==="GET"){b.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache",Connection:"keep-alive"}),b.write(`event: endpoint
data: /mcp

`),f.on("close",()=>b.end());return}if(f.method==="POST"){let h=await de(f),y=String(f.headers.accept||"").includes("text/event-stream"),x=await s.handleMessage(h);return x===null?(b.writeHead(202),b.end()):y?(b.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache"}),b.write(`event: message
data: ${JSON.stringify(x)}

`),b.end()):P(b,200,x)}return P(b,405,{ok:!1,error:"Method not allowed"})}if(C.startsWith("/api/")){let v=te(f,e,{port:_,allowQueryToken:!1});if(!v.ok)return P(b,v.status,{ok:!1,error:v.reason});if(C==="/api/state"&&f.method==="GET")return P(b,200,u());if(C==="/api/save"&&f.method==="POST"){let h=await de(f);if(h.providers!==void 0&&!Array.isArray(h.providers))return P(b,400,{ok:!1,error:"`providers` must be an array"});if(Array.isArray(h.providers))for(let y of h.providers){if(!y||!String(y.baseUrl||"").trim())return P(b,400,{ok:!1,error:"Each provider must have a non-empty Base URL"});try{let x=new URL(String(y.baseUrl).trim());if(x.protocol!=="http:"&&x.protocol!=="https:")return P(b,400,{ok:!1,error:"Provider Base URL must use http:// or https://"})}catch{return P(b,400,{ok:!1,error:`Invalid Provider Base URL: ${y.baseUrl}`})}}return q(h,o),P(b,200,u())}if(C==="/api/fetch-models"&&f.method==="POST"){let h=await de(f),y=M(o),x=await ke(y,String(h?.providerId||""),o);return P(b,200,{...u(),fetchedCount:x.fetchedCount,warnings:x.warnings})}if(C==="/api/test-model"&&f.method==="POST"){let h=await de(f),y=String(h?.model||"").trim();if(!y)return P(b,400,{ok:!1,error:"`model` is required"});let x=M(o),S=await X(x,{model:y,providerId:String(h?.providerId||""),prompt:"Reply in one short sentence confirming you are online.",maxTokens:96,timeoutMs:25e3});return F({model:S.model,provider:S.providerName,protocol:S.protocol,surface:"dashboard-test",status:S.status,latencyMs:S.latencyMs}),S.ok?P(b,200,{ok:!0,model:S.model,providerName:S.providerName,latencyMs:S.latencyMs,reply:S.text||"(200 OK)"}):P(b,502,{ok:!1,error:S.error,latencyMs:S.latencyMs})}if(C==="/api/sync-cli"&&f.method==="POST"){let h=M(o),y=ie(h,r);return P(b,200,y)}if(C==="/api/install-desktop"&&f.method==="POST"){let h=Je({explicitConfigPath:i});return P(b,200,h)}return P(b,404,{ok:!1,error:`Unknown API route: ${C}`})}return P(b,404,{ok:!1,error:"Not found"})}catch(w){return P(b,400,{ok:!1,error:w.message||String(w)})}});await new Promise((f,b)=>{m.once("error",b),m.listen(p,t,()=>{m.removeListener("error",b),f()})});let g=m.address().port,l=`http://${t}:${g}`;return{server:m,host:t,port:g,sessionToken:e,baseUrl:l,authenticatedUrl:`${l}/?token=${e}`,close:()=>new Promise(f=>m.close(()=>f()))}}var kt={name:"claude-multi-provider",version:"1.4.0"},Ye=[{name:"mp_list_models",description:"List configured external LLM providers and enabled/cached models with context windows, auto-compact thresholds, and reasoning capabilities.",inputSchema:{type:"object",properties:{include_cached_catalog:{type:"boolean",description:"Include all discovered catalog models in addition to enabled custom models (default: false)."},provider_id:{type:"string",description:"Optional provider ID filter."}}}},{name:"mp_chat",description:"Send a prompt or multi-turn conversation to an external LLM model configured in claude-multi-provider (e.g. CLIProxyAPI/CPA, OpenRouter, OpenAI, Gemini, DeepSeek, Groq, Ollama).",inputSchema:{type:"object",properties:{model:{type:"string",description:"Target model ID (omit to use configured defaultModel or first enabled model)."},prompt:{type:"string",description:"User prompt to send when `messages` is not provided."},messages:{type:"array",description:"Optional multi-turn messages array ([{ role: 'user'|'assistant', content: '...' }]).",items:{type:"object",properties:{role:{type:"string",enum:["user","assistant"]},content:{type:"string"}},required:["role","content"]}},system:{type:"string",description:"Optional system instruction."},effort:{type:"string",enum:["low","medium","high","xhigh","max"],description:"Optional reasoning effort level."},max_tokens:{type:"integer",description:"Maximum output tokens (default: 4096)."},temperature:{type:"number",description:"Optional sampling temperature (0.0 to 2.0)."},provider_id:{type:"string",description:"Optional provider ID override."}}}},{name:"mp_compare_models",description:"Query 2 to 5 external models in parallel on the same prompt or review task and return side-by-side outputs, token usage, and latency.",inputSchema:{type:"object",properties:{models:{type:"array",items:{type:"string"},minItems:2,maxItems:5,description:"List of 2 to 5 external model IDs to query in parallel."},prompt:{type:"string",description:"Prompt or code review question sent to all models."},system:{type:"string",description:"Optional shared system prompt."},effort:{type:"string",enum:["low","medium","high","xhigh","max"]},max_tokens:{type:"integer"}},required:["models","prompt"]}},{name:"mp_fetch_catalog",description:"Fetch /v1/models and /v1beta/models from configured LLM providers and refresh context window and 90% auto-compact metadata.",inputSchema:{type:"object",properties:{provider_id:{type:"string",description:"Optional specific provider ID to fetch (fetches all enabled providers when omitted)."}}}},{name:"mp_configure_provider",description:"Add or update an external LLM provider or enable/disable models in the catalog. Note: API keys are stored locally with 0600 permissions and redacted in all responses.",inputSchema:{type:"object",properties:{provider_id:{type:"string",description:"Unique slug for the provider (e.g. 'cpa-main', 'openrouter', 'ollama')."},name:{type:"string",description:"Display name for the provider."},base_url:{type:"string",description:"Provider Base URL (http:// or https://)."},api_key:{type:"string",description:"Optional API key (omit to keep any existing stored key)."},protocol:{type:"string",enum:["auto","openai","anthropic"],description:"Wire protocol (default: 'auto')."},enable_models:{type:"array",items:{type:"string"},description:"Optional list of model IDs to enable for this provider."},default_model:{type:"string",description:"Optional default model ID to set."}}}},{name:"mp_open_settings",description:"Ensure the local Settings & Model Catalog Web Dashboard (LLM Providers + Model Catalog UI) is running on 127.0.0.1 and optionally open it in the user's browser.",inputSchema:{type:"object",properties:{open_browser:{type:"boolean",description:"Open the dashboard URL in the default OS browser (default: true)."}}}},{name:"mp_gateway_status",description:"Start or inspect the local Anthropic-compatible HTTP/SSE Gateway (127.0.0.1:18329) and optionally sync enabled custom models into ~/.claude/settings.json for Claude Code CLI.",inputSchema:{type:"object",properties:{ensure_running:{type:"boolean",description:"Start the local gateway if not already running (default: true)."},sync_cli_settings:{type:"boolean",description:"Opt-in: write enabled custom models to ~/.claude/settings.json modelPicker (default: false)."}}}}];function T(t,n=!1){return{content:[{type:"text",text:typeof t=="string"?t:JSON.stringify(t,null,2)}],...n?{isError:!0}:{}}}var le=class{constructor({configPath:n=void 0,settingsPath:e=void 0,ensureDashboard:o=async()=>null,ensureGateway:r=async()=>null,getGatewayStatus:i=()=>({running:!1,url:""})}={}){this.configPath=n,this.settingsPath=e,this.ensureDashboard=o,this.ensureGateway=r,this.getGatewayStatus=i}async callTool(n,e={}){try{if(n==="mp_list_models"){let o=M(this.configPath),r=J(o),i=String(e.provider_id||"").trim(),s=r.customModels.filter(a=>a.enabled!==!1&&(!i||a.providerId===i)),d={defaultModel:r.defaultModel||s[0]?.id||"",providers:r.providers.filter(a=>!i||a.id===i),enabledModels:s,cachedCatalogCount:r.cachedCatalogModels.length};return e.include_cached_catalog&&(d.cachedCatalogModels=r.cachedCatalogModels.filter(a=>!i||a.providerId===i).slice(0,200)),T(d)}if(n==="mp_chat"){let o=typeof e.prompt=="string"&&e.prompt.trim().length>0,r=Array.isArray(e.messages)&&e.messages.length>0;if(!o&&!r)return T({ok:!1,error:"Provide either a non-empty `prompt` or `messages` array."},!0);let i=M(this.configPath),s=await X(i,{model:e.model,providerId:e.provider_id,prompt:e.prompt,messages:e.messages,system:e.system,effort:e.effort,maxTokens:e.max_tokens,temperature:e.temperature});if(F({model:s.model,provider:s.providerName,protocol:s.protocol,surface:"mcp:mp_chat",status:s.status,latencyMs:s.latencyMs}),!s.ok)return T({ok:!1,model:s.model,provider:s.providerName,status:s.status,error:s.error},!0);let d=`[Model: ${s.model} | Provider: ${s.providerName} (${s.protocol}) | ${s.latencyMs}ms | in:${s.usage.input_tokens} out:${s.usage.output_tokens}]`,a=s.thinking?`<thinking>
${s.thinking}
</thinking>

${s.text}`:s.text;return T(`${d}

${a}`)}if(n==="mp_compare_models"){let o=Array.isArray(e.models)?e.models.map(d=>String(d).trim()).filter(Boolean):[],r=String(e.prompt||"").trim();if(o.length<2||o.length>5)return T({ok:!1,error:"`models` must contain between 2 and 5 model IDs."},!0);if(!r)return T({ok:!1,error:"`prompt` is required."},!0);let i=M(this.configPath),s=await Promise.all(o.map(async d=>{try{let a=await X(i,{model:d,prompt:r,system:e.system,effort:e.effort,maxTokens:e.max_tokens||2048});return F({model:a.model,provider:a.providerName,protocol:a.protocol,surface:"mcp:mp_compare_models",status:a.status,latencyMs:a.latencyMs}),a}catch(a){return{ok:!1,model:d,error:a.message}}}));return T({ok:s.some(d=>d.ok),comparedCount:s.length,results:s.map(d=>({model:d.model,provider:d.providerName||"",ok:d.ok,latencyMs:d.latencyMs||0,usage:d.usage||null,output:d.ok?d.text:void 0,error:d.ok?void 0:d.error}))})}if(n==="mp_fetch_catalog"){let o=M(this.configPath),r=await ke(o,String(e.provider_id||""),this.configPath);return T({ok:!0,fetchedCount:r.fetchedCount,totalCached:r.saved.cachedCatalogModels.length,warnings:r.warnings,sampleModels:r.saved.cachedCatalogModels.slice(0,25).map(i=>({id:i.id,provider:i.providerName,contextWindow:i.contextWindow,autoCompactLimit:i.autoCompactLimit}))})}if(n==="mp_configure_provider"){let o=M(this.configPath),r=[...o.providers],i=String(e.provider_id||"").trim();if(i||e.base_url){let c=i||`provider-${r.length+1}`,p=r.findIndex(g=>g.id===c),u=String(e.base_url||(p>=0?r[p].baseUrl:"")).trim();if(!u)return T({ok:!1,error:"`base_url` is required when adding a new provider."},!0);try{let g=new URL(u);if(g.protocol!=="http:"&&g.protocol!=="https:")return T({ok:!1,error:"`base_url` must start with http:// or https://"},!0)}catch{return T({ok:!1,error:`Invalid URL: ${u}`},!0)}let m={id:c,name:String(e.name||(p>=0?r[p].name:c)).trim(),baseUrl:u,protocol:e.protocol||(p>=0?r[p].protocol:"auto"),enabled:!0,apiKey:typeof e.api_key=="string"&&e.api_key.trim()?e.api_key.trim():""};p>=0?r[p]=m:r.push(m)}let s=[...o.customModels],d=r.find(c=>c.id===i)||r[0];if(Array.isArray(e.enable_models)&&d)for(let c of e.enable_models){let p=String(c||"").trim();if(!p)continue;let u=s.find(m=>m.id.toLowerCase()===p.toLowerCase()&&m.providerId===d.id);u?u.enabled=!0:s.push({id:p,name:p,providerId:d.id,providerName:d.name,enabled:!0})}let a=q({...o,providers:r,customModels:s,defaultModel:e.default_model?String(e.default_model).trim():o.defaultModel},this.configPath);return T({ok:!0,config:J(a)})}if(n==="mp_open_settings"){let o=await this.ensureDashboard();if(!o)return T({ok:!1,error:"Could not start local Settings Dashboard."},!0);let i=e.open_browser!==!1&&process.env.CMP_NO_BROWSER!=="1"?Qe(o.authenticatedUrl):!1;return T({ok:!0,dashboardUrl:o.authenticatedUrl,browserOpened:i,note:"Open dashboardUrl in your local browser to manage LLM Providers and the Model Catalog."})}if(n==="mp_gateway_status"){let o=this.getGatewayStatus();e.ensure_running!==!1&&!o?.running&&(o=await this.ensureGateway());let r=null;if(e.sync_cli_settings===!0){let i=M(this.configPath);r=ie(i,this.settingsPath)}return T({ok:!0,gatewayRunning:!!o?.running,gatewayUrl:o?.url||"",cliSync:r})}return T({ok:!1,error:`Unknown tool: ${n}`},!0)}catch(o){return T({ok:!1,error:o.message||String(o)},!0)}}async handleMessage(n){if(!n||typeof n!="object")return{jsonrpc:"2.0",id:null,error:{code:-32600,message:"Invalid JSON-RPC request"}};let{id:e,method:o,params:r}=n;if(e===void 0)return null;if(o==="initialize"){let i=String(r?.protocolVersion||"2024-11-05"),d=["2024-11-05","2025-03-26"].includes(i)?i:"2024-11-05";return{jsonrpc:"2.0",id:e,result:{protocolVersion:d,capabilities:{tools:{listChanged:!1},resources:{listChanged:!1},prompts:{listChanged:!1}},serverInfo:kt}}}if(o==="ping")return{jsonrpc:"2.0",id:e,result:{}};if(o==="tools/list")return{jsonrpc:"2.0",id:e,result:{tools:Ye}};if(o==="resources/list")return{jsonrpc:"2.0",id:e,result:{resources:[]}};if(o==="prompts/list")return{jsonrpc:"2.0",id:e,result:{prompts:[]}};if(o==="tools/call"){let i=String(r?.name||""),s=r?.arguments&&typeof r.arguments=="object"?r.arguments:{};if(!Ye.some(a=>a.name===i))return{jsonrpc:"2.0",id:e,error:{code:-32602,message:`Unknown tool: ${i}`}};let d=await this.callTool(i,s);return{jsonrpc:"2.0",id:e,result:d}}return{jsonrpc:"2.0",id:e,error:{code:-32601,message:`Method not found: ${o}`}}}};var Z=null,R=null,ce=null;async function St(){if(Z)return Z;let t=M(),n=Number(t.dashboardPort)||18320,e=o=>Xe({host:"127.0.0.1",port:o,mcpDispatcher:ce,getGatewayInfo:()=>({running:!!R,url:R?R.url:""})});try{Z=await e(n)}catch(o){if(o&&o.code==="EADDRINUSE")Z=await e(0);else throw o}return Z}async function Ct(){if(R)return R;let t=M(),n=Number(t.gatewayPort)||18329;try{R=await qe({host:"127.0.0.1",port:n})}catch(e){if(e&&e.code==="EADDRINUSE")return{running:!0,url:`http://127.0.0.1:${n}`,shared:!0};throw e}return{running:!0,url:R.url}}ce=new le({ensureDashboard:St,ensureGateway:Ct,getGatewayStatus:()=>({running:!!R,url:R?R.url:""})});var A=Buffer.alloc(0),tt=!1;function Se(t){if(!t)return;let n=JSON.stringify(t);if(tt){let e=Buffer.byteLength(n,"utf8");process.stdout.write(`Content-Length: ${e}\r
\r
${n}`)}else process.stdout.write(`${n}
`)}async function Ze(t){let n=t.trim();if(!n)return;let e;try{e=JSON.parse(n)}catch{Se({jsonrpc:"2.0",id:null,error:{code:-32700,message:"Parse error"}});return}if(Array.isArray(e)){let o=[];for(let r of e){let i=await ce.handleMessage(r);i!==null&&o.push(i)}o.length>0&&Se(o)}else{let o=await ce.handleMessage(e);o!==null&&Se(o)}}async function _t(){for(;A.length>0;){let t=A.subarray(0,Math.min(A.length,64)).toString("utf8");if(/^Content-Length:/i.test(t)){tt=!0;let n=A.indexOf(`\r
\r
`),e=n<0?A.indexOf(`

`):-1,o=n>=0?n:e,r=n>=0?4:2;if(o<0)return;let s=A.subarray(0,o).toString("utf8").match(/Content-Length:\s*(\d+)/i);if(!s){A=A.subarray(o+r);continue}let d=Number(s[1]),a=o+r+d;if(A.length<a)return;let c=A.subarray(o+r,a).toString("utf8");A=A.subarray(a),await Ze(c)}else{let n=A.indexOf(10);if(n<0)return;let e=A.subarray(0,n).toString("utf8");A=A.subarray(n+1),await Ze(e)}}}var et=Promise.resolve();process.stdin.on("data",t=>{A=Buffer.concat([A,t]),et=et.then(()=>_t()).catch(()=>{})});process.stdin.on("end",()=>{process.exit(0)});
