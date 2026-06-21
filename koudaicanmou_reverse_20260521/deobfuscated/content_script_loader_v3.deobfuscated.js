"use strict";
!function(){
function e(){
try{
return chrome.runtime&&chrome.runtime.id
}
catch(e){
return!1
}

}
e()?chrome.runtime.sendMessage({
cmd:"start", url:window.location.href, frameId:window.frameElement?1:0
}
).then(e=>{

}
).catch(e=>{
console.error("[Loader V3] ❌ 发送消息失败:", e)
}
):console.error("[Loader V3] ❌ 扩展上下文已失效"), chrome.runtime.onMessage.addListener((s, r, o)=>{
if(!e())return!1;
if("pdd_transform_request_body"===s.type){
const e="pdd_transform_"+Date.now()+"_"+Math.random();
let r=!1;
const t=s=>{
if(s.source===window&&s.data&&"pdd_transform_response"===s.data.type&&s.data.messageId===e){
if(window.removeEventListener("message", t), r)return;
r=!0, clearTimeout(n), s.data.error?o({
success:!1, error:s.data.error
}
):o({
success:!0, requestBody:s.data.requestBody
}
)
}

}
;
window.addEventListener("message", t);
const n=setTimeout(()=>{
window.removeEventListener("message", t), r||(r=!0, console.error("[Loader V3] ❌ 数据转换超时"), o({
success:!1, error:"数据转换超时"
}
))
}
, 1e4);
return window.postMessage({
type:"pdd_transform_request", messageId:e, requestBody:s.requestBody, goodsDetail:s.goodsDetail, source:"kdcm_extension_v3"
}
, "*"), !0
}
if("pdd_save_to_indexeddb"===s.type){
const e="pdd_save_indexeddb_"+Date.now()+"_"+Math.random();
let r=!1;
const t=s=>{
if(s.source===window&&s.data&&"pdd_save_indexeddb_response"===s.data.type&&s.data.messageId===e){
if(window.removeEventListener("message", t), r)return;
r=!0, clearTimeout(n), o({
success:s.data.success, error:s.data.error
}
)
}

}
;
window.addEventListener("message", t);
const n=setTimeout(()=>{
window.removeEventListener("message", t), r||(r=!0, console.error("[Loader V3] ❌ IndexedDB 保存超时"), o({
success:!1, error:"保存超时"
}
))
}
, 5e3);
return window.postMessage({
type:"pdd_save_to_indexeddb", messageId:e, data:s.data, source:"kdcm_extension_v3"
}
, "*"), !0
}
return window.postMessage({
...s, source:"kdcm_extension_v3"
}
, "*"), o({
success:!0
}
), !0
}
), window.addEventListener("message", s=>{
if(s.source!==window)return;
const r=s.data;
if("kdcm_extension_v3"!==r.source){
if("setCookies"===r.type&&"kdcm_page"===r.source)return e()?void chrome.runtime.sendMessage({
type:"setCookies", data:r.data
}
, e=>{
r.messageId&&window.postMessage({
type:"setCookies_response", messageId:r.messageId, response:e, source:"kdcm_extension_v3"
}
, "*")
}
):void(r.messageId&&window.postMessage({
type:"setCookies_response", messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*"));
if("chrome_runtime_sendMessage"===r.type)return e()?void chrome.runtime.sendMessage(r.message, e=>{
chrome.runtime.lastError?window.postMessage({
type:"chrome_runtime_response", messageId:r.messageId, error:chrome.runtime.lastError.message, source:"kdcm_extension_v3"
}
, "*"):window.postMessage({
type:"chrome_runtime_response", messageId:r.messageId, response:e, source:"kdcm_extension_v3"
}
, "*")
}
):void window.postMessage({
type:"chrome_runtime_response", messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
if("pdd_proxy_api_request"===r.type)return e()?void chrome.runtime.sendMessage({
type:"proxy_api_request", messageId:r.messageId, apiConfig:r.apiConfig
}
, e=>{
chrome.runtime.lastError?window.postMessage({
type:"pdd_proxy_api_response", originalMessageId:r.messageId, success:!1, error:chrome.runtime.lastError.message, source:"kdcm_extension_v3"
}
, "*"):window.postMessage({
type:"pdd_proxy_api_response", originalMessageId:r.messageId, success:e.success, data:e.data, error:e.error, source:"kdcm_extension_v3"
}
, "*")
}
):void window.postMessage({
type:"pdd_proxy_api_response", originalMessageId:r.messageId, success:!1, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
if("GET_EXTENSION_URL"!==r.type)if("INJECT_CODE"!==r.type){
if("KDCM_EVAL_REQUEST"===r.type)return e()?void chrome.runtime.sendMessage({
type:"execute_code_in_main_world", code:r.code
}
, e=>{
if(chrome.runtime.lastError)return console.error("[Loader V3] ❌ 代码执行失败:", chrome.runtime.lastError.message), void window.postMessage({
type:"KDCM_EVAL_RESPONSE", messageId:r.messageId, error:chrome.runtime.lastError.message, source:"kdcm_extension_v3"
}
, "*");
e&&e.success?window.postMessage({
type:"KDCM_EVAL_RESPONSE", messageId:r.messageId, response:e.result, source:"kdcm_extension_v3"
}
, "*"):window.postMessage({
type:"KDCM_EVAL_RESPONSE", messageId:r.messageId, error:(null==e?void 0:e.error)||"执行失败", source:"kdcm_extension_v3"
}
, "*")
}
):void window.postMessage({
type:"KDCM_EVAL_RESPONSE", messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
if("chrome_storage_get"===r.type){
if(!e())return void window.postMessage({
type:"chrome_storage_response", storageType:r.storageType, messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
const s=r.storageType||"local";
return void("sync"===s?chrome.storage.sync:chrome.storage.local).get(r.keys, e=>{
chrome.runtime.lastError?window.postMessage({
type:"chrome_storage_response", storageType:s, messageId:r.messageId, error:chrome.runtime.lastError.message, source:"kdcm_extension_v3"
}
, "*"):window.postMessage({
type:"chrome_storage_response", storageType:s, messageId:r.messageId, items:e, source:"kdcm_extension_v3"
}
, "*")
}
)
}
if("chrome_storage_set"===r.type){
if(!e())return void window.postMessage({
type:"chrome_storage_response", storageType:r.storageType, messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
const s=r.storageType||"local";
return void("sync"===s?chrome.storage.sync:chrome.storage.local).set(r.items, ()=>{
chrome.runtime.lastError?window.postMessage({
type:"chrome_storage_response", storageType:s, messageId:r.messageId, error:chrome.runtime.lastError.message, source:"kdcm_extension_v3"
}
, "*"):window.postMessage({
type:"chrome_storage_response", storageType:s, messageId:r.messageId, success:!0, source:"kdcm_extension_v3"
}
, "*")
}
)
}
if("chrome_tabs_call"===r.type)return e()?void chrome.runtime.sendMessage({
type:"chrome_tabs_call", method:r.method, args:r.args
}
, e=>{
window.postMessage({
type:"chrome_tabs_response", messageId:r.messageId, response:e, source:"kdcm_extension_v3"
}
, "*")
}
):void window.postMessage({
type:"chrome_tabs_response", messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
if("GET_MODULE_VERSION_CONFIG"===r.type)return e()?void chrome.storage.local.get(["moduleVersionConfig"], e=>{
window.postMessage({
type:"MODULE_VERSION_RESPONSE", messageId:r.messageId, config:e.moduleVersionConfig, source:"kdcm_extension_v3"
}
, "*")
}
):void window.postMessage({
type:"MODULE_VERSION_RESPONSE", messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
if("REMOVE_MODULE_VERSION_CONFIG"!==r.type);
else{
if(!e())return;
chrome.storage.local.remove(["moduleVersionConfig"], ()=>{

}
)
}

}
else{
if(!e())return;
chrome.runtime.sendMessage({
type:"inject_script_to_main_world", code:r.code
}
).catch(e=>{
console.error("[Loader V3] 代码注入失败:", e)
}
)
}
else{
if(!e())return void window.postMessage({
type:"EXTENSION_URL_RESPONSE", messageId:r.messageId, error:"扩展上下文已失效", source:"kdcm_extension_v3"
}
, "*");
try{
const e=chrome.runtime.getURL(r.path);
window.postMessage({
type:"EXTENSION_URL_RESPONSE", messageId:r.messageId, url:e, source:"kdcm_extension_v3"
}
, "*")
}
catch(e){
window.postMessage({
type:"EXTENSION_URL_RESPONSE", messageId:r.messageId, error:e.message, source:"kdcm_extension_v3"
}
, "*")
}

}

}

}
)
}
();

