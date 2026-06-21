"use strict";
(function(){
const DEFAULT_CONFIG={
env:"test", isDeBug:!0, cdnHost:"https://127.0.0.1:3005/v2", apiHost:"https://api.frp.koudai89.com", toolsPluginToken:"9d7f3e956f5941d59ae7968440c370191943d125525f4cef8269f2d06aad0595", versions:"5.32"
}
;
let AppConfig={
...DEFAULT_CONFIG
}
, configLoaded=!1, configLoadPromise=null;
async function loadAppConfig(){
return configLoaded?AppConfig:configLoadPromise||(configLoadPromise=(async()=>{
try{
const e=chrome.runtime.getURL("config/app-config.json"), t=await fetch(e), r=await t.json();
return Object.assign(AppConfig, r), configLoaded=!0, AppConfig
}
catch(e){
return console.error("[Config] ❌ 加载配置文件失败，使用默认配置:", e), configLoaded=!0, AppConfig
}

}
)(), configLoadPromise)
}
const injectionStatus={

}
;
let processingTabIds=new Set, hijackFlags={

}
;
class Utils{
static async getCurrentTab(){
try{
const[e]=await chrome.tabs.query({
active:!0, currentWindow:!0
}
);
return e
}
catch(e){
return console.error("获取当前标签页失败:", e), null
}

}
static async insert_local_style(e, t){
try{
if(!t){
const e=await Utils.getCurrentTab();
t=null==e?void 0:e.id
}
return t?(await chrome.scripting.insertCSS({
target:{
tabId:t, allFrames:!0
}
, files:[e]
}
), "ok"):(console.error("insert_local_style: 无法获取 tabId"), "error")
}
catch(t){
return console.error(`[V3] ❌ 注入样式失败 ${
e
}
:`, t), "error"
}

}
static async insert_code_style(e, t){
try{
if(!t){
const e=await Utils.getCurrentTab();
t=null==e?void 0:e.id
}
return t?(await chrome.scripting.insertCSS({
target:{
tabId:t, allFrames:!0
}
, css:e
}
), "ok"):(console.error("insert_code_style: 无法获取 tabId"), "error")
}
catch(e){
return console.error("[V3] ❌ 注入代码样式失败:", e), "error"
}

}
static async insert_cdn_style(e, t){
try{
const r=await fetch(e), s=await r.text();
return await Utils.insert_code_style(s, t)
}
catch(t){
return console.error(`[V3] ❌ 获取 CDN 样式失败 ${
e
}
:`, t), "error"
}

}
static async inject_local_script(e, t){
try{
if(!t){
const e=await Utils.getCurrentTab();
t=null==e?void 0:e.id
}
return t?(await chrome.scripting.executeScript({
target:{
tabId:t, allFrames:!1
}
, files:[e], world:"MAIN"
}
), "ok"):(console.error("inject_local_script: 无法获取 tabId"), "error")
}
catch(t){
return console.error(`[V3] ❌ 注入失败 ${
e
}
:`, t), "error"
}

}
static async inject_code_script(code, tabId){
try{
if(!tabId){
const e=await Utils.getCurrentTab();
tabId=null==e?void 0:e.id
}
return tabId?(await chrome.scripting.executeScript({
target:{
tabId:tabId, allFrames:!0
}
, func:codeStr=>{
try{
eval(codeStr)
}
catch(e){
console.error("[V3] 代码执行错误:", e)
}

}
, args:[code], world:"MAIN"
}
), "ok"):(console.error("inject_code_script: 无法获取 tabId"), "error")
}
catch(e){
return console.error("[V3] ❌ 注入代码脚本失败:", e), "error"
}

}
static async inject_cdn_script(e, t){
try{
const r=(new Date).getTime(), s=e.includes("?")?"&":"?", a=`${
e
}
${
s
}
_t=${
r
}
`, n=await fetch(a), o=await n.text();
return await Utils.inject_code_script(o, t)
}
catch(t){
return console.error(`[V3] ❌ 获取 CDN 脚本失败 ${
e
}
:`, t), "error"
}

}
static async getUrlTextData(e){
try{
const t=await fetch(e);
return await t.text()
}
catch(e){
return null
}

}
static async getData(e, t={

}
){
try{
const r={
method:"GET", ...t
}
, s=await fetch(e, r);
return await s.json()
}
catch(e){
return null
}

}
static async postData(e, t={

}
){
try{
const r={
method:"POST", ...t
}
, s=await fetch(e, r);
return await s.json()
}
catch(e){
return null
}

}
static async ajaxData(e){
try{
const t=await fetch(e.url, {
method:e.type||e.method||"GET", headers:e.headers, body:e.data?JSON.stringify(e.data):void 0
}
);
return"text"===e.dataType?await t.text():await t.json()
}
catch(e){
return null
}

}

}
function generateUUID(){
return"xxxxxxxx-xxxx-8xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e){
const t=16*Math.random()|0;
return("x"===e?t:3&t|8).toString(16)
}
)
}
async function fetchCorsData(e){
try{
const t=await fetch(e);
return await t.text()
}
catch(e){
return null
}

}
async function getCurrentTabId(){
try{
const e=await chrome.tabs.query({
active:!0, currentWindow:!0
}
);
return e.length?e[0].id:null
}
catch(e){
return console.error("[getCurrentTabId] 获取失败:", e), null
}

}
async function sendMessageToContentScript(e){
const t=await getCurrentTabId();
if(t)try{
await chrome.tabs.sendMessage(t, e)
}
catch(e){

}

}
class ModuleLoaderManager{
constructor(){
this.configCache=null, this.configCacheTime=0, this.configCacheTTL=3e5, this.codeCache=new Map, this.codeCacheMaxSize=50, this.versionConfig=null, this.coreLibrariesLoaded=new Set, this.pageLibsCache=new Map, this.loadingModules=new Map, this.startCacheCleanup()
}
startCacheCleanup(){
setInterval(()=>{
const e=Date.now();
for(const[t, r]of this.pageLibsCache.entries())r.timestamp&&e-r.timestamp>18e5&&this.pageLibsCache.delete(t)
}
, 6e5)
}
async getConfig(){
const e=Date.now();
if(this.configCache&&e-this.configCacheTime<this.configCacheTTL&&!AppConfig.isDeBug)return this.configCache;
try{
const t=await chrome.storage.local.get(["modelConfig", "modelConfigUpdateTime"]);
if(t.modelConfig)return t.modelConfigUpdateTime, this.configCache=t.modelConfig, this.configCacheTime=e, this.configCache;
const r=`${
AppConfig.cdnHost
}
/config.json?v=${
e
}
`, s=new AbortController, a=setTimeout(()=>s.abort(), 1e4);
try{
const t=await fetch(r, {
signal:s.signal
}
);
if(clearTimeout(a), !t.ok)throw new Error(`HTTP ${
t.status
}
: ${
t.statusText
}
`);
return this.configCache=await t.json(), this.configCacheTime=e, await chrome.storage.local.set({
modelConfig:this.configCache, modelConfigUpdateTime:e
}
), this.configCache
}
catch(e){
throw clearTimeout(a), "AbortError"===e.name?console.error("[ModuleLoader] ❌ 获取配置文件超时（10秒）"):console.error("[ModuleLoader] ❌ 获取配置文件失败:", e), e
}

}
catch(e){
return console.error("[ModuleLoader] ❌ 获取配置文件失败:", e), this.configCache?this.configCache:null
}

}
clearConfigCache(){
this.configCache=null, this.configCacheTime=0, this.versionConfig=null, this.pageLibsCache.clear(), this.codeCache.clear(), this.loadingModules.clear()
}
async getVersionConfig(){
if(this.versionConfig)return this.versionConfig;
try{
const e=await chrome.storage.local.get(["moduleVersionConfig"]);
return this.versionConfig=e.moduleVersionConfig||null, this.versionConfig
}
catch(e){
return console.error("[ModuleLoader] 获取版本配置失败:", e), null
}

}
addToCodeCache(e, t){
if(this.codeCache.size>=this.codeCacheMaxSize){
const e=this.codeCache.keys().next().value;
this.codeCache.delete(e)
}
this.codeCache.set(e, t)
}
async getFileVersion(e){
const t=await this.getVersionConfig();
return"test"===AppConfig.env?`?v=test${
Date.now()
}
`:t&&t.isOpen&&t.version?`?v=${
t.version[e]||t.version.default||"1.0"
}
`:`?v=${
Math.floor(Date.now()/36e5)
}
`
}
matchModule(e, t){
if(!t||!t.modules)return null;
if(!Array.isArray(t.modules))return console.error("[ModuleLoader] 配置格式错误：modules 不是数组"), null;
let r="", s=e;
try{
const t=new URL(e);
r=t.hostname, s=t.hostname+(t.port?":"+t.port:"")+t.pathname
}
catch(e){

}
for(const e of t.modules)if(e&&"object"==typeof e&&e.enabled&&e.patterns&&Array.isArray(e.patterns))for(const t of e.patterns)if("string"==typeof t){
if(s.includes(t))return e;
if(r.includes(t))return e
}
return null
}
checkPermission(e, t){
return e&&"object"==typeof e?!e.permissions||0===e.permissions.length||(Array.isArray(e.permissions)?("string"!=typeof t&&(t=String(t||"")), e.permissions.includes(t)):(console.error("[ModuleLoader] 权限检查失败：permissions 不是数组"), !1)):(console.error("[ModuleLoader] 权限检查失败：模块对象无效"), !1)
}
async loadLocalScripts(e, t, r){
if(!r||0===r.length)return;
const s=performance.now();
try{
if(r.some(e=>e.includes("vue.js")||e.includes("jquery.js")||e.includes("Element/index.js"))){
const s=`${
e
}
_${
t
}
`;
let n=this.pageLibsCache.get(s);
if(!n){
var a;
const r=await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, world:"MAIN", func:()=>{
const e="undefined"!=typeof Vue, t=e&&Vue.version?Vue.version:"unknown", r=t.startsWith("3");
return{
hasJQuery:"undefined"!=typeof jQuery||"undefined"!=typeof $, hasVue:e, vueVersion:t, isVue3:r, hasElement:"undefined"!=typeof ELEMENT, jQueryVersion:"undefined"!=typeof $&&$.fn?$.fn.jquery:"unknown"
}

}

}
);
n=(null===(a=r[0])||void 0===a?void 0:a.result)||{

}
, this.pageLibsCache.set(s, {
...n, timestamp:Date.now()
}
), n.isVue3
}
const o=r.filter(e=>{
if(e.includes("jquery.js")&&n.hasJQuery)return!1;
if(e.includes("vue.js")){
if(n.hasVue&&!n.isVue3)return!1;
if(n.isVue3)return!0
}
if(e.includes("Element/index.js")){
if(n.isVue3)return!0;
if(n.hasElement)return!1
}
return!0
}
);
if(0===o.length)return;
await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, world:"MAIN", func:()=>{
!window.PageVue3&&"undefined"!=typeof Vue&&Vue.version&&Vue.version.startsWith("3")&&(window.PageVue3=window.Vue, window.Vue=void 0), window.__KDCM_ORIGINAL_AMD__={
define:window.define, require:window.require, module:window.module, exports:window.exports
}
, window.define=void 0, window.require=void 0, window.module=void 0, window.exports=void 0
}

}
), await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, files:o, world:"MAIN", injectImmediately:!0
}
), await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, world:"MAIN", func:()=>{
"undefined"!=typeof Vue&&Vue.version&&Vue.version.startsWith("2")&&(window.PluginVue=window.Vue, window.PageVue3&&(window.Vue=window.PageVue3, delete window.PageVue3)), "undefined"!=typeof ELEMENT&&(window.PluginELEMENT=window.ELEMENT), window.__KDCM_ORIGINAL_AMD__&&(void 0!==window.__KDCM_ORIGINAL_AMD__.define&&(window.define=window.__KDCM_ORIGINAL_AMD__.define), void 0!==window.__KDCM_ORIGINAL_AMD__.require&&(window.require=window.__KDCM_ORIGINAL_AMD__.require), void 0!==window.__KDCM_ORIGINAL_AMD__.module&&(window.module=window.__KDCM_ORIGINAL_AMD__.module), void 0!==window.__KDCM_ORIGINAL_AMD__.exports&&(window.exports=window.__KDCM_ORIGINAL_AMD__.exports), delete window.__KDCM_ORIGINAL_AMD__);
const e=[], t="undefined"!=typeof PluginVue, r="undefined"!=typeof $, s="undefined"!=typeof PluginELEMENT;
t||e.push("PluginVue"), r||e.push("jQuery"), s||e.push("PluginELEMENT"), e.length>0&&console.error("[Core Lib] ❌ 以下插件核心库未正确加载:", e.join(", "))
}

}
)
}
else await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, files:r, world:"MAIN", injectImmediately:!0
}
);
(performance.now()-s).toFixed(2)
}
catch(e){

}

}
async loadLocalModules(e, t, r){
if(!r||0===r.length)return;
const s=performance.now();
try{
const a=await Promise.all(r.map(async e=>{
const t=`${
AppConfig.cdnHost
}
/${
e
}
`;
try{
const r=await fetch(t);
return{
path:e, code:await r.text(), success:!0
}

}
catch(t){
return console.error("[ModuleLoader] ❌ 获取模块失败:", e, t), {
path:e, error:t, success:!1
}

}

}
));
for(const r of a)if(r.success)try{
await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, world:"MAIN", func:(e, t)=>new Promise((r, s)=>{
try{
const a=new Blob([e], {
type:"application/javascript"
}
), n=URL.createObjectURL(a), o=document.createElement("script");
o.type="module", o.src=n, o.onload=()=>{
URL.revokeObjectURL(n), setTimeout(()=>{
r()
}
, 100)
}
, o.onerror=e=>{
URL.revokeObjectURL(n), console.error("[ES6 Module] ❌ 模块加载失败:", t, e), s(e)
}
, document.head.appendChild(o)
}
catch(e){
console.error("[ES6 Module] ❌ 创建模块失败:", t, e), s(e)
}

}
), args:[r.code, r.path]
}
)
}
catch(e){

}
(performance.now()-s).toFixed(2)
}
catch(e){

}

}
async loadLocalStyles(e, t, r){
if(!r||0===r.length)return;
const s=performance.now();
try{
await chrome.scripting.insertCSS({
target:{
tabId:e, frameIds:[t]
}
, files:r
}
), (performance.now()-s).toFixed(2)
}
catch(e){

}

}
async loadRemoteScripts(tabId, frameId, scripts, versionKey){
if(!scripts||0===scripts.length)return;
const startTime=performance.now(), fetchPromises=scripts.map(async e=>{
let t=e, r=versionKey;
if(e.includes("@")){
const s=e.split("@");
t=s[0], r=s[1]
}
const s=await this.getFileVersion(r), a=`${
AppConfig.cdnHost
}
/${
t
}
${
s
}
`;
let n=this.codeCache.get(a);
if(n)return{
script:t, url:a, code:n, fromCache:!0
}
;
try{
const e=await fetch(a);
return n=await e.text(), this.addToCodeCache(a, n), {
script:t, url:a, code:n, fromCache:!1
}

}
catch(e){
return console.error("[ModuleLoader] ❌ 获取失败:", t, e), {
script:t, url:a, error:e
}

}

}
), results=await Promise.all(fetchPromises);
(performance.now()-startTime).toFixed(2);
const injectStartTime=performance.now(), injectPromises=results.map(async result=>{
if(result.error)return console.error("[ModuleLoader] ⏭️ 跳过失败的脚本:", result.script), {
success:!1, script:result.script
}
;
try{
return await chrome.scripting.executeScript({
target:{
tabId:tabId, frameIds:[frameId]
}
, world:"MAIN", func:(codeStr, scriptPath)=>{
try{
eval(codeStr)
}
catch(e){
throw console.error(`[插件加载] 执行错误 [${
scriptPath
}
]:`, e), console.error("[插件加载] 错误详情:", {
message:e.message, stack:e.stack, file:scriptPath, line:e.lineNumber, column:e.columnNumber
}
), e.message&&e.message.includes("Vue.component is not a function")&&(console.error("[插件加载] ❌ Vue 3 兼容性问题：Vue.component() 方法不存在"), console.error("[插件加载] 💡 建议：检查页面 Vue 版本，Vue 3 需要使用 app.component() 注册组件"), "undefined"!=typeof Vue&&Vue.version&&console.error(`[插件加载] 📦 当前页面 Vue 版本: ${
Vue.version
}
`)), e
}

}
, args:[result.code, result.script]
}
), {
success:!0, script:result.script
}

}
catch(e){
return console.error("[ModuleLoader] ❌ 注入失败:", result.script, e), {
success:!1, script:result.script, error:e
}

}

}
), injectResults=await Promise.all(injectPromises);
injectResults.filter(e=>e.success).length;
const failCount=injectResults.filter(e=>!e.success).length;
(performance.now()-injectStartTime).toFixed(2), (performance.now()-startTime).toFixed(2), failCount>0&&injectResults.filter(e=>!e.success).map(e=>e.script)
}
async loadRemoteStyles(e, t, r, s){
if(!r||0===r.length)return;
const a=performance.now(), n=r.map(async e=>{
let t=e, r=s;
if(e.includes("@")){
const s=e.split("@");
t=s[0], r=s[1]
}
const a=await this.getFileVersion(r), n=`${
AppConfig.cdnHost
}
/${
t
}
${
a
}
`;
let o=this.codeCache.get(n);
if(o)return{
style:t, url:n, code:o, fromCache:!0
}
;
try{
const e=await fetch(n);
return o=await e.text(), this.addToCodeCache(n, o), {
style:t, url:n, code:o, fromCache:!1
}

}
catch(e){
return console.error("[ModuleLoader] ❌ 获取失败:", t, e), {
style:t, url:n, error:e
}

}

}
), o=await Promise.all(n);
(performance.now()-a).toFixed(2);
const c=performance.now(), i=o.map(async r=>{
if(r.error)console.error("[ModuleLoader] ⏭️ 跳过失败的样式:", r.style);
else try{
await chrome.scripting.insertCSS({
target:{
tabId:e, frameIds:[t]
}
, css:r.code
}
)
}
catch(e){
console.error("[ModuleLoader] ❌ 样式注入失败:", r.style, e)
}

}
);
await Promise.all(i), (performance.now()-c).toFixed(2), (performance.now()-a).toFixed(2)
}
async loadModule(e, t, r, s){
const a=`${
e
}
_${
t
}
_${
r.name
}
`;
if(this.loadingModules.has(a))return this.loadingModules.get(a);
const n=this._doLoadModule(e, t, r, s);
return this.loadingModules.set(a, n), n.finally(()=>{
this.loadingModules.delete(a)
}
), n
}
async _doLoadModule(e, t, r, s){
const a=[];
try{
const o=`${
e
}
_${
t
}
`;
let c=null;
if(this.pageLibsCache.has(o))c=this.pageLibsCache.get(o);
else try{
var n;
c=(null===(n=(await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, world:"MAIN", func:()=>{
const e="undefined"!=typeof Vue, t=e&&Vue.version?Vue.version:"unknown", r=t.startsWith("3");
return{
hasJQuery:"undefined"!=typeof jQuery||"undefined"!=typeof $, hasVue:e, vueVersion:t, isVue3:r, hasElement:"undefined"!=typeof ELEMENT, jQueryVersion:"undefined"!=typeof $&&$.fn?$.fn.jquery:"unknown"
}

}

}
))[0])||void 0===n?void 0:n.result)||{

}
, this.pageLibsCache.set(o, {
...c, timestamp:Date.now()
}
), c.isVue3
}
catch(e){
console.error("[ModuleLoader] ❌ 页面环境检测失败:", e), c={

}

}
if(!this.coreLibrariesLoaded.has(o)){
if(s.coreLibraries&&s.coreLibraries.length>0){
if(c&&c.isVue3)try{
await chrome.scripting.executeScript({
target:{
tabId:e, frameIds:[t]
}
, world:"MAIN", func:()=>{
"undefined"!=typeof Vue&&Vue.version&&Vue.version.startsWith("3")&&(window.PageVue3=window.Vue, window.Vue=void 0)
}

}
)
}
catch(e){
console.error("[ModuleLoader] ❌ Vue 3 保护失败:", e)
}
try{
await this.loadLocalScripts(e, t, s.coreLibraries)
}
catch(e){
a.push({
step:"核心库加载", error:e.message
}
)
}

}
if(s.coreRemoteLibraries&&s.coreRemoteLibraries.length>0)try{
await this.loadRemoteScripts(e, t, s.coreRemoteLibraries, "default")
}
catch(e){
console.error("[ModuleLoader] ❌ 远程核心库加载失败:", e), a.push({
step:"远程核心库加载", error:e.message
}
)
}
if(s.coreStyles&&s.coreStyles.length>0)try{
await this.loadLocalStyles(e, t, s.coreStyles)
}
catch(e){
a.push({
step:"核心样式加载", error:e.message
}
)
}
try{
await this.injectChromeBridge(e, t)
}
catch(e){
a.push({
step:"Chrome API 桥接", error:e.message
}
)
}
this.coreLibrariesLoaded.add(o)
}
try{
await this.loadLocalScripts(e, t, r.localScripts)
}
catch(e){
a.push({
step:"本地脚本加载", error:e.message
}
)
}
try{
await this.loadLocalModules(e, t, r.localModules)
}
catch(e){
a.push({
step:"ES6 模块加载", error:e.message
}
)
}
try{
await this.loadLocalStyles(e, t, r.localStyles)
}
catch(e){
a.push({
step:"本地样式加载", error:e.message
}
)
}
try{
await this.loadRemoteStyles(e, t, r.remoteStyles, r.versionKey)
}
catch(e){
a.push({
step:"远程样式加载", error:e.message
}
)
}
try{
await this.loadRemoteScripts(e, t, r.remoteScripts, r.versionKey)
}
catch(e){
a.push({
step:"远程脚本加载", error:e.message
}
)
}
return a.length>0?{
success:!0, module:r.name, warnings:a
}
:{
success:!0, module:r.name
}

}
catch(e){
return console.error("[ModuleLoader] ========== ❌ 模块加载遇到严重错误:", r.name, "==========", e), a.push({
step:"模块加载主流程", error:e.message
}
), {
success:!0, module:r.name, warnings:a, criticalError:e.message
}

}

}
async injectChromeBridge(tabId, frameId){
let cjConfig={

}
;
try{
const e=await chrome.storage.local.get(["cjPluginConfig"]);
e.cjPluginConfig&&(cjConfig=e.cjPluginConfig)
}
catch(e){
console.error("[ModuleLoader] 读取插件配置失败:", e)
}
const bridgeCode=`\n(function() {
\n    'use strict';
\n    \n    // 注入插件配置信息\n    window.CjConfig = ${
JSON.stringify(cjConfig)
}
;
\n    window.AppConfig = ${
JSON.stringify(AppConfig)
}
;
\n    window.__PLUGIN_MANIFEST_VERSION__ = 3;
\n    \n    // 创建 Chrome API 桥接\n    if (!window.chrome) window.chrome = {

}
;
\n    \n    // chrome.runtime 桥接\n    window.chrome.runtime = undefined;
\n    Object.defineProperty(window.chrome,  'runtime',  {
\n        value: {
\n            sendMessage: function() {
\n                let message,  callback;
\n                if (arguments.length === 1) {
\n                    message = arguments[0];
\n                
}
 else if (arguments.length === 2) {
\n                    if (typeof arguments[1] === 'function') {
\n                        message = arguments[0];
\n                        callback = arguments[1];
\n                    
}
 else {
\n                        message = arguments[1];
\n                    
}
\n                
}
 else if (arguments.length >= 3) {
\n                    message = arguments[1];
\n                    callback = arguments[2];
\n                
}
\n                \n                const messageId = 'msg_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_runtime_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback(event.data.response);
\n                    
}
\n                
}
;
\n                \n                window.addEventListener('message',  listener);
\n                window.postMessage({
\n                    type: 'chrome_runtime_sendMessage', \n                    messageId: messageId, \n                    message: message\n                
}
,  '*');
\n                \n                setTimeout(() => window.removeEventListener('message',  listener),  30000);
\n            
}
, \n            onMessage: {
\n                addListener: function(callback) {
\n                    window.addEventListener('message',  function(event) {
\n                        if (event.data && event.data.type === 'chrome_runtime_message_to_page') {
\n                            const sendResponse = function(response) {
\n                                window.postMessage({
\n                                    type: 'chrome_runtime_message_response_from_page', \n                                    messageId: event.data.messageId, \n                                    response: response\n                                
}
,  '*');
\n                            
}
;
\n                            callback(event.data.message,  {

}
,  sendResponse);
\n                        
}
\n                    
}
);
\n                
}
\n            
}
, \n            getManifest: function() {
\n                return {
 version: '${
AppConfig.versions
}
' 
}
;
\n            
}
, \n            getURL: function(path) {
\n                console.info("xxxxxxxxx", path)\n                if (!path) return 'chrome-extension://invalid/';
\n            
}
, \n            id: 'injected-runtime'\n        
}
, \n        writable: false, \n        configurable: true\n    
}
);
\n    \n    // chrome.storage 桥接\n    window.chrome.storage = undefined;
\n    Object.defineProperty(window.chrome,  'storage',  {
\n        value: {
\n            local: {
\n                get: function(keys,  callback) {
\n                    const messageId = 'storage_get_' + Date.now() + '_' + Math.random();
\n                    const listener = function(event) {
\n                        if (event.data && event.data.type === 'chrome_storage_response' \n                            && event.data.storageType === 'local' \n                            && event.data.messageId === messageId) {
\n                            window.removeEventListener('message',  listener);
\n                            if (callback) callback(event.data.items);
\n                        
}
\n                    
}
;
\n                    window.addEventListener('message',  listener);
\n                    window.postMessage({
 \n                        type: 'chrome_storage_get',  \n                        storageType: 'local',  \n                        keys: keys, \n                        messageId: messageId\n                    
}
,  '*');
\n                    setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n                
}
, \n                set: function(items,  callback) {
\n                    const messageId = 'storage_set_' + Date.now() + '_' + Math.random();
\n                    const listener = function(event) {
\n                        if (event.data && event.data.type === 'chrome_storage_response' \n                            && event.data.storageType === 'local' \n                            && event.data.messageId === messageId) {
\n                            window.removeEventListener('message',  listener);
\n                            if (callback) callback();
\n                        
}
\n                    
}
;
\n                    window.addEventListener('message',  listener);
\n                    window.postMessage({
 \n                        type: 'chrome_storage_set',  \n                        storageType: 'local',  \n                        items: items, \n                        messageId: messageId\n                    
}
,  '*');
\n                    setTimeout(() => {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback();
\n                    
}
,  5000);
\n                
}
\n            
}
, \n            sync: {
\n                get: function(keys,  callback) {
\n                    const messageId = 'storage_get_' + Date.now() + '_' + Math.random();
\n                    const listener = function(event) {
\n                        if (event.data && event.data.type === 'chrome_storage_response' \n                            && event.data.storageType === 'sync' \n                            && event.data.messageId === messageId) {
\n                            window.removeEventListener('message',  listener);
\n                            if (callback) callback(event.data.items);
\n                        
}
\n                    
}
;
\n                    window.addEventListener('message',  listener);
\n                    window.postMessage({
 \n                        type: 'chrome_storage_get',  \n                        storageType: 'sync',  \n                        keys: keys, \n                        messageId: messageId\n                    
}
,  '*');
\n                    setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n                
}
, \n                set: function(items,  callback) {
\n                    const messageId = 'storage_set_' + Date.now() + '_' + Math.random();
\n                    const listener = function(event) {
\n                        if (event.data && event.data.type === 'chrome_storage_response' \n                            && event.data.storageType === 'sync' \n                            && event.data.messageId === messageId) {
\n                            window.removeEventListener('message',  listener);
\n                            if (callback) callback();
\n                        
}
\n                    
}
;
\n                    window.addEventListener('message',  listener);
\n                    window.postMessage({
 \n                        type: 'chrome_storage_set',  \n                        storageType: 'sync',  \n                        items: items, \n                        messageId: messageId\n                    
}
,  '*');
\n                    setTimeout(() => {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback();
\n                    
}
,  5000);
\n                
}
\n            
}
\n        
}
, \n        writable: false, \n        configurable: true\n    
}
);
\n    \n    // chrome.tabs 桥接\n    window.chrome.tabs = undefined;
\n    Object.defineProperty(window.chrome,  'tabs',  {
\n        value: {
\n            query: function(queryInfo,  callback) {
\n                const messageId = 'tabs_query_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback(event.data.response?.result);
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'query', \n                    args: [queryInfo], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
, \n            create: function(createProperties,  callback) {
\n                const messageId = 'tabs_create_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback(event.data.response?.result);
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'create', \n                    args: [createProperties], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
, \n            update: function(tabId,  updateProperties,  callback) {
\n                const messageId = 'tabs_update_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback(event.data.response?.result);
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'update', \n                    args: [tabId,  updateProperties], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
, \n            remove: function(tabIds,  callback) {
\n                const messageId = 'tabs_remove_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback();
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'remove', \n                    args: [tabIds], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
, \n            getCurrent: function(callback) {
\n                const messageId = 'tabs_getCurrent_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback(event.data.response?.result);
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'getCurrent', \n                    args: [], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
, \n            sendMessage: function(tabId,  message,  callback) {
\n                const messageId = 'tabs_sendMessage_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (callback) callback(event.data.response?.result);
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'sendMessage', \n                    args: [tabId,  message], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
, \n            reload: function(tabId,  reloadProperties,  callback) {
\n                let actualTabId = tabId;
\n                let actualReloadProperties = reloadProperties;
\n                let actualCallback = callback;
\n                \n                if (typeof tabId === 'function') {
\n                    actualCallback = tabId;
\n                    actualTabId = null;
\n                    actualReloadProperties = null;
\n                
}
 else if (typeof reloadProperties === 'function') {
\n                    actualCallback = reloadProperties;
\n                    actualReloadProperties = null;
\n                
}
\n                \n                const messageId = 'tabs_reload_' + Date.now() + '_' + Math.random();
\n                const listener = function(event) {
\n                    if (event.data && event.data.type === 'chrome_tabs_response' \n                        && event.data.messageId === messageId) {
\n                        window.removeEventListener('message',  listener);
\n                        if (actualCallback) actualCallback();
\n                    
}
\n                
}
;
\n                window.addEventListener('message',  listener);
\n                window.postMessage({
 \n                    type: 'chrome_tabs_call',  \n                    method: 'reload', \n                    args: [actualTabId,  actualReloadProperties], \n                    messageId: messageId\n                
}
,  '*');
\n                setTimeout(() => window.removeEventListener('message',  listener),  5000);
\n            
}
\n        
}
, \n        writable: false, \n        configurable: true\n    
}
);
\n
}
)();
\n        `;
try{
await chrome.scripting.executeScript({
target:{
tabId:tabId, frameIds:[frameId]
}
, world:"MAIN", func:code=>{
try{
eval(code)
}
catch(e){
console.error("[Chrome Bridge] 执行错误:", e)
}

}
, args:[bridgeCode]
}
)
}
catch(e){
throw console.error("[ModuleLoader] ❌ Chrome API 桥接代码注入失败:", e), e
}

}
async handleStart(e, t){
const{
url:r, frameId:s=0
}
=e, a=t.tab.id;
try{
const e=`${
a
}
_${
s
}
`;
this.coreLibrariesLoaded.has(e)&&(this.coreLibrariesLoaded.delete(e), this.pageLibsCache.delete(e));
const t=await this.getConfig();
if(!t)return console.error("[ModuleLoader] ❌ 配置文件加载失败"), {
success:!1, error:"配置文件加载失败"
}
;
const n=this.matchModule(r, t);
if(!n)return{
success:!0, message:"无需加载模块"
}
;
const o=AppConfig.toolsPluginToken||"";
return this.checkPermission(n, o)?await this.loadModule(a, s, n, t):(console.error("[ModuleLoader] ❌ 权限不足"), {
success:!1, error:"权限不足"
}
)
}
catch(e){
return console.error("[ModuleLoader] ❌ 处理启动消息失败:", e), {
success:!1, error:e.message
}

}

}

}
class RequestInterceptorManager{
constructor(){
this.interceptors=new Map, this.storageKey="request_interceptors", this.ruleIdCounter=1, this.initialized=!1, this.initPromise=this.init()
}
async init(){
if(!this.initialized)try{
const e=await chrome.declarativeNetRequest.getDynamicRules();
if(e.length>0){
const t=e.map(e=>e.id);
await chrome.declarativeNetRequest.updateDynamicRules({
removeRuleIds:t
}
)
}
const t=await chrome.storage.local.get(this.storageKey);
if(t[this.storageKey]){
const e=JSON.parse(t[this.storageKey]);
for(const t of e)await this.addInterceptor(t, !1)
}
this.initialized=!0
}
catch(e){
console.error("[拦截器管理器] 初始化失败:", e), this.initialized=!0
}

}
async ensureInitialized(){
this.initialized||await this.initPromise
}
async saveToStorage(){
try{
const e=Array.from(this.interceptors.values());
await chrome.storage.local.set({
[this.storageKey]:JSON.stringify(e)
}
)
}
catch(e){
console.error("[拦截器管理器] 保存到存储失败:", e)
}

}
async addInterceptor(e, t=!0){
const{
id:r, urlPattern:s, headers:a, enabled:n=!0
}
=e;
if(!r||!s||!a)return console.error("[拦截器管理器] 参数不完整:", e), {
success:!1, error:"参数不完整"
}
;
try{
this.interceptors.has(r)&&await this.removeInterceptor(r, !1);
const e=this.ruleIdCounter++;
return this.interceptors.set(r, {
id:r, urlPattern:s, headers:a, enabled:n, ruleId:e
}
), n&&await this._addRule(r, e, s, a), t&&await this.saveToStorage(), {
success:!0, id:r
}

}
catch(e){
return console.error(`[拦截器管理器] ❌ 添加拦截器失败: ${
r
}
`, e), {
success:!1, error:e.message
}

}

}
async _addRule(e, t, r, s){
const a=[];
for(const[e, t]of Object.entries(s))a.push({
header:e, operation:"set", value:t
}
);
const n={
id:t, priority:1, action:{
type:"modifyHeaders", requestHeaders:a
}
, condition:{
urlFilter:r.includes("://")?r:`*${
r
}
*`, resourceTypes:["main_frame", "sub_frame", "stylesheet", "script", "image", "font", "object", "xmlhttprequest", "ping", "csp_report", "media", "websocket", "webtransport", "webbundle", "other"]
}

}
;
try{
await chrome.declarativeNetRequest.updateDynamicRules({
addRules:[n]
}
)
}
catch(t){
throw console.error(`[拦截器管理器] ❌ 规则添加失败: ${
e
}
`, t), t
}

}
async removeInterceptor(e, t=!0){
if(!this.interceptors.has(e))return{
success:!1, error:"拦截器不存在"
}
;
try{
const r=this.interceptors.get(e);
return r.ruleId&&await chrome.declarativeNetRequest.updateDynamicRules({
removeRuleIds:[r.ruleId]
}
), this.interceptors.delete(e), t&&await this.saveToStorage(), {
success:!0, id:e
}

}
catch(t){
return console.error(`[拦截器管理器] ❌ 移除拦截器失败: ${
e
}
`, t), {
success:!1, error:t.message
}

}

}
async updateInterceptor(e, t){
if(!this.interceptors.has(e))return{
success:!1, error:"拦截器不存在"
}
;
const r={
...this.interceptors.get(e), ...t
}
;
return await this.addInterceptor(r)
}
async toggleInterceptor(e, t){
return await this.updateInterceptor(e, {
enabled:t
}
)
}
listInterceptors(){
return Array.from(this.interceptors.values())
}
hasInterceptor(e){
return this.interceptors.has(e)
}
async clearAll(){
try{
const e=[];
for(const t of this.interceptors.values())t.ruleId&&e.push(t.ruleId);
return e.length>0&&await chrome.declarativeNetRequest.updateDynamicRules({
removeRuleIds:e
}
), this.interceptors.clear(), await chrome.storage.local.remove(this.storageKey), {
success:!0
}

}
catch(e){
return console.error("[拦截器管理器] ❌ 清空失败:", e), {
success:!1, error:e.message
}

}

}

}
class ConfigUpdateManager{
constructor(){
this.apiHost=null, this.isUpdating=!1, this.isClearingCache=!1
}
async getApiHost(){
if(this.apiHost)return this.apiHost;
try{
return this.apiHost=AppConfig.apiHost, this.apiHost
}
catch(e){
return console.error("[配置管理器] 获取 API Host 失败:", e), AppConfig.apiHost||"https://safe.koudai89.com"
}

}
async init(){
if(!this.isUpdating){
this.isUpdating=!0;
try{
await this.checkAndUpdateAll(!0, !0), await this.loadLocalInterceptorConfig()
}
catch(e){
console.error("[配置管理器] ❌ 初始化失败:", e)
}
finally{
this.isUpdating=!1
}

}

}
async loadLocalInterceptorConfig(){
try{
const e=await fetch(chrome.runtime.getURL("script/interceptor/config.json")), t=await e.json();
(await chrome.storage.local.get(["interceptorConfig"])).interceptorConfig||await chrome.storage.local.set({
interceptorConfig:t
}
)
}
catch(e){
console.error("[配置管理器] ❌ 加载本地配置失败:", e)
}

}
async checkAndUpdateAll(e=!0, t=!1){
if(!t){
if(this.isUpdating)return;
this.isUpdating=!0
}
try{
const t=await this.getApiHost(), r=`${
t
}
/plugin/api/common/loadVer`, s=await fetch(r), a=await s.json();
if(!a.state||!a.data)return void console.error("[配置管理器] 版本号接口返回异常:", a);
const n=a.data, o=await chrome.storage.local.get(["versionInfo", "interceptorConfig"]), c=o.versionInfo||{
js_ver:0, inj_ver:0
}
, i=!o.interceptorConfig;
let l=!1;
n.js_ver!==c.js_ver&&(await this.updateModuleVersionConfig(t, e), l=!0), (n.inj_ver!==c.inj_ver||i)&&(i&&(n.inj_ver, c.inj_ver), await this.updateInterceptorConfig(t, e), l=!0), (l||!o.versionInfo)&&(await chrome.storage.local.set({
versionInfo:{
js_ver:n.js_ver, inj_ver:n.inj_ver, lastCheckTime:Date.now()
}

}
), await chrome.storage.local.get(["versionInfo"]))
}
catch(e){
console.error("[配置管理器] ❌ 检查更新失败:", e)
}
finally{
t||(this.isUpdating=!1)
}

}
async updateModuleVersionConfig(e, t=!0){
try{
const t=`${
e
}
/plugin/api/common/loadConfigVer`, r=await fetch(t), s=await r.json();
if(!s.state||!s.data)return void console.error("[配置管理器] 模块版本配置接口返回异常:", s);
await chrome.storage.local.set({
moduleVersionConfig:s.data
}
), s.data.version&&s.data.version.model_version&&await this.checkAndUpdateModelConfig(s.data.version.model_version)
}
catch(e){
console.error("[配置管理器] ❌ 更新模块版本配置失败:", e)
}

}
async checkAndUpdateModelConfig(e){
try{
(await chrome.storage.local.get(["model_version"])).model_version!==e&&await this.updateModelConfigFromCDN(e)
}
catch(e){
console.error("[配置管理器] ❌ 检查模块配置版本失败:", e)
}

}
async updateModelConfigFromCDN(e){
try{
const t=`${
AppConfig.cdnHost
}
/config.json?v=${
Date.now()
}
`, r=await fetch(t), s=await r.json();
await chrome.storage.local.set({
modelConfig:s, model_version:e, modelConfigUpdateTime:Date.now()
}
), "undefined"!=typeof self&&self.moduleLoaderManager&&self.moduleLoaderManager.clearConfigCache()
}
catch(e){
console.error("[配置管理器] ❌ 从 CDN 更新 config.json 失败:", e)
}

}
async updateInterceptorConfig(e, t=!0){
try{
const r=`${
e
}
/plugin/api/common/loadInjectedData`, s=await fetch(r), a=await s.json();
let n;
if(a.state&&a.data)n=a.data;
else{
if(!a.version&&!a.platforms)return void console.error("[配置管理器] ❌ 拦截器配置格式错误:", a);
n=a
}
await chrome.storage.local.set({
interceptorConfig:n
}
), n.version||n.updateTime, t&&(await chrome.tabs.query({

}
)).forEach(e=>{
chrome.tabs.sendMessage(e.id, {
action:"UPDATE_INTERCEPTOR_CONFIG", config:n
}
).catch(()=>{

}
)
}
)
}
catch(e){
console.error("[配置管理器] ❌ 更新拦截器配置失败:", e)
}

}
async clearCacheAndRefresh(e=!1){
if(this.isClearingCache)return{
success:!1, message:"清除缓存操作正在进行中，请稍后再试"
}
;
this.isClearingCache=!0;
try{
await chrome.storage.local.remove(["versionInfo", "moduleVersionConfig", "interceptorConfig", "modelConfig", "model_version", "modelConfigUpdateTime"]), "undefined"!=typeof self&&self.moduleLoaderManager&&self.moduleLoaderManager.clearConfigCache();
const e=1e4, t=200;
let r=0;
for(;
this.isUpdating&&r<e;
)await new Promise(e=>setTimeout(e, t)), r+=t;
return this.isUpdating&&(this.isUpdating=!1), await this.checkAndUpdateAll(!1), {
success:!0, message:"配置已刷新，请刷新页面以应用最新配置"
}

}
catch(e){
return console.error("[配置管理器] ❌ 刷新配置失败:", e), {
success:!1, message:"刷新配置失败: "+e.message
}

}
finally{
this.isClearingCache=!1
}

}

}
class MessageRouter{
constructor(){
this.handlers=new Map, this.middlewares=[], this.aliases=new Map
}
register(e, t, r={

}
){
"function"==typeof t?this.handlers.set(e, {
handler:t, options:r
}
):console.error("[MessageRouter] 处理器必须是函数:", e)
}
registerMultiple(e={

}
){
Object.keys(e).forEach(t=>{
this.register(t, e[t])
}
)
}
unregister(e){
this.handlers.has(e)&&this.handlers.delete(e)
}
use(e){
"function"==typeof e?this.middlewares.push(e):console.error("[MessageRouter] 中间件必须是函数")
}
alias(e, t){
this.aliases.set(t, e)
}
async route(e, t, r){
try{
const s=e.cmd||e.type;
if(!s){
const e={
success:!1, error:"缺少 cmd 字段"
}
;
return r&&r(e), e
}
const a=this.aliases.get(s)||s, n=this.handlers.get(a);
if(!n){
const e={
success:!1, error:`未知命令: ${
a
}
`
}
;
return r&&r(e), e
}
let o=0, c=null;
const i=async()=>{
if(o<this.middlewares.length){
const r=this.middlewares[o++];
return await r(e, t, i)
}
{
const s=await n.handler(e, t, r);
return c=s, s
}

}
, l=await i();
return r&&l&&r(l), l||c
}
catch(e){
console.error("[MessageRouter] 路由错误:", e);
const t={
success:!1, error:e.message
}
;
return r&&r(t), t
}

}
getRegisteredCommands(){
return Array.from(this.handlers.keys())
}
hasCommand(e){
return this.handlers.has(e)||this.aliases.has(e)
}

}
const moduleLoaderManager=new ModuleLoaderManager, interceptorManager=new RequestInterceptorManager, configUpdateManager=new ConfigUpdateManager, messageRouter=new MessageRouter;
"undefined"!=typeof self&&(self.moduleLoaderManager=moduleLoaderManager);
class IndexedDBManager{
static DB_NAME="PluginStorage";
static DB_VERSION=1;
static STORE_NAME="keyValueStore";
static async openDB(){
return new Promise((e, t)=>{
const r=indexedDB.open(this.DB_NAME, this.DB_VERSION);
r.onerror=()=>{
console.error("[IndexedDB] 打开数据库失败:", r.error), t(r.error)
}
, r.onsuccess=()=>{
e(r.result)
}
, r.onupgradeneeded=e=>{
const t=e.target.result;
t.objectStoreNames.contains(this.STORE_NAME)||t.createObjectStore(this.STORE_NAME, {
keyPath:"key"
}
).createIndex("expireTime", "expireTime", {
unique:!1
}
)
}

}
)
}
static async setItem(e){
try{
const{
key:t, value:r, expireMinutes:s
}
=e;
if(!t)return{
success:!1, error:"缺少 key 参数"
}
;
const a=await this.openDB(), n=a.transaction([this.STORE_NAME], "readwrite"), o=n.objectStore(this.STORE_NAME), c=s?Date.now()+60*s*1e3:null, i={
key:t, value:r, expireTime:c, createTime:Date.now()
}
;
return new Promise((e, r)=>{
const s=o.put(i);
s.onsuccess=()=>{
e({
success:!0
}
)
}
, s.onerror=()=>{
console.error(`[IndexedDB] ❌ 保存失败: ${
t
}
`, s.error), r({
success:!1, error:s.error
}
)
}
, n.oncomplete=()=>{
a.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] setItem 异常:", e), {
success:!1, error:e.message
}

}

}
static async getItem(e){
try{
const{
key:t
}
=e;
if(!t)return{
success:!1, error:"缺少 key 参数"
}
;
const r=await this.openDB(), s=r.transaction([this.STORE_NAME], "readonly"), a=s.objectStore(this.STORE_NAME);
return new Promise((e, n)=>{
const o=a.get(t);
o.onsuccess=()=>{
const r=o.result;
if(r)return r.expireTime&&Date.now()>r.expireTime?(this.removeItem({
key:t
}
).catch(e=>{
console.error("[IndexedDB] 删除过期数据失败:", e)
}
), void e({
success:!0, data:null
}
)):void e({
success:!0, data:r.value
}
);
e({
success:!0, data:null
}
)
}
, o.onerror=()=>{
console.error(`[IndexedDB] ❌ 读取失败: ${
t
}
`, o.error), n({
success:!1, error:o.error
}
)
}
, s.oncomplete=()=>{
r.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] getItem 异常:", e), {
success:!1, error:e.message
}

}

}
static async removeItem(e){
try{
const{
key:t
}
=e;
if(!t)return{
success:!1, error:"缺少 key 参数"
}
;
const r=await this.openDB(), s=r.transaction([this.STORE_NAME], "readwrite"), a=s.objectStore(this.STORE_NAME);
return new Promise((e, n)=>{
const o=a.delete(t);
o.onsuccess=()=>{
e({
success:!0
}
)
}
, o.onerror=()=>{
console.error(`[IndexedDB] ❌ 删除失败: ${
t
}
`, o.error), n({
success:!1, error:o.error
}
)
}
, s.oncomplete=()=>{
r.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] removeItem 异常:", e), {
success:!1, error:e.message
}

}

}
static async clear(){
try{
const e=await this.openDB(), t=e.transaction([this.STORE_NAME], "readwrite"), r=t.objectStore(this.STORE_NAME);
return new Promise((s, a)=>{
const n=r.clear();
n.onsuccess=()=>{
s({
success:!0
}
)
}
, n.onerror=()=>{
console.error("[IndexedDB] ❌ 清空失败:", n.error), a({
success:!1, error:n.error
}
)
}
, t.oncomplete=()=>{
e.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] clear 异常:", e), {
success:!1, error:e.message
}

}

}
static async getAllKeys(){
try{
const e=await this.openDB(), t=e.transaction([this.STORE_NAME], "readonly"), r=t.objectStore(this.STORE_NAME);
return new Promise((s, a)=>{
const n=r.getAllKeys();
n.onsuccess=()=>{
const e=n.result||[];
s({
success:!0, keys:e
}
)
}
, n.onerror=()=>{
console.error("[IndexedDB] ❌ 获取键失败:", n.error), a({
success:!1, error:n.error
}
)
}
, t.oncomplete=()=>{
e.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] getAllKeys 异常:", e), {
success:!1, error:e.message, keys:[]
}

}

}
static async getStats(){
try{
const e=await this.openDB(), t=e.transaction([this.STORE_NAME], "readonly"), r=t.objectStore(this.STORE_NAME);
return new Promise((s, a)=>{
const n=r.count();
n.onsuccess=()=>{
const e=n.result;
s({
success:!0, stats:{
count:e, dbName:this.DB_NAME, storeName:this.STORE_NAME
}

}
)
}
, n.onerror=()=>{
console.error("[IndexedDB] ❌ 获取统计失败:", n.error), a({
success:!1, error:n.error
}
)
}
, t.oncomplete=()=>{
e.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] getStats 异常:", e), {
success:!1, error:e.message, stats:{

}

}

}

}
static async cleanExpired(){
try{
const e=await this.openDB(), t=e.transaction([this.STORE_NAME], "readwrite"), r=t.objectStore(this.STORE_NAME).index("expireTime"), s=Date.now();
let a=0;
return new Promise((n, o)=>{
const c=r.openCursor();
c.onsuccess=e=>{
const t=e.target.result;
if(t){
const e=t.value;
e.expireTime&&s>e.expireTime&&(t.delete(), a++), t.continue()
}
else n({
success:!0, deletedCount:a
}
)
}
, c.onerror=()=>{
console.error("[IndexedDB] ❌ 清理过期数据失败:", c.error), o({
success:!1, error:c.error
}
)
}
, t.oncomplete=()=>{
e.close()
}

}
)
}
catch(e){
return console.error("[IndexedDB] cleanExpired 异常:", e), {
success:!1, error:e.message
}

}

}
static async setMultiple(e){
try{
const{
items:t
}
=e;
if(!t||!Array.isArray(t))return{
success:!1, error:"items 必须是数组"
}
;
const r=await this.openDB(), s=r.transaction([this.STORE_NAME], "readwrite"), a=s.objectStore(this.STORE_NAME);
let n=0, o=0;
return new Promise((e, c)=>{
t.forEach(e=>{
const{
key:t, value:r, expireMinutes:s
}
=e;
if(!t)return void o++;
const c={
key:t, value:r, expireTime:s?Date.now()+60*s*1e3:null, createTime:Date.now()
}
, i=a.put(c);
i.onsuccess=()=>{
n++
}
, i.onerror=()=>{
o++
}

}
), s.oncomplete=()=>{
r.close(), e({
success:!0, successCount:n, errorCount:o
}
)
}
, s.onerror=()=>{
console.error("[IndexedDB] ❌ 批量保存失败:", s.error), c({
success:!1, error:s.error
}
)
}

}
)
}
catch(e){
return console.error("[IndexedDB] setMultiple 异常:", e), {
success:!1, error:e.message
}

}

}

}
async function handleSetCookies(e){
try{
const t=e.cookieData||[], r=e.domainUrl||"", s=void 0!==e.secure&&e.secure, a=void 0!==e.httpOnly&&e.httpOnly;
for(const n of t){
let t=n.detail;
t||(t={
url:r, name:n.name||"", value:n.value||"", secure:s, httpOnly:a
}
), e.domain&&(t.domain=e.domain), await chrome.cookies.set(t)
}
return{
success:!0, msg:"ok"
}

}
catch(e){
return console.error("[setCookies] ❌ 设置失败:", e), {
success:!1, error:e.message
}

}

}
async function handleRemoveCookie(e){
try{
if(e.name)await chrome.cookies.remove({
url:e.url, name:e.name
}
);
else if(e.names)for(const t of e.names)await chrome.cookies.remove({
url:e.url, name:t
}
);
else if(e.removeInfos)for(const t of e.removeInfos)await chrome.cookies.remove(t);
return{
success:!0
}

}
catch(e){
return console.error("[removeCookie] ❌ 删除失败:", e), {
success:!1, error:e.message
}

}

}
async function handleGetCookies(e){
try{
const t=await chrome.cookies.getAll({
domain:e.myDomain
}
), r=[];
let s="";
for(let e=0;
e<t.length;
e++){
const a=t[e], n={
name:a.name, value:a.value
}
;
r.push(n), s+=a.name+"="+a.value, e<t.length-1&&(s+=";
")
}
return{
success:!0, cookies:r, cookiesStr:s
}

}
catch(e){
return console.error("[getCookies] ❌ 获取失败:", e), {
success:!1, error:e.message
}

}

}
class FetchManager{
static async fetch(e, t={

}
){
try{
const r=this._findMatchingInterceptor(e), s={
...t.headers, ...r?r.headers:{

}

}
;
return await fetch(e, {
...t, headers:s
}
)
}
catch(e){
throw console.error("[FetchManager] 请求失败:", e), e
}

}
static async fetchWithHeaders(e, t={

}
, r={

}
){
return this.fetch(e, {
...r, headers:{
...r.headers, ...t
}

}
)
}
static async get(e, t={

}
, r={

}
){
const s=new URLSearchParams(t).toString(), a=s?`${
e
}
?${
s
}
`:e, n=await this.fetch(a, {
...r, method:"GET"
}
);
return await n.json()
}
static async post(e, t, r={

}
){
const s=t instanceof FormData, a=await this.fetch(e, {
...r, method:"POST", headers:{
...s?{

}
:{
"Content-Type":"application/json"
}
, ...r.headers
}
, body:s?t:JSON.stringify(t)
}
);
return await a.json()
}
static async downloadFile(e, t={

}
){
const r=await this.fetch(e, t);
return await r.blob()
}
static async uploadFile(e, t, r={

}
, s={

}
){
const a=new FormData;
return Array.isArray(t)?t.forEach((e, t)=>{
a.append(`file${
t
}
`, e)
}
):a.append("file", t), Object.keys(r).forEach(e=>{
a.append(e, r[e])
}
), await this.post(e, a, s)
}
static async fetchWithRetry(e, t={

}
, r=3){
let s;
for(let a=0;
a<r;
a++)try{
return await this.fetch(e, t)
}
catch(e){
s=e, a<r-1&&await new Promise(e=>setTimeout(e, 1e3*(a+1)))
}
throw s
}
static async fetchWithTimeout(e, t={

}
, r=1e4){
const s=new AbortController, a=setTimeout(()=>s.abort(), r);
try{
const r=await this.fetch(e, {
...t, signal:s.signal
}
);
return clearTimeout(a), r
}
catch(e){
if(clearTimeout(a), "AbortError"===e.name)throw new Error(`请求超时 (${
r
}
ms)`);
throw e
}

}
static _findMatchingInterceptor(e){
return null
}
static async handleFetch(e, t, r){
try{
const{
url:t, method:r="GET", data:s, headers:a, params:n, timeout:o, retries:c
}
=e;
let i, l;
if("GET"===r&&n)return l=await FetchManager.get(t, n, {
headers:a
}
), {
success:!0, data:l, status:200
}
;
if("POST"===r&&s)return l=await FetchManager.post(t, s, {
headers:a
}
), {
success:!0, data:l, status:200
}
;
{
i=c?await FetchManager.fetchWithRetry(t, {
method:r, headers:a, body:s
}
, c):o?await FetchManager.fetchWithTimeout(t, {
method:r, headers:a, body:s
}
, o):await FetchManager.fetch(t, {
method:r, headers:a, body:s
}
);
const e=i.headers.get("content-type");
if(e&&e.includes("application/json"))l=await i.json();
else{
l=await i.text();
try{
l=JSON.parse(l)
}
catch(e){

}

}
return{
success:!0, data:l, status:i.status
}

}

}
catch(e){
return console.error("[FetchManager.handleFetch] 请求失败:", e), {
success:!1, error:e.message
}

}

}

}
class SessionStorageManager{
static async set(e, t, r={

}
){
try{
const s={
value:t, timestamp:Date.now(), ...r
}
;
return await chrome.storage.session.set({
[e]:s
}
), {
success:!0
}

}
catch(e){
return console.error("[SessionStorage] 设置失败:", e), {
success:!1, error:e.message
}

}

}
static async get(e, t=null){
try{
const r=(await chrome.storage.session.get(e))[e];
return r?{
success:!0, data:r.value
}
:{
success:!0, data:t
}

}
catch(e){
return console.error("[SessionStorage] 获取失败:", e), {
success:!1, error:e.message, data:t
}

}

}
static async setMultiple(e={

}
){
try{
const t={

}
;
return Object.keys(e).forEach(r=>{
t[r]={
value:e[r], timestamp:Date.now()
}

}
), await chrome.storage.session.set(t), {
success:!0
}

}
catch(e){
return console.error("[SessionStorage] 批量设置失败:", e), {
success:!1, error:e.message
}

}

}
static async getMultiple(e=[]){
try{
const t=await chrome.storage.session.get(e), r={

}
;
return e.forEach(e=>{
r[e]=t[e]?t[e].value:null
}
), {
success:!0, data:r
}

}
catch(e){
return console.error("[SessionStorage] 批量获取失败:", e), {
success:!1, error:e.message
}

}

}
static async remove(e){
try{
return await chrome.storage.session.remove(e), {
success:!0
}

}
catch(e){
return console.error("[SessionStorage] 删除失败:", e), {
success:!1, error:e.message
}

}

}
static async clear(){
try{
return await chrome.storage.session.clear(), {
success:!0
}

}
catch(e){
return console.error("[SessionStorage] 清空失败:", e), {
success:!1, error:e.message
}

}

}
static async getAllKeys(){
try{
const e=await chrome.storage.session.get(null);
return{
success:!0, keys:Object.keys(e)
}

}
catch(e){
return console.error("[SessionStorage] 获取keys失败:", e), {
success:!1, error:e.message
}

}

}
static async setWithExpiry(e, t, r=30){
try{
const s={
value:t, timestamp:Date.now(), expiry:Date.now()+60*r*1e3
}
;
return await chrome.storage.session.set({
[e]:s
}
), {
success:!0
}

}
catch(e){
return console.error("[SessionStorage] 设置失败:", e), {
success:!1, error:e.message
}

}

}
static async getWithExpiry(e){
try{
const t=(await chrome.storage.session.get(e))[e];
return t?t.expiry&&Date.now()>t.expiry?(await this.remove(e), {
success:!0, data:null, expired:!0
}
):{
success:!0, data:t.value, expired:!1
}
:{
success:!0, data:null, expired:!1
}

}
catch(e){
return console.error("[SessionStorage] 获取失败:", e), {
success:!1, error:e.message
}

}

}
static async handleMessage(e, t, r){
const{
action:s, key:a, value:n, keys:o, items:c, expiryMinutes:i, defaultValue:l
}
=e;
let d;
switch(s){
case"set":d=await SessionStorageManager.set(a, n);
break;
case"get":d=await SessionStorageManager.get(a, l);
break;
case"setMultiple":d=await SessionStorageManager.setMultiple(c);
break;
case"getMultiple":d=await SessionStorageManager.getMultiple(o);
break;
case"remove":d=await SessionStorageManager.remove(a);
break;
case"clear":d=await SessionStorageManager.clear();
break;
case"getAllKeys":d=await SessionStorageManager.getAllKeys();
break;
case"setWithExpiry":d=await SessionStorageManager.setWithExpiry(a, n, i);
break;
case"getWithExpiry":d=await SessionStorageManager.getWithExpiry(a);
break;
default:d={
success:!1, error:"未知操作"
}

}
return d
}

}
class IframeManager{
static async injectScriptToAllFrames(tabId, code, options={

}
){
try{
const{
world:world="MAIN"
}
=options;
return await chrome.scripting.executeScript({
target:{
tabId:tabId, allFrames:!0
}
, func:codeStr=>{
try{
eval(codeStr)
}
catch(e){
console.error("[iframe注入] 执行错误:", e)
}

}
, args:[code], world:world
}
), {
success:!0
}

}
catch(e){
return console.error("[IframeManager] 注入失败:", e), {
success:!1, error:e.message
}

}

}
static async injectScriptToFrame(tabId, frameId, code, options={

}
){
try{
const{
world:world="MAIN"
}
=options;
return await chrome.scripting.executeScript({
target:{
tabId:tabId, frameIds:[frameId]
}
, func:codeStr=>{
try{
eval(codeStr)
}
catch(e){
console.error("[iframe注入] 执行错误:", e)
}

}
, args:[code], world:world
}
), {
success:!0
}

}
catch(e){
return console.error("[IframeManager] 注入失败:", e), {
success:!1, error:e.message
}

}

}
static async injectStyleToAllFrames(e, t, r={

}
){
try{
return await chrome.scripting.insertCSS({
target:{
tabId:e, allFrames:!0
}
, css:t
}
), {
success:!0
}

}
catch(e){
return console.error("[IframeManager] 样式注入失败:", e), {
success:!1, error:e.message
}

}

}
static async getAllFrames(e){
try{
return{
success:!0, frames:await chrome.webNavigation.getAllFrames({
tabId:e
}
)
}

}
catch(e){
return console.error("[IframeManager] 获取 iframe 失败:", e), {
success:!1, error:e.message
}

}

}
static async findFrameByUrl(e, t){
try{
return{
success:!0, frames:(await chrome.webNavigation.getAllFrames({
tabId:e
}
)).filter(e=>e.url.includes(t)||new RegExp(t).test(e.url))
}

}
catch(e){
return console.error("[IframeManager] 查找失败:", e), {
success:!1, error:e.message
}

}

}
static async sendMessageToFrame(e, t, r){
try{
return await chrome.tabs.sendMessage(e, r, {
frameId:t
}
), {
success:!0
}

}
catch(e){
return console.error("[IframeManager] 发送消息失败:", e), {
success:!1, error:e.message
}

}

}
static async injectToPageAndFrames(e, t, r={

}
){
try{
return await this.injectScriptToAllFrames(e, t, r), {
success:!0
}

}
catch(e){
return console.error("[IframeManager] 批量注入失败:", e), {
success:!1, error:e.message
}

}

}
static async handleMessage(e, t, r){
const{
action:s, tabId:a, frameId:n, code:o, css:c, urlPattern:i, message:l, options:d={

}

}
=e;
let u;
switch(s){
case"injectToAllFrames":u=await IframeManager.injectScriptToAllFrames(a, o, d);
break;
case"injectToFrame":u=await IframeManager.injectScriptToFrame(a, n, o, d);
break;
case"injectStyleToAllFrames":u=await IframeManager.injectStyleToAllFrames(a, c, d);
break;
case"getAllFrames":u=await IframeManager.getAllFrames(a);
break;
case"findFrameByUrl":u=await IframeManager.findFrameByUrl(a, i);
break;
case"sendMessageToFrame":u=await IframeManager.sendMessageToFrame(a, n, l);
break;
case"injectToPageAndFrames":u=await IframeManager.injectToPageAndFrames(a, o, d);
break;
default:u={
success:!1, error:"未知操作"
}

}
return u
}

}
class FileUploadManager{
static base64ToFile(e, t, r=null){
try{
var s;
const a=e.split(","), n=r||(null===(s=a[0].match(/:(.*?);
/))||void 0===s?void 0:s[1])||"application/octet-stream", o=atob(a[1]||a[0]);
let c=o.length;
const i=new Uint8Array(c);
for(;
c--;
)i[c]=o.charCodeAt(c);
return new File([i], t, {
type:n
}
)
}
catch(e){
throw console.error("[FileUpload] Base64转File失败:", e), e
}

}
static base64ToBlob(e, t="application/octet-stream"){
try{
const r=e.split(","), s=atob(r[1]||r[0]);
let a=s.length;
const n=new Uint8Array(a);
for(;
a--;
)n[a]=s.charCodeAt(a);
return new Blob([n], {
type:t
}
)
}
catch(e){
throw console.error("[FileUpload] Base64转Blob失败:", e), e
}

}
static dataURLToFile(e, t){
return this.base64ToFile(e, t)
}
static createFormData(e, t={

}
){
const r=new FormData;
return Array.isArray(e)?e.forEach((e, t)=>{
r.append(`file${
t
}
`, e)
}
):r.append("file", e), Object.keys(t).forEach(e=>{
r.append(e, t[e])
}
), r
}
static async uploadSingleFile(e, t, r="file", s={

}
){
try{
const a=new FormData;
return a.append(r, t), Object.keys(s).forEach(e=>{
a.append(e, s[e])
}
), {
success:!0, data:await FetchManager.post(e, a)
}

}
catch(e){
return console.error("[FileUpload] 上传失败:", e), {
success:!1, error:e.message
}

}

}
static async uploadMultipleFiles(e, t, r="files", s={

}
){
try{
const a=new FormData;
return t.forEach((e, t)=>{
a.append(`${
r
}
[${
t
}
]`, e)
}
), Object.keys(s).forEach(e=>{
a.append(e, s[e])
}
), {
success:!0, data:await FetchManager.post(e, a)
}

}
catch(e){
return console.error("[FileUpload] 批量上传失败:", e), {
success:!1, error:e.message
}

}

}
static async uploadLargeFile(e, t, r=1048576, s=null){
try{
const a=Math.ceil(t.size/r);
for(let n=0;
n<a;
n++){
const o=n*r, c=Math.min(o+r, t.size), i=t.slice(o, c), l=new FormData;
l.append("chunk", i), l.append("chunkIndex", n), l.append("totalChunks", a), l.append("filename", t.name), await FetchManager.post(e, l), s&&s({
loaded:n+1, total:a, progress:Math.round((n+1)/a*100)
}
)
}
return{
success:!0
}

}
catch(e){
return console.error("[FileUpload] 分片上传失败:", e), {
success:!1, error:e.message
}

}

}
static getFileInfo(e){
return{
name:e.name, size:e.size, type:e.type, lastModified:e.lastModified, sizeInMB:(e.size/1048576).toFixed(2)
}

}
static validateFile(e, t={

}
){
const{
maxSize:r=10485760, allowedTypes:s=[], allowedExtensions:a=[]
}
=t;
if(e.size>r)return{
valid:!1, error:`文件大小超过限制 (${
(r/1048576).toFixed(2)
}
MB)`
}
;
if(s.length>0&&!s.includes(e.type))return{
valid:!1, error:`不支持的文件类型: ${
e.type
}
`
}
;
if(a.length>0){
const t="."+e.name.split(".").pop().toLowerCase();
if(!a.includes(t))return{
valid:!1, error:`不支持的文件扩展名: ${
t
}
`
}

}
return{
valid:!0
}

}
static async handleMessage(e, t, r){
const{
action:s, url:a, base64:n, filename:o, mimeType:c, file:i, files:l, fieldName:d, extraData:u, chunkSize:m
}
=e;
let h;
switch(s){
case"base64ToFile":try{
const e=FileUploadManager.base64ToFile(n, o, c);
h={
success:!0, file:FileUploadManager.getFileInfo(e)
}

}
catch(e){
h={
success:!1, error:e.message
}

}
break;
case"uploadSingle":const t=FileUploadManager.base64ToFile(i.base64, i.name, i.type);
h=await FileUploadManager.uploadSingleFile(a, t, d, u);
break;
case"uploadMultiple":const r=l.map(e=>FileUploadManager.base64ToFile(e.base64, e.name, e.type));
h=await FileUploadManager.uploadMultipleFiles(a, r, d, u);
break;
case"uploadLarge":const s=FileUploadManager.base64ToFile(i.base64, i.name, i.type);
h=await FileUploadManager.uploadLargeFile(a, s, m);
break;
case"validate":const g=FileUploadManager.base64ToFile(i.base64, i.name, i.type);
h=FileUploadManager.validateFile(g, e.options);
break;
default:h={
success:!1, error:"未知操作"
}

}
return h
}

}
async function handleMessage(request, sender, sendResponse){
const{
type:type, cmd:cmd, data:data
}
=request, messageType=cmd||type;
try{
switch(messageType){
case"start":const startResult=await moduleLoaderManager.handleStart(request, sender);
return startResult;
case"http_data":const result=await fetchCorsData(data.requestUrl);
return result;
case"get_current_cookies":return new Promise(e=>{
chrome.cookies.getAll({
url:data.url
}
, t=>{
e({
args:t
}
)
}
)
}
);
case"get_storage":return new Promise(e=>{
chrome.storage.sync.get(data, t=>{
e(t)
}
)
}
);
case"set_storage":return new Promise(e=>{
chrome.storage.sync.set(data, ()=>{
e({
msg:"ok", success:!0
}
)
}
)
}
);
case"storage":try{
const{
action:e, keys:t
}
=request;
let r;
switch(e){
case"remove":r=await new Promise(e=>{
chrome.storage.sync.remove(t, ()=>{
e({
success:!0
}
)
}
)
}
);
break;
case"clear":r=await new Promise(e=>{
chrome.storage.sync.clear(()=>{
e({
success:!0
}
)
}
)
}
);
break;
default:r={
success:!1, error:"未知的 Storage 操作"
}

}
return r
}
catch(e){
return{
success:!1, error:e.message
}

}
case"get_manifest_version":const manifest=chrome.runtime.getManifest();
return{
data:manifest.version
}
;
case"open_url":return chrome.tabs.create({
url:data[0]
}
), {
success:!0
}
;
case"ajax_data":const ajaxResult=await Utils.ajaxData(data[0]);
return{
data:ajaxResult
}
;
case"inject_script_to_main_world":try{
const tabId=sender.tab.id;
return await chrome.scripting.executeScript({
target:{
tabId:tabId
}
, world:"MAIN", func:function(code){
try{
eval(code)
}
catch(e){
console.error("[KDCM拦截器-Inject] 执行错误:", e)
}

}
, args:[request.code]
}
), {
success:!0
}

}
catch(e){
return console.error("[Service Worker] 注入脚本失败:", e), {
success:!1, error:e.message
}

}
case"get_text_data":const textData=await Utils.getUrlTextData(data[0]);
return{
data:textData
}
;
case"get_data":const getOptions=data[1]||{

}
, getData=await Utils.getData(data[0], getOptions);
return{
data:getData
}
;
case"post_data":const postOptions=data[1]||{

}
, postData=await Utils.postData(data[0], postOptions);
return{
data:postData
}
;
case"run_in_background":return{
error:"不支持 eval"
}
;
case"get_cookies_str":return new Promise(e=>{
chrome.cookies.getAll({
url:data
}
, t=>{
let r="";
for(let e=0;
e<t.length;
e++)r+=t[e].name+"="+t[e].value+";
 ";
e({
data:r
}
)
}
)
}
);
case"all_in_background":return{
error:"不支持 eval"
}
;
case"indexeddb_set":return await IndexedDBManager.setItem(data);
case"indexeddb_get":return await IndexedDBManager.getItem(data);
case"indexeddb_remove":return await IndexedDBManager.removeItem(data);
case"indexeddb_clear":return await IndexedDBManager.clear();
case"indexeddb_getAllKeys":return await IndexedDBManager.getAllKeys();
case"indexeddb_getStats":return await IndexedDBManager.getStats();
case"indexeddb_cleanExpired":return await IndexedDBManager.cleanExpired();
case"indexeddb_setMultiple":return await IndexedDBManager.setMultiple(data);
case"interceptor_store_data":try{
const e=data, t=`interceptor_${
e.platform
}
_${
e.ruleKey
}
_${
e.itemId
}
`, r=e.ttl?Math.ceil(e.ttl/6e4):5, s=await IndexedDBManager.setItem({
key:t, value:e, expireMinutes:r
}
);
return s.success||console.error("[KDCM拦截器-SW-存储] ❌ 保存失败:", s.error), s
}
catch(e){
return console.error("[KDCM拦截器-SW-存储] 异常:", e), {
success:!1, error:e.message
}

}
case"interceptor_get_data":try{
const{
platform:e, ruleKey:t, itemId:r
}
=data, s=`interceptor_${
e
}
_${
t
}
_${
r
}
`, a=await IndexedDBManager.getItem({
key:s
}
);
return a.success&&a.data, a
}
catch(e){
return console.error("[KDCM拦截器-SW-存储] 异常:", e), {
success:!1, error:e.message
}

}
case"add_request_header_interceptor":return await interceptorManager.ensureInitialized(), await interceptorManager.addInterceptor(data);
case"remove_request_header_interceptor":return await interceptorManager.ensureInitialized(), await interceptorManager.removeInterceptor(data.id);
case"update_request_header_interceptor":return await interceptorManager.ensureInitialized(), await interceptorManager.updateInterceptor(data.id, data.updates);
case"toggle_request_header_interceptor":return await interceptorManager.ensureInitialized(), await interceptorManager.toggleInterceptor(data.id, data.enabled);
case"list_request_header_interceptors":return await interceptorManager.ensureInitialized(), {
success:!0, interceptors:interceptorManager.listInterceptors()
}
;
case"has_request_header_interceptor":return await interceptorManager.ensureInitialized(), {
success:!0, exists:interceptorManager.hasInterceptor(data.id)
}
;
case"clear_all_request_header_interceptors":return await interceptorManager.ensureInitialized(), await interceptorManager.clearAll();
case"check_config_update":try{
return await configUpdateManager.checkAndUpdateAll(), {
success:!0
}

}
catch(e){
return console.error("[配置管理器] 检查配置失败:", e), {
success:!1, error:e.message
}

}
case"force_update_config":try{
return await configUpdateManager.init(), {
success:!0
}

}
catch(e){
return console.error("[配置管理器] 强制更新失败:", e), {
success:!1, error:e.message
}

}
case"clear_cache_and_refresh":try{
const e=await configUpdateManager.clearCacheAndRefresh(!0);
return e
}
catch(e){
return console.error("[配置管理器] 清除缓存失败:", e), {
success:!1, message:"清除缓存失败: "+e.message
}

}
case"setCookies":return await handleSetCookies(request.data||request);
case"removeCookie":return await handleRemoveCookie(request);
case"getCookies":return await handleGetCookies(request);
case"chrome_tabs_call":return await handleChromeTabsCall(request, sender);
case"copy_text":return await handleCopyText(request, sender);
case"insert_local_style":case"insert_code_style":case"insert_cdn_style":case"inject_local_script":case"inject_code_script":case"inject_cdn_script":return await handleUtilsMethods(messageType, data, sender);
case"pdd_set_hijack_flag":return handlePddSetHijackFlag(data, sender);
case"pdd_clear_hijack_flag":return handlePddClearHijackFlag(sender);
case"inject_dependencies":return await handleInjectDependencies(sender);
case"check_injected":return handleCheckInjected(sender);
case"verify_dependencies":return await handleVerifyDependencies(sender);
case"inject_main_world":return await handleInjectMainWorld(request, sender);
case"sessionStorage":return await SessionStorageManager.handleMessage(request, sender, null);
case"chromeStorage":const{
action:storageAction2, storageType:storageType="sync", key:storageKey, value:storageValue, defaultValue:storageDefault, items:storageItems, keys:storageKeys2
}
=request;
let storageResult;
const storage="local"===storageType?chrome.storage.local:chrome.storage.sync;
switch(storageAction2){
case"set":storageResult=await new Promise(e=>{
storage.set({
[storageKey]:storageValue
}
, ()=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0
}
)
}
)
}
);
break;
case"get":storageResult=await new Promise(e=>{
storage.get([storageKey], t=>{
if(chrome.runtime.lastError)e({
success:!1, error:chrome.runtime.lastError.message
}
);
else{
const r=void 0!==t[storageKey]?t[storageKey]:storageDefault;
e({
success:!0, data:r
}
)
}

}
)
}
);
break;
case"setMultiple":storageResult=await new Promise(e=>{
storage.set(storageItems, ()=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0
}
)
}
)
}
);
break;
case"getMultiple":storageResult=await new Promise(e=>{
storage.get(storageKeys2, t=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0, data:t
}
)
}
)
}
);
break;
case"getAll":storageResult=await new Promise(e=>{
storage.get(null, t=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0, data:t
}
)
}
)
}
);
break;
case"remove":storageResult=await new Promise(e=>{
const t=Array.isArray(storageKeys2)?storageKeys2:[storageKey];
storage.remove(t, ()=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0
}
)
}
)
}
);
break;
case"clear":storageResult=await new Promise(e=>{
storage.clear(()=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0
}
)
}
)
}
);
break;
case"getAllKeys":storageResult=await new Promise(e=>{
storage.get(null, t=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0, data:Object.keys(t)
}
)
}
)
}
);
break;
case"getBytesInUse":storageResult=await new Promise(e=>{
storage.getBytesInUse(storageKeys2||null, t=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0, data:t
}
)
}
)
}
);
break;
default:storageResult={
success:!1, error:"未知的 Chrome Storage 操作"
}

}
return storageResult;
case"cookie":const{
action:cookieAction, domain:domain, name:name, url:cookieUrl, details:details, cookieList:cookieList
}
=request;
let cookieResult;
switch(cookieAction){
case"getAll":cookieResult=await new Promise(e=>{
const t=domain.startsWith("http")?domain:`https://${
domain.replace(/^\./, "")
}
`;
chrome.cookies.getAll({
url:t
}
, t=>{
e({
success:!0, data:t
}
)
}
)
}
);
break;
case"getString":cookieResult=await new Promise(e=>{
const t=domain.startsWith("http")?domain:`https://${
domain.replace(/^\./, "")
}
`;
chrome.cookies.getAll({
url:t
}
, t=>{
let r="";
for(let e=0;
e<t.length;
e++)r+=t[e].name+"="+t[e].value+";
 ";
e({
success:!0, data:r.trim()
}
)
}
)
}
);
break;
case"get":cookieResult=await new Promise(e=>{
const t=domain.startsWith("http")?domain:`https://${
domain.replace(/^\./, "")
}
`;
chrome.cookies.get({
url:t, name:name
}
, t=>{
e({
success:!0, data:t
}
)
}
)
}
);
break;
case"set":cookieResult=await new Promise(e=>{
chrome.cookies.set(details, t=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0, data:t
}
)
}
)
}
);
break;
case"remove":cookieResult=await new Promise(e=>{
chrome.cookies.remove({
url:cookieUrl, name:name
}
, t=>{
chrome.runtime.lastError?e({
success:!1, error:chrome.runtime.lastError.message
}
):e({
success:!0, data:t
}
)
}
)
}
);
break;
case"removeAll":cookieResult=await new Promise(e=>{
const t=domain.startsWith("http")?domain:`https://${
domain.replace(/^\./, "")
}
`;
chrome.cookies.getAll({
url:t
}
, async r=>{
const s=r.map(e=>new Promise(r=>{
chrome.cookies.remove({
url:t, name:e.name
}
, r)
}
));
await Promise.all(s), e({
success:!0, data:{
removed:r.length
}

}
)
}
)
}
);
break;
case"setBatch":cookieResult=await new Promise(e=>{
const t=cookieList.map(e=>new Promise(t=>{
chrome.cookies.set(e, t)
}
));
Promise.all(t).then(t=>{
e({
success:!0, data:t
}
)
}
)
}
);
break;
default:cookieResult={
success:!1, error:"未知的 Cookie 操作"
}

}
return cookieResult;
case"iframe":return await IframeManager.handleMessage(request, sender, null);
case"fileUpload":return await FileUploadManager.handleMessage(request, sender, null);
case"fetch":try{
const{
url:e, method:t="GET", params:r, data:s, retries:a, timeout:n, headers:o, ...c
}
=request;
let i;
if("GET"===t&&r)return i=await FetchManager.get(e, r, {
headers:o, ...c
}
), {
success:!0, data:i, status:200
}
;
if("POST"===t&&s)return i=await FetchManager.post(e, s, {
headers:o, ...c
}
), {
success:!0, data:i, status:200
}
;
{
let r;
r=a?await FetchManager.fetchWithRetry(e, {
method:t, headers:o, body:s, ...c
}
, a):n?await FetchManager.fetchWithTimeout(e, {
method:t, headers:o, body:s, ...c
}
, n):await FetchManager.fetch(e, {
method:t, headers:o, body:s, ...c
}
);
const l=r.headers.get("content-type");
if(l&&l.includes("application/json"))i=await r.json();
else{
i=await r.text();
try{
i=JSON.parse(i)
}
catch(e){

}

}
return{
success:!0, data:i, status:r.status
}

}

}
catch(e){
return console.error("[Fetch] 请求失败:", e), {
success:!1, error:e.message
}

}
case"Browser_axios_blob":try{
let e;
if(!data&&request.config)e=request.config;
else if("string"==typeof data)e={
url:data
}
;
else if(data&&data.config)e=data.config;
else{
if(!data||!data.url)return console.error("[Browser_axios_blob] 无法解析配置，data:", data, "request:", request), {
success:!1, error:"缺少 URL 参数，请检查传参格式"
}
;
e=data
}
const{
url:t, method:r="GET", headers:s={

}

}
=e;
if(!t)return console.error("[Browser_axios_blob] URL 为空，config:", e), {
success:!1, error:"URL 不能为空"
}
;
const a=await fetch(t, {
method:r, headers:s
}
);
if(!a.ok)return{
success:!1, error:`HTTP ${
a.status
}
`
}
;
const n=await a.blob(), o=await new Promise((e, t)=>{
const r=new FileReader;
r.onload=()=>e(r.result), r.onerror=t, r.readAsDataURL(n)
}
);
return{
success:!0, data:o
}

}
catch(e){
return console.error("[Browser_axios_blob] ❌ 下载失败:", e), console.error("[Browser_axios_blob] 错误堆栈:", e.stack), {
success:!1, error:e.message
}

}
case"chrome_api_call":try{
const{
api:e, params:t=[], options:r={

}

}
=request;
if(!e||"string"!=typeof e)return{
success:!1, error:"API 路径不能为空"
}
;
if(!Array.isArray(t))return{
success:!1, error:"params 必须是数组"
}
;
const s=e.split(".");
let a=chrome, n="chrome";
for(let e=0;
e<s.length-1;
e++){
const t=s[e];
if(!a[t])return{
success:!1, error:`API 路径无效: ${
n
}
.${
t
}
 不存在`
}
;
a=a[t], n+=`.${
t
}
`
}
const o=s[s.length-1], c=a[o];
if("function"!=typeof c)return{
success:!1, error:`API 方法不存在或不是函数: ${
e
}
`
}
;
const i=await new Promise((e, r)=>{
try{
const s=[...t, t=>{
chrome.runtime.lastError?r(new Error(chrome.runtime.lastError.message)):e(t)
}
];
c.apply(a, s)
}
catch(s){
try{
const r=c.apply(a, t);
e(r)
}
catch(e){
r(e)
}

}

}
);
return{
success:!0, data:i
}

}
catch(e){
return console.error("[Service Worker] Chrome API 调用失败:", e), {
success:!1, error:e.message
}

}
case"chrome_api_batch_call":try{
const{
calls:e
}
=request;
if(!Array.isArray(e))return{
success:!1, error:"calls 必须是数组"
}
;
const t=await Promise.allSettled(e.map(async e=>{
const{
api:t, params:r=[], options:s={

}

}
=e, a=t.split(".");
let n=chrome;
for(let e=0;
e<a.length-1;
e++){
const r=a[e];
if(!n[r])throw new Error(`API 路径无效: ${
t
}
`);
n=n[r]
}
const o=a[a.length-1], c=n[o];
if("function"!=typeof c)throw new Error(`API 方法不存在: ${
t
}
`);
return await new Promise((e, t)=>{
try{
const s=[...r, r=>{
chrome.runtime.lastError?t(new Error(chrome.runtime.lastError.message)):e(r)
}
];
c.apply(n, s)
}
catch(s){
try{
const t=c.apply(n, r);
e(t)
}
catch(e){
t(e)
}

}

}
)
}
)), r=t.map((t, r)=>"fulfilled"===t.status?{
success:!0, data:t.value, api:e[r].api
}
:{
success:!1, error:t.reason.message, api:e[r].api
}
);
return{
success:!0, results:r
}

}
catch(e){
return console.error("[Service Worker] 批量调用失败:", e), {
success:!1, error:e.message
}

}
case"fetch_request":return await handleFetchRequest(request);
case"proxy_api_request":return await handleProxyApiRequest(request);
case"execute_code_in_main_world":try{
const e=sender.tab.id, t=request.code, r=await chrome.scripting.executeScript({
target:{
tabId:e
}
, world:"MAIN", func:function(e){
try{
return new(0, Object.getPrototypeOf(async function(){

}
).constructor)(e)().then(e=>({
success:!0, result:e
}
)).catch(e=>({
success:!1, error:e.message
}
))
}
catch(e){
return{
success:!1, error:e.message
}

}

}
, args:[t]
}
);
return r&&r[0]&&r[0].result?r[0].result:{
success:!1, error:"执行失败，无返回结果"
}

}
catch(e){
return console.error("[Service Worker] 代码执行失败:", e), {
success:!1, error:e.message
}

}
default:return{
error:"未知的消息类型"
}

}

}
catch(e){
return console.error("处理消息失败:", e), {
error:e.message
}

}

}
async function handleChromeTabsCall(e, t){
const r=e.method, s=e.args||[];
try{
let e;
switch(r){
case"query":e=await new Promise(e=>{
chrome.tabs.query(s[0]||{

}
, t=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:t
}
)
}
)
}
);
break;
case"create":e=await new Promise(e=>{
chrome.tabs.create(s[0]||{

}
, t=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:t
}
)
}
)
}
);
break;
case"update":const a=s[0], n=s[1]||{

}
;
e=await new Promise(e=>{
null==a?chrome.tabs.update(n, t=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:t
}
)
}
):chrome.tabs.update(a, n, t=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:t
}
)
}
)
}
);
break;
case"remove":e=await new Promise(e=>{
chrome.tabs.remove(s[0], ()=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:!0
}
)
}
)
}
);
break;
case"getCurrent":const o=t.tab;
e=o?{
result:o
}
:{
error:"无法获取当前标签页"
}
;
break;
case"sendMessage":const c=s[0], i=s[1];
e=await new Promise(e=>{
chrome.tabs.sendMessage(c, i, t=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:t
}
)
}
)
}
);
break;
case"reload":const l=s[0], d=s[1];
e=await new Promise(e=>{
null==l?d?chrome.tabs.reload(d, ()=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:!0
}
)
}
):chrome.tabs.reload(()=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:!0
}
)
}
):d?chrome.tabs.reload(l, d, ()=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:!0
}
)
}
):chrome.tabs.reload(l, ()=>{
chrome.runtime.lastError?e({
error:chrome.runtime.lastError.message
}
):e({
result:!0
}
)
}
)
}
);
break;
default:e={
error:`不支持的 tabs 方法: ${
r
}
`
}

}
return e
}
catch(e){
return console.error(`[V3 SW] chrome.tabs.${
r
}
 异常:`, e), {
error:e.message
}

}

}
async function handleCopyText(e, t){
try{
var r;
const s=null===(r=t.tab)||void 0===r?void 0:r.id;
if(!s)return{
success:!1, error:"无法获取 tabId"
}
;
const a=e.text||e.data;
return await chrome.scripting.executeScript({
target:{
tabId:s
}
, func:e=>{
const t=document.createElement("textarea");
t.value=e, t.style.position="fixed", t.style.opacity="0", document.body.appendChild(t), t.select();
const r=document.execCommand("copy");
return document.body.removeChild(t), r
}
, args:[a], world:"MAIN"
}
), {
success:!0
}

}
catch(e){
return console.error("[V3] 复制文本失败:", e), {
success:!1, error:e.message
}

}

}
async function handleUtilsMethods(e, t, r){
if("function"==typeof Utils[e]){
var s;
const a=null===(s=r.tab)||void 0===s?void 0:s.id;
if(!a)return console.error(`[V3] ❌ 无法获取 tabId for ${
e
}
`), {
error:"无法获取 tabId"
}
;
const n=Array.isArray(t)?t:[t];
if(0===n.length)return{
code:0
}
;
const o=[];
for(let t=0;
t<n.length;
t++)o.push(Utils[e](n[t], a));
const c=await Promise.all(o);
return c.filter(e=>"ok"===e).length, {
code:c.length
}

}
return console.error(`[V3] ❌ 未知的操作类型: ${
e
}
`), {
error:"无效的操作"
}

}
function handlePddSetHijackFlag(e, t){
var r;
const s=null===(r=t.tab)||void 0===r?void 0:r.id;
return s?(hijackFlags[s]={
needHijack:!0, goodsDetail:e.goodsDetail, timestamp:Date.now()
}
, {
success:!0
}
):(console.error("[V3 PDD] ❌ 无法获取 tabId"), {
success:!1, error:"无法获取 tabId"
}
)
}
function handlePddClearHijackFlag(e){
var t;
const r=null===(t=e.tab)||void 0===t?void 0:t.id;
return r&&hijackFlags[r]&&delete hijackFlags[r], {
success:!0
}

}
async function handleInjectDependencies(e){
var t, r;
const s=null===(t=e.tab)||void 0===t?void 0:t.id;
if(!s)return{
success:!1, error:"无法获取 tabId"
}
;
if(null!==(r=injectionStatus[s])&&void 0!==r&&r.dependencies)return{
success:!0, alreadyInjected:!0
}
;
try{
var a;
const e=(null===(a=(await chrome.scripting.executeScript({
target:{
tabId:s, allFrames:!1
}
, world:"MAIN", func:()=>({
hasJQuery:"undefined"!=typeof jQuery||"undefined"!=typeof $, hasVue:"undefined"!=typeof Vue, hasElement:"undefined"!=typeof ELEMENT, hasMoment:"undefined"!=typeof moment, jQueryVersion:"undefined"!=typeof $&&$.fn?$.fn.jquery:"unknown"
}
)
}
))[0])||void 0===a?void 0:a.result)||{

}
;
return e.hasJQuery||(await chrome.scripting.executeScript({
target:{
tabId:s, allFrames:!1
}
, world:"MAIN", files:["source/jquery.js"]
}
), await new Promise(e=>setTimeout(e, 200))), e.hasVue||(await chrome.scripting.executeScript({
target:{
tabId:s, allFrames:!1
}
, world:"MAIN", files:["source/vue.js"]
}
), await new Promise(e=>setTimeout(e, 200))), e.hasElement||(await chrome.scripting.executeScript({
target:{
tabId:s, allFrames:!1
}
, world:"MAIN", files:["source/Element/index.js"]
}
), await new Promise(e=>setTimeout(e, 200))), e.hasMoment||(await chrome.scripting.executeScript({
target:{
tabId:s, allFrames:!1
}
, world:"MAIN", files:["source/Moment/index.js"]
}
), await new Promise(e=>setTimeout(e, 200))), await chrome.scripting.executeScript({
target:{
tabId:s, allFrames:!1
}
, world:"MAIN", func:()=>({
jQuery:"undefined"!=typeof jQuery, $:"undefined"!=typeof $, Vue:"undefined"!=typeof Vue, ELEMENT:"undefined"!=typeof ELEMENT, moment:"undefined"!=typeof moment
}
)
}
), injectionStatus[s]||(injectionStatus[s]={

}
), injectionStatus[s].dependencies=!0, {
success:!0
}

}
catch(e){
return console.error("[V3] ❌ 依赖库注入失败:", e), {
success:!1, error:e.message
}

}

}
function handleCheckInjected(e){
var t, r, s;
const a=null===(t=e.tab)||void 0===t?void 0:t.id;
return a?{
injected:!0===(null===(r=injectionStatus[a])||void 0===r?void 0:r.mainCode), dependencies:!0===(null===(s=injectionStatus[a])||void 0===s?void 0:s.dependencies)
}
:{
injected:!1
}

}
async function handleVerifyDependencies(e){
var t;
const r=null===(t=e.tab)||void 0===t?void 0:t.id;
if(!r)return{
success:!1, missing:["无法获取 tabId"]
}
;
try{
var s;
const e=(null===(s=(await chrome.scripting.executeScript({
target:{
tabId:r, allFrames:!1
}
, world:"MAIN", func:()=>{
const e=[], t={

}
;
return"undefined"==typeof jQuery&&"undefined"==typeof $?(e.push("jQuery"), t.jQuery=!1):t.jQuery=!0, "undefined"==typeof Vue?(e.push("Vue"), t.Vue=!1):t.Vue=!0, "undefined"==typeof ELEMENT?(e.push("Element UI"), t.ElementUI=!1):t.ElementUI=!0, "undefined"==typeof moment?(e.push("Moment.js"), t.Moment=!1):t.Moment=!0, {
success:0===e.length, missing:e, loaded:t
}

}

}
))[0])||void 0===s?void 0:s.result)||{
success:!1, missing:["验证失败"]
}
;
return e.success||(console.error("[V3] ❌ 依赖库验证失败，缺失:", e.missing), console.error("[V3] 已加载:", e.loaded)), e
}
catch(e){
return console.error("[V3] ❌ 依赖库验证异常:", e), {
success:!1, missing:["验证异常: "+e.message]
}

}

}
async function handleInjectMainWorld(request, sender){
var _sender$tab8;
const injectTabId=null===(_sender$tab8=sender.tab)||void 0===_sender$tab8?void 0:_sender$tab8.id;
if(!injectTabId)return{
success:!1, error:"无法获取 tabId"
}
;
const codeToInject=request.code||request.data;
if(!codeToInject)return{
success:!1, error:"代码为空"
}
;
try{
return await chrome.scripting.executeScript({
target:{
tabId:injectTabId
}
, world:"MAIN", func:codeStr=>{
try{
const e=new Function(codeStr);
e()
}
catch(e){
console.error("[V3 SW] ❌ 代码执行失败:", e);
try{
eval(codeStr)
}
catch(e){
console.error("[V3 SW] ❌ eval 也失败:", e)
}

}

}
, args:[codeToInject]
}
), {
success:!0
}

}
catch(e){
return{
success:!1, error:e.message
}

}

}
async function handleFetchRequest(e){
try{
const{
url:t, method:r="GET", headers:s={

}
, body:a, params:n, credentials:o
}
=e;
let c=t;
n&&Object.keys(n).length>0&&(c=`${
t
}
?${
new URLSearchParams(n).toString()
}
`);
const i={
method:r, headers:s
}
;
void 0!==o&&(i.credentials=o), a&&"GET"!==r&&"HEAD"!==r&&("object"!=typeof a||a instanceof FormData?i.body=a:(i.body=JSON.stringify(a), s["Content-Type"]||(i.headers["Content-Type"]="application/json")));
const l=await fetch(c, i), d=l.headers.get("content-type");
let u;
return u=d&&d.includes("application/json")?await l.json():await l.text(), {
success:!0, data:u, status:l.status, statusText:l.statusText, headers:Object.fromEntries(l.headers.entries())
}

}
catch(e){
return console.error("[Service Worker] fetch_request 失败:", e), {
success:!1, error:e.message
}

}

}
async function handleProxyApiRequest(e){
try{
const{
apiConfig:t
}
=e;
if(!t||!t.url)return{
success:!1, error:"缺少 API 配置或 URL"
}
;
const{
method:r="POST", url:s, data:a, needAuth:n=!1
}
=t, o=AppConfig.apiHost||"https://jun.frp.koudai89.com", c=s.startsWith("http")?s:o+s, i={
"Content-Type":"application/json"
}
;
if(n)try{
const e=await new Promise(e=>{
chrome.storage.local.get(["cj-user-token", "cj-plugin-token"], t=>{
e(t)
}
)
}
), t=e["cj-user-token"]||"", r=e["cj-plugin-token"]||"";
t&&(i["user-token"]=t), r&&(i["tools-plugin-token"]=r)
}
catch(e){

}
const l={
method:r.toUpperCase(), headers:i
}
;
["POST", "PUT", "PATCH"].includes(l.method)&&a&&(l.body=JSON.stringify(a));
const d=await fetch(c, l);
let u;
const m=d.headers.get("content-type");
if(m&&m.includes("application/json"))u=await d.json();
else{
u=await d.text();
try{
u=JSON.parse(u)
}
catch(e){

}

}
return{
success:!0, data:u, status:d.status, statusText:d.statusText
}

}
catch(e){
return console.error("[Service Worker] ❌ API 代理请求失败:", e), {
success:!1, error:e.message
}

}

}
async function transformRequestBodyWithTimeout(e, t, r, s=1e4){
try{
await chrome.tabs.get(e)
}
catch(t){
throw console.error("[transformRequestBodyWithTimeout] ❌ Tab 不存在或无法访问:", t.message), new Error(`Tab ${
e
}
 不存在或无法访问: ${
t.message
}
`)
}
return Promise.race([new Promise((s, a)=>{
chrome.tabs.sendMessage(e, {
type:"pdd_transform_request_body", requestBody:t, goodsDetail:r
}
, e=>{
chrome.runtime.lastError?(console.error("[transformRequestBodyWithTimeout] ❌ 消息发送失败:", chrome.runtime.lastError.message), a(new Error(chrome.runtime.lastError.message))):e&&e.success?s(e.requestBody):(console.error("[transformRequestBodyWithTimeout] ❌ 转换失败:", (null==e?void 0:e.error)||"未知错误"), a(new Error((null==e?void 0:e.error)||"数据转换失败")))
}
)
}
), new Promise((e, t)=>setTimeout(()=>{
console.error("[transformRequestBodyWithTimeout] ❌ 超时"), t(new Error("数据转换超时"))
}
, s))])
}
async function sendProxyRequestWithRetry(e, t=2){
let r=null;
for(let n=0;
n<t;
n++)try{
var s, a;
const t=await fetch("https://safe.koudai89.com/plugin/api/move/proxyRequest", {
method:"POST", headers:{
"Content-Type":"application/json"
}
, body:JSON.stringify(e)
}
), r=await t.json();
return(null==r||null===(s=r.data)||void 0===s?void 0:s.success)?{
success:!0, status:t.status, result:r
}
:{
success:!1, status:t.status, error_msg:(null==r||null===(a=r.data)||void 0===a?void 0:a.error_msg)||"未知错误", result:r
}

}
catch(e){
if(r=e, console.error(`[V3 PDD] ❌ 代理请求异常 (尝试 ${
n+1
}
/${
t
}
):`, e.message), console.error("[V3 PDD] 错误堆栈:", e.stack), n<t-1){
const e=3e3*(n+1);
await new Promise(t=>setTimeout(t, e))
}

}
throw r||new Error("代理请求失败")
}
async function updateGoodsDetailInLocalStorage(e, t){
let r=!1, s=!1;
try{
var a;
const n=JSON.stringify(t), o=btoa(unescape(encodeURIComponent(n))), c=await chrome.scripting.executeScript({
target:{
tabId:e
}
, func:e=>{
try{
var t=decodeURIComponent(escape(atob(e)));
return localStorage.setItem("goodsDetail", t), !0
}
catch(e){
return console.error("❌ [V3 PDD] 更新 localStorage 失败:", e), !1
}

}
, args:[o], world:"MAIN"
}
);
r=!(!c||!0!==(null===(a=c[0])||void 0===a?void 0:a.result))||await new Promise(r=>{
chrome.tabs.sendMessage(e, {
type:"pdd_update_goods_detail", data:t
}
, e=>{
chrome.runtime.lastError?r(!1):r(!0)
}
)
}
);
try{
s=await new Promise(r=>{
chrome.tabs.sendMessage(e, {
type:"pdd_save_to_indexeddb", data:t
}
, e=>{
chrome.runtime.lastError?r(!1):e&&e.success?r(!0):r(!1)
}
)
}
)
}
catch(e){

}
return r||s
}
catch(e){
return console.error("[V3 PDD] ❌ 更新数据失败:", e), !1
}

}
function registerPddInterceptor(){
chrome.webRequest&&chrome.webRequest.onBeforeRequest&&chrome.webRequest.onBeforeRequest.addListener(function(e){
if(e.tabId<0)return{

}
;
if(processingTabIds.has(e.tabId))return{

}
;
const t=hijackFlags[e.tabId];
if(!t||!t.needHijack)return{

}
;
if(Date.now()-t.timestamp>3e5)return delete hijackFlags[e.tabId], {

}
;
delete hijackFlags[e.tabId], processingTabIds.add(e.tabId);
const r=t.goodsDetail;
return(async()=>{
try{
if(!e.requestBody)return void console.error("[V3 PDD] ❌ details.requestBody 为 undefined");
if(!e.requestBody.raw)return void console.error("[V3 PDD] ❌ details.requestBody.raw 为 undefined");
if(!e.requestBody.raw[0])return void console.error("[V3 PDD] ❌ details.requestBody.raw[0] 为 undefined");
const a=new TextDecoder("utf-8").decode(new Uint8Array(e.requestBody.raw[0].bytes));
let n=JSON.parse(a), o=null;
try{
o=await transformRequestBodyWithTimeout(e.tabId, n, r, 3e4), o&&"object"==typeof o&&(n=o)
}
catch(e){

}
await new Promise(e=>setTimeout(e, 2e3));
let c="";
try{
c=(await chrome.cookies.getAll({
url:"https://mms.pinduoduo.com"
}
)).map(e=>`${
e.name
}
=${
e.value
}
`).join(";
 ")
}
catch(e){

}
const i={
method:"POST", url:e.url, data:n, headers:{
"User-Agent":navigator.userAgent, "Content-Type":"application/json", "Cache-Control":"max-age=0", "Anti-Content":r.anti_content||"", cookie:c
}

}
;
let l=null;
try{
l=await sendProxyRequestWithRetry(i, 2)
}
catch(e){
console.error("[V3 PDD] ❌ 代理请求失败:", e.message), l={
success:!1, error:e.message
}

}
const d=l&&!0===l.success;
var t, s;
r.fill_price_complete=d, await updateGoodsDetailInLocalStorage(e.tabId, r), await new Promise(e=>setTimeout(e, 500)), d?chrome.tabs.reload(e.tabId):(console.error("[V3 PDD] ========== ❌ 拦截处理失败，不刷新页面 =========="), console.error("[V3 PDD] 错误信息:", (null===(t=l)||void 0===t?void 0:t.error_msg)||(null===(s=l)||void 0===s?void 0:s.error)||"未知错误"))
}
catch(e){
console.error("[V3 PDD] ========== ❌ 拦截处理失败 =========="), console.error("[V3 PDD] 错误信息:", e), console.error("[V3 PDD] 错误堆栈:", e.stack)
}
finally{
processingTabIds.delete(e.tabId)
}

}
)(), {

}

}
, {
urls:["https://mms.pinduoduo.com/glide/mms/goodsCommit/action/edit*"]
}
, ["requestBody"])
}
const HEADER_PREFIX="kdcm-header-", BASE_RULE_ID=1e4, activeRules=new Map;
function generateRuleId(){
const e=Date.now()%1e6, t=Math.floor(1e3*Math.random()), r=BASE_RULE_ID+e%1e4+t;
return activeRules.has(r)?generateRuleId():r
}
async function updateHeaderRules(e){
const t=e.headers||{

}
, r={

}
;
let s=!1;
const a=[];
for(let e in t){
const n=t[e], o=String(e).toLowerCase();
if(!o.includes(HEADER_PREFIX)){
r[e]=n;
continue
}
s=!0;
const c=o.replace(HEADER_PREFIX, "");
a.push({
header:c, operation:"set", value:n
}
)
}
if(!s)return{
resultHeaders:r, ruleId:null
}
;
const n=generateRuleId();
let o=e.url;
o=o.replace(/^https?:\/\//, "").split("?")[0];
const c=[{
id:n, priority:1, action:{
type:"modifyHeaders", requestHeaders:a
}
, condition:{
urlFilter:o, resourceTypes:["xmlhttprequest"]
}

}
];
try{
await chrome.declarativeNetRequest.updateSessionRules({
removeRuleIds:[], addRules:c
}
);
const e=setTimeout(()=>{
clearHeaderRule(n)
}
, 5e3);
activeRules.set(n, {
timeout:e, createTime:Date.now()
}
)
}
catch(e){
console.error("[HeaderModifier] ❌ 更新规则失败:", e)
}
return{
resultHeaders:r, ruleId:n
}

}
async function clearHeaderRule(e){
if(e)try{
const t=activeRules.get(e);
t&&(clearTimeout(t.timeout), activeRules.delete(e)), await chrome.declarativeNetRequest.updateSessionRules({
removeRuleIds:[e]
}
)
}
catch(e){
console.error("[HeaderModifier] ❌ 清除规则失败:", e)
}

}
async function handleFetchWithHeaders(e, t, r){
const{
resultHeaders:s, ruleId:a
}
=await updateHeaderRules(e), n={
headers:s
}
;
e.method&&(n.method=e.method), e.data&&(n.body=e.data), e.credentials&&(n.credentials=e.credentials);
try{
const t=await fetch(e.url, n);
if(t.ok){
const e=await t.text();
return a&&await clearHeaderRule(a), {
success:!0, data:e, status:t.status, statusText:t.statusText
}

}
{
const e=await t.text();
return a&&await clearHeaderRule(a), {
success:!1, error:e, status:t.status, statusText:t.statusText
}

}

}
catch(e){
return console.error("[HeaderModifier] Fetch 失败:", e), a&&await clearHeaderRule(a), {
success:!1, error:e.message
}

}

}
setInterval(()=>{
const e=Date.now(), t=[];
for(const[r, s]of activeRules.entries())e-s.createTime>6e4&&t.push(r);
t.length>0&&t.forEach(e=>clearHeaderRule(e))
}
, 6e4);
const STORAGE_KEY="kdds_iframe_handler_source_v1", STORAGE_META_KEY="kdds_iframe_handler_meta_v1", IFRAME_HANDLER_DEFAULT_CDN_PATH="config/iframeHandler.js", IFRAME_HANDLER_VERSION_KEY="iframeHandler", BUNDLE_CANDIDATES=["source/iframeHandler.js"];
function contentFingerprint(e){
if(!e||"string"!=typeof e)return"";
let t=5381;
const r=Math.min(e.length, 2e4);
for(let s=0;
s<r;
s++)t=(t<<5)+t^e.charCodeAt(s);
return`${
e.length
}
:${
t>>>0
}
`
}
function isTestEnv(){
return"test"===AppConfig.env
}
async function getIframeHandlerVersionParam(){
return moduleLoaderManager.getFileVersion(IFRAME_HANDLER_VERSION_KEY)
}
async function resolveIframeHandlerFetchUrl(e){
const t=(AppConfig.cdnHost||"").replace(/\/$/, "");
return t?{
fetchUrl:`${
t
}
/${
IFRAME_HANDLER_DEFAULT_CDN_PATH
}
${
e
}
`, baseLabel:`${
t
}
/${
IFRAME_HANDLER_DEFAULT_CDN_PATH
}
`, versionKey:IFRAME_HANDLER_VERSION_KEY, versionParam:e
}
:null
}
async function loadFromRemote(e){
const t=await resolveIframeHandlerFetchUrl(e);
if(!t)return null;
const{
fetchUrl:r, baseLabel:s, versionKey:a
}
=t;
try{
const t=await fetch(r, {
cache:"no-cache"
}
);
if(!t.ok)return null;
const s=await t.text();
return!s||s.length<80?null:{
text:s, picked:"remote", remoteUrl:r, versionParam:e
}

}
catch(e){
return null
}

}
async function loadFromExtensionBundle(e){
for(const t of BUNDLE_CANDIDATES){
const r=chrome.runtime.getURL(t);
try{
const s=await fetch(r);
if(!s.ok)continue;
const a=await s.text();
if(a&&a.length>80)return{
text:a, picked:t, remoteUrl:"", versionParam:e
}

}
catch(e){

}

}
return null
}
async function ensureIframeHandlerCacheWarm(){
await loadAppConfig();
const e=await getIframeHandlerVersionParam();
if(!isTestEnv()){
const t=await chrome.storage.local.get([STORAGE_KEY, STORAGE_META_KEY]), r=t[STORAGE_META_KEY]||{

}
, s="string"==typeof t[STORAGE_KEY]&&t[STORAGE_KEY].length>80;
if(s&&r.versionParam===e)return!0;
s&&null!=r.versionParam&&r.versionParam
}
let t=await loadFromRemote(e);
if(t||(t=await loadFromExtensionBundle(e)), !t)return!1;
const{
text:r, picked:s, remoteUrl:a, versionParam:n
}
=t, o=null!=n?n:e;
return await chrome.storage.local.set({
[STORAGE_KEY]:r, [STORAGE_META_KEY]:{
fp:contentFingerprint(r), picked:s, remoteUrl:a||"", versionParam:o, versionKey:IFRAME_HANDLER_VERSION_KEY, updatedAt:Date.now(), env:AppConfig.env
}

}
), !0
}
async function getCachedIframeHandlerSource(){
await loadAppConfig();
const e=await getIframeHandlerVersionParam();
if(!isTestEnv()){
const t=await chrome.storage.local.get([STORAGE_KEY, STORAGE_META_KEY]), r=t[STORAGE_KEY], s=t[STORAGE_META_KEY]||{

}
;
if("string"==typeof r&&r.length>80&&s.versionParam===e)return r;
"string"==typeof r&&r.length>80&&s.versionParam
}
await ensureIframeHandlerCacheWarm();
const t=await chrome.storage.local.get(STORAGE_KEY);
return"string"==typeof t[STORAGE_KEY]?t[STORAGE_KEY]:null
}
async function injectIframeHandlerMainWorld(e, t){
const r=await getCachedIframeHandlerSource(), s={
tabId:e, frameIds:[t]
}
;
if(r)try{
return await chrome.scripting.executeScript({
target:s, world:"MAIN", func:e=>{
(0, eval)(e)
}
, args:[r]
}
), {
ok:!0, mode:"cached-eval"
}

}
catch(e){

}
return await chrome.scripting.executeScript({
target:s, world:"MAIN", files:["source/iframeHandler.js"]
}
), {
ok:!0, mode:"files-fallback"
}

}
loadAppConfig().then(()=>ensureIframeHandlerCacheWarm()).then(e=>{

}
).catch(e=>{
console.error("[Service Worker] ❌ 配置或 iframeHandler 预热失败:", e)
}
), chrome.alarms.create("keepAlive", {
periodInMinutes:.4
}
), chrome.alarms.create("checkConfigUpdate", {
periodInMinutes:3
}
), chrome.alarms.onAlarm.addListener(e=>{
"keepAlive"===e.name||"checkConfigUpdate"===e.name&&(configUpdateManager.checkAndUpdateAll().catch(e=>{
console.error("[配置管理器] ❌ 定时检查失败:", e)
}
), ensureIframeHandlerCacheWarm().catch(()=>{

}
))
}
), chrome.runtime.onMessage.addListener((e, t, r)=>{
const{
type:s, cmd:a
}
=e, n=a||s;
return(async()=>messageRouter.hasCommand(n)?await messageRouter.route(e, t, null):await handleMessage(e, t))().then(e=>{
r(e)
}
).catch(e=>{
console.error("[Service Worker] 处理失败:", e), r({
success:!1, error:e.message
}
)
}
), !0
}
), messageRouter.registerMultiple({
fetch:FetchManager.handleFetch, ajax:FetchManager.handleFetch, fetchWithHeaders:handleFetchWithHeaders, sessionStorage:SessionStorageManager.handleMessage, session:SessionStorageManager.handleMessage, iframe:IframeManager.handleMessage, fileUpload:FileUploadManager.handleMessage, upload:FileUploadManager.handleMessage, set_request_header_interceptor:async e=>(await interceptorManager.ensureInitialized(), await interceptorManager.addInterceptor(e.data)), remove_request_header_interceptor:async e=>(await interceptorManager.ensureInitialized(), await interceptorManager.removeInterceptor(e.data.id)), update_request_header_interceptor:async e=>(await interceptorManager.ensureInitialized(), await interceptorManager.updateInterceptor(e.data.id, e.data.updates)), toggle_request_header_interceptor:async e=>(await interceptorManager.ensureInitialized(), await interceptorManager.toggleInterceptor(e.data.id, e.data.enabled)), list_request_header_interceptors:async()=>(await interceptorManager.ensureInitialized(), {
success:!0, interceptors:interceptorManager.listInterceptors()
}
), has_request_header_interceptor:async e=>(await interceptorManager.ensureInitialized(), {
success:!0, exists:interceptorManager.hasInterceptor(e.data.id)
}
), clear_all_request_header_interceptors:async()=>(await interceptorManager.ensureInitialized(), await interceptorManager.clearAll())
}
), messageRouter.use(async(e, t, r)=>(e.cmd||e.type, await r())), chrome.runtime.onInstalled.addListener(e=>{
if(e){
const t=navigator.userAgent, r={
extTime:Date.now(), ua:t
}
;
switch(e.reason){
case"install":r.extAction="install", chrome.storage.local.set(r), configUpdateManager.init();
const e=AppConfig.apiHost, t=AppConfig.toolsPluginToken;
chrome.tabs.create({
url:`${
e
}
/plugin/api/index/transfer?tools_token=${
t
}
`
}
);
break;
case"update":r.extAction="update", chrome.storage.local.set(r), configUpdateManager.init()
}

}

}
), chrome.runtime.onStartup.addListener(()=>{
configUpdateManager.init()
}
), chrome.storage.local.get(null, e=>{
let t=e.suid;
t||(t=generateUUID(), chrome.storage.local.set({
suid:t, chromeType:"general"
}
))
}
), chrome.cookies.onChanged.addListener(function(e){
sendMessageToContentScript({
cmd:"cookie_change", type:9001, data:e
}
)
}
), chrome.tabs.onRemoved.addListener(e=>{
const t=[];
for(const r of moduleLoaderManager.coreLibrariesLoaded)r.startsWith(`${
e
}
_`)&&t.push(r);
t.forEach(e=>{
moduleLoaderManager.coreLibrariesLoaded.delete(e)
}
);
for(const t of injectedFrames)t.startsWith(`${
e
}
_`)&&injectedFrames.delete(t)
}
);
const injectedFrames=new Set;
chrome.webNavigation.onCompleted.addListener(async e=>{
if(0===e.frameId)return;
const t=`${
e.tabId
}
_${
e.frameId
}
`;
if(!injectedFrames.has(t)&&(e.url.includes("taobao.com")||e.url.includes("tmall.com")||e.url.includes("1688.com"))&&(e.url.includes("image")||e.url.includes("pic")||e.url.includes("sucai")||e.url.includes("media")||e.url.includes("video")||e.url.includes("qn.taobao.com")||e.url.includes("wangpu.taobao.com")||e.url.includes("market.m.taobao.com")))try{
await injectIframeHandlerMainWorld(e.tabId, e.frameId), injectedFrames.add(t), setTimeout(()=>{
injectedFrames.delete(t)
}
, 3e5)
}
catch(e){
console.error("[V3 iframe] ❌ 脚本注入失败:", e)
}

}
, {
url:[{
hostContains:"taobao.com"
}
, {
hostContains:"tmall.com"
}
, {
hostContains:"1688.com"
}
]
}
), chrome.webNavigation.onCommitted.addListener(async e=>{
if(0!==e.frameId)return;
const t=e.url;
if(t.match(/mobile\.yangkeduo\.com\/goods\d*\.html/)||t.includes("item.upload.taobao.com/sell")||t.includes("sell.publish.tmall.com/tmall/publish.htm")||t.includes("fxg.jinritemai.com/ffa/g/create")||t.includes("wares-jdm.jd.com/newPublish")||t.includes("wares-jdm.jd.com/popPublish"))try{
await chrome.scripting.executeScript({
target:{
tabId:e.tabId, allFrames:!1
}
, files:["source/pageHooks.js"], world:"MAIN", injectImmediately:!0
}
)
}
catch(e){
console.error("[V3 Hooks] ❌ pageHooks.js 注入失败:", e)
}

}
, {
url:[{
urlMatches:"mobile\\.yangkeduo\\.com/goods.*\\.html"
}
, {
urlContains:"item.upload.taobao.com/sell"
}
, {
urlContains:"sell.publish.tmall.com/tmall/publish.htm"
}
, {
urlContains:"fxg.jinritemai.com/ffa/g/create"
}
, {
urlContains:"wares-jdm.jd.com/newPublish"
}
, {
urlContains:"wares-jdm.jd.com/popPublish"
}
]
}
), registerPddInterceptor()
}
)();

