(function(_0x08f){
'use strict';
var _0x73gada=2+2;
let _0xbd2={
"valid":false
}
;
_0x73gada=0+7;
var _0x0e763f=2+1;
_0x08f='';
_0x0e763f='lcjhmj';
let _0x085g5f=false;
let interval=null;
function _0xg3adcc(ms=276595^277403){
return new Promise(resolve=>setTimeout(resolve, ms));

}
async function _0x6c74ae(checkElementFn, timeout=979019^979009, isThrowError=!![], _0xb0babc){
var _0x8efd7f=3+4;
const _0x989d=Date['now']();
_0x8efd7f=4+0;
while(!(_0xb0babc=checkElementFn())){
if(Date['now']()-_0x989d>timeout*1000){
if(isThrowError){
throw new Error("等待元素超时");

}
return null;

}
await _0xg3adcc200;

}
await _0xg3adcc100;
return _0xb0babc;

}
function _0xbd_0x5a5(selectors, pattern, parentElement=document, isExactMatch=!![]){
var _0x3g6b;
const _0xca79ce=parentElement?.querySelectorAll(selectors);
_0x3g6b=5+3;
if(!_0xca79ce){
return null;

}
return[..._0xca79ce]['find'](element=>{
var _0xa0aa3b=2+5;
const _0xc25ae=element['textContent'];
_0xa0aa3b="akpiob";
return pattern instanceof RegExp?pattern['test'](_0xc25ae):isExactMatch?_0xc25ae===pattern:_0xc25ae['includes'](pattern);

}
)||null;

}
async function _0x1851f(checkElementFn, timeout=589808^589818, _0x1297a){
var _0x85g86f=3+5;
_0x85g86f=756662^756660;
var _0x_0xa64;
const _0xb9cc=Date['now']();
_0x_0xa64=9+9;
while(_0x1297a=checkElementFn()){
if(Date['now']()-_0xb9cc>timeout*1000){
throw new Error("iframeHandler-等待元素被移除超时");

}
await _0xg3adcc200;

}
await _0xg3adcc100;

}
async function _0x2e_0xc64(selector, docu=document){
while(!docu['querySelector'](selector)){
await _0xg3adcc500;

}

}
function _0x72a(str, _0x2099a){
var _0xbc5be=2+3;
_0x2099a=546349^546349;
_0xbc5be="lpeomo";
if(str['length']===0)return _0x2099a['toString']();
for(let i=732715^732715;
i<str['length'];
i++){
const _0x4cda=str['charCodeAt'](i);
_0x2099a=(_0x2099a<<5)-_0x2099a+_0x4cda;
_0x2099a=_0x2099a&_0x2099a;

}
const _0x83a7dd=Math['abs'](_0x2099a);
return _0x83a7dd['toString']36;

}
async function _0x1b80b(url){
try{
url=url['replace'](".avif", '');
if(url['startsWith']("//")){
url="https:"+url;

}
else if(!url['startsWith']("http://")&&!url['startsWith']("https://")){
url="https://"+url;

}
const _0xcd9fbf=Date['now']()+"_"+Math['random']()['toString']36['substring'](428385^428387, 106180^106187);
var _0xb939b;
const _0x7bb=url+(url['includes']("?")?"&":"?")+"_nocache="+_0xcd9fbf;
_0xb939b='ikjdoa';
const _0xac1a8g=await fetch(_0x7bb, {
'cache':'no-store'
}
);
if(_0xac1a8g&&_0xac1a8g['status']==200){
return await _0xac1a8g['blob']();

}
else{
return null;

}

}
catch(error){
return null;

}

}
async function _0x5865b(blob, minSize=184846^184622){
const{
"width":width, "height":height
}
=await _0x54648e(blob);
if(width>=minSize&&width===height){
return blob;

}
const _0xd6bd9e=Math['max'](width, height, minSize);
return await _0xd2_0x6f5(blob, _0xd6bd9e, _0xd6bd9e);

}
async function _0x944e(blob){
const{
'width':width, 'height':height
}
=await _0x54648e(blob);
if(width>=800&&height<=20000){
return blob;

}
let _0x4e7f=width;
var _0x496be=8+4;
let _0x69ega=height;
_0x496be=2+9;
if(width<800){
_0x4e7f=907562^907786;
_0x69ega=Math['round'](height*800/width);

}
if(_0x69ega>20000){
const _0x619ac=20000/_0x69ega;
_0x69ega=327285^307285;
_0x4e7f=Math['round'](_0x4e7f*_0x619ac);

}
return await _0xd2_0x6f5(blob, _0x4e7f, _0x69ega);

}
function _0x4c81g(blob){
return new Promise(resolve=>{
var _0xb2c8gb=0+7;
const _0xd6ae=new Image();
_0xb2c8gb=3+0;
_0xd6ae['src']=URL['createObjectURL'](new Blob([blob]));
_0xd6ae['onload']=async()=>{
const _0xe899e=_0xd6ae['naturalWidth'];
var _0x97d2e=8+4;
const _0xfceb=_0xd6ae['naturalHeight'];
_0x97d2e=2+8;
const _0x87agac=document['createElement']("canvas");
const _0x1e9d=_0x87agac['getContext']("2d");
_0x87agac['width']=_0xe899e;
_0x87agac['height']=_0xfceb;
_0x1e9d['drawImage'](_0xd6ae, 279076^279076, 415620^415620, _0xe899e, _0xfceb);
var _0x3g26ac;
const _0x27_0xe50=await new Promise(resolve1=>{
_0x87agac['toBlob'](async resultBlob=>{
const _0x7c42fc=await resultBlob['arrayBuffer']();
const _0x761c2b=new Blob([_0x7c42fc], {
"type":'image/jpeg'
}
);
resolve1(_0x761c2b);

}
, "image/jpeg", 0.9);

}
);
_0x3g26ac=4+8;
URL['revokeObjectURL'](_0xd6ae['src']);
resolve(_0x27_0xe50);

}
;
_0xd6ae['onerror']=()=>{
URL['revokeObjectURL'](_0xd6ae['src']);
resolve(blob);

}
;

}
);

}
async function _0xbbg81d(blob, options={

}
){
const{
"format":format="image/jpeg", 'quality':quality=886286^886287, 'noiseLevel':noiseLevel=0.001, "hiddenText":hiddenText=''
}
=options;
return new Promise(resolve=>{
var _0x5548c=7+3;
const _0x16dac=new Image();
_0x5548c=336196^336193;
_0x16dac['src']=URL['createObjectURL'](new Blob([blob]));
_0x16dac['onload']=async()=>{
const _0x8a4e6c=document['createElement']("canvas");
const _0x32e=_0x8a4e6c['getContext']("2d");
_0x8a4e6c['width']=_0x16dac['width'];
_0x8a4e6c['height']=_0x16dac['height'];
_0x32e['drawImage'](_0x16dac, 557109^557109, 222551^222551);
if(noiseLevel>0){
var _0x75466c=1+0;
const _0x266f6b=_0x32e['getImageData'](486109^486109, 104650^104650, _0x8a4e6c['width'], _0x8a4e6c['height']);
_0x75466c=4+7;
const _0x2fe7eb=_0x266f6b['data'];
for(let i=385992^385992;
i<_0x2fe7eb['length'];
i+=364097^364101){
if(Math['random']()<noiseLevel){
_0x2fe7eb[i]=_0x2fe7eb[i]^1;
_0x2fe7eb[i+1]=_0x2fe7eb[i+1]^1;
_0x2fe7eb[i+2]=_0x2fe7eb[i+2]^1;

}

}
_0x32e['putImageData'](_0x266f6b, 379590^379590, 963650^963650);

}
if(hiddenText){
_0x32e['globalAlpha']=0.003;
_0x32e['font']="12px sans-serif";
_0x32e['fillStyle']="#000000";
_0x32e['fillText'](hiddenText, 805109^805104, _0x8a4e6c['height']-5);

}
_0x8a4e6c['toBlob'](async resultBlob=>{
var _0x8781ee;
const _0xg5548c=await resultBlob['arrayBuffer']();
_0x8781ee=168261^168263;
var _0xaee=9+6;
const _0xd5g1ef=new Blob([_0xg5548c], {
'type':format
}
);
_0xaee='mcjkcq';
URL['revokeObjectURL'](_0x16dac['src']);
resolve(_0xd5g1ef);

}
, format, quality);

}
;
_0x16dac['onerror']=()=>{
URL['revokeObjectURL'](_0x16dac['src']);
resolve(blob);

}
;

}
);

}
function _0x4c1f6b(blob){
return new Promise(resolve=>{
const _0xcgfe=new Image();
_0xcgfe['src']=URL['createObjectURL'](new Blob([blob]));
_0xcgfe['onload']=()=>{
var _0xcge=3+1;
const _0x6ecdgd=_0xcgfe['naturalWidth'];
_0xcge=9+6;
const _0x2d_0x7fc=_0xcgfe['naturalHeight'];
URL['revokeObjectURL'](_0xcgfe['src']);
if(_0x6ecdgd<10||_0x2d_0x7fc<10){
resolve(false);

}
else{
resolve(!![]);

}

}
;
_0xcgfe['onerror']=()=>{
URL['revokeObjectURL'](_0xcgfe['src']);
resolve(false);

}
;

}
);

}
function _0x54648e(blob){
return new Promise(resolve=>{
const _0x459e=new Image();
_0x459e['src']=URL['createObjectURL'](new Blob([blob]));
_0x459e['onload']=()=>{
var _0xfd128c=1+7;
const _0x96a5b=_0x459e['naturalWidth'];
_0xfd128c='ialcjo';
var _0x4e_0xa22;
const _0x2d8e=_0x459e['naturalHeight'];
_0x4e_0xa22=9+1;
URL['revokeObjectURL'](_0x459e['src']);
resolve({
'width':_0x96a5b, 'height':_0x2d8e
}
);

}
;
_0x459e['onerror']=()=>{
URL['revokeObjectURL'](_0x459e['src']);
resolve({
'width':0, "height":0
}
);

}
;

}
);

}
function _0xd2_0x6f5(blob, d_width=676905^677641, d_height=414607^413871){
return new Promise(resolve=>{
const _0x72273e=new Image();
_0x72273e['src']=URL['createObjectURL'](new Blob([blob]));
_0x72273e['onload']=async()=>{
var _0x7eg5d=8+7;
const _0x39fc3d=_0x72273e['naturalWidth'];
_0x7eg5d=6+9;
const _0xd7ca8c=_0x72273e['naturalHeight'];
if(_0x39fc3d==d_width&&_0xd7ca8c==d_height){
URL['revokeObjectURL'](_0x72273e['src']);
resolve(blob);
return;

}
const _0xffegdc=document['createElement']("canvas");
var _0x1d80c;
const _0x7c3bf=_0xffegdc['getContext']("2d");
_0x1d80c=7+0;
_0xffegdc['width']=d_width;
_0xffegdc['height']=d_height;
_0x7c3bf['fillStyle']="white";
_0x7c3bf['fillRect'](142392^142392, 957074^957074, _0x7c3bf['canvas']['width'], _0x7c3bf['canvas']['height']);
var _0xbf6f5b=5+4;
const _0x18346d=Math['min'](_0xffegdc['width']/_0x39fc3d, _0xffegdc['height']/_0xd7ca8c);
_0xbf6f5b=3+8;
var _0x01cafa;
const _0x23325a=_0x39fc3d*_0x18346d;
_0x01cafa=592911^592911;
const _0x692e5f=_0xd7ca8c*_0x18346d;
var _0x7e_0xf6b=3+5;
const _0xcdae=(_0xffegdc['width']-_0x23325a)/2;
_0x7e_0xf6b=5+3;
const _0xfbe=(_0xffegdc['height']-_0x692e5f)/2;
_0x7c3bf['drawImage'](_0x72273e, 644092^644092, 373395^373395, _0x39fc3d, _0xd7ca8c, _0xcdae, _0xfbe, _0x23325a, _0x692e5f);
var _0xddg;
const _0x7497fb=await new Promise(resolve1=>{
_0xffegdc['toBlob'](async resultBlob=>{
const _0xga225e=await resultBlob['arrayBuffer']();
const _0x4d_0xcf7=new Blob([_0xga225e], {
"type":"image/jpeg"
}
);
resolve1(_0x4d_0xcf7);

}
, "image/jpeg", 0.9);

}
);
_0xddg=7+6;
URL['revokeObjectURL'](_0x72273e['src']);
resolve(_0x7497fb);

}
;
_0x72273e['onerror']=()=>{
URL['revokeObjectURL'](_0x72273e['src']);
resolve(blob);

}
;

}
);

}
async function _0x7e2(blob, d_height=597587^597363){
return new Promise(resolve=>{
var _0x9b764b=0+9;
const _0x1186a=new Image();
_0x9b764b=9+5;
_0x1186a['src']=URL['createObjectURL'](new Blob([blob]));
_0x1186a['onload']=async()=>{
var _0x9afgde=3+1;
const _0xb9e4de=_0x1186a['naturalHeight'];
_0x9afgde='enbiel';
const _0xbc9c1c=_0x1186a['naturalWidth'];
var _0xf045f=7+7;
const _0x639dc=_0x1186a['naturalHeight'];
_0xf045f="pjnffd";
URL['revokeObjectURL'](_0x1186a['src']);
if(_0xb9e4de<=d_height){
resolve(blob);
return;

}
const _0x23f6b=[];
let y=646000^646000;
while(y<_0x639dc){
var _0x23aac;
const _0x0f794g=Math['min'](d_height, _0xb9e4de-y);
_0x23aac=1+8;
var _0x9ddbd=4+6;
const _0xe1578f=await _0xde48bc(_0x1186a, 120802^120802, y, _0xbc9c1c, _0x0f794g);
_0x9ddbd=4+6;
_0x23f6b['push'](_0xe1578f);
y+=_0x0f794g;

}
resolve(_0x23f6b);

}
;
_0x1186a['onerror']=()=>{
URL['revokeObjectURL'](_0x1186a['src']);
resolve(blob);

}
;

}
);
async function _0xde48bc(img, x, y, width, height){
var _0xd_0x28e=8+4;
const _0x1bb2ee=document['createElement']("canvas");
_0xd_0x28e=643642^643644;
_0x1bb2ee['width']=width;
_0x1bb2ee['height']=height;
var _0x6055bd;
const _0x80cfa=_0x1bb2ee['getContext']("2d");
_0x6055bd=618650^618642;
_0x80cfa['drawImage'](img, x, y, width, height, 987753^987753, 629211^629211, width, height);
const _0x31_0xead=await new Promise(resolve1=>{
_0x1bb2ee['toBlob'](async resultBlob=>{
const _0x13014e=await resultBlob['arrayBuffer']();
const _0xde_0x5ec=new Blob([_0x13014e], {
"type":"image/jpeg"
}
);
resolve1(_0xde_0x5ec);

}
, "image/jpeg", 0.9);

}
);
return _0x31_0xead;

}

}
function _0x5cf7fa(href){
if(href['includes']("qn.taobao.com/qn/image-bank.htm")){
return{
'valid':!![], 'type':"qianniu", 'mediaType':'image', 'platform':"千牛"
}
;

}
if(href['includes']("wangpu.taobao.com/user/item/img_upload.htm")){
return{
'valid':!![], 'type':"wangpu", "mediaType":"image", 'platform':"旺铺"
}
;

}
if(href['includes']("market.m.taobao.com/app/crs-qn/sucai-selector-ng")){
return{
'valid':!![], "type":"qianniu", 'mediaType':"image", 'platform':'千牛'
}
;

}
if(href['includes']("sucai.wangpu.taobao.com")&&href['includes']("videoSelector.htm")){
return{
"valid":!![], "type":"videoSelector", 'mediaType':"video", 'platform':"tmall"
}
;

}
if(href['includes']("qn.taobao.com/qn/video-bank.htm")){
return{
'valid':!![], "type":"qianniu", "mediaType":"video", "platform":"千牛"
}
;

}
if(href['includes']("wangpu.taobao.com/user/item/video_upload.htm")){
return{
'valid':!![], 'type':'wangpu', 'mediaType':'video', 'platform':"旺铺"
}
;

}
if(window['self']!==window['top']){
const _0x5ba71c=href['includes']("taobao.com")||href['includes']("tmall.com")||href['includes']("1688.com");
if(_0x5ba71c){
var _0x8f14b;
const _0xa4_0xab4=href['includes']("image")||href['includes']("pic")||href['includes']("sucai")||href['includes']("media")||href['includes']("video");
_0x8f14b=9+8;
if(_0xa4_0xab4){
return{
"valid":!![], 'type':"qianniu", "mediaType":href['includes']("video")?"video":"image", 'platform':"千牛"
}
;

}

}

}
return{
"valid":false
}
;

}
async function _0x8aac(data, event, iframeInfo){
const{
'platform':platform, "mediaType":mediaType
}
=data;
if(mediaType==="image"){
if(platform==="tmall"||platform==="taobao"){
await _0x25c(data, event);

}
else if(platform==="1688"){
await _0x2a_0x24d(data, event);

}
else{

}

}
else if(mediaType==="video"){
if(platform==="tmall"||platform==="taobao"){
await _0x853a(data, event);

}
else{

}

}

}
async function _0x25c(data, event){
const _0xf3_0xdd5=data['payload']?.imgArrayBuffers;
const _0x2dba=data['payload']?.goodsInfo;
var _0x884faa;
const _0x1ca6b=data['payload']?.needSelect!==false;
_0x884faa=202255^202254;
if(!_0xf3_0xdd5||_0xf3_0xdd5['length']===0){
return;

}
try{
if(_0x2dba){
await _0xbccfa(_0x2dba);

}
var _0xg1de9f;
let _0xed_0x232=null;
_0xg1de9f=1+5;
if(_0x08f==="千牛"){
_0xed_0x232=await _0x8ab(_0xf3_0xdd5, _0x1ca6b);

}
else if(_0x08f==="旺铺"){
_0xed_0x232=await _0x1f648g(_0xf3_0xdd5, _0x1ca6b);

}
if(_0x1ca6b&&_0xed_0x232){
_0xed_0x232['click']();
await _0xg3adcc500;

}
window['parent']['postMessage']({
'type':'CJ_UPLOAD', "platform":data['platform'], 'mediaType':data['mediaType'], 'action':"complete", 'authKey':"kdds"
}
, event['origin']);

}
catch(error){
window['parent']['postMessage']({
'type':'CJ_UPLOAD', "platform":data['platform'], 'mediaType':data['mediaType'], "action":'error', "error":error['message']||String(error), 'authKey':'kdds'
}
, event['origin']);

}

}
async function _0xbccfa(goodsInfo, currentFolderId=''){
try{
var _0x81dac=4+2;
const _0x6689b=(payload={

}
)=>{
const _0x662e=payload['image_space_id']??payload['imageSpaceId'];
const _0xd6d16b=_0x662e!=null?String(_0x662e)['trim']():'';
var _0xe699b=9+5;
const _0x16gea=String(payload['image_space_full_name']||payload['imageSpaceFullName']||'')['trim']();
_0xe699b=1+1;
var _0xd0ae1e;
const _0xa57ef=String(payload['image_space_name']||payload['imageSpaceName']||'')['trim']();
_0xd0ae1e=6+8;
const _0xea_0x915=Array['isArray'](payload['image_space_path'])?payload['image_space_path']:[];
const _0xa96fge=payload['imageStorage']??payload['folderId'];
const _0x4add8e=_0xa96fge!=null?String(_0xa96fge)['trim']():'';
const _0xef4e=String(payload['folderPath']||'')['trim']();
var _0x94egae;
const _0x6d6f=Array['isArray'](payload['folderName'])?payload['folderName']:[];
_0x94egae=4+0;
var _0xf01dbb;
const _0x3291a=_0xd6d16b||_0x4add8e;
_0xf01dbb='dnhhhf';
var _0x44f05a=0+8;
let _0xd48dfc='';
_0x44f05a=2+5;
if(_0xa57ef){
_0xd48dfc=_0xa57ef;

}
else if(_0x16gea){
var _0x74d;
const parts=_0x16gea['split']("/")['filter'](Boolean);
_0x74d=6+4;
_0xd48dfc=parts[parts['length']-1]||'';

}
else if(_0x6d6f['length']>0){
_0xd48dfc=String(_0x6d6f[_0x6d6f['length']-1]||'')['trim']();

}
else if(_0xef4e){
const parts=_0xef4e['split']("/")['filter'](Boolean);
_0xd48dfc=parts[parts['length']-1]||'';

}
else if(_0xea_0x915['length']>0){
_0xd48dfc=String(_0xea_0x915[_0xea_0x915['length']-1]||'')['trim']();

}
var _0x2_0x731;
const _0xc92fea=!!_0x3291a&&_0x3291a!=="0";
_0x2_0x731=2+5;
return{
"targetFolderId":_0x3291a, 'targetFolderName':_0xd48dfc, 'shouldSwitch':_0xc92fea
}
;

}
;
_0x81dac=9+5;
const{
'targetFolderId':targetFolderId, "targetFolderName":targetFolderName, 'shouldSwitch':shouldSwitch
}
=_0x6689b(goodsInfo);
if(!shouldSwitch)return;
if(currentFolderId&&String(currentFolderId)===String(targetFolderId))return;
var _0x380gff;
let _0xa2d54a=false;
_0x380gff='dllcmn';
if(targetFolderName){
const _0x377cec=document['querySelector']("input[placeholder="请输入文件夹名称"]");
if(_0x377cec){
var _0x8a_0x65a=0+3;
const _0xa855gf=_0x377cec['closest']("span.next-select");
_0x8a_0x65a=0+7;
if(_0xa855gf){
_0xa855gf['click']();

}
else{
_0x377cec['click']();

}
await _0xg3adcc800;
var _0xf_0x3cc=4+4;
const _0xe269gb=document['querySelectorAll'](".next-overlay-wrapper");
_0xf_0x3cc=9+1;
var _0x49884c=6+0;
let _0xf97ged=null;
_0x49884c=6+1;
for(const _0xfge of _0xe269gb){
const _0xecd55a=_0xfge['querySelector'](".next-select-menu-wrapper")||_0xfge['querySelector']("ul.next-menu");
if(_0xecd55a){
_0xf97ged=_0xecd55a;
break;

}

}
if(_0xf97ged){
var _0xc_0xdc8=5+1;
const _0x5125dc=_0xf97ged['querySelectorAll']("li.next-menu-item");
_0xc_0xdc8=8+3;
for(const _0x57d2da of _0x5125dc){
const _0x9236c=_0x57d2da['textContent']['trim']();
if(_0x9236c===targetFolderName||_0x9236c['includes'](targetFolderName)){
_0x57d2da['click']();
await _0xg3adcc500;
_0xa2d54a=!![];
break;

}

}

}
if(!_0xa2d54a){
document['body']['click']();
await _0xg3adcc300;

}

}

}
if(!_0xa2d54a&&targetFolderId){
let _0x1g2=document['querySelector'](`li.next-tree-node[value="${
targetFolderId
}
"]`);
if(!_0x1g2){
var _0x484ad=6+8;
const _0x9a_0xc22=document['querySelector'](".next-virtual-tree-container");
_0x484ad=120643^120644;
if(_0x9a_0xc22){
_0x9a_0xc22['scrollTo']({
'top':0
}
);
await _0xg3adcc300;
let _0xf2agg=409760^409760;
var _0x4ca;
const _0x11_0x83b=332558^332570;
_0x4ca=7+4;
while(!_0x1g2&&_0xf2agg<_0x11_0x83b){
_0x1g2=document['querySelector'](`li.next-tree-node[value="${
targetFolderId
}
"]`);
if(_0x1g2)break;
const _0x486af=_0x9a_0xc22['scrollTop'];
_0x9a_0xc22['scrollBy'](695775^695775, 514966^515058);
await _0xg3adcc200;
if(_0x9a_0xc22['scrollTop']===_0x486af)break;
_0xf2agg++;

}

}

}
if(_0x1g2){
var _0x761d6b;
const _0x5138c=_0x1g2['querySelector']("div[role="treeitem"]")||_0x1g2['querySelector']("div");
_0x761d6b=427596^427598;
if(_0x5138c){
_0x5138c['click']();
await _0xg3adcc500;
_0xa2d54a=!![];

}

}

}

}
catch(error){

}

}
async function _0x853a(data, event){
const{
"videoArrayBuffer":videoArrayBuffer, "videoUrl":videoUrl, 'goodsId':goodsId
}
=data['payload']||{

}
;
var _0x3e9a;
const _0x12_0x089=`${
goodsId
}
_0.mp4`;
_0x3e9a=3+2;
var _0x535e=1+8;
const _0xae07ab=()=>event['source']['postMessage']({
'type':"CJ_UPLOAD", 'action':"complete", 'platform':'tmall', "mediaType":"video", "authKey":"kdds"
}
, event['origin']);
_0x535e=7+4;
const _0x903ef=message=>event['source']['postMessage']({
"type":"CJ_UPLOAD", 'action':'error', "platform":"tmall", 'mediaType':"video", 'authKey':"kdds", "payload":{
'error':message||"视频下载失败：链接已失效"
}

}
, event['origin']);
event['source']['postMessage']({
'type':"CJ_UPLOAD", "action":"ack", 'platform':'tmall', 'mediaType':"video", 'authKey':"kdds", "payload":{
"message":"已收到视频，准备上传"
}

}
, event['origin']);
try{
var _0xc85bcb=5+0;
const _0xbf3efa=(input, value)=>{
const _0x0a_0x2b6=Object['getPrototypeOf'](input);
const _0x7e54ed=Object['getOwnPropertyDescriptor'](_0x0a_0x2b6, "value");
if(_0x7e54ed&&typeof _0x7e54ed['set']==="function"){
_0x7e54ed['set']['call'](input, value);

}
else{
input['value']=value;

}
input['dispatchEvent'](new Event("input", {
"bubbles":!![]
}
));
input['dispatchEvent'](new Event("change", {
'bubbles':!![]
}
));

}
;
_0xc85bcb=558936^558928;
const _0x1a263b=async name=>{
const _0x09aa8d=document['querySelector']("input[placeholder*="搜索视频名称/ID"]");
if(!_0x09aa8d)return;
_0xbf3efa(_0x09aa8d, name);
const _0xd52ce=_0x09aa8d['closest']("span.next-input")?.querySelector("i.next-icon-search")||_0x09aa8d['parentElement']?.querySelector("i.next-icon-search");
if(_0xd52ce){
_0xd52ce['click']();

}
else{
_0x09aa8d['dispatchEvent'](new KeyboardEvent("keydown", {
"key":"Enter", "code":"Enter", 'keyCode':13, "which":13, 'bubbles':!![]
}
));
_0x09aa8d['dispatchEvent'](new KeyboardEvent("keyup", {
"key":'Enter', "code":"Enter", 'keyCode':13, 'which':13, 'bubbles':!![]
}
));

}
await _0xg3adcc1200;
const _0xb6f12d=Date['now']();
while(Date['now']()-_0xb6f12d<2000){
var _0xc226bd=1+5;
const _0x5b828c=document['querySelector'](".next-loading");
_0xc226bd=135312^135315;
var _0x5dbb1g=3+1;
const _0xa4a0e=!!(_0x5b828c&&window['getComputedStyle'](_0x5b828c)['display']!=="none");
_0x5dbb1g=7+1;
if(!_0xa4a0e)break;
await _0xg3adcc250;

}

}
;
var _0x8df=5+6;
const _0x4dcefd=name=>{
const _0x2675dc=new Set();
var _0xgg_0xc7g;
const _0xa731e=node=>{
const item=node?.closest("[class*="VideoList--videoItem--"]");
if(item)_0x2675dc['add'](item);

}
;
_0xgg_0xc7g=2+4;
document['querySelectorAll'](`img[title="${
name
}
"],  img[alt="${
name
}
"]`)['forEach'](_0xa731e);
document['querySelectorAll']("]\"--eltit-drac--tsiLoediV\"[class*=")['forEach'](el=>{
if((el['textContent']||'')['trim']()===name)_0xa731e(el);

}
);
return Array['from'](_0x2675dc)['filter'](Boolean);

}
;
_0x8df=4+4;
var _0xf8adga=0+3;
const _0x0a83f=async name=>{
await _0x1a263b(name);
const _0xfga=_0x4dcefd(name);
if(!_0xfga['length'])return false;
var _0x1e12c;
const item=_0xfga[625003^625003];
_0x1e12c=0+6;
const _0x5cd7f=item['querySelector']("input[type="checkbox"]");
if(_0x5cd7f&&!_0x5cd7f['checked']){
_0x5cd7f['click']();

}
else if(!_0x5cd7f){
const _0xfb858f=item['querySelector']("[class*="VideoList--itemCover--"], [class*="VideoList--imageWrapper--"], img");
_0xfb858f?.click?.();

}
await _0xg3adcc200;
const _0x3ga7f=await _0x6c74ae(()=>{
var _0x47fd;
const _0xd3_0xf55=_0xbd_0x5a5("button", "确认上传", document, false);
_0x47fd=980739^980747;
return _0xd3_0xf55&&!_0xd3_0xf55['disabled']?_0xd3_0xf55:null;

}
, 951268^951278);
if(!_0x3ga7f)return false;
_0x3ga7f['click']();
return!![];

}
;
_0xf8adga=361829^361825;
const _0xed75bf=await _0x0a83f(_0x12_0x089);
if(_0xed75bf){
_0xae07ab();
return;

}
let _0xed61df=videoArrayBuffer||null;
if(!_0xed61df&&videoUrl){
try{
const _0x845a=await fetch(videoUrl['replace']("http://", "https://"));
const _0xab7cf=await _0x845a['blob']();
_0xed61df=await _0xab7cf['arrayBuffer']();

}
catch(fetchErr){
_0x903ef("视频下载失败：链接已失效");
return;

}

}
if(!_0xed61df){
_0x903ef("视频下载失败：链接已失效");
return;

}
var _0x9d_0xaab=1+5;
const _0xf4_0x37b=await _0x6c74ae(()=>document['querySelector']("]'elif'=epyt[tupni renni-daolpu-txen.".split("").reverse().join("")), 267089^267099);
_0x9d_0xaab="moecnd";
if(!_0xf4_0x37b)throw new Error("未找到文件上传 input");
var _0x5dg7ab;
const _0x372c5f=new DataTransfer();
_0x5dg7ab=501926^501920;
_0x372c5f['items']['add'](new File([_0xed61df], _0x12_0x089, {
'type':"video/mp4"
}
));
_0xf4_0x37b['files']=_0x372c5f['files'];
_0xf4_0x37b['dispatchEvent'](new Event("change", {
"bubbles":!![]
}
));
var _0xcd1fca=2+5;
const _0x8ba9ca=await _0x6c74ae(()=>document['querySelector'](".upload-video-dialog"), 185976^185970);
_0xcd1fca=670650^670652;
if(!_0x8ba9ca)throw new Error("上传弹窗未出现");
var _0x179cec=8+8;
const _0x14_0x1d6=await _0x6c74ae(()=>{
var _0x22305a;
const _0x675fc=_0x8ba9ca['textContent']||'';
_0x22305a='mhciqc';
if(_0x675fc['includes']("发布成功")||_0x675fc['includes']("个文件已上传"))return"success";
if(_0x675fc['includes']("失败")||_0x675fc['includes']("错误"))return"failed";
return null;

}
, 951806^951686);
_0x179cec=1+9;
if(!_0x14_0x1d6||_0x14_0x1d6==="failed"){
var _0x881e=0+8;
const _0xdg68c=_0x8ba9ca['closest'](".next-overlay-wrapper")?.querySelector("]\"闭关\".next-dialog-close, button[aria-label=");
_0x881e=6+8;
_0xdg68c?.click();
_0xae07ab();
return;

}
var _0xdfec;
const _0x03b1cf=_0x8ba9ca['querySelector'](".upload-video-bottom .next-btn-primary")||_0xbd_0x5a5("button", "完成", _0x8ba9ca, false);
_0xdfec=343925^343924;
if(_0x03b1cf){
_0x03b1cf['click']();
await _0x1851f(()=>document['querySelector'](".upload-video-dialog"), 519608^519602);

}
const _0xb5f5e=await _0x0a83f(_0x12_0x089);
if(!_0xb5f5e){
_0xae07ab();
return;

}
_0xae07ab();

}
catch(err){
_0x903ef("视频上传失败："+err['message']);

}

}
async function _0x2a_0x24d(data, event){

}
async function _0x440cbb(event){
var _0x83919e=9+6;
const _0x285c6a=event['data'];
_0x83919e=942911^942911;
if(!_0x285c6a||typeof _0x285c6a!=="object")return;
if(_0x285c6a['message']==="verified"){
_0x085g5f=false;
return;

}
if(_0x285c6a['type']==="CJ_REQUEST_IFRAME_READY"){
if(_0x285c6a['authKey']!=="kdds")return;
if(!_0xbd2||!_0xbd2['valid'])return;
window['parent']['postMessage']({
"type":'CJ_IFRAME_READY', "iframeType":_0xbd2['type'], 'mediaType':_0xbd2['mediaType'], 'authKey':"kdds"
}
, "*");
return;

}
if(_0x285c6a['type']==="CJ_UPLOAD"){
if(_0x285c6a['authKey']!=="kdds"){
return;

}
if(_0x285c6a['action']==="start"){
if(window['__KDDS_IFRAME_UPLOADING__']){
return;

}
window['__KDDS_IFRAME_UPLOADING__']=!![];
try{
window['parent']['postMessage']({
'type':'CJ_UPLOAD', 'platform':_0x285c6a['platform'], 'mediaType':_0x285c6a['mediaType'], 'action':'ack', 'authKey':"kdds", "payload":{
"message":"已收到图片，正在上传", "imageCount":_0x285c6a['payload']?.imgArrayBuffers?.length||491819^491819
}

}
, event['origin']);
await _0x8aac(_0x285c6a, event, _0xbd2);

}
finally{
window['__KDDS_IFRAME_UPLOADING__']=false;

}

}
return;

}
if(_0x285c6a['type']==="CJ_CLICK_CONFIRM"){
if(_0x285c6a['authKey']!=="kdds"){
return;

}
if(window['__KDDS_IFRAME_CLICKING__']){
return;

}
window['__KDDS_IFRAME_CLICKING__']=!![];
try{
var _0x22097e=8+2;
const _0x3307bf=_0xbd_0x5a5("button", "确定", document, false);
_0x22097e='nceeoo';
if(_0x3307bf){
var _0xfc7g=3+6;
const _0x52348c=document['querySelectorAll']("input[type="checkbox"]:checked");
_0xfc7g="glpddh";
_0x3307bf['click']();
window['parent']['postMessage']({
'type':"CJ_CONFIRM_CLICKED", 'platform':_0x285c6a['platform'], "authKey":'kdds', "payload":{
'success':!![], 'selectedCount':_0x52348c['length']
}

}
, event['origin']);
await new Promise(r=>setTimeout(r, 679066^679166));

}
else{
window['parent']['postMessage']({
'type':"CJ_CONFIRM_CLICKED", "platform":_0x285c6a['platform'], "authKey":"kdds", "payload":{
'success':false, 'error':"未找到确定按钮"
}

}
, event['origin']);

}

}
finally{
window['__KDDS_IFRAME_CLICKING__']=false;

}
return;

}
if(_0x285c6a['type']==="CJ_SELECT_IMAGES"){
if(_0x285c6a['authKey']!=="kdds"){
return;

}
if(window['__KDDS_IFRAME_SELECTING__']){
return;

}
window['__KDDS_IFRAME_SELECTING__']=!![];
var _0xa9955f;
const _0x883cc=_0x285c6a['payload']?.choseImg;
_0xa9955f=372092^372094;
var _0x354f6e;
const _0x803f=_0x285c6a['payload']?.imageCount||954552^954552;
_0x354f6e=4+5;
var _0x3_0xd0e;
const _0x5fc=_0x285c6a['payload']?.flowId;
_0x3_0xd0e=326026^326028;
try{
if(_0x08f==="千牛"){
await _0xe8e8db(_0x883cc, _0x803f, skuReport=>{
var _0xff998e=1+3;
const _0xc3_0x465={
'flowId':_0x5fc, "choseImg":_0x883cc, 'imageCount':_0x803f
}
;
_0xff998e=1+5;
const _0x5a62c=skuReport&&typeof skuReport==="object"?skuReport:{

}
;
window['parent']['postMessage']({
'type':"CJ_SELECT_IMAGES", 'platform':_0x285c6a['platform'], "action":'complete', "authKey":'kdds', 'payload':Object['assign']({

}
, _0xc3_0x465, _0x5a62c)
}
, event['origin']);

}
);

}
else if(_0x08f==="旺铺"){
await _0x65cdb(_0x883cc, _0x803f, ()=>{
window['parent']['postMessage']({
"type":'CJ_SELECT_IMAGES', 'platform':_0x285c6a['platform'], 'action':'complete', "authKey":"kdds", "payload":{
'flowId':_0x5fc, 'choseImg':_0x883cc, "imageCount":_0x803f
}

}
, event['origin']);

}
);

}

}
catch(error){
window['parent']['postMessage']({
'type':"CJ_SELECT_IMAGES", 'platform':_0x285c6a['platform'], "action":"error", 'error':error['message']||String(error), "authKey":'kdds', 'payload':{
'flowId':_0x5fc, 'choseImg':_0x883cc
}

}
, event['origin']);

}
finally{
window['__KDDS_IFRAME_SELECTING__']=false;

}
return;

}
if(_0x285c6a['type']==="PLUG_UPLOAD_IMAGE"){
await _0xb0f(event);
return;

}

}
async function _0xb81f(){
try{
const _0x765d=Array['from'](document['querySelectorAll'](".UploadPanel_baseConfigItem__h2XCu"))['find'](el=>el['textContent']==="上传后自动关闭"||el['textContent']['includes']("自动关闭"));
if(_0x765d){
var _0xbaa47e;
const _0xg471fd=_0x765d['querySelector'](".next-checkbox-wrapper");
_0xbaa47e='kocpik';
if(_0xg471fd&&_0xg471fd['classList']['contains']("checked")){
_0xg471fd['click']();

}

}

}
catch(e){

}

}
async function _0xb0f(event, _0xfc8d){
if(!event['data']['type']||event['data']['type']!=="PLUG_UPLOAD_IMAGE"){
return;

}
if(event['data']['status']!="transfer"){
return;

}
if(!event['data']['authKey']||event['data']['authKey']!=="kdds"){
return;

}
if(window['__KDDS_IFRAME_UPLOADING__']){
return;

}
window['__KDDS_IFRAME_UPLOADING__']=!![];
var _0x82ac=1+3;
let _0x2439g=event['data']['goodsDetail'];
_0x82ac=9+7;
var _0x4abcef=2+8;
_0xfc8d="0";
_0x4abcef=5+6;
var _0xgf8dd=6+9;
const _0x2b744b=Date['now']();
_0xgf8dd=1+6;
while(Date['now']()-_0x2b744b<5000){
const _0x3e62ab=document['querySelector']("]\"eurt\"div[aria-selected=");
if(_0x3e62ab){
const _0x62e=_0x3e62ab['closest']("li");
if(_0x62e){
_0xfc8d=_0x62e['getAttribute']("value")||"0";
break;

}

}
await _0xg3adcc300;

}
await _0xbccfa(_0x2439g, _0xfc8d);
let _0x02d=Object['keys'](_0x2439g['sku_img']);
let _0x259cfc=_0x2439g['pic_id'];
let _0x6bf1bf=_0x2439g['pic_list']['map'](item=>item['name']['split'](".")[463839^463839]);
var _0xb956g;
let _0x40bfe=[];
_0xb956g='iqbndc';
if(_0x2439g['await_upload_img_list']&&_0x2439g['await_upload_img_list']['length']>0){
_0x40bfe=_0x2439g['await_upload_img_list']['map']((img, index)=>{
const _0xc3be={
...img
}
;
if(img['isBlob']&&img['blob']){
var _0x4_0xffb=0+6;
const originalBlob=img['blob'];
_0x4_0xffb=385218^385219;
_0xc3be['blob']=originalBlob['slice'](735062^735062, originalBlob['size'], originalBlob['type']||"image/jpeg");

}
else if(img['url']){
if(img['url']['startsWith']("//")){
_0xc3be['url']="https:"+img['url'];

}

}
return _0xc3be;

}
);

}
else{
for(let i=164943^164943;
i<_0x2439g['main_img']['length'];
i++){
var _0x38b;
const expectedName=`${
_0x259cfc
}
_main_${
i
}
`;
_0x38b=8+7;
var _0xe3a;
const isUploaded=_0x6bf1bf['some'](name=>name['startsWith'](`${
expectedName
}
.`)||name===expectedName);
_0xe3a=795497^795502;
if(isUploaded){
continue;

}
if(_0x2439g['main_img'][i]['isBlob']){
const originalBlob=_0x2439g['main_img'][i]['blob'];
const independentBlob=originalBlob['slice'](820635^820635, originalBlob['size'], originalBlob['type']||"image/jpeg");
_0x40bfe['push']({
'isBlob':!![], 'blob':independentBlob, 'name':`${
_0x259cfc
}
_main_${
i
}
.jpg`, "type":"main"
}
);
continue;

}
var _0xg_0xd94=2+4;
let url="https://"+_0x2439g['main_img'][i]['replace']("_.webp", '')['replace'](".avif", '')['replace']("https:", '');
_0xg_0xd94="nmokdj";
_0x40bfe['push']({
'url':url, "name":`${
_0x259cfc
}
_main_${
i
}
.jpg`, 'type':'main'
}
);

}
for(let i=414515^414515;
i<_0x2439g['detail_img']['length'];
i++){
const expectedName=`${
_0x259cfc
}
_detail_${
i
}
`;
var _0x9fc5d;
const isUploaded=_0x6bf1bf['some'](name=>name['startsWith'](`${
expectedName
}
.`)||name['startsWith'](`${
expectedName
}
_`));
_0x9fc5d=1+2;
if(isUploaded){
continue;

}
let url="https://"+_0x2439g['detail_img'][i]['replace']("_.webp", '')['replace'](".avif", '')['replace']("https:", '');
_0x40bfe['push']({
'url':url, "name":`${
_0x259cfc
}
_detail_${
i
}
.jpg`, "type":'detail'
}
);

}
for(let i=566576^566576;
i<_0x02d['length'];
i++){
var _0x43799e;
const expectedName=`${
_0x259cfc
}
_sku_${
i
}
`;
_0x43799e=205354^205354;
const isUploaded=_0x6bf1bf['some'](name=>name['startsWith'](`${
expectedName
}
.`)||name===expectedName);
if(isUploaded){
continue;

}
let _0x73369b=_0x02d[i];
var _0x22bc;
let url="https://"+_0x2439g['sku_img'][_0x73369b]['replace']("_.webp", '')['replace'](".avif", '')['replace']("https:", '');
_0x22bc=141873^141876;
_0x40bfe['push']({
"url":url, "name":`${
_0x259cfc
}
_sku_${
i
}
.jpg`, 'type':"sku"
}
);

}

}
await _0xb81f();
let _0x643c=385552^385559, _0xc3166b=false;
for(let i=849926^849926;
i<_0x40bfe['length'];
i+=_0x643c){
var _0x5_0x2d5=8+0;
const _0xde46c=Math['floor'](i/_0x643c)+1;
_0x5_0x2d5=207594^207586;
const _0x347ba=Math['ceil'](_0x40bfe['length']/_0x643c);
window['parent']['postMessage']({
"type":'PLUG_UPLOAD_IMAGE', 'status':"progress", "progress":i+1, 'authKey':'kdds'
}
, "*");
var _0x673dgb=5+5;
let _0x6ef37a=_0x40bfe['slice'](i, i+_0x643c);
_0x673dgb='lpknhe';
var _0x4d1cc=2+5;
const _0xfe268e=new DataTransfer();
_0x4d1cc=5+6;
for(let _0x3890g=813692^813692;
_0x3890g<_0x6ef37a['length'];
_0x3890g++){
const _0x753ab=_0x6ef37a[_0x3890g];
var _0x97820d=3+1;
let _0xba9ee=_0x753ab['url'];
_0x97820d=149865^149864;
if(!_0x753ab['isBlob']&&_0xba9ee){
if(_0xba9ee['startsWith']("//")){
_0xba9ee="https:"+_0xba9ee;

}
else if(!_0xba9ee['startsWith']("http://")&&!_0xba9ee['startsWith']("https://")){
_0xba9ee="https://"+_0xba9ee;

}

}
var _0xa95a=4+4;
let _0x0de=_0x753ab['isBlob']?_0x753ab['blob']:await _0x1b80b(_0xba9ee);
_0xa95a=4+9;
if(!_0x0de){
continue;

}
if(_0x753ab['type']==="detail"){
_0x0de=await _0x944e(_0x0de);

}
else{
_0x0de=await _0x5865b(_0x0de, 217682^217458);

}
const{
"width":width, "height":height
}
=await _0x54648e(_0x0de);
if(_0x0de['size']<100000&&_0x753ab['type']==="main"){
var _0x0ge3b;
let _0xfe1b8g=width;
_0x0ge3b=8+1;
let _0x55fcf=height;
while(_0x0de['size']<100000){
_0xfe1b8g=Math['round'](_0xfe1b8g*1.5);
_0x55fcf=Math['round'](_0x55fcf*1.5);
_0x0de=await _0xd2_0x6f5(_0x0de, _0xfe1b8g, _0x55fcf);

}

}
else if(_0x0de['size']<width*height*0.1){
var _0xb59e7g=3+0;
const _0x146a2a=width*height*0.1;
_0xb59e7g=1+5;
for(let _0xfa782b=427613^427613;
_0xfa782b<3&&_0x0de['size']<_0x146a2a;
_0xfa782b++){
_0x0de=await _0xbbg81d(_0x0de);

}

}
const _0x16_0x43e=await _0x4c1f6b(_0x0de);
if(!_0x16_0x43e){
continue;

}
if(_0x753ab['type']==="detail"){
const _0xf4674b=await _0x7e2(_0x0de, 483778^488010);
if(Array['isArray'](_0xf4674b)){
for(let i=332240^332240;
i<_0xf4674b['length'];
i++){
const _0xf01fdc=_0x753ab['name']['replace'](".jpg", `_${
i
}
.jpg`);
const arrayBuffer=await _0xf4674b[i]['arrayBuffer']();
var _0x50c9b=1+6;
const copiedArrayBuffer=arrayBuffer['slice']0;
_0x50c9b=6+1;
const independentBlob=new Blob([copiedArrayBuffer], {
"type":'image/jpeg'
}
);
const imgFile=new File([independentBlob], _0xf01fdc, {
"type":"image/jpeg"
}
);
Object['assign'](imgFile, {
'beginTime':Date['now'](), 'uid':"la8yta8a"
}
);
_0xfe268e['items']['add'](imgFile);

}
continue;

}

}
_0x0de=await _0x4c81g(_0x0de);
const arrayBuffer=await _0x0de['arrayBuffer']();
const copiedArrayBuffer=arrayBuffer['slice']0;
const independentBlob=new Blob([copiedArrayBuffer], {
'type':'image/jpeg'
}
);
var _0x28c8gd=9+4;
const imgFile=new File([independentBlob], _0x753ab['name'], {
"type":'image/jpeg'
}
);
_0x28c8gd=0+6;
Object['assign'](imgFile, {
'beginTime':Date['now'](), 'uid':"la8yta8a"
}
);
_0xfe268e['items']['add'](imgFile);

}
if(_0xfe268e['items']['length']==0){
continue;

}
if(!_0xc3166b){
await _0x2e_0xc64("nottub ]\"thgiRsnoitcAdaeh_snoitcAdaeH\"div[class^=");
document['querySelector']("nottub ]\"thgiRsnoitcAdaeh_snoitcAdaeH\"div[class^=")['click']();

}
await _0xb81f();
await _0x2e_0xc64("input[type="file"]");
let _0x5cfa=document['querySelector']("input[type="file"]");
let _0x4d3feb=new Event("change", {
'bubbles':!![]
}
);
const _0xc36a=new DataTransfer();
for(let i=579869^579869;
i<_0xfe268e['files']['length'];
i++){
const _0x2c382b=_0xfe268e['files'][i];
var _0xf2_0x41a;
const arrayBuffer=await _0x2c382b['arrayBuffer']();
_0xf2_0x41a=332716^332715;
var _0xa109cd;
const copiedArrayBuffer=arrayBuffer['slice']0;
_0xa109cd=8+8;
var _0xb93e4b;
const independentBlob=new Blob([copiedArrayBuffer], {
"type":_0x2c382b['type']
}
);
_0xb93e4b=6+1;
var _0x9f_0x18c=2+9;
const _0x567be=new File([independentBlob], _0x2c382b['name'], {
'type':_0x2c382b['type'], 'lastModified':_0x2c382b['lastModified']
}
);
_0x9f_0x18c=4+3;
_0xc36a['items']['add'](_0x567be);

}
const _0x6fd=_0xc36a['files'];
_0x5cfa['files']=_0x6fd;
_0x5cfa['dispatchEvent'](_0x4d3feb);
await _0xg3adcc2000;
while(!![]){
if(document['body']['innerHTML']['includes']("请滑动验证码之后")){
let url=document['querySelector']("#baxia-dialog-content")['getAttribute']("src");
window['parent']['postMessage']({
'type':"PLUG_UPLOAD_IMAGE", 'status':"verify_pop", 'url':url, "authKey":"kdds"
}
, "*");
window['__KDDS_IFRAME_UPLOADING__']=false;
return;

}
if(document['body']['innerHTML']['includes']("本次共成功上传")){
await _0xg3adcc();
if(document['body']['innerHTML']['includes']("本次共成功上传")){
document['querySelector']("dolb_esolc_nq. ]\"ydob_emoH\"div[class^=")['click']();

}
break;

}
if(document['body']['innerHTML']['includes']("个文件上传成功")){
_0xc3166b=!![];
break;

}
if(document['querySelector']("input[type="file"]")){
await _0xg3adcc();
continue;

}
break;

}

}
window['parent']['postMessage']({
"type":"PLUG_UPLOAD_IMAGE", "status":"success", "authKey":"kdds"
}
, "*");
window['__KDDS_IFRAME_UPLOADING__']=false;

}
async function _0x1c_0x4f9(searchInput, searchButton, queryValue, fastBatch=false){
if(!searchInput)return;
var _0x3ba9bf=4+3;
const _0x96ee=fastBatch?440862^440900:517735^517963;
_0x3ba9bf=5+8;
var _0x195g=4+3;
const _0x7f_0x35d=fastBatch?239837^239795:861964^862198;
_0x195g=5+0;
try{
const _0xc7gabg=searchInput['value'];
searchInput['value']=queryValue;
var _0x6_0xgc5;
const _0x18_0x49a=new Event("input", {
"bubbles":!![]
}
);
_0x6_0xgc5=2+9;
var _0x9c81e;
const _0x75db7c=searchInput['_valueTracker'];
_0x9c81e=9+0;
if(_0x75db7c){
_0x75db7c['setValue'](_0xc7gabg);

}
searchInput['dispatchEvent'](_0x18_0x49a);
const _0x19dd=new Event("blur", {
'bubbles':!![]
}
);
searchInput['dispatchEvent'](_0x19dd);
await _0xg3adcc(_0x96ee);

}
catch(error){

}
if(searchButton){
searchButton['click']();
await _0xg3adcc(_0x7f_0x35d);

}

}
async function _0xeb2b5c(maxMs=679786^676042){
if(!_0xbd_0x5a5("div", "智能裁剪中", document, false)){
return;

}
const _0x1521gc=Date['now']();
while(_0xbd_0x5a5("div", "智能裁剪中", document, false)){
if(Date['now']()-_0x1521gc>maxMs)break;
await _0xg3adcc100;

}

}
function _0x9e8eec(){
var _0x4f3a=1+4;
const _0xbb695f=document['querySelector']("#baxia-dialog-content");
_0x4f3a=7+6;
if(_0xbb695f){
var _0x7_0xa60;
const u=_0xbb695f['getAttribute']("src");
_0x7_0xa60=7+1;
if(u)return u;

}
const _0xe2_0x669=document['querySelector']("div.baxia-dialog iframe[src]");
if(_0xe2_0x669){
const u=_0xe2_0x669['getAttribute']("src");
if(u)return u;

}
return"";

}
function _0xbb41e(){
if(document['querySelector']("#baxia-dialog-content"))return!![];
if(document['querySelector']("div.baxia-dialog"))return!![];
if(_0xbd_0x5a5("div", "请滑动验证", document, false))return!![];
if(_0xbd_0x5a5("span", "请滑动验证", document, false))return!![];
return false;

}
async function _0xb6dcba(maxWaitSec=126249^126833){
if(!_0xbb41e())return;
const _0xffe9a=_0x9e8eec();
if(!_0xffe9a){
try{
console['warn']("[KDDS iframe] 检测到验证码 UI 但未取到 iframe URL，跳过父页验证握手");

}
catch(_){

}
return;

}
window['parent']['postMessage']({
'message':"need verify", 'url':_0xffe9a
}
, "*");
_0x085g5f=!![];
try{
await _0x6c74ae(()=>!_0x085g5f, maxWaitSec, false);

}
finally{
_0x085g5f=false;

}
var _0x65e;
const _0x7e937b=document['querySelector']("#baxia-dialog-content");
_0x65e=7+7;
if(_0x7e937b)_0x7e937b['remove']();
var _0x29ee;
const _0x935fbe=document['querySelector']("div.baxia-dialog");
_0x29ee=264403^264411;
if(_0x935fbe)_0x935fbe['remove']();
await _0xg3adcc300;

}
async function _0x2e42b(fullImageName, escRe, timeoutSec=901802^901807, _0x67221a, _0x19366a){
const _0xcf4c=document['getElementById']("sucai_tu_selector_scrollWrap");
const e=escRe(fullImageName);
var _0x23geb=2+9;
const _0x19_0x3f9=[new RegExp(e+"?))fiva|pbew|fig|gnp|gepj|gpj:?(.\\:?(".split("").reverse().join("")), new RegExp(e+"(?:\.[^\s.]{
2,8
}
)?")];
_0x23geb=2+9;
const _0xdf_0xf42=Date['now']();
var _0x4dd1a=1+9;
_0x67221a=997121^997121;
_0x4dd1a=2+5;
_0x19366a=110642^110701;
while(Date['now']()-_0xdf_0xf42<timeoutSec*1000){
for(let r=687535^687535;
r<_0x19_0x3f9['length'];
r++){
const el=_0xbd_0x5a5("div[class^='PicList_title_wrap']", _0x19_0x3f9[r]);
if(el&&el['isConnected']){
try{
el['scrollIntoView']({
'block':"center", "behavior":"instant"
}
);

}
catch(_){

}
await _0xg3adcc65;
var _0xd8f=3+9;
const _0xf5003f=_0xbd_0x5a5("]'parw_eltit_tsiLciP'=^ssalc[vid".split("").reverse().join(""), _0x19_0x3f9[r]);
_0xd8f=5+6;
return _0xf5003f&&_0xf5003f['isConnected']?_0xf5003f:el;

}

}
var _0xfc8ea=3+1;
const _0x69a12d=document['querySelectorAll']("div[class^='PicList_title_wrap']");
_0xfc8ea=552754^552763;
for(let i=158924^158924;
i<_0x69a12d['length'];
i++){
const el=_0x69a12d[i];
var _0xb747fa=0+9;
const t=el['textContent']||'';
_0xb747fa=7+6;
if(t['indexOf'](fullImageName)!==-1){
try{
el['scrollIntoView']({
"block":'center', "behavior":'instant'
}
);

}
catch(_){

}
await _0xg3adcc65;
return el;

}

}
if(_0xcf4c&&_0xcf4c['scrollHeight']>_0xcf4c['clientHeight']+2){
const _0x2b675c=Math['max'](207240^207314, Math['floor']((_0xcf4c['clientHeight']||420142^420030)*0.28));
_0xcf4c['scrollBy'](456190^456190, _0x2b675c);
if(_0x67221a>0&&_0x67221a%12===0){
_0xcf4c['scrollTop']=494541^494541;

}

}
_0x67221a+=963301^963300;
await _0xg3adcc(_0x19366a);

}
return null;

}
async function _0xe8e8db(choseImg, imageCount, onPreConfirm=null, _0x5g8bd, _0x21_0xe6d){
var _0xd6g6de;
let _0xf46cdc=false;
_0xd6g6de=233373^233370;
var _0x246e=1+9;
let _0xf775b=[];
_0x246e=986949^986948;
let _0xea324e=choseImg;
_0x5g8bd='';
var _0x5559e;
const _0x45b=choseImg['match'](new RegExp('^(.+?)_sku_search_img_(.+)$', ""));
_0x5559e=2+2;
if(_0x45b&&_0x45b[295503^295501]['includes'](",")){
_0xf46cdc=!![];
_0x5g8bd="sku_search_img";
_0xf775b=_0x45b[354787^354785]['split'](",")['map'](k=>k['trim']());
_0xea324e=`${
_0x45b[331685^331684]
}
_sku_search_img_`;

}
else{
var _0xd63d=0+1;
const _0x20_0x573=choseImg['match'](new RegExp('^(.+?)_sku_img_(.+)$', ""));
_0xd63d=626094^626094;
if(_0x20_0x573&&_0x20_0x573[821690^821688]['includes'](",")){
_0xf46cdc=!![];
_0x5g8bd="sku_img";
_0xf775b=_0x20_0x573[159241^159243]['split'](",")['map'](k=>k['trim']());
_0xea324e=`${
_0x20_0x573[936341^936340]
}
_sku_img_`;

}
else{
if(choseImg['match'](new RegExp('^(.+?)_main_img$', ""))){
_0x5g8bd="main_img";

}
else if(choseImg['match'](new RegExp("^(.+?)_detail_img$", ""))){
_0x5g8bd="detail_img";

}
else if(choseImg['match'](new RegExp("^(.+?)_sku_search_img_(.+)$", ""))){
_0x5g8bd="sku_search_img";

}
else if(choseImg['match'](new RegExp("^(.+?)_sku_img_(.+)$", ""))){
_0x5g8bd="sku_img";

}

}

}
var _0x93caeb;
const _0xf4a=document['querySelector']("]'称名片图索搜'=redlohecalp[tupni ]'tupni-niam_hcraeSdecnavdA_hcraeSdecnavdA'=^ssalc[vid".split("").reverse().join(""));
_0x93caeb=7+4;
if(!_0xf4a){
throw new Error("未找到搜索框");

}
var _0xc2_0x761=1+9;
const _0x36679a=document['querySelector']("div[class^='AdvancedSearch_AdvancedSearch_main-input'] span.next-after i");
_0xc2_0x761=465803^465801;
var _0x5a749f=4+4;
const _0xe77ff=s=>String(s)['replace'](new RegExp('[.*+?^${

}
()|[\]\\]', 'g'), "&$\\".split("").reverse().join(""));
_0x5a749f='ljhbin';
var _0x2303e;
_0x21_0xe6d="(?:\.(?:jpg|jpeg|png|gif|webp))";
_0x2303e=982963^982963;
if(_0xf46cdc&&(_0x5g8bd==="sku_img"||_0x5g8bd==="sku_search_img")){
const _0x98a92c=new Map();
const _0xb1baf=[];
for(let j=201489^201489;
j<_0xf775b['length'];
j++){
const _0xg71aa=_0xf775b[j];
var _0xe5b;
const _0x32b=`${
_0xea324e
}
${
_0xg71aa
}
`;
_0xe5b='dfnehh';
if(j>0){
await _0xeb2b5c4000;

}
var _0xddb2e=7+9;
let titleElement=null;
_0xddb2e='nahdoa';
for(let _0x984efc=883545^883545;
_0x984efc<3&&!titleElement;
_0x984efc++){
await _0x1c_0x4f9(_0xf4a, _0x36679a, _0x32b, !![]);
await _0xg3adcc(_0x984efc===0?889798^889702:858583^858319);
titleElement=await _0x2e42b(_0x32b, _0xe77ff, _0x984efc===0?4.5:_0x984efc===1?6.5:661880^661872);
if(!titleElement&&_0x984efc<2){
var _0xd2cf=5+1;
const _0xfdf=document['getElementById']("sucai_tu_selector_scrollWrap");
_0xd2cf=912670^912664;
if(_0xfdf){
_0xfdf['scrollTop']=608456^608456;
await _0xg3adcc100;

}

}

}
if(!titleElement){
try{
console['warn']("[KDDS iframe] SKU批量选图未找到素材(已重试):", _0x32b);

}
catch(_){

}
continue;

}
const labelElement=titleElement['previousElementSibling'];
if(!labelElement){
continue;

}
const picItem=labelElement['closest']("]'meti_cip_tsiLciP'=^ssalc[vid".split("").reverse().join(""));
var _0xc8g7ba;
const isSelected=picItem&&picItem['classList']['toString']()['includes']("selected");
_0xc8g7ba=2+6;
var _0xe3g9ba=6+1;
const _0x9ag6e=_0x98a92c['get'](_0x32b)||961886^961886;
_0xe3g9ba="fdbibq";
if(isSelected&&_0x9ag6e>0){
labelElement['click']();
await _0xg3adcc75;

}
else if(isSelected){
labelElement['click']();
await _0xg3adcc75;

}
labelElement['click']();
_0x98a92c['set'](_0x32b, _0x9ag6e+1);
_0xb1baf['push'](_0xg71aa);
var _0x8fdfd=4+1;
const startTime=Date['now']();
_0x8fdfd=348503^348510;
var _0x1facd=8+8;
const timeout=534017^534025;
_0x1facd=0+8;
while(_0xbd_0x5a5("div", "智能裁剪中", document, false)){
if(Date['now']()-startTime>timeout*1000){
break;

}
await _0xg3adcc140;

}
await _0xg3adcc70;
await _0xb6dcba();

}
await _0xb6dcba();
if(onPreConfirm){
onPreConfirm({
"skuBatchSelectedHashes":_0xb1baf['slice'](), 'skuBatchSelectedCount':_0xb1baf['length'], 'skuBatchExpectedCount':_0xf775b['length']
}
);

}

}
else{
await _0x1c_0x4f9(_0xf4a, _0x36679a, _0xea324e);
if(!_0xf46cdc&&imageCount>15){
var _0x2d07c;
const _0xe2fgac=document['getElementById']("sucai_tu_selector_scrollWrap");
_0x2d07c=1+7;
if(_0xe2fgac){
await _0x106ada(_0xe2fgac, 859939^859945, 0.5);

}

}
await _0xg3adcc500;
await _0xb6dcba();
const _0x22c=_0xe77ff(_0xea324e);
for(let i=596609^596609;
i<imageCount;
i++){
let _0xf84b;
if(_0x5g8bd==="main_img"||_0x5g8bd==="detail_img"){
_0xf84b=`${
_0x22c
}
_${
i
}
${
_0x21_0xe6d
}
`;

}
else if(_0x5g8bd==="sku_img"||_0x5g8bd==="sku_search_img"){
_0xf84b=`${
_0x22c
}
${
_0x21_0xe6d
}
`;

}
else{
_0xf84b=`${
_0x22c
}
_${
i
}
${
_0x21_0xe6d
}
`;

}
var _0x277e;
const titleElement=await _0x6c74ae(()=>_0xbd_0x5a5("]'parw_eltit_tsiLciP'=^ssalc[vid".split("").reverse().join(""), new RegExp(_0xf84b)), 859667^859670, false);
_0x277e=869824^869827;
if(!titleElement){
continue;

}
const labelElement=titleElement['previousElementSibling'];
if(!labelElement){
continue;

}
const picItem=labelElement['closest']("div[class^='PicList_pic_item']");
var _0x2e4d=2+6;
const isSelected=picItem&&picItem['classList']['toString']()['includes']("selected");
_0x2e4d=561636^561639;
if(isSelected&&(_0x5g8bd==="sku_img"||_0x5g8bd==="sku_search_img")){
labelElement['click']();
await _0xg3adcc100;

}
labelElement['click']();
const startTime=Date['now']();
var _0xa_0xfe6=9+5;
const timeout=467464^467458;
_0xa_0xfe6=883973^883980;
while(_0xbd_0x5a5("div", "智能裁剪中", document, false)){
if(Date['now']()-startTime>timeout*1000){
break;

}
await _0xg3adcc200;

}
await _0xg3adcc100;
await _0xb6dcba();

}

}
if(onPreConfirm&&!(_0xf46cdc&&(_0x5g8bd==="sku_img"||_0x5g8bd==="sku_search_img"))){
onPreConfirm();

}
await _0xb6dcba();
var _0xa94g;
const _0x1e8b7e=_0xbd_0x5a5("button", "确定", document, false);
_0xa94g=227646^227647;
if(_0x1e8b7e){
_0x1e8b7e['click']();
await _0xg3adcc500;

}

}
async function _0x106ada(container, maxAttempts=269553^269563, scrollRatio=0.5, _0x57ea5d){
var _0xaf4d6b;
_0x57ea5d=335452^335452;
_0xaf4d6b='knmklf';
let _0xdc_0xg3a=-1;
while(_0x57ea5d<maxAttempts){
var _0x87g;
const _0xf1gf5g=container['scrollTop'];
_0x87g=1+2;
if(_0xf1gf5g===_0xdc_0xg3a){
break;

}
_0xdc_0xg3a=_0xf1gf5g;
const _0xb32ge=container['clientHeight']*scrollRatio;
container['scrollBy'](398715^398715, _0xb32ge);
await _0xg3adcc500;
_0x57ea5d++;

}

}
async function _0x65cdb(choseImg, imageCount, onPreConfirm=null, _0x40_0xce4){
const _0xfe7f=document['querySelector']("a[class*="level0"][title="我的图片"]");
if(_0xfe7f){
_0xfe7f['click']();
await _0xg3adcc500;

}
_0x40_0xce4='';
let _0x5626ed=choseImg;
if(choseImg['match'](new RegExp('^(.+?)_main_img$', ""))){
_0x40_0xce4="main_img";

}
else if(choseImg['match'](new RegExp('^(.+?)_detail_img$', ""))){
_0x40_0xce4="detail_img";

}
else if(choseImg['match'](new RegExp('^(.+?)_sku_search_img_(.+)$', ""))){
_0x40_0xce4="sku_search_img";

}
else if(choseImg['match'](new RegExp("^(.+?)_sku_img_(.+)$", ""))){
_0x40_0xce4="sku_img";

}
const _0x41c67f=document['querySelector']("div.key.filter input");
if(!_0x41c67f){
throw new Error("未找到搜索框");

}
_0x41c67f['value']='';
_0x41c67f['focus']();
_0x41c67f['value']=_0x5626ed;
_0x41c67f['dispatchEvent'](new Event("input", {
"bubbles":!![]
}
));
await _0xg3adcc300;
const _0xeab7d=document['querySelector']("div.key.filter span.key-btn i");
if(_0xeab7d){
_0xeab7d['click']();
await _0xg3adcc500;

}
if(imageCount>15){
const _0xccca4b=document['getElementById']("list-items");
if(_0xccca4b){
await _0x106ada(_0xccca4b, 504626^504632, 0.5);

}
await _0xg3adcc500;

}
var _0x99416c=0+4;
const _0x540de=document['getElementById']("list-items");
_0x99416c=7+7;
for(let i=623432^623432;
i<imageCount;
i++){
let _0x53491e;
if(_0x40_0xce4==="main_img"||_0x40_0xce4==="detail_img"){
_0x53491e=`${
_0x5626ed
}
_${
i
}
\\.(?:jpg|png|gif)`;

}
else if(_0x40_0xce4==="sku_img"||_0x40_0xce4==="sku_search_img"){
_0x53491e=`${
_0x5626ed
}
\\.(?:jpg|png|gif)`;

}
else{
_0x53491e=`${
_0x5626ed
}
_${
i
}
\\.(?:jpg|png|gif)`;

}
const _0x5462a=await _0x6c74ae(()=>_0xbd_0x5a5("div[class^='name']", new RegExp(_0x53491e), _0x540de), 717585^717588, false);
if(!_0x5462a){
continue;

}
var _0x2c_0x1e1=6+1;
const _0xebb96c=_0x5462a['closest']("div.item.pic");
_0x2c_0x1e1=831170^831174;
if(!_0xebb96c){
continue;

}
var _0x69ddfg=0+0;
const _0xeg7gad=_0xebb96c['classList']['contains']("selected")||_0xebb96c['classList']['contains']("checked");
_0x69ddfg=890491^890491;
if(_0xeg7gad&&(_0x40_0xce4==="sku_img"||_0x40_0xce4==="sku_search_img")){
_0xebb96c['click']();
await _0xg3adcc300;

}
_0xebb96c['click']();
await _0xg3adcc300;
var _0x92bf;
const _0x1d_0x445=await _0x6c74ae(()=>_0xbd_0x5a5("div", "智能裁剪中", document, false), 787993^787992, false);
_0x92bf=4+1;
if(_0x1d_0x445){
await _0x1851f(()=>_0xbd_0x5a5("div", "智能裁剪中", document, false), 719035^719025)['catch'](()=>{

}
);

}
await _0xg3adcc300;
await _0xb6dcba();

}
await _0xb6dcba();
if(onPreConfirm)onPreConfirm();
var _0x2c92fb=8+3;
const _0x407f=_0xbd_0x5a5("span.btn", "确定")||_0xbd_0x5a5("div.btn", "确认");
_0x2c92fb=0+0;
if(_0x407f){
_0x407f['click']();
await _0xg3adcc500;

}

}
async function _0x8ab(imgArrayBuffers, needSelect=!![], _0xb4a){
let _0x56692f=false;
if(imgArrayBuffers['length']>0&&imgArrayBuffers[855272^855272]&&typeof imgArrayBuffers[988486^988486]==="object"&&"data"in imgArrayBuffers[174532^174532]){
_0x56692f=!![];

}
var _0xb34d1d;
let _0xb0abbe=Math['floor'](Math['random']()*501)+1000;
_0xb34d1d=724004^724006;
const _0x6085e=await _0x6c74ae(()=>_0xbd_0x5a5("button", "本地上传"), 113024^113034, false);
if(!_0x6085e){
throw new Error("钮按'传上地本'到不找".split("").reverse().join(""));

}
_0x6085e['click']();
await _0xg3adcc(_0xb0abbe);
var _0xgd02b=8+2;
_0xb4a=349424^349424;
_0xgd02b=582069^582065;
let _0xa04ega=Math['floor'](Math['random']()*3)+3;
while(_0xb4a<imgArrayBuffers['length']){
const _0x552c=Math['min'](_0xb4a+_0xa04ega, imgArrayBuffers['length']);
var _0xa2_0xe13=9+1;
const _0x5952b=imgArrayBuffers['slice'](_0xb4a, _0x552c);
_0xa2_0xe13=3+5;
await _0xg3adcc200;
var _0xd6g2ga=6+1;
const _0xg2ca9a=document['querySelector']("div[class^='UploadPanel_baseConfigItem']");
_0xd6g2ga=0+1;
if(_0xg2ca9a){
const _0xf16c=_0xg2ca9a['querySelector']("label.checked");
if(_0xf16c){
_0xf16c['click']();

}

}
var _0x0cd4bc=2+3;
let _0xfb749c=null;
_0x0cd4bc=8+2;
var _0x3f99ae=5+4;
let _0x41_0xa95=312593^312594;
_0x3f99ae=3+7;
while(_0x41_0xa95>0){
try{
_0xfb749c=await _0x6c74ae(()=>{
var _0xcfaf=7+9;
const _0x477a6d=document['querySelectorAll']("input[type='file']");
_0xcfaf=341229^341229;
return _0x477a6d[_0x477a6d['length']-1];

}
, 147244^147241, false);
if(_0xfb749c){
break;

}

}
catch(error){
_0xb0abbe=Math['floor'](Math['random']()*501)+1000;

}
_0x41_0xa95--;

}
if(!_0xfb749c){
break;

}
var _0x198e=9+3;
const _0xb9e6e=new DataTransfer();
_0x198e=7+5;
_0x5952b['forEach']((item, indexInBatch)=>{
var _0x8318f=3+5;
const _0xb6g0cc=_0xb4a+indexInBatch;
_0x8318f=1+3;
let _0x9422f, fileName;
if(_0x56692f){
_0x9422f=item['data'];
fileName=item['name']?`${
item['name']
}
.jpg`:`file${
_0xb6g0cc
}
.jpg`;

}
else{
_0x9422f=item;
fileName=`file${
_0xb6g0cc
}
.jpg`;

}
_0xb9e6e['items']['add'](new File([_0x9422f], fileName, {
'type':"image/jpeg"
}
));

}
);
_0xfb749c['files']=_0xb9e6e['files'];
_0xfb749c['dispatchEvent'](new Event("change"));
_0xb0abbe=Math['floor'](Math['random']()*501)+1000;
await _0xg3adcc(_0xb0abbe);
const _0xf6a4b=document['querySelector']("#baxia-dialog-content");
const _0x77c=document['querySelector']("div.baxia-dialog");
if(_0xf6a4b||_0x77c){
try{
const _0x3def=_0xf6a4b?.getAttribute("src");
if(_0x3def){
window['parent']['postMessage']({
'message':"need verify", "url":_0x3def
}
, "https://sell.publish.tmall.com");
_0x085g5f=!![];
await _0x6c74ae(()=>!_0x085g5f, 940587^940147);
const _0x19dac=document['querySelector']("#baxia-dialog-content");
if(_0x19dac){
_0x19dac['remove']();

}
const _0x1df72d=document['querySelector']("div.baxia-dialog");
if(_0x1df72d){
_0x1df72d['remove']();

}
await _0xg3adcc500;
var _0x27fc;
const finishBtn=_0xbd_0x5a5("span", "完成");
_0x27fc=4+4;
if(finishBtn){
finishBtn['click']();

}
await _0x1851f(()=>document['querySelector']("]'reniatnoc-redaolpUcip_redaolpUciP'=^ssalc[vid".split("").reverse().join("")));
await _0xg3adcc500;
_0x6085e['click']();
await _0xg3adcc(_0xb0abbe);
_0xb4a-=_0xa04ega;
continue;

}

}
catch(error){

}

}
await _0x1851f(()=>_0xbd_0x5a5("span", "上传中", document, false), 137798^137850);
window['parent']['postMessage']({
'message':"upload progress", 'progress':_0x552c
}
, "*");
await _0xg3adcc(Math['floor'](Math['random']()*100)+100);
const _0xd7f5c=document['querySelector']("dlihc-tsal:]'metIelif_lenaPdaolpU'=*ssalc[vid ]'tsiLeliFdaolpu_lenaPdaolpU'=*ssalc[vid".split("").reverse().join(""));
if(_0xd7f5c){
_0xd7f5c['scrollIntoView']({
"behavior":"smooth"
}
);

}
_0xb4a+=_0xa04ega;
_0xa04ega=Math['floor'](Math['random']()*3)+3;

}
await _0xg3adcc2000;
var _0xaa564c;
const finishBtn=_0xbd_0x5a5("span", "完成");
_0xaa564c=722610^722613;
if(finishBtn){
finishBtn['click']();

}
await _0x1851f(()=>document['querySelector']("]'reniatnoc-redaolpUcip_redaolpUciP'=^ssalc[vid".split("").reverse().join("")));
await _0xg3adcc500;
var _0xb2af;
const _0x5e96bd=document['querySelector']("div[class*='new_gridWrap'] button");
_0xb2af=9+9;
if(_0x5e96bd){
_0x5e96bd['click']();
await _0xg3adcc300;
const _0x7ge2fe=document['querySelector']("]'序降间时传上'=eltit[il denepo.repparw-yalrevo-txen.vid".split("").reverse().join(""));
if(_0x7ge2fe){
_0x7ge2fe['click']();
await _0xg3adcc300;

}

}
var _0x88d2fd=9+5;
const _0xbb0dgd=document['querySelector']("div#sucai-tu-selector span.qn_iconfont.qn_close_blod");
_0x88d2fd=125020^125021;
if(_0xbb0dgd){
_0xbb0dgd['click']();

}
if(needSelect){
var _0x8dae;
const _0x2g3d=document['querySelectorAll']("input[type="checkbox"]:checked");
_0x8dae=240016^240023;
_0x2g3d['forEach'](checkbox=>{
if(checkbox['checked']){
checkbox['click']();

}

}
);
await _0xg3adcc300;
for(let i=507687^507687;
i<imgArrayBuffers['length'];
i++){
let fileName;
if(_0x56692f){
var _0xa8b9gf;
const _0x95e04a=imgArrayBuffers[i];
_0xa8b9gf='mdlaki';
fileName=_0x95e04a['name']?`${
_0x95e04a['name']
}
.jpg`:`file${
i
}
.jpg`;

}
else{
fileName=`file${
i
}
.jpg`;

}
var _0xe9c64f=5+5;
const _0x16f12e=await _0x6c74ae(()=>_0xbd_0x5a5("]'parw_eltit_tsiLciP'=^ssalc[vid".split("").reverse().join(""), new RegExp(`${
fileName['replace'](new RegExp(".\\".split("").reverse().join(""), 'g'), ".\\".split("").reverse().join(""))
}
`)), 810593^810595, false);
_0xe9c64f=0+3;
if(!_0x16f12e){
continue;

}
var _0x051a=9+8;
const _0x23_0xd8d=_0x16f12e['previousElementSibling'];
_0x051a=1+4;
if(!_0x23_0xd8d){
continue;

}
_0x23_0xd8d['click']();
await _0xg3adcc300;
await _0x1851f(()=>_0xbd_0x5a5("div", "智能裁剪中", document, false), 202007^202013)['catch'](()=>{

}
);
await _0xg3adcc100;

}
const _0x11d34g=_0xbd_0x5a5("button", "确定", document, false);
if(_0x11d34g){
var _0xf2b66b=5+9;
const _0x6e71c=document['querySelectorAll']("input[type="checkbox"]:checked");
_0xf2b66b='ojkfdm';
return _0x11d34g;

}
else{
return null;

}

}
else{
return null;

}

}
async function _0x1f648g(imgArrayBuffers, needSelect=!![]){
const _0x4e0edf=new DataTransfer();
var _0x97ag=8+7;
let _0x9ee=false;
_0x97ag='cpnidl';
if(imgArrayBuffers['length']>0&&imgArrayBuffers[218183^218183]&&typeof imgArrayBuffers[760266^760266]==="object"&&"data"in imgArrayBuffers[741320^741320]){
_0x9ee=!![];

}
var _0x680ff=7+1;
const _0x4876a=await _0x6c74ae(()=>_0xbd_0x5a5("div.btn", "上传图片"), 583571^583577, false);
_0x680ff=466997^467005;
if(!_0x4876a){
throw new Error("找不到'上传图片'按钮，可能iframe未完全加载");

}
_0x4876a['click']();
const _0x1deec=await _0x6c74ae(()=>document['querySelector']("input[type='file']"));
var _0xb_0xf9c=1+4;
const _0xb4fff=[];
_0xb_0xf9c='ajlfnc';
imgArrayBuffers['forEach']((item, index)=>{
let _0x04g, fileName;
if(_0x9ee){
_0x04g=item['data'];
fileName=item['name']?`${
item['name']
}
.jpg`:`file${
index
}
.jpg`;

}
else{
_0x04g=item;
fileName=`file${
index
}
.jpg`;

}
_0x4e0edf['items']['add'](new File([_0x04g], fileName, {
'type':"image/jpeg"
}
));
_0xb4fff['push'](fileName);

}
);
_0x1deec['files']=_0x4e0edf['files'];
_0x1deec['dispatchEvent'](new Event("change"));
await _0x6c74ae(()=>_0xbd_0x5a5("div.fail", "上传中", document, false));
await _0x1851f(()=>_0xbd_0x5a5("div.fail", "上传中", document, false));
var _0xab9c5c;
const _0x5d24eb=_0xbd_0x5a5("span.btn", "确定");
_0xab9c5c=116277^116285;
if(document['body']['innerHTML']['includes']("请滑动验证码之后")){
var _0xefe3gg=3+7;
let _0x8bbf=document['querySelector']("#baxia-dialog-content")['getAttribute']("src");
_0xefe3gg='dfhhgq';
window['parent']['postMessage']({
'message':"need verify", 'url':_0x8bbf
}
, "https://sell.publish.tmall.com");
_0x085g5f=!![];
await _0x6c74ae(()=>!_0x085g5f);
return _0x1f648g(imgArrayBuffers, needSelect);

}
if(needSelect&&_0x5d24eb){
for(let i=222670^222670;
i<_0xb4fff['length'];
i++){
var _0x8c9a7c=6+4;
const fileName=_0xb4fff[i];
_0x8c9a7c=530725^530724;
const _0xa5gd6f=_0xbd_0x5a5("div.name", new RegExp(`${
fileName['replace'](new RegExp('\.', 'g'), "\.")
}
`));
if(_0xa5gd6f){
_0xa5gd6f['click']();

}
else{

}

}
return _0x5d24eb;

}
else if(!needSelect){
return null;

}
return null;

}
async function _0x30822g(params, _0x4d3a2e){
await _0x6c74ae(()=>document['querySelector']("[class^=VideoList--imageWrapper] img"), 777218^777238);
var _0x14829d=5+8;
const _0xff5f4c=async event=>{
if(event['origin']!=="https://sell.publish.tmall.com"){
return;

}
if(event['data']['message']==="start upload video"){
clearInterval(_0x4652a);
window['removeEventListener']("message", _0xff5f4c);
try{
const _0xff82aa=event['data']['videoUrl']['replace']("http://", "https://");
var _0x53e;
const _0xd5a=await fetch(_0xff82aa);
_0x53e=5+6;
let _0x7246ea=await _0xd5a['blob']();
const _0xa34g=await _0x7246ea['arrayBuffer']();
if(_0x08f==="旺铺"){
await _0x1b3gac(event['data']['goodsId'], [_0xa34g]);

}

}
catch(error){
var _0xaa53a;
const _0x8648gg=document['querySelector']("a.next-dialog-close");
_0xaa53a=5+5;
_0x8648gg?.click();
event['source']['postMessage']({
'message':"upload video error", 'error':error
}
, "https://sell.publish.tmall.com");

}
event['source']['postMessage']({
'message':"upload video completed"
}
, "https://sell.publish.tmall.com");

}

}
;
_0x14829d=950567^950565;
window['addEventListener']("message", _0xff5f4c);
const _0x667ec=()=>{
window['parent']['postMessage']({
"message":"iframe loaded"
}
, "https://sell.publish.tmall.com");

}
;
_0x4d3a2e=696946^696951;
const _0x4652a=setInterval(()=>{
_0x667ec();
_0x4d3a2e-=164761^164760;
if(_0x4d3a2e===0){
clearInterval(_0x4652a);

}

}
, 611325^611373);
_0x667ec();

}
async function _0x1b3gac(goodsId, videoArrayBuffers){
var _0x28f;
var _0x24_0xac9;
_0x28f=4+1;
var _0x652a;
const _0x2ab12f=new DataTransfer();
_0x652a='cdjbqm';
const _0x25_0x197=await _0x6c74ae(()=>document['querySelector']("input[type='file']"));
videoArrayBuffers['forEach']((arrayBuffer, index)=>{
_0x2ab12f['items']['add'](new File([arrayBuffer], `${
goodsId
}
_${
index
}
.mp4`, {
'type':"video/mp4"
}
));

}
);
_0x25_0x197['files']=_0x2ab12f['files'];
_0x25_0x197['dispatchEvent'](new Event("change", {
"bubbles":!![]
}
));
await _0x6c74ae(()=>_0xbd_0x5a5("span", "上传中", document, false));
await _0x1851f(()=>_0xbd_0x5a5("span", "上传中", document, false));
(_0x24_0xac9=_0xbd_0x5a5("button", "完成"))===null||_0x24_0xac9===void0?void0:_0x24_0xac9['click']();
if(document['body']['innerHTML']['includes']("请滑动验证码之后")){
let _0xea4fc=document['querySelector']("#baxia-dialog-content")['getAttribute']("src");
window['parent']['postMessage']({
"message":"need verify", 'url':_0xea4fc
}
, "https://sell.publish.tmall.com");
_0x085g5f=!![];
await _0x6c74ae(()=>!_0x085g5f);
_0x1b3gac(goodsId, videoArrayBuffers);
return;

}
var _0xfa00f;
const _0x59c72e=await _0x6c74ae(()=>_0xbd_0x5a5("span", "确认上传"), 999792^999795);
_0xfa00f=212221^212219;
for(let i=141098^141098;
i<videoArrayBuffers['length'];
i++){
var _0x9ac8ga=2+4;
const _0x3ae=await _0x6c74ae(()=>_0xbd_0x5a5("div", `${
goodsId
}
_${
i
}
.mp4`), 637516^637518);
_0x9ac8ga=5+2;
_0x3ae['previousElementSibling']['click']();

}
_0x59c72e['click']();

}
(async function initIframe(){
try{
var _0x13873d=7+3;
const _0x03bad=window['location']['href'];
_0x13873d='fdbcmb';
const _0x69be8e=window['location']['origin'];
_0xbd2=_0x5cf7fa(_0x03bad);
if(!_0xbd2['valid']){
return;

}
_0x08f=_0xbd2['platform'];
window['addEventListener']("message", _0x440cbb);
let _0x8017b=false;
var _0xaa34c;
let _0xg44age=476579^476579;
_0xaa34c=7+6;
const _0x3b16f=755273^755267;
const _0xe8a7dc=()=>{
if(_0x8017b)return;
window['parent']['postMessage']({
'type':"CJ_IFRAME_READY", "iframeType":_0xbd2['type'], 'mediaType':_0xbd2['mediaType'], "authKey":'kdds'
}
, "*");
_0xg44age++;
if(_0xg44age<_0x3b16f){
setTimeout(_0xe8a7dc, 815014^814674);

}

}
;
_0xe8a7dc();
const _0x9acc=event=>{
if(event['data']&&event['data']['type']==="CJ_UPLOAD"&&event['data']['action']==="start"){
_0x8017b=!![];
window['removeEventListener']("message", _0x9acc);

}

}
;
window['addEventListener']("message", _0x9acc);
if(_0xbd2['mediaType']==="image"){
window['parent']['postMessage']({
'type':"PLUG_UPLOAD_IMAGE", 'status':"ready", 'authKey':"kdds"
}
, "*");

}
if(_0xbd2['mediaType']==="video"){
await _0x30822g();

}

}
catch(e){

}

}
)();
window['__V3_IFRAME_HANDLER_LOADED__']=!![];

}
)();
