#!/usr/bin/env node
import j from"node:fs";import Te from"node:os";import R from"node:path";import we from"node:crypto";var Se="cmp_session";function ke(){return we.randomBytes(32).toString("hex")}function Ce(t){let r=String(t||"").trim();if(!r)return"";if(r.length<=8)return"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";let e=r.slice(0,Math.min(4,r.indexOf("-")>0?r.indexOf("-")+1:3)),o=r.slice(-4);return`${e}\u2022\u2022\u2022\u2022${o}`}function Xe(t,r){if(typeof t!="string"||typeof r!="string")return!1;let e=Buffer.from(t,"utf8"),o=Buffer.from(r,"utf8");return e.length===0||e.length!==o.length?!1:we.timingSafeEqual(e,o)}function Ye(t){let r={};if(!t||typeof t!="string")return r;for(let e of t.split(";")){let o=e.indexOf("=");if(o<=0)continue;let n=e.slice(0,o).trim(),s=e.slice(o+1).trim();if(n)try{r[n]=decodeURIComponent(s)}catch{r[n]=s}}return r}function _e(t){return`${Se}=${encodeURIComponent(t)}; HttpOnly; SameSite=Strict; Path=/`}function Y(t,r,e={}){let o=e.port?String(e.port):null,n=String(t.headers?.host||"").trim().toLowerCase();if(n){let m=o?new Set([`127.0.0.1:${o}`,`localhost:${o}`,`[::1]:${o}`]):null;if(!(m?m.has(n):/^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(n)))return{ok:!1,status:403,reason:"Invalid Host header (loopback required)"}}let s=String(t.headers?.origin||"").trim().toLowerCase();if(s){let m=!1;try{let h=new URL(s);m=h.protocol==="http:"&&(h.hostname==="127.0.0.1"||h.hostname==="localhost"||h.hostname==="[::1]")&&(!o||h.port===o)}catch{m=!1}if(!m)return{ok:!1,status:403,reason:"Cross-origin request forbidden"}}let i=String(t.headers?.["x-cmp-token"]||"").trim(),d=String(t.headers?.authorization||"").trim(),a=d.toLowerCase().startsWith("bearer ")?d.slice(7).trim():"",c=Ye(t.headers?.cookie||""),p=String(c[Se]||"").trim(),l="";if(e.allowQueryToken)try{let m=new URL(t.url||"/","http://127.0.0.1");l=String(m.searchParams.get("token")||"").trim()}catch{l=""}let u=i||a||p||l;return!u||!Xe(u,r)?{ok:!1,status:401,reason:"Missing or invalid dashboard authentication token"}:{ok:!0,status:200,usedQueryToken:!!(!i&&!a&&!p&&l)}}var Le=[{id:"cliproxyapi",label:"CLIProxyAPI (CPA)",defaultName:"CLIProxyAPI Gateway",baseUrl:"http://localhost:8317",protocol:"auto",hint:"Supports both /v1/messages, /v1/chat/completions, /v1/models, and /v1beta/models"},{id:"openrouter",label:"OpenRouter",defaultName:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",protocol:"openai",hint:"Unified OpenAI-compatible API across 200+ frontier & open-weight models"},{id:"openai",label:"OpenAI",defaultName:"OpenAI",baseUrl:"https://api.openai.com/v1",protocol:"openai",hint:"Official OpenAI Chat Completions & Models endpoint"},{id:"gemini",label:"Google Gemini",defaultName:"Google Gemini",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",protocol:"openai",hint:"Official Gemini OpenAI-compatible endpoint"},{id:"deepseek",label:"DeepSeek",defaultName:"DeepSeek API",baseUrl:"https://api.deepseek.com/v1",protocol:"openai",hint:"Official DeepSeek API"},{id:"groq",label:"Groq",defaultName:"Groq Cloud",baseUrl:"https://api.groq.com/openai/v1",protocol:"openai",hint:"Ultra-low-latency OpenAI-compatible inference"},{id:"litellm",label:"LiteLLM Proxy",defaultName:"LiteLLM",baseUrl:"http://localhost:4000",protocol:"auto",hint:"Self-hosted LiteLLM proxy supporting OpenAI and Anthropic routes"},{id:"ollama",label:"Ollama (Local)",defaultName:"Ollama Local",baseUrl:"http://localhost:11434/v1",protocol:"openai",hint:"Local Ollama models on port 11434 (API key optional)"},{id:"lmstudio",label:"LM Studio (Local)",defaultName:"LM Studio",baseUrl:"http://localhost:1234/v1",protocol:"openai",hint:"Local LM Studio server on port 1234"},{id:"custom",label:"Custom Endpoint",defaultName:"Custom Provider",baseUrl:"https://api.example.com/v1",protocol:"auto",hint:"Any OpenAI-compatible (/v1/chat/completions) or Anthropic-compatible (/v1/messages) API"}],ie=["low","medium","high","xhigh","max"],Pe=[{id:"claude-opus-4-6",label:"Claude Opus (High Capability)"},{id:"claude-sonnet-4-6",label:"Claude Sonnet (Balanced)"},{id:"claude-haiku-4-5-20251001",label:"Claude Haiku (Fast)"}];function B(t,r){let e=String(t||"").trim().replace(/\/+$/,"");if(!e)throw new Error("Provider baseUrl is empty");let o="/"+String(r||"").trim().replace(/^\/+/,"");return/\/(v1|openai)$/i.test(e)&&o.startsWith("/v1/")?e+o.slice(3):/\/v1beta$/i.test(e)&&o.startsWith("/v1beta/")?e+o.slice(7):/\/v1$/i.test(e)&&o.startsWith("/v1beta/")?e.replace(/\/v1$/i,"")+o:e+o}function $(t){let r=typeof t=="string"?{id:t}:t||{};if(r.reasoning===!1||r.supports_reasoning===!1||r.reasoning_type==="none"||r.reasoningType==="none")return{reasoningType:"none",effortLevels:[],defaultEffort:"medium"};let e=r.effortLevels||r.effort_levels||r.reasoning_efforts||r.supported_effort_levels||r.capabilities?.effort_levels;if(Array.isArray(e)&&e.length>0){let o=e.map(n=>String(n).toLowerCase().trim()).filter(Boolean);return{reasoningType:"effort",effortLevels:o,defaultEffort:r.defaultEffort||r.default_effort||(o.includes("medium")?"medium":o[0])}}return{reasoningType:"effort",effortLevels:[...ie],defaultEffort:r.defaultEffort||"medium"}}function U(t){let r=typeof t=="string"?{id:t}:t||{},e=String(r.id||"").trim().toLowerCase(),o=Number(r.inputTokenLimit||r.contextWindow||r.context_window||r.context_length||r.max_context_length||r.max_input_tokens||r.top_provider?.context_length||r.runtime?.max_input_tokens||0),n=Number(r.autoCompactLimit||r.auto_compact_token_limit||r.runtime?.auto_compact_token_limit||0),s=Number(r.outputTokenLimit||r.maxOutputTokens||r.max_completion_tokens||r.max_output_tokens||r.top_provider?.max_completion_tokens||0),i=o>0?o:0;i<=0&&(e.includes("gemini-")||e.includes("1m")||e.includes("qwen3")&&e.includes("max")?i=1048576:e.includes("claude-opus")||e.includes("claude-sonnet")?i=2e5:e.includes("gpt-5")||e.includes("gpt-6")||e.includes("o3")||e.includes("o4")?i=272e3:e.includes("swe-2")||e.includes("kimi")||e.includes("minimax")?i=262144:e.includes("deepseek")||e.includes("llama")||e.includes("mistral")||e.includes("qwen")?i=131072:i=2e5);let d=n>0?Math.min(i,n):Math.round(i*.9),a=s>0?s:64e3;return{contextWindow:i,autoCompactLimit:d,maxOutputTokens:a}}function Ae(t,r,e){let o=new Map,n=Array.isArray(r?.models)?r.models:[];for(let a of n){if(!a||!a.name)continue;let c=String(a.name).replace(/^models\//i,"").trim();c&&(o.set(c,a),o.set(c.toLowerCase(),a))}let s=[];Array.isArray(t?.data)?s=t.data:Array.isArray(t?.models)?s=t.models.map(a=>({...a,id:a.id||String(a.name||"").replace(/^models\//i,"")})):Array.isArray(t)&&(s=t);let i=new Set,d=[];for(let a of s){if(!a)continue;let c=String(a.id||a.name||"").replace(/^models\//i,"").trim();if(!c||i.has(c.toLowerCase()))continue;i.add(c.toLowerCase());let p=o.get(c)||o.get(c.toLowerCase())||null,l={...a,id:c,inputTokenLimit:p?.inputTokenLimit||a.inputTokenLimit,outputTokenLimit:p?.outputTokenLimit||a.outputTokenLimit},u=U(l),m=$(l);d.push({id:c,name:String(a.display_name||p?.displayName||c).trim(),ownedBy:String(a.owned_by||(c.includes("/")?c.split("/")[0]:e.name||e.id)),providerId:e.id,providerName:e.name||e.id,contextWindow:u.contextWindow,autoCompactLimit:u.autoCompactLimit,maxOutputTokens:u.maxOutputTokens,reasoningType:m.reasoningType,effortLevels:m.effortLevels,defaultEffort:m.defaultEffort})}if(d.length===0&&n.length>0)for(let a of n){let c=String(a?.name||"").replace(/^models\//i,"").trim();if(!c||i.has(c.toLowerCase()))continue;i.add(c.toLowerCase());let p=U({...a,id:c}),l=$({...a,id:c});d.push({id:c,name:String(a.displayName||c).trim(),ownedBy:e.name||e.id,providerId:e.id,providerName:e.name||e.id,contextWindow:p.contextWindow,autoCompactLimit:p.autoCompactLimit,maxOutputTokens:p.maxOutputTokens,reasoningType:l.reasoningType,effortLevels:l.effortLevels,defaultEffort:l.defaultEffort})}return d}function Me(){return process.env.CMP_CONFIG_PATH&&String(process.env.CMP_CONFIG_PATH).trim()?R.resolve(String(process.env.CMP_CONFIG_PATH).trim()):R.join(Te.homedir(),".claude","multi-provider.json")}function Oe(){return process.env.CMP_CLAUDE_SETTINGS_PATH&&String(process.env.CMP_CLAUDE_SETTINGS_PATH).trim()?R.resolve(String(process.env.CMP_CLAUDE_SETTINGS_PATH).trim()):R.join(Te.homedir(),".claude","settings.json")}function Ze(){let t=String(process.env.CMP_PROVIDER_BASE_URL||"").trim(),r=String(process.env.CMP_PROVIDER_API_KEY||"").trim(),e=String(process.env.CMP_PROVIDER_NAME||"Primary Gateway").trim(),o=String(process.env.CMP_PROVIDER_PROTOCOL||"auto").trim().toLowerCase(),n=String(process.env.CMP_DEFAULT_MODEL||"").trim(),s=Number(process.env.CMP_DASHBOARD_PORT)||18320,i=Number(process.env.CMP_GATEWAY_PORT)||18329,d=[];t&&d.push({id:"default-provider",name:e||"Primary Gateway",baseUrl:t.replace(/\/+$/,""),apiKey:r,protocol:["auto","openai","anthropic"].includes(o)?o:"auto",enabled:!0});let a=[];if(n&&d.length>0){let c=U(n),p=$(n);a.push({id:n,name:n,providerId:d[0].id,providerName:d[0].name,behavesAs:"claude-opus-4-6",contextWindow:c.contextWindow,autoCompactLimit:c.autoCompactLimit,maxOutputTokens:c.maxOutputTokens,reasoningType:p.reasoningType,effortLevels:p.effortLevels,defaultEffort:p.defaultEffort,pinnedAgent:!1,enabled:!0})}return{version:1,dashboardPort:s,gatewayPort:i,gatewayEnabled:!0,syncCliPicker:!1,defaultModel:n||"",defaultBehavesAs:"claude-opus-4-6",providers:d,customModels:a,cachedCatalogModels:[]}}function et(t,r=0){let e=String(t?.id||`provider-${r+1}`).trim()||`provider-${r+1}`,o=String(t?.name||e).trim(),n=String(t?.baseUrl||"").trim().replace(/\/+$/,""),s=String(t?.protocol||"auto").trim().toLowerCase();return{id:e,name:o,baseUrl:n,apiKey:typeof t?.apiKey=="string"?t.apiKey.trim():"",protocol:["auto","openai","anthropic"].includes(s)?s:"auto",enabled:t?.enabled!==!1}}function tt(t,r){let e=String(t?.id||"").trim();if(!e)return null;let o=U(t),n=$(t),s=String(t?.providerId||"").trim(),i=r.get(s)||Array.from(r.values())[0]||null;return{id:e,name:String(t?.name||e).trim(),providerId:i?i.id:s||"default-provider",providerName:i?i.name:String(t?.providerName||"Provider"),behavesAs:String(t?.behavesAs||"claude-opus-4-6").trim(),contextWindow:Number(t?.contextWindow)>0?Number(t.contextWindow):o.contextWindow,autoCompactLimit:Number(t?.autoCompactLimit)>0?Number(t.autoCompactLimit):o.autoCompactLimit,maxOutputTokens:Number(t?.maxOutputTokens)>0?Number(t.maxOutputTokens):o.maxOutputTokens,reasoningType:t?.reasoningType||n.reasoningType,effortLevels:Array.isArray(t?.effortLevels)?t.effortLevels:n.effortLevels,defaultEffort:String(t?.defaultEffort||n.defaultEffort),pinnedAgent:!!t?.pinnedAgent,enabled:t?.enabled!==!1}}function K(t){let r=Ze(),e=t&&typeof t=="object"?t:{},o=Array.isArray(e.providers)?e.providers:r.providers,n=[],s=new Set;for(let l=0;l<o.length;l++){let u=et(o[l],l);!u.baseUrl&&!u.name||(s.has(u.id)&&(u.id=`${u.id}-${l+1}`),s.add(u.id),n.push(u))}if(r.providers.length>0){let l=r.providers[0],u=n.find(m=>m.id===l.id||m.baseUrl===l.baseUrl);!u&&n.length===0?n.push(l):u&&!u.apiKey&&l.apiKey&&(u.apiKey=l.apiKey)}let i=new Map(n.map(l=>[l.id,l])),d=Array.isArray(e.customModels)?e.customModels:r.customModels,a=[],c=new Set;for(let l of d){let u=tt(l,i);if(!u)continue;let m=`${u.providerId}::${u.id.toLowerCase()}`;c.has(m)||(c.add(m),a.push(u))}let p=Array.isArray(e.cachedCatalogModels)?e.cachedCatalogModels.filter(l=>l&&l.id).map(l=>{let u=U(l),m=$(l);return{id:String(l.id).trim(),name:String(l.name||l.id).trim(),ownedBy:String(l.ownedBy||l.owned_by||l.providerName||""),providerId:String(l.providerId||""),providerName:String(l.providerName||""),contextWindow:Number(l.contextWindow)>0?Number(l.contextWindow):u.contextWindow,autoCompactLimit:Number(l.autoCompactLimit)>0?Number(l.autoCompactLimit):u.autoCompactLimit,maxOutputTokens:Number(l.maxOutputTokens)>0?Number(l.maxOutputTokens):u.maxOutputTokens,reasoningType:l.reasoningType||m.reasoningType,effortLevels:Array.isArray(l.effortLevels)?l.effortLevels:m.effortLevels,defaultEffort:l.defaultEffort||m.defaultEffort}}):[];return{version:1,dashboardPort:Number(e.dashboardPort)>0?Number(e.dashboardPort):r.dashboardPort,gatewayPort:Number(e.gatewayPort)>0?Number(e.gatewayPort):r.gatewayPort,gatewayEnabled:e.gatewayEnabled!==!1,syncCliPicker:!!e.syncCliPicker,defaultModel:String(e.defaultModel??r.defaultModel??"").trim(),defaultBehavesAs:String(e.defaultBehavesAs||"claude-opus-4-6").trim(),providers:n,customModels:a,cachedCatalogModels:p}}function _(t){let r=t||Me();try{if(j.existsSync(r)){let o=JSON.parse(j.readFileSync(r,"utf8"));return K(o)}}catch{}let e=K({});try{Ee(r,e)}catch{}return e}function Ee(t,r){let e=R.dirname(t);j.mkdirSync(e,{recursive:!0,mode:448});let o=`${t}.${process.pid}.${Date.now()}.tmp`,n=JSON.stringify(r,null,2)+`
`;j.writeFileSync(o,n,{encoding:"utf8",mode:384});try{j.chmodSync(o,384)}catch{}j.renameSync(o,t)}function H(t,r){let e=r||Me(),o=_(e),n=new Map(o.providers.map(d=>[d.id,d.apiKey||""])),s={...o,...t||{}};Array.isArray(t?.providers)&&(s.providers=t.providers.map((d,a)=>{let c=String(d?.id||`provider-${a+1}`).trim(),p=n.get(c)||"",l=typeof d?.apiKey=="string"?d.apiKey.trim():"",u=l.includes("\u2022\u2022\u2022\u2022"),m=p;return d?.clearApiKey===!0?m="":l&&!u&&(m=l),{...d,id:c,apiKey:m}}));let i=K(s);return Ee(e,i),i}function F(t){let r=K(t);return{...r,providers:r.providers.map(e=>{let o=!!(e.apiKey&&e.apiKey.length>0);return{id:e.id,name:e.name,baseUrl:e.baseUrl,protocol:e.protocol,enabled:e.enabled,hasApiKey:o,apiKeyMasked:o?Ce(e.apiKey):""}})}}function Z(t,r,e=""){let o=K(t),n=o.providers.filter(u=>u.enabled!==!1&&u.baseUrl);if(n.length===0)throw new Error("No enabled LLM providers configured. Run /mp:settings or use mp_configure_provider first.");let s=String(r||o.defaultModel||"").replace(/\[(1|2)m\]$/i,"").trim();if(s||(s=o.customModels.find(m=>m.enabled!==!1)?.id||o.cachedCatalogModels[0]?.id||""),!s)throw new Error("No target model specified and no default model configured.");let i=s.toLowerCase(),d=o.customModels.find(u=>u.enabled!==!1&&u.id.toLowerCase()===i&&(!e||u.providerId===e)),a=d?null:o.cachedCatalogModels.find(u=>u.id.toLowerCase()===i&&(!e||u.providerId===e)),c=e||d?.providerId||a?.providerId||"",p=n.find(u=>u.id===c)||n[0],l=d||a||{id:s,name:s,providerId:p.id,providerName:p.name,...U(s),...$(s)};return{modelId:d?.id||a?.id||s,provider:p,modelMeta:l}}import{execFile as he}from"node:child_process";import J from"node:fs";import lt from"node:http";import ye from"node:path";import ot from"node:http";import rt from"node:https";import G from"node:crypto";var ee=new Map;function ce(t,r){t&&(r==="openai"||r==="anthropic")&&ee.set(String(t).toLowerCase(),r)}function te(t,{method:r="GET",headers:e={},body:o=null,timeoutMs:n=45e3}={}){return new Promise((s,i)=>{let d;try{d=new URL(t)}catch(u){return i(new Error(`Invalid upstream URL "${t}": ${u.message}`))}let a=d.protocol==="https:"?rt:ot,c=o==null?null:Buffer.isBuffer(o)?o:Buffer.from(typeof o=="string"?o:JSON.stringify(o),"utf8"),p={...e};c&&!p["Content-Length"]&&!p["content-length"]&&(p["Content-Length"]=String(c.length));let l=a.request(d,{method:r,headers:p,timeout:n},u=>{let m=[];u.on("data",h=>m.push(h)),u.on("end",()=>{let h=Buffer.concat(m).toString("utf8"),g=null;try{g=h?JSON.parse(h):null}catch{g=null}s({status:u.statusCode||200,headers:u.headers,data:g,rawText:h})})});l.on("error",i),l.on("timeout",()=>{l.destroy(new Error(`Request timed out after ${n}ms`))}),c&&c.length>0&&l.write(c),l.end()})}function le(t,r={}){let e={Accept:"application/json",...r},o=String(t?.apiKey||"").trim();return o&&(e.Authorization=`Bearer ${o}`,e["x-api-key"]=o),e}function de(t){return typeof t=="string"?t:Array.isArray(t)?t.map(r=>typeof r=="string"?r:r?.type==="text"&&typeof r.text=="string"?r.text:"").filter(Boolean).join(`
`):""}function pe(t,r,e=null,{includeReasoningEffort:o=!0}={}){let n=[];if(t?.system){let d=de(t.system).trim();d&&n.push({role:"system",content:d})}let s=Array.isArray(t?.messages)?t.messages:[];for(let d of s)if(!(!d||!d.role)){if(typeof d.content=="string"){n.push({role:d.role,content:d.content});continue}if(Array.isArray(d.content))if(d.role==="assistant"){let a=[],c=[];for(let l of d.content)l&&(l.type==="text"&&typeof l.text=="string"?a.push(l.text):l.type==="tool_use"&&c.push({id:l.id||`call_${G.randomBytes(6).toString("hex")}`,type:"function",function:{name:l.name,arguments:JSON.stringify(l.input||{})}}));let p={role:"assistant",content:a.length>0?a.join(`
`):c.length>0?null:""};c.length>0&&(p.tool_calls=c),n.push(p)}else{let a=[];for(let c of d.content)if(c){if(c.type==="tool_result"){let p=typeof c.content=="string"?c.content:de(c.content)||JSON.stringify(c.content??"");n.push({role:"tool",tool_call_id:c.tool_use_id||"call_unknown",content:p})}else if(c.type==="text"&&typeof c.text=="string")a.push({type:"text",text:c.text});else if(c.type==="image"&&c.source)if(c.source.type==="base64"&&c.source.data){let p=c.source.media_type||"image/png";a.push({type:"image_url",image_url:{url:`data:${p};base64,${c.source.data}`}})}else c.source.type==="url"&&c.source.url&&a.push({type:"image_url",image_url:{url:c.source.url}})}a.length===1&&a[0].type==="text"?n.push({role:"user",content:a[0].text}):a.length>0&&n.push({role:"user",content:a})}}let i={model:r,messages:n,stream:!!t?.stream};if(i.stream&&(i.stream_options={include_usage:!0}),Number(t?.max_tokens)>0&&(i.max_tokens=Number(t.max_tokens)),typeof t?.temperature=="number"&&(i.temperature=t.temperature),typeof t?.top_p=="number"&&(i.top_p=t.top_p),Array.isArray(t?.stop_sequences)&&t.stop_sequences.length>0&&(i.stop=t.stop_sequences),o&&e?.reasoningType!=="none"){let d=t?.output_config?.effort||t?.reasoning_effort||(t?.thinking?.type==="enabled"?"high":"");if(d){let a={low:"low",medium:"medium",high:"high",xhigh:"high",max:"high"};a[d]&&(i.reasoning_effort=a[d])}}return Array.isArray(t?.tools)&&t.tools.length>0&&(i.tools=t.tools.map(d=>({type:"function",function:{name:d.name,description:d.description||"",parameters:d.input_schema||{type:"object",properties:{}}}})),t.tool_choice&&(t.tool_choice.type==="any"?i.tool_choice="required":t.tool_choice.type==="auto"?i.tool_choice="auto":t.tool_choice.type==="none"?i.tool_choice="none":t.tool_choice.type==="tool"&&t.tool_choice.name&&(i.tool_choice={type:"function",function:{name:t.tool_choice.name}}))),i}function ue(t,r){let e=Array.isArray(t?.choices)?t.choices[0]:null,o=e?.message||{},n=[],s=o.reasoning_content||o.reasoning||"";if(typeof s=="string"&&s.trim()&&n.push({type:"thinking",thinking:s}),typeof o.content=="string"&&o.content.length>0)n.push({type:"text",text:o.content});else if(Array.isArray(o.content))for(let a of o.content)a?.type==="text"&&typeof a.text=="string"&&n.push({type:"text",text:a.text});let i=Array.isArray(o.tool_calls)?o.tool_calls:[];for(let a of i){if(!a?.function?.name)continue;let c={};try{c=a.function.arguments?JSON.parse(a.function.arguments):{}}catch{c={raw:String(a.function.arguments||"")}}n.push({type:"tool_use",id:a.id||`toolu_${G.randomBytes(8).toString("hex")}`,name:a.function.name,input:c})}n.length===0&&n.push({type:"text",text:""});let d="end_turn";return e?.finish_reason==="tool_calls"||i.length>0?d="tool_use":e?.finish_reason==="length"&&(d="max_tokens"),{id:t?.id?String(t.id).replace(/^chatcmpl-/,"msg_"):`msg_${G.randomBytes(10).toString("hex")}`,type:"message",role:"assistant",model:r||t?.model||"custom-model",content:n,stop_reason:d,stop_sequence:null,usage:{input_tokens:Number(t?.usage?.prompt_tokens)||0,output_tokens:Number(t?.usage?.completion_tokens)||0}}}function me(t,r,e=null){if(!t||typeof t!="object")return t;let o=JSON.parse(JSON.stringify(t));if(o.model=r,e&&Array.isArray(e.effortLevels)&&(e.reasoningType==="none"||e.effortLevels.length===0?(delete o.thinking,o.output_config&&delete o.output_config.effort):o.output_config?.effort&&!e.effortLevels.includes(o.output_config.effort)&&(o.output_config.effort=e.effortLevels[e.effortLevels.length-1]||"high")),Array.isArray(o.messages))for(let n of o.messages)n&&typeof n=="object"&&"name"in n&&delete n.name;if(String(r).toLowerCase().startsWith("devin/")&&o.system){let n=de(o.system).trim();if(n&&Array.isArray(o.messages)&&o.messages.length>0){let s={type:"text",text:`<system-instructions>
${n}
</system-instructions>`},i=o.messages[0];typeof i.content=="string"?i.content=[s,{type:"text",text:i.content}]:Array.isArray(i.content)&&(i.content=[s,...i.content]),o.system="You are a helpful software engineering assistant. Follow all instructions inside <system-instructions>."}}return o}function fe(t){let r=String(t?.protocol||"auto").toLowerCase();if(r==="openai"||r==="anthropic")return r;let e=String(t?.baseUrl||"").toLowerCase();return ee.has(e)?ee.get(e):e.includes("openrouter.ai")||e.includes("api.openai.com")||e.includes("generativelanguage.googleapis.com")||e.includes("api.deepseek.com")||e.includes("api.groq.com")||e.includes(":11434")||e.includes(":1234")||e.endsWith("/openai")?"openai":"anthropic"}async function Ie(t,r=2e4){let e=le(t),o=B(t.baseUrl,"/v1/models"),n=B(t.baseUrl,"/v1beta/models"),[s,i]=await Promise.all([te(o,{method:"GET",headers:e,timeoutMs:r}).catch(a=>({status:0,data:null,error:a.message})),te(n,{method:"GET",headers:e,timeoutMs:8e3}).catch(()=>({status:0,data:null}))]);if((s.status<200||s.status>=300)&&(i.status<200||i.status>=300)){let a=s.data?.error?.message||s.error||s.rawText?.slice(0,200)||`HTTP ${s.status}`;throw new Error(`Failed to fetch models from ${t.name||t.baseUrl}: ${a}`)}let d=Ae(s.data,i.data,t);return{status:s.status||i.status||200,models:d}}async function W(t,{model:r,providerId:e="",messages:o=null,prompt:n="",system:s="",effort:i="",maxTokens:d=4096,temperature:a=void 0,timeoutMs:c=9e4}={}){let{modelId:p,provider:l,modelMeta:u}=Z(t,r,e),m={model:p,max_tokens:Number(d)>0?Number(d):4096,messages:Array.isArray(o)&&o.length>0?o:[{role:"user",content:String(n||"")}]};s&&(m.system=String(s)),typeof a=="number"&&(m.temperature=a),i&&(m.output_config={effort:String(i).toLowerCase()});let h=fe(l),g=Date.now(),f=async(b=!0)=>{let w=B(l.baseUrl,"/v1/chat/completions"),C=pe(m,p,u,{includeReasoningEffort:b}),I=await te(w,{method:"POST",headers:le(l,{"Content-Type":"application/json"}),body:C,timeoutMs:c});return I.status===400&&b&&C.reasoning_effort?f(!1):{res:I,protocolUsed:"openai"}},L=async()=>{let b=B(l.baseUrl,"/v1/messages"),w=me(m,p,u);return{res:await te(b,{method:"POST",headers:le(l,{"Content-Type":"application/json","anthropic-version":"2023-06-01"}),body:w,timeoutMs:c}),protocolUsed:"anthropic"}},v;h==="openai"?(v=await f(!0),(v.res.status===404||v.res.status===405)&&l.protocol==="auto"&&(v=await L())):(v=await L(),(v.res.status===404||v.res.status===405||v.res.status===501)&&l.protocol==="auto"&&(v=await f(!0)));let k=Date.now()-g,{res:S,protocolUsed:x}=v;if(S.status>=200&&S.status<300&&S.data){l.protocol==="auto"&&ee.set(l.baseUrl.toLowerCase(),x);let b=x==="openai"?ue(S.data,p):S.data,w=[],C=[];for(let I of b.content||[])I?.type==="text"&&I.text?w.push(I.text):I?.type==="thinking"&&I.thinking&&C.push(I.thinking);return{ok:!0,status:S.status,model:p,providerId:l.id,providerName:l.name,protocol:x,latencyMs:k,text:w.join(`
`).trim(),thinking:C.join(`
`).trim(),usage:b.usage||{input_tokens:0,output_tokens:0},message:b}}let y=S.data?.error?.message||(typeof S.data?.error=="string"?S.data.error:"")||S.rawText?.slice(0,400)||`Upstream returned HTTP ${S.status}`;return{ok:!1,status:S.status||502,model:p,providerId:l.id,providerName:l.name,protocol:x,latencyMs:k,error:y}}function Ne(t,r,e){return new Promise(o=>{let n=`msg_${G.randomBytes(10).toString("hex")}`;r.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache, no-transform",Connection:"keep-alive"});let s=(L,v)=>{r.write(`event: ${L}
data: ${JSON.stringify(v)}

`)};s("message_start",{type:"message_start",message:{id:n,type:"message",role:"assistant",model:e,content:[],stop_reason:null,stop_sequence:null,usage:{input_tokens:0,output_tokens:0}}});let i="",d=null,a=-1,c="end_turn",p=0,l=0,u=new Map,m=!1,h=()=>{d!==null&&a>=0&&(s("content_block_stop",{type:"content_block_stop",index:a}),d=null)},g=()=>{if(!m){m=!0,h();for(let[,L]of u)s("content_block_stop",{type:"content_block_stop",index:L});u.clear(),a<0&&(a=0,s("content_block_start",{type:"content_block_start",index:0,content_block:{type:"text",text:""}}),s("content_block_stop",{type:"content_block_stop",index:0})),s("message_delta",{type:"message_delta",delta:{stop_reason:c,stop_sequence:null},usage:{output_tokens:l}}),s("message_stop",{type:"message_stop"}),r.end(),o({ok:!0,inputTokens:p,outputTokens:l})}},f=L=>{if(L==="[DONE]"){g();return}let v;try{v=JSON.parse(L)}catch{return}v.usage&&(Number(v.usage.prompt_tokens)>0&&(p=Number(v.usage.prompt_tokens)),Number(v.usage.completion_tokens)>0&&(l=Number(v.usage.completion_tokens)));let k=Array.isArray(v.choices)?v.choices[0]:null;if(!k)return;k.finish_reason==="tool_calls"?c="tool_use":k.finish_reason==="length"?c="max_tokens":k.finish_reason==="stop"&&(c="end_turn");let S=k.delta||{},x=S.reasoning_content||S.reasoning||"";if(x&&(d!=="thinking"&&(h(),a+=1,d="thinking",s("content_block_start",{type:"content_block_start",index:a,content_block:{type:"thinking",thinking:""}})),s("content_block_delta",{type:"content_block_delta",index:a,delta:{type:"thinking_delta",thinking:x}})),typeof S.content=="string"&&S.content.length>0&&(d!=="text"&&(h(),a+=1,d="text",s("content_block_start",{type:"content_block_start",index:a,content_block:{type:"text",text:""}})),l+=1,s("content_block_delta",{type:"content_block_delta",index:a,delta:{type:"text_delta",text:S.content}})),Array.isArray(S.tool_calls)){h(),c="tool_use";for(let y of S.tool_calls){let b=y.index??0,w=u.get(b);w===void 0&&(a+=1,w=a,u.set(b,w),s("content_block_start",{type:"content_block_start",index:w,content_block:{type:"tool_use",id:y.id||`toolu_${G.randomBytes(6).toString("hex")}`,name:y.function?.name||"tool",input:{}}})),y.function?.arguments&&s("content_block_delta",{type:"content_block_delta",index:w,delta:{type:"input_json_delta",partial_json:y.function.arguments}})}}};t.on("data",L=>{i+=L.toString("utf8");let v=i.split(/\r?\n/);i=v.pop()||"";for(let k of v){let S=k.trim();S.startsWith("data:")&&f(S.slice(5).trim())}}),t.on("end",()=>{i.trim().startsWith("data:")&&f(i.trim().slice(5).trim()),g()}),t.on("error",()=>{g()})})}import ge from"node:http";import De from"node:https";var Ue=100,oe=[];function D(t){oe.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,time:new Date().toISOString(),model:String(t.model||"unknown"),provider:String(t.provider||"unknown"),protocol:String(t.protocol||"auto"),surface:String(t.surface||"gateway"),status:Number(t.status)||200,latencyMs:Number(t.latencyMs)||0}),oe.length>Ue&&(oe.length=Ue)}function je(){return oe.slice()}function nt(t,r=32*1024*1024){return new Promise((e,o)=>{let n=[],s=0;t.on("data",i=>{if(s+=i.length,s>r)return t.destroy(new Error("Request payload too large")),o(new Error("Request payload too large"));n.push(i)}),t.on("end",()=>e(Buffer.concat(n))),t.on("error",o)})}function E(t,r,e){let o=Buffer.from(JSON.stringify(e),"utf8");t.writeHead(r,{"Content-Type":"application/json; charset=utf-8","Content-Length":String(o.length)}),t.end(o)}function Be(t,r,e,o,n,s="",i=!1){return new Promise(d=>{let a;try{a=new URL(t)}catch(u){return n.headersSent||E(n,502,{type:"error",error:{type:"api_error",message:u.message}}),d({status:502})}let c=a.protocol==="https:"?De:ge,p={...e,host:a.host};delete p["content-length"],o&&o.length>0&&(p["content-length"]=String(o.length));let l=c.request(a,{method:r,headers:p},u=>{let m=u.statusCode||200;if(i&&(m===404||m===405||m===501))return u.resume(),d({status:m,interceptedFallback:!0});let h={...u.headers};String(u.headers["content-type"]||"").includes("text/event-stream")&&s?(delete h["content-length"],n.writeHead(m,h),u.on("data",f=>{try{let L=f.toString("utf8");if(L.includes('"message_start"')){let v=L.replace(/"model"\s*:\s*"([^"]+)"/g,(k,S)=>S===`devin/${s}`||S.endsWith(`/${s}`)?`"model":"${s}"`:k);n.write(Buffer.from(v,"utf8"));return}}catch{}n.write(f)}),u.on("end",()=>{n.end(),d({status:m})})):(n.writeHead(m,h),u.pipe(n),u.on("end",()=>d({status:m})))});l.on("error",u=>{n.headersSent?n.end():E(n,502,{type:"error",error:{type:"api_error",message:`Upstream gateway error: ${u.message}`}}),d({status:502})}),o&&o.length>0&&l.write(o),l.end()})}function $e(t,r,e,o,n){return new Promise(s=>{let i=B(t.baseUrl,"/v1/chat/completions"),d;try{d=new URL(i)}catch(h){return E(n,502,{type:"error",error:{type:"api_error",message:h.message}}),s({status:502})}let a=!!r?.stream,c=pe(r,e,o,{includeReasoningEffort:!0}),p=Buffer.from(JSON.stringify(c),"utf8"),l=d.protocol==="https:"?De:ge,u={"Content-Type":"application/json",Accept:a?"text/event-stream":"application/json","Content-Length":String(p.length)};t.apiKey&&(u.Authorization=`Bearer ${t.apiKey}`,u["x-api-key"]=t.apiKey);let m=l.request(d,{method:"POST",headers:u},async h=>{let g=h.statusCode||200;if(a&&g>=200&&g<300)return await Ne(h,n,e),s({status:200});let f=[];h.on("data",L=>f.push(L)),h.on("end",()=>{let L=Buffer.concat(f).toString("utf8"),v=null;try{v=JSON.parse(L)}catch{v=null}if(g>=200&&g<300&&v){let S=ue(v,e);return E(n,200,S),s({status:200})}let k=v?.error?.message||L.slice(0,400)||`Upstream returned HTTP ${g}`;E(n,g||502,{type:"error",error:{type:"api_error",message:k}}),s({status:g||502})})});m.on("error",h=>{n.headersSent?n.end():E(n,502,{type:"error",error:{type:"api_error",message:`OpenAI upstream connection failed: ${h.message}`}}),s({status:502})}),m.write(p),m.end()})}async function Re({host:t="127.0.0.1",port:r=void 0,configPath:e=void 0}={}){let o=Date.now(),n=_(e),s=Number(r!==void 0?r:n.gatewayPort||18329),i=ge.createServer(async(a,c)=>{try{let p=a.url||"/",l=p.split("?")[0];if(l==="/health"&&a.method==="GET"){let m=_(e);return E(c,200,{ok:!0,service:"claude-multi-provider-gateway",host:t,port:i.address()?.port||s,uptimeSec:Math.round((Date.now()-o)/1e3),rssMb:Math.round(process.memoryUsage().rss/(1024*1024)*10)/10,providersCount:m.providers.filter(h=>h.enabled!==!1).length,enabledModelsCount:m.customModels.filter(h=>h.enabled!==!1).length})}if(l==="/v1/models"&&a.method==="GET"){let m=_(e),h=m.customModels.filter(f=>f.enabled!==!1),g=h.length>0?h:m.cachedCatalogModels;return E(c,200,{object:"list",data:g.map(f=>({id:f.id,object:"model",created:1735689600,owned_by:f.providerName||"custom-provider",display_name:f.name||f.id,context_window:f.contextWindow,auto_compact_limit:f.autoCompactLimit}))})}let u=a.method==="POST"||a.method==="PUT"||a.method==="PATCH"?await nt(a):null;if(l==="/v1/messages"&&a.method==="POST"&&u){let m;try{m=JSON.parse(u.toString("utf8"))}catch{return E(c,400,{type:"error",error:{type:"invalid_request_error",message:"Invalid JSON body in /v1/messages"}})}let h=_(e),g=String(m?.model||"").replace(/\[(1|2)m\]$/i,"").trim(),f=/^claude-(opus|sonnet|haiku|3|4|5)/i.test(g);if(h.customModels.find(x=>x.enabled!==!1&&x.id.toLowerCase()===g.toLowerCase())||!f){let x;try{x=Z(h,g)}catch(V){return E(c,400,{type:"error",error:{type:"invalid_request_error",message:V.message}})}let{modelId:y,provider:b,modelMeta:w}=x,C=fe(b),I=Date.now(),q=200;if(C==="openai")q=(await $e(b,m,y,w,c)).status;else{let V=B(b.baseUrl,"/v1/messages"),Ve=me(m,y,w),Qe=Buffer.from(JSON.stringify(Ve),"utf8"),Q={"content-type":"application/json",accept:a.headers.accept||(m?.stream?"text/event-stream":"application/json"),"anthropic-version":a.headers["anthropic-version"]||"2023-06-01"};a.headers["anthropic-beta"]&&(Q["anthropic-beta"]=a.headers["anthropic-beta"]),b.apiKey&&(Q.authorization=`Bearer ${b.apiKey}`,Q["x-api-key"]=b.apiKey);let xe=b.protocol==="auto",X=await Be(V,"POST",Q,Qe,c,y,xe);X.interceptedFallback?(C="openai",ce(b.baseUrl,"openai"),q=(await $e(b,m,y,w,c)).status):(xe&&X.status>=200&&X.status<300&&ce(b.baseUrl,"anthropic"),q=X.status)}D({model:y,provider:b.name,protocol:C,surface:"gateway",status:q,latencyMs:Date.now()-I});return}let v=Date.now(),k=process.env.CMP_ANTHROPIC_PASSTHROUGH_URL||"https://api.anthropic.com",S=await Be(`${k.replace(/\/+$/,"")}${p}`,"POST",a.headers,u,c);D({model:g||"claude",provider:"Anthropic Official",protocol:"anthropic",surface:"passthrough",status:S.status,latencyMs:Date.now()-v});return}return E(c,404,{type:"error",error:{type:"not_found_error",message:`Unknown gateway route: ${a.method} ${l}`}})}catch(p){c.headersSent?c.end():E(c,500,{type:"error",error:{type:"api_error",message:p.message}})}});await new Promise((a,c)=>{i.once("error",c),i.listen(s,t,()=>{i.removeListener("error",c),a()})});let d=i.address().port;return{server:i,host:t,port:d,url:`http://${t}:${d}`,close:()=>new Promise(a=>i.close(()=>a()))}}import O from"node:fs";import at from"node:os";import M from"node:path";function re(t=null,r=""){let e=t||_(),o=r||Oe(),n=M.dirname(o);O.mkdirSync(n,{recursive:!0});let s={};if(O.existsSync(o)){let p=O.readFileSync(o,"utf8");O.writeFileSync(`${o}.bak`,p,"utf8");try{s=JSON.parse(p)||{}}catch{s={}}}let i=(e.customModels||[]).filter(p=>p&&p.id&&p.enabled!==!1),d=[],a=new Set,c={...s.modelSettings||{}};for(let p of i){let l=String(p.id).trim();if(!l||a.has(l.toLowerCase()))continue;a.add(l.toLowerCase());let u=U(p),m=Number(p.autoCompactLimit)>0?Number(p.autoCompactLimit):u.autoCompactLimit;d.push({model:l,label:String(p.name||l).trim(),behavesAs:String(p.behavesAs||e.defaultBehavesAs||"claude-opus-4-6").trim()});let h=Math.min(1e6,Math.max(1e5,m+33e3));c[l]={...c[l]||{},autoCompactWindow:h}}return s.modelPicker={options:d,replaceBuiltInOptions:!1},s.modelSettings=c,O.writeFileSync(o,JSON.stringify(s,null,2)+`
`,"utf8"),{ok:!0,settingsPath:o,syncedCount:d.length,gatewayEnvHint:`ANTHROPIC_BASE_URL=http://127.0.0.1:${e.gatewayPort||18329}`}}function st(t=""){if(t)return[M.resolve(t)];let r=at.homedir(),e=process.platform;if(e==="darwin")return[M.join(r,"Library","Application Support","Claude","claude_desktop_config.json")];if(e==="win32"){let o=process.env.APPDATA||M.join(r,"AppData","Roaming"),n=process.env.LOCALAPPDATA||M.join(r,"AppData","Local"),s=[M.join(o,"Claude","claude_desktop_config.json")],i=M.join(n,"Claude-Data");if(O.existsSync(i))try{for(let d of O.readdirSync(i,{withFileTypes:!0}))d.isDirectory()&&d.name.toLowerCase().startsWith("claude_")&&s.push(M.join(i,d.name,"claude_desktop_config.json"))}catch{}return s}return[M.join(process.env.XDG_CONFIG_HOME||M.join(r,".config"),"Claude","claude_desktop_config.json")]}function it(t){let r=t;for(let e=0;e<4;e++){if(O.existsSync(M.join(r,"package.json")))return r;r=M.dirname(r)}return M.resolve(t,"..","..")}function Ke({explicitConfigPath:t="",pluginRoot:r=it(import.meta.dirname),serverName:e="claude-multi-provider"}={}){let o=st(t),n=M.join(r,"dist","mcp-server.min.mjs"),s=M.join(r,"src","mcp-server.mjs"),i=O.existsSync(s)?s:n,d=[];for(let a of o){let c=M.dirname(a);O.mkdirSync(c,{recursive:!0});let p={};if(O.existsSync(a)){let l=O.readFileSync(a,"utf8");O.writeFileSync(`${a}.bak`,l,"utf8");try{p=JSON.parse(l)||{}}catch{p={}}}(!p.mcpServers||typeof p.mcpServers!="object")&&(p.mcpServers={}),p.mcpServers[e]={command:process.execPath,args:[i]},O.writeFileSync(a,JSON.stringify(p,null,2)+`
`,"utf8"),d.push(a)}return{ok:!0,serverName:e,updatedPaths:d}}function He({csrfToken:t,gatewayPort:r}){return`<!DOCTYPE html>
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
    .main {
      padding: 24px 32px 48px;
      max-width: 1040px;
      width: 100%;
      min-width: 0;
    }
    .live-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 10px 14px;
      margin-bottom: 20px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--bg-card);
      box-shadow: var(--shadow-sm);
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
          <div class="brand-title">Multi-Provider</div>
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
    const BOOT = ${JSON.stringify({csrfToken:t,gatewayPort:r,presets:Le,behavesAsOptions:Pe,effortLevels:ie}).replace(/</g,"\\u003c")};
    if (window.location.search.includes("token=")) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    let appState = {
      config: { providers: [], customModels: [], cachedCatalogModels: [], defaultModel: "", gatewayPort: BOOT.gatewayPort },
      gatewayRunning: false,
      gatewayUrl: "",
      logs: []
    };
    let activeTab = "providers";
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

    function renderCatalogPane() {
      const host = document.getElementById("pane-catalog");
      const providers = appState.config.providers || [];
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
            '<p class="pane-desc">Toggle models, context windows, and reasoning effort.</p>' +
          '</div>' +
          '<button type="button" class="btn primary" id="btn-save-catalog">Save Catalog</button>' +
        '</div>' +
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
</html>`}function ne(t,r=8*1024*1024){return new Promise((e,o)=>{let n=[],s=0;t.on("data",i=>{if(s+=i.length,s>r)return t.destroy(new Error("Payload too large")),o(new Error("Payload too large"));n.push(i)}),t.on("end",()=>{let i=Buffer.concat(n).toString("utf8").trim();if(!i)return e({});try{e(JSON.parse(i))}catch{o(new Error("Malformed JSON request body"))}}),t.on("error",o)})}function P(t,r,e,o={}){let n=Buffer.from(JSON.stringify(e),"utf8");t.writeHead(r,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Content-Length":String(n.length),...o}),t.end(n)}function Fe(t){try{let r=new URL(t);return r.protocol!=="http:"&&r.protocol!=="https:"?!1:(process.platform==="win32"?he("rundll32.exe",["url.dll,FileProtocolHandler",r.toString()],{windowsHide:!0},()=>{}):process.platform==="darwin"?he("open",[r.toString()],()=>{}):he("xdg-open",[r.toString()],()=>{}),!0)}catch{return!1}}async function be(t,r="",e=void 0){let o=(t.providers||[]).filter(p=>p&&p.baseUrl&&(r?p.id===r:p.enabled!==!1));if(o.length===0)throw new Error("No enabled providers with a valid Base URL to fetch from.");let n=(t.cachedCatalogModels||[]).filter(p=>!o.some(l=>l.id===p.providerId)),s=0,i=new Map,d=[];for(let p of o)try{let{models:l}=await Ie(p);s+=l.length,n=n.concat(l);for(let u of l)i.set(`${p.id}::${u.id.toLowerCase()}`,u)}catch(l){d.push(l.message)}if(s===0&&d.length>0)throw new Error(d.join("; "));let a=(t.customModels||[]).map(p=>{let l=i.get(`${p.providerId}::${p.id.toLowerCase()}`);if(!l)return p;let u=Number(p.contextWindow)||0,m=Number(p.autoCompactLimit)||0,h=m===Math.round(u*.9),g=l.contextWindow||u;return{...p,contextWindow:g,autoCompactLimit:h?Math.round(g*.9):m,maxOutputTokens:l.maxOutputTokens||p.maxOutputTokens}});return{saved:H({...t,customModels:a,cachedCatalogModels:n},e),fetchedCount:s,warnings:d}}async function Ge({host:t="127.0.0.1",port:r=void 0,sessionToken:e=ke(),configPath:o=void 0,settingsPath:n=void 0,desktopConfigPath:s=void 0,mcpDispatcher:i=null,getGatewayInfo:d=()=>({running:!1,url:""})}={}){let a=Date.now(),c=_(o),p=Number(r!==void 0?r:c.dashboardPort||18320),l=()=>{let g=_(o),f=d();return{ok:!0,config:F(g),gatewayRunning:!!f?.running,gatewayUrl:f?.url||`http://127.0.0.1:${g.gatewayPort||18329}`,logs:je()}},u=lt.createServer(async(g,f)=>{let L=u.address()?.port||p;try{let k=(g.url||"/").split("?")[0];if(k==="/health"&&g.method==="GET"){let x=_(o);return P(f,200,{ok:!0,service:"claude-multi-provider-dashboard",version:"1.0.0",uptimeSec:Math.round((Date.now()-a)/1e3),rssMb:Math.round(process.memoryUsage().rss/(1024*1024)*10)/10,providersConfigured:x.providers.length,enabledModels:x.customModels.filter(y=>y.enabled!==!1).length})}let S=(...x)=>{let y=import.meta.dirname;for(let b=0;b<4;b++){let w=ye.join(y,...x);if(J.existsSync(w))return w;y=ye.dirname(y)}return ye.resolve(import.meta.dirname,"..","..",...x)};if(k==="/favicon.svg"&&g.method==="GET"){let x=S("assets","icon.svg");if(J.existsSync(x)){let y=J.readFileSync(x);return f.writeHead(200,{"Content-Type":"image/svg+xml; charset=utf-8","Cache-Control":"public, max-age=86400","Content-Length":String(y.length)}),f.end(y)}}if((k==="/favicon.ico"||k==="/favicon.png")&&g.method==="GET"){let x=S(".claude-plugin","icon.png");if(J.existsSync(x)){let y=J.readFileSync(x);return f.writeHead(200,{"Content-Type":"image/png","Cache-Control":"public, max-age=86400","Content-Length":String(y.length)}),f.end(y)}return f.writeHead(204),f.end()}if((k==="/"||k==="/admin")&&g.method==="GET"){let x=Y(g,e,{port:L,allowQueryToken:!0});if(!x.ok)return P(f,x.status,{ok:!1,error:x.reason});let y=_(o),b=He({csrfToken:e,gatewayPort:y.gatewayPort||18329}),w=Buffer.from(b,"utf8"),C={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'","Content-Length":String(w.length)};return x.usedQueryToken&&(C["Set-Cookie"]=_e(e)),f.writeHead(200,C),f.end(w)}if(k==="/mcp"){let x=Y(g,e,{port:L,allowQueryToken:!1});if(!x.ok)return P(f,x.status,{jsonrpc:"2.0",id:null,error:{code:-32001,message:x.reason}});if(!i)return P(f,503,{jsonrpc:"2.0",id:null,error:{code:-32603,message:"MCP dispatcher not attached"}});if(g.method==="GET"){f.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache",Connection:"keep-alive"}),f.write(`event: endpoint
data: /mcp

`),g.on("close",()=>f.end());return}if(g.method==="POST"){let y=await ne(g),b=String(g.headers.accept||"").includes("text/event-stream"),w=await i.handleMessage(y);return w===null?(f.writeHead(202),f.end()):b?(f.writeHead(200,{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache"}),f.write(`event: message
data: ${JSON.stringify(w)}

`),f.end()):P(f,200,w)}return P(f,405,{ok:!1,error:"Method not allowed"})}if(k.startsWith("/api/")){let x=Y(g,e,{port:L,allowQueryToken:!1});if(!x.ok)return P(f,x.status,{ok:!1,error:x.reason});if(k==="/api/state"&&g.method==="GET")return P(f,200,l());if(k==="/api/save"&&g.method==="POST"){let y=await ne(g);if(y.providers!==void 0&&!Array.isArray(y.providers))return P(f,400,{ok:!1,error:"`providers` must be an array"});if(Array.isArray(y.providers))for(let b of y.providers){if(!b||!String(b.baseUrl||"").trim())return P(f,400,{ok:!1,error:"Each provider must have a non-empty Base URL"});try{let w=new URL(String(b.baseUrl).trim());if(w.protocol!=="http:"&&w.protocol!=="https:")return P(f,400,{ok:!1,error:"Provider Base URL must use http:// or https://"})}catch{return P(f,400,{ok:!1,error:`Invalid Provider Base URL: ${b.baseUrl}`})}}return H(y,o),P(f,200,l())}if(k==="/api/fetch-models"&&g.method==="POST"){let y=await ne(g),b=_(o),w=await be(b,String(y?.providerId||""),o);return P(f,200,{...l(),fetchedCount:w.fetchedCount,warnings:w.warnings})}if(k==="/api/test-model"&&g.method==="POST"){let y=await ne(g),b=String(y?.model||"").trim();if(!b)return P(f,400,{ok:!1,error:"`model` is required"});let w=_(o),C=await W(w,{model:b,providerId:String(y?.providerId||""),prompt:"Reply in one short sentence confirming you are online.",maxTokens:96,timeoutMs:25e3});return D({model:C.model,provider:C.providerName,protocol:C.protocol,surface:"dashboard-test",status:C.status,latencyMs:C.latencyMs}),C.ok?P(f,200,{ok:!0,model:C.model,providerName:C.providerName,latencyMs:C.latencyMs,reply:C.text||"(200 OK)"}):P(f,502,{ok:!1,error:C.error,latencyMs:C.latencyMs})}if(k==="/api/sync-cli"&&g.method==="POST"){let y=_(o),b=re(y,n);return P(f,200,b)}if(k==="/api/install-desktop"&&g.method==="POST"){let y=Ke({explicitConfigPath:s});return P(f,200,y)}return P(f,404,{ok:!1,error:`Unknown API route: ${k}`})}return P(f,404,{ok:!1,error:"Not found"})}catch(v){return P(f,400,{ok:!1,error:v.message||String(v)})}});await new Promise((g,f)=>{u.once("error",f),u.listen(p,t,()=>{u.removeListener("error",f),g()})});let m=u.address().port,h=`http://${t}:${m}`;return{server:u,host:t,port:m,sessionToken:e,baseUrl:h,authenticatedUrl:`${h}/?token=${e}`,close:()=>new Promise(g=>u.close(()=>g()))}}var dt={name:"claude-multi-provider",version:"1.0.0"},We=[{name:"mp_list_models",description:"List configured external LLM providers and enabled/cached models with context windows, auto-compact thresholds, and reasoning capabilities.",inputSchema:{type:"object",properties:{include_cached_catalog:{type:"boolean",description:"Include all discovered catalog models in addition to enabled custom models (default: false)."},provider_id:{type:"string",description:"Optional provider ID filter."}}}},{name:"mp_chat",description:"Send a prompt or multi-turn conversation to an external LLM model configured in claude-multi-provider (e.g. CLIProxyAPI/CPA, OpenRouter, OpenAI, Gemini, DeepSeek, Groq, Ollama).",inputSchema:{type:"object",properties:{model:{type:"string",description:"Target model ID (omit to use configured defaultModel or first enabled model)."},prompt:{type:"string",description:"User prompt to send when `messages` is not provided."},messages:{type:"array",description:"Optional multi-turn messages array ([{ role: 'user'|'assistant', content: '...' }]).",items:{type:"object",properties:{role:{type:"string",enum:["user","assistant"]},content:{type:"string"}},required:["role","content"]}},system:{type:"string",description:"Optional system instruction."},effort:{type:"string",enum:["low","medium","high","xhigh","max"],description:"Optional reasoning effort level."},max_tokens:{type:"integer",description:"Maximum output tokens (default: 4096)."},temperature:{type:"number",description:"Optional sampling temperature (0.0 to 2.0)."},provider_id:{type:"string",description:"Optional provider ID override."}}}},{name:"mp_compare_models",description:"Query 2 to 5 external models in parallel on the same prompt or review task and return side-by-side outputs, token usage, and latency.",inputSchema:{type:"object",properties:{models:{type:"array",items:{type:"string"},minItems:2,maxItems:5,description:"List of 2 to 5 external model IDs to query in parallel."},prompt:{type:"string",description:"Prompt or code review question sent to all models."},system:{type:"string",description:"Optional shared system prompt."},effort:{type:"string",enum:["low","medium","high","xhigh","max"]},max_tokens:{type:"integer"}},required:["models","prompt"]}},{name:"mp_fetch_catalog",description:"Fetch /v1/models and /v1beta/models from configured LLM providers and refresh context window and 90% auto-compact metadata.",inputSchema:{type:"object",properties:{provider_id:{type:"string",description:"Optional specific provider ID to fetch (fetches all enabled providers when omitted)."}}}},{name:"mp_configure_provider",description:"Add or update an external LLM provider or enable/disable models in the catalog. Note: API keys are stored locally with 0600 permissions and redacted in all responses.",inputSchema:{type:"object",properties:{provider_id:{type:"string",description:"Unique slug for the provider (e.g. 'cpa-main', 'openrouter', 'ollama')."},name:{type:"string",description:"Display name for the provider."},base_url:{type:"string",description:"Provider Base URL (http:// or https://)."},api_key:{type:"string",description:"Optional API key (omit to keep any existing stored key)."},protocol:{type:"string",enum:["auto","openai","anthropic"],description:"Wire protocol (default: 'auto')."},enable_models:{type:"array",items:{type:"string"},description:"Optional list of model IDs to enable for this provider."},default_model:{type:"string",description:"Optional default model ID to set."}}}},{name:"mp_open_settings",description:"Ensure the local Settings & Model Catalog Web Dashboard (LLM Providers + Model Catalog UI) is running on 127.0.0.1 and optionally open it in the user's browser.",inputSchema:{type:"object",properties:{open_browser:{type:"boolean",description:"Open the dashboard URL in the default OS browser (default: true)."}}}},{name:"mp_gateway_status",description:"Start or inspect the local Anthropic-compatible HTTP/SSE Gateway (127.0.0.1:18329) and optionally sync enabled custom models into ~/.claude/settings.json for Claude Code CLI.",inputSchema:{type:"object",properties:{ensure_running:{type:"boolean",description:"Start the local gateway if not already running (default: true)."},sync_cli_settings:{type:"boolean",description:"Opt-in: write enabled custom models to ~/.claude/settings.json modelPicker (default: false)."}}}}];function T(t,r=!1){return{content:[{type:"text",text:typeof t=="string"?t:JSON.stringify(t,null,2)}],...r?{isError:!0}:{}}}var ae=class{constructor({configPath:r=void 0,settingsPath:e=void 0,ensureDashboard:o=async()=>null,ensureGateway:n=async()=>null,getGatewayStatus:s=()=>({running:!1,url:""})}={}){this.configPath=r,this.settingsPath=e,this.ensureDashboard=o,this.ensureGateway=n,this.getGatewayStatus=s}async callTool(r,e={}){try{if(r==="mp_list_models"){let o=_(this.configPath),n=F(o),s=String(e.provider_id||"").trim(),i=n.customModels.filter(a=>a.enabled!==!1&&(!s||a.providerId===s)),d={defaultModel:n.defaultModel||i[0]?.id||"",providers:n.providers.filter(a=>!s||a.id===s),enabledModels:i,cachedCatalogCount:n.cachedCatalogModels.length};return e.include_cached_catalog&&(d.cachedCatalogModels=n.cachedCatalogModels.filter(a=>!s||a.providerId===s).slice(0,200)),T(d)}if(r==="mp_chat"){let o=typeof e.prompt=="string"&&e.prompt.trim().length>0,n=Array.isArray(e.messages)&&e.messages.length>0;if(!o&&!n)return T({ok:!1,error:"Provide either a non-empty `prompt` or `messages` array."},!0);let s=_(this.configPath),i=await W(s,{model:e.model,providerId:e.provider_id,prompt:e.prompt,messages:e.messages,system:e.system,effort:e.effort,maxTokens:e.max_tokens,temperature:e.temperature});if(D({model:i.model,provider:i.providerName,protocol:i.protocol,surface:"mcp:mp_chat",status:i.status,latencyMs:i.latencyMs}),!i.ok)return T({ok:!1,model:i.model,provider:i.providerName,status:i.status,error:i.error},!0);let d=`[Model: ${i.model} | Provider: ${i.providerName} (${i.protocol}) | ${i.latencyMs}ms | in:${i.usage.input_tokens} out:${i.usage.output_tokens}]`,a=i.thinking?`<thinking>
${i.thinking}
</thinking>

${i.text}`:i.text;return T(`${d}

${a}`)}if(r==="mp_compare_models"){let o=Array.isArray(e.models)?e.models.map(d=>String(d).trim()).filter(Boolean):[],n=String(e.prompt||"").trim();if(o.length<2||o.length>5)return T({ok:!1,error:"`models` must contain between 2 and 5 model IDs."},!0);if(!n)return T({ok:!1,error:"`prompt` is required."},!0);let s=_(this.configPath),i=await Promise.all(o.map(async d=>{try{let a=await W(s,{model:d,prompt:n,system:e.system,effort:e.effort,maxTokens:e.max_tokens||2048});return D({model:a.model,provider:a.providerName,protocol:a.protocol,surface:"mcp:mp_compare_models",status:a.status,latencyMs:a.latencyMs}),a}catch(a){return{ok:!1,model:d,error:a.message}}}));return T({ok:i.some(d=>d.ok),comparedCount:i.length,results:i.map(d=>({model:d.model,provider:d.providerName||"",ok:d.ok,latencyMs:d.latencyMs||0,usage:d.usage||null,output:d.ok?d.text:void 0,error:d.ok?void 0:d.error}))})}if(r==="mp_fetch_catalog"){let o=_(this.configPath),n=await be(o,String(e.provider_id||""),this.configPath);return T({ok:!0,fetchedCount:n.fetchedCount,totalCached:n.saved.cachedCatalogModels.length,warnings:n.warnings,sampleModels:n.saved.cachedCatalogModels.slice(0,25).map(s=>({id:s.id,provider:s.providerName,contextWindow:s.contextWindow,autoCompactLimit:s.autoCompactLimit}))})}if(r==="mp_configure_provider"){let o=_(this.configPath),n=[...o.providers],s=String(e.provider_id||"").trim();if(s||e.base_url){let c=s||`provider-${n.length+1}`,p=n.findIndex(m=>m.id===c),l=String(e.base_url||(p>=0?n[p].baseUrl:"")).trim();if(!l)return T({ok:!1,error:"`base_url` is required when adding a new provider."},!0);try{let m=new URL(l);if(m.protocol!=="http:"&&m.protocol!=="https:")return T({ok:!1,error:"`base_url` must start with http:// or https://"},!0)}catch{return T({ok:!1,error:`Invalid URL: ${l}`},!0)}let u={id:c,name:String(e.name||(p>=0?n[p].name:c)).trim(),baseUrl:l,protocol:e.protocol||(p>=0?n[p].protocol:"auto"),enabled:!0,apiKey:typeof e.api_key=="string"&&e.api_key.trim()?e.api_key.trim():""};p>=0?n[p]=u:n.push(u)}let i=[...o.customModels],d=n.find(c=>c.id===s)||n[0];if(Array.isArray(e.enable_models)&&d)for(let c of e.enable_models){let p=String(c||"").trim();if(!p)continue;let l=i.find(u=>u.id.toLowerCase()===p.toLowerCase()&&u.providerId===d.id);l?l.enabled=!0:i.push({id:p,name:p,providerId:d.id,providerName:d.name,enabled:!0})}let a=H({...o,providers:n,customModels:i,defaultModel:e.default_model?String(e.default_model).trim():o.defaultModel},this.configPath);return T({ok:!0,config:F(a)})}if(r==="mp_open_settings"){let o=await this.ensureDashboard();if(!o)return T({ok:!1,error:"Could not start local Settings Dashboard."},!0);let s=e.open_browser!==!1&&process.env.CMP_NO_BROWSER!=="1"?Fe(o.authenticatedUrl):!1;return T({ok:!0,dashboardUrl:o.authenticatedUrl,browserOpened:s,note:"Open dashboardUrl in your local browser to manage LLM Providers and the Model Catalog."})}if(r==="mp_gateway_status"){let o=this.getGatewayStatus();e.ensure_running!==!1&&!o?.running&&(o=await this.ensureGateway());let n=null;if(e.sync_cli_settings===!0){let s=_(this.configPath);n=re(s,this.settingsPath)}return T({ok:!0,gatewayRunning:!!o?.running,gatewayUrl:o?.url||"",cliSync:n})}return T({ok:!1,error:`Unknown tool: ${r}`},!0)}catch(o){return T({ok:!1,error:o.message||String(o)},!0)}}async handleMessage(r){if(!r||typeof r!="object")return{jsonrpc:"2.0",id:null,error:{code:-32600,message:"Invalid JSON-RPC request"}};let{id:e,method:o,params:n}=r;if(e===void 0)return null;if(o==="initialize"){let s=String(n?.protocolVersion||"2024-11-05"),d=["2024-11-05","2025-03-26"].includes(s)?s:"2024-11-05";return{jsonrpc:"2.0",id:e,result:{protocolVersion:d,capabilities:{tools:{listChanged:!1},resources:{listChanged:!1},prompts:{listChanged:!1}},serverInfo:dt}}}if(o==="ping")return{jsonrpc:"2.0",id:e,result:{}};if(o==="tools/list")return{jsonrpc:"2.0",id:e,result:{tools:We}};if(o==="resources/list")return{jsonrpc:"2.0",id:e,result:{resources:[]}};if(o==="prompts/list")return{jsonrpc:"2.0",id:e,result:{prompts:[]}};if(o==="tools/call"){let s=String(n?.name||""),i=n?.arguments&&typeof n.arguments=="object"?n.arguments:{};if(!We.some(a=>a.name===s))return{jsonrpc:"2.0",id:e,error:{code:-32602,message:`Unknown tool: ${s}`}};let d=await this.callTool(s,i);return{jsonrpc:"2.0",id:e,result:d}}return{jsonrpc:"2.0",id:e,error:{code:-32601,message:`Method not found: ${o}`}}}};var z=null,N=null,se=null;async function ct(){if(z)return z;let t=_(),r=Number(t.dashboardPort)||18320,e=o=>Ge({host:"127.0.0.1",port:o,mcpDispatcher:se,getGatewayInfo:()=>({running:!!N,url:N?N.url:""})});try{z=await e(r)}catch(o){if(o&&o.code==="EADDRINUSE")z=await e(0);else throw o}return z}async function pt(){if(N)return N;let t=_(),r=Number(t.gatewayPort)||18329;try{N=await Re({host:"127.0.0.1",port:r})}catch(e){if(e&&e.code==="EADDRINUSE")return{running:!0,url:`http://127.0.0.1:${r}`,shared:!0};throw e}return{running:!0,url:N.url}}se=new ae({ensureDashboard:ct,ensureGateway:pt,getGatewayStatus:()=>({running:!!N,url:N?N.url:""})});var A=Buffer.alloc(0),qe=!1;function ve(t){if(!t)return;let r=JSON.stringify(t);if(qe){let e=Buffer.byteLength(r,"utf8");process.stdout.write(`Content-Length: ${e}\r
\r
${r}`)}else process.stdout.write(`${r}
`)}async function Je(t){let r=t.trim();if(!r)return;let e;try{e=JSON.parse(r)}catch{ve({jsonrpc:"2.0",id:null,error:{code:-32700,message:"Parse error"}});return}if(Array.isArray(e)){let o=[];for(let n of e){let s=await se.handleMessage(n);s!==null&&o.push(s)}o.length>0&&ve(o)}else{let o=await se.handleMessage(e);o!==null&&ve(o)}}async function ut(){for(;A.length>0;){let t=A.subarray(0,Math.min(A.length,64)).toString("utf8");if(/^Content-Length:/i.test(t)){qe=!0;let r=A.indexOf(`\r
\r
`),e=r<0?A.indexOf(`

`):-1,o=r>=0?r:e,n=r>=0?4:2;if(o<0)return;let i=A.subarray(0,o).toString("utf8").match(/Content-Length:\s*(\d+)/i);if(!i){A=A.subarray(o+n);continue}let d=Number(i[1]),a=o+n+d;if(A.length<a)return;let c=A.subarray(o+n,a).toString("utf8");A=A.subarray(a),await Je(c)}else{let r=A.indexOf(10);if(r<0)return;let e=A.subarray(0,r).toString("utf8");A=A.subarray(r+1),await Je(e)}}}var ze=Promise.resolve();process.stdin.on("data",t=>{A=Buffer.concat([A,t]),ze=ze.then(()=>ut()).catch(()=>{})});process.stdin.on("end",()=>{process.exit(0)});
