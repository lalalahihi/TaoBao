var ajaxUrl = "";
if (AppConfig.env == "test") {
  ajaxUrl = AppConfig.apiHost; //"https://ssl.frp.weizhi.so";
} else {
  ajaxUrl = "https://api.lipinduihuan.com";
}
var utilsConfig = {
  t: "7f13fa1e98efddf3",
  r: "2fb13fa181ddfc22",
};

// 声明全局变量（如果还没有定义的话）
if (typeof cookieToolsTb === "undefined") {
  var cookieToolsTb = "";
}
var cookieToolsTbH5 = "";
addMethod = function (e) {
  localStorage.removeItem(e);
  $("body").append(
    `<script class="dsgj-callback">window['${e}'] = function (r) {localStorage['${e}'] = JSON.stringify(r || null)}</script>`,
  );
  $(".dsgj-callback").remove();
  return new Promise(function (t) {
    var n = setInterval(function () {
      var r = localStorage.getItem(e);
      if (r) {
        clearInterval(n);
        localStorage.removeItem(e);
        t(JSON.parse(r));
      }
    }, 77);
    setTimeout(function () {
      clearInterval(n);
      t(null);
    }, 3000);
  });
};
AjaxH5 = async function (
  api,
  v,
  data,
  callback,
  isErr,
  jsv = "2.6.2",
  headers,
) {
  cookieToolsTbH5 = await get_m_h5_tk();
  data = JSON.stringify(data);
  let appKey = "12574478";
  let nowTime = new Date().getTime() + "";
  let token = cookieToolsTbH5;
  // alert(token)
  // console.log('token',token)
  // token = MygetCookie('_m_h5_tk');
  // MygetCookieH5().then(data => {
  // 	token = data.result.data.value
  // 	console.log('token',token)
  // })
  if (token) {
    token = token.split("_")[0];
  }
  // console.log('_m_h5_tk',token)
  let sign = hex_md5(token + "&" + nowTime + "&" + appKey + "&" + data);
  data = encodeURIComponent(data);
  let url =
    "https://h5api.m.taobao.com/h5/" +
    api +
    "/" +
    v +
    "/?jsv=" +
    jsv +
    "&api=" +
    api +
    "&v=" +
    v +
    "&appKey=" +
    appKey +
    "&t=" +
    nowTime +
    "&sign=" +
    sign +
    "&preventFallback=true&type=jsonp&dataType=jsonp&data=" +
    data +
    "&callback=callback" +
    sign;
  $.ajax({
    type: "get",
    dataType: "jsonp",
    url: url,
    jsonpCallback: "callback" + sign,
  });
  addMethod("callback" + sign).then(function (res) {
    // console.log('AjaxH5',res)
    if (res.ret.length && res.ret[0] == "SUCCESS::调用成功") {
      res.state = true;
      callback(res);
    } else if (
      res.ret.length &&
      res.ret[0] == "FAIL_SYS_TOKEN_EMPTY::令牌为空"
    ) {
      AjaxH5(api, v, data, callback, isErr);
    } else if (
      res.ret.length &&
      res.ret[0] == "FAIL_SYS_TOKEN_EXOIRED::令牌过期"
    ) {
      AjaxH5(api, v, data, callback, isErr);
    } else {
      res.state = false;
      res.msg = res.ret ? res.ret[0] : "";
      if (isErr) {
        callback(res);
      } else if (res.data.url) {
        vm.openBlock(res.data.url);
      } else {
        callback(res);
      }
    }
  });
};
//跳转获取h5页面

// Promise
AjaxTbH5 = function (obj) {
  return new Promise((resolve, reject) => {
    getChrome({
      type: "get_current_cookies",
      data: {
        url: "https://www.taobao.com",
      },
      fun: (eventData) => {
        if (eventData.result.args) {
          let {
            data,
            api,
            v = "1.0",
            jsv = "2.6.2",
            appKey = "12574478",
          } = obj;
          data = JSON.stringify(data);
          let tokenObj = eventData.result.args.find(
            (item) => item.name == "_m_h5_tk",
          );
          if (tokenObj && tokenObj.value) {
            cookieToolsTbH5 = tokenObj.value;
          } else {
            cookieToolsTbH5 = "";
          }
          console.log("_m_h5_tk", cookieToolsTbH5);
          let nowTime = new Date().getTime() + "";
          let token = cookieToolsTbH5 ? cookieToolsTbH5.split("_")[0] : "";
          let sign = myMd5(token + "&" + nowTime + "&" + appKey + "&" + data);
          data = encodeURIComponent(data);
          let url =
            "https://h5api.m.taobao.com/h5/" +
            api +
            "/" +
            v +
            "/?jsv=" +
            jsv +
            "&api=" +
            api +
            "&v=" +
            v +
            "&appKey=" +
            appKey +
            "&t=" +
            nowTime +
            "&sign=" +
            sign +
            "&preventFallback=true&type=jsonp&dataType=jsonp&data=" +
            data +
            "&callback=callback" +
            sign;
          $.ajax({
            type: "get",
            dataType: "jsonp",
            url: url,
            jsonpCallback: "callback" + sign,
          });
          addMethod("callback" + sign).then(function (res) {
            if (res.ret.length && res.ret[0] == "SUCCESS::调用成功") {
              res.state = true;
              resolve(res);
            } else {
              res.state = false;
              res.msg = res.ret ? res.ret[0] : "请求失败！";
              resolve(res);
            }
          });
        } else {
          console.log("reloadH5Cookie获取失败");
        }
      },
    });
  });
};
AjaxTbH5SerachPic = function (obj) {
  let { data, api, v = "1.0", jsv = "2.6.2", appKey = "12574478" } = obj;
  data = JSON.stringify(data);
  let nowTime = new Date().getTime() + "";
  let token = cookieToolsTbH5 ? cookieToolsTbH5.split("_")[0] : "";
  console.log(token, "tokkkkkkkkkkkkkkk------");
  let sign = hex_md5(token + "&" + nowTime + "&" + appKey + "&" + data);
  data = encodeURIComponent(data);
  data =
    '{"appId":"34850","params":"{"pcGraphSearch":true,"region":"","strimg":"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","sortOrder":"0","ttid":"600000@taobao_android_10.16.10","tab":"all","sversion":15.8,"vm":"nw"}"}';
  let url = `https://h5api.m.taobao.com/h5/${api}/${v}/?jsv=${jsv}&appKey=${appKey}&t=${nowTime}&sign=${sign}&api=${api}&v=${v}&type=originaljson&isSec=1&dataType=jsonp`;
  // console.log(url,data,'参数====')
  //h5api.m.taobao.com/h5/mtop.relationrecommend.wirelessrecommend.recommend/2.0/?jsv=2.7.0&appKey=12574478&t=1715085580333&sign=fd15185b7bddb6a0319c1dcf4190973b&api=mtop.relationrecommend.WirelessRecommend.recommend&v=2.0&type=originaljson&isSec=1&dataType=jsonp
  // let url = 'https://h5api.m.taobao.com/h5/' + api + '/' + v + '/?jsv='+jsv+'&api=' + api + '&v=' + v + '&appKey=' + appKey + '&t=' + nowTime + '&sign=' + sign + '&preventFallback=true&type=jsonp&dataType=jsonp&data=' + data + "&callback=callback" + sign;
  https: return new Promise((resolve, reject) => {
    $.ajax({
      type: "post",
      dataType: "json",
      url: url,
      data: "data=" + data,
      jsonpCallback: "callbackPic",
      // headers: {
      // 	origin:'https://world.taobao.com',
      // 	referer: 'https://world.taobao.com/'

      // },
      xhrFields: {
        withCredentials: true,
      },
      success: function (res) {
        console.log("接口调用成功：：", res);
        if (res.ret[0] == "FAIL_SYS_USER_VALIDATE") {
          window.open(res.data.url);
        }
      },
      error: function (err) {
        console.log("接口失败：：" + sign, err);
        function callbackPic(data) {
          console.log(data, "call------------");
          if (data.data.url) {
            window.open(data.data.url);
          }
        }
        eval(err.responseText);
      },
    });
    // console.log(addMethod.toString())
    // addMethod('callback' + sign).then(function (res) {
    // 	console.log(res,'调用搜图')
    // 	if (res.ret.length && res.ret[0] == "SUCCESS::调用成功") {
    // 		res['state'] = true;
    // 		resolve(res);
    // 	} else {
    // 		res['state'] = false;
    // 		res.msg = res.ret ? res.ret[0] : '请求失败！';
    // 		resolve(res);
    // 	}
    // })
  });
};
AjaxH5Puls = async function (postData) {
  let { api, v, data, callback, isErr, isOpenBlock } = {
    ...postData,
  };
  data = JSON.stringify(data);
  let appKey = "12574478";
  let nowTime = new Date().getTime() + "";
  let token = cookieToolsTbH5;
  // token = MygetCookie('_m_h5_tk');
  // MygetCookieH5().then(data => {
  // 	token = data.result.data.value
  // 	console.log('token',token)
  // })
  if (token) {
    token = token.split("_")[0];
  }
  let sign = hex_md5(token + "&" + nowTime + "&" + appKey + "&" + data);
  data = encodeURIComponent(data);
  let url =
    "https://h5api.m.taobao.com/h5/" +
    api +
    "/" +
    v +
    "/?jsv=2.4.11&api=" +
    api +
    "&v=" +
    v +
    "&appKey=" +
    appKey +
    "&t=" +
    nowTime +
    "&sign=" +
    sign +
    "&preventFallback=true&type=jsonp&dataType=jsonp&data=" +
    data +
    "&callback=callback" +
    sign;
  $.ajax({
    type: "get",
    dataType: "jsonp",
    url: url,
    jsonpCallback: "callback" + sign,
  });
  addMethod("callback" + sign).then(function (res) {
    if (res.ret.length && res.ret[0] == "SUCCESS::调用成功") {
      res.state = true;
      callback(res);
    } else if (
      res.ret.length &&
      res.ret[0] == "FAIL_SYS_TOKEN_EMPTY::令牌为空"
    ) {
      AjaxH5(api, v, data, callback, isErr);
    } else if (
      res.ret.length &&
      res.ret[0] == "FAIL_SYS_TOKEN_EXOIRED::令牌过期"
    ) {
      AjaxH5(api, v, data, callback, isErr);
    } else if (!isOpenBlock) {
      res.state = false;
      callback(res);
    } else {
      res.state = false;
      res.msg = res.ret ? res.ret[0] : "";
      if (isErr) {
        callback(res);
      } else if (res.data.url) {
        vm.openBlock(res.data.url);
      } else {
        callback(res);
      }
    }
  });
};
AjaxCallback = async function ({ url, success }) {
  let sign = new Date().getTime();
  url = url + "&type=jsonp&dataType=jsonp&callback=callback" + sign;
  $.ajax({
    type: "get",
    dataType: "jsonp",
    url: url,
    jsonpCallback: "callback" + sign,
  });
  addMethod("callback" + sign).then(function (res) {
    success(res);
  });
};
Ajax = function (url, data, callback, isload, error, headers = {}) {
  let toolsConfig = localStorage.getItem(
    "cj-tools-config-2" + AppConfig.toolsPluginToken,
  );
  if (url == "/plugin/api/tools/config" && toolsConfig) {
    callback(JSON.parse(toolsConfig));
    return;
  }
  var loading = "";
  if (!isload && vm) {
    loading = vm.$loading({
      background: "rgba(0, 0, 0, 0.1)",
    });
  }
  var phat = "";
  if (url.indexOf("http") != "-1") {
    phat = url;
  } else {
    // phat = ajaxUrl + url + '?_time=' + new Date().getTime();
    phat = ajaxUrl + url;
  }
  headers["tools-plugin-token"] = AppConfig.toolsPluginToken;
  headers["user-token"] = window.localStorage.getItem("cj-user-token");
  $.ajax({
    headers: headers,
    type: "post",
    dataType: "json",
    data: data,
    url: phat,
    success: function (res) {
      if (!isload && loading) {
        // setTimeout(d=>{
        loading.close();
        // },1000)
      }
      if (res.code == 102 || res.code == 101) {
        localStorage.removeItem("cj-user-token");
        localStorage.removeItem("cj-user-info");
        getChrome({
          type: "set_storage",
          data: {
            "cj-user-info": "",
            "cj-user-token": "",
          },
        });
        vm.openLogin();
      } else if (res.code == 55555) {
        //滑块
        vm.openBlock(res.data);
      }
      if (url == "/plugin/api/tools/config") {
        delete res.data.configData;
        delete res.data.gift_carousel_chart_list;
        delete res.data.head_config;
        delete res.data.mobile_nav_config;
        delete res.data.sidebar_config;
        delete res.data.theme_config;
        localStorage.setItem(
          "cj-tools-config-2" + AppConfig.toolsPluginToken,
          JSON.stringify(res),
        );
        getChrome({
          type: "set_storage",
          data: {
            "cj-tools-config": JSON.stringify(res),
          },
        });
      }
      callback(res);
    },
    error: function (err) {
      if (!isload && loading) {
        loading.close();
      }
      if (typeof error != "undefined") {
        error();
      }
      // layer.msg('服务器开小差了,请稍候再查！', {icon: 1,time:1000});
    },
  });
};
AjaxBody = function (vm, url, data, callback, isload, error) {
  var loading = "";
  if (!isload && vm) {
    loading = vm.$loading({
      background: "rgba(0, 0, 0, 0.1)",
    });
  }
  $.ajax({
    headers: {
      "tools-plugin-token": AppConfig.toolsPluginToken,
      "user-token": window.localStorage.getItem("cj-user-token"),
    },
    contentType: "application/json",
    dataType: "json",
    type: "post",
    data: JSON.stringify(data),
    url: ajaxUrl + url + "?_time=" + new Date().getTime(),
    success: function (res) {
      if (!isload) {
        loading.close();
      }
      if (res.code == 102 || res.code == 101) {
        localStorage.removeItem("cj-user-token");
        localStorage.removeItem("cj-user-info");
        getChrome({
          type: "set_storage",
          data: {
            "cj-user-info": "",
            "cj-user-token": "",
          },
        });
        if (vm && vm.openLogin) {
          vm.openLogin();
        }
      } else if (res.code == 55555) {
        if (vm && vm.openBlock) {
          vm.openBlock(res.data);
        }
      }
      callback(res);
    },
    error: function (err) {
      if (!isload) {
        loading.close();
      }
      if (typeof error != "undefined") {
        error();
      }
      // layer.msg('服务器开小差了,请稍候再查！', {icon: 1,time:1000});
    },
  });
};
AjaxPost = function (vm, url, data, callback, isload = true, error) {
  var loading = "";
  if (isload && vm) {
    loading = vm.$loading({
      background: "rgba(0, 0, 0, 0.1)",
    });
  }
  $.ajax({
    type: "post",
    dataType: "json",
    data: data,
    url: url,
    success: function (res) {
      if (isload) {
        loading.close();
      }
      callback(res);
    },
    error: function (err) {
      if (isload) {
        loading.close();
      }
      if (typeof error != "undefined") {
        error();
      }
    },
  });
};
// 插旗表单提交专用
AjaxForm = function (url, data, callback, isload, error) {
  var loading = "";
  if (!isload) {
    loading = vm.$loading({
      background: "rgba(0, 0, 0, 0.1)",
    });
  }
  $.ajax({
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    type: "get",
    data: data,
    url: url,
    success: function (res) {
      setTimeout(function () {
        if (!isload) {
          loading.close();
        }
        window.location.reload();
        callback(res);
      }, 2000);
    },
    error: function () {
      if (!isload) {
        loading.close();
      }
      if (typeof error != "undefined") {
        error();
      }
      // layer.msg('服务器开小差了,请稍候再查！', {icon: 1,time:1000});
    },
  });
};
chromeGetData = function (url, fun) {
  getChrome({
    type: "get_data",
    data: [url],
    fun: (eventData) => {
      fun(eventData.result);
    },
  });
};
getHttpData = function (res) {
  if (res.result && res.result.toString().indexOf("霸下通用") != "-1") {
    window.open(res.result);
    return;
  }
  let funId = Date.parse(new Date()) + "" + Math.floor(Math.random() * 99) + 1;
  if (res.fun) {
    funObj[funId] = res.fun;
  }
  let eventData = {
    type: "http_data",
    funId: funId,
    data: res,
  };
  chrome.runtime.sendMessage(eventData, (response) => {
    eventData.result = response;
    // 回调函数
    if (eventData.data.funId && funObj[eventData.data.funId]) {
      funObj[eventData.data.funId](eventData);
      setTimeout(function () {
        delete funObj[eventData.data.funId];
      }, 500);
    } else if (eventData.funId && funObj[eventData.funId]) {
      funObj[eventData.funId](eventData);
      setTimeout(function () {
        delete funObj[eventData.funId];
      }, 500);
    }
  });
};
getHttpDataPromise = function (res) {
  return new Promise(function (resolve, reject) {
    if (res.result && res.result.toString().indexOf("霸下通用") != "-1") {
      vm.openBlock(res.data.requestUrl);
      return;
    }
    let eventData = {
      type: "http_data",
      data: res,
    };
    chrome.runtime.sendMessage(eventData, (response) => {
      eventData.result = response;
      resolve(eventData);
    });
  });
};
getDataPromise = function (res) {
  return new Promise(function (resolve, reject) {
    let eventData = {
      type: "get_data",
      data: res,
    };
    chrome.runtime.sendMessage(eventData, (response) => {
      eventData.result = response;
      resolve(eventData);
    });
  });
};
GetUrlParam = function (paraName) {
  var url = document.location.toString();
  var arrObj = url.split("?");
  if (arrObj.length > 1) {
    var arrPara = arrObj[1].split("&");
    var arr;
    for (var i = 0; i < arrPara.length; i++) {
      arr = arrPara[i].split("=");
      if (arr != null && arr[0] == paraName) {
        return arr[1];
      }
    }
    return "";
  } else {
    return "";
  }
};
GetUrlParam2 = function (paraName, url) {
  var arrObj = url.split("?");
  if (arrObj.length > 1) {
    var arrPara = arrObj[1].split("&");
    var arr;
    for (var i = 0; i < arrPara.length; i++) {
      arr = arrPara[i].split("=");
      if (arr != null && arr[0] == paraName) {
        return arr[1];
      }
    }
    return "";
  } else {
    return "";
  }
};
GetUrlParam3 = function (paraName, url) {
  var arrPara = url.split("&");
  var arr;
  for (var i = 0; i < arrPara.length; i++) {
    arr = arrPara[i].split("=");
    if (arr != null && arr[0] == paraName) {
      return arr[1];
    }
  }
  return "";
};
//native 转换 utf8
Native2UTF8 = function (text) {
  var n_s = text;
  if (n_s == "") {
    alert("请输入Native字符串");
    return;
  }
  return n_s.replace(/[^\u0000-\u00FF]/g, function ($0) {
    return escape($0).replace(/(%u)(\w{4})/gi, "&#x$2;");
  });
};
encodeAesString = function (data, key, iv) {
  var key = CryptoJS.enc.Utf8.parse(key);
  var iv = CryptoJS.enc.Utf8.parse(iv);
  var encrypted = CryptoJS.AES.encrypt(data, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  //返回的是base64格式的密文
  return encrypted;
};

// encrypted 为是base64格式的密文
decodeAesString = function (encrypted, key, iv) {
  var key = CryptoJS.enc.Utf8.parse(key);
  var iv = CryptoJS.enc.Utf8.parse(iv);
  var decrypted = CryptoJS.AES.decrypt(encrypted, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
};

// 参谋数据Aes解密方法
DecryptAesString = function (word) {
  var key = CryptoJS.enc.Utf8.parse("w28Cz694s63kBYk4"); //十六位十六进制数作为密钥
  var iv = CryptoJS.enc.Utf8.parse("4kYBk36s496zC82w"); //十六位十六进制数作为密钥偏移量
  let encryptedHexStr = CryptoJS.enc.Hex.parse(word);
  let srcs = CryptoJS.enc.Base64.stringify(encryptedHexStr);
  let decrypt = CryptoJS.AES.decrypt(srcs, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  let decryptedStr = decrypt.toString(CryptoJS.enc.Utf8);
  return decryptedStr.toString();
};
setAES = function (data) {
  var key = "ToolsEncrypt0801";
  var iv = "ToolsEncrypt0108";
  var encrypted = encodeAesString(data, key, iv); // 密文

  // var decryptedStr = decodeAesString(encrypted,key,iv);
  // console.log("解密后: " + decryptedStr);
  return encrypted + "";
};
getAES = function (data) {
  var key = "ToolsEncrypt0801";
  var iv = "ToolsEncrypt0108";
  var decryptedStr = decodeAesString(data, key, iv);
  return decryptedStr + "";
};

// Encrypt加密
des_encrypt = function (data) {
  // let publicKey = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCjBEB2oijxLKxP/eJa/NHNDDaEtqlJNIg+Z1PiXqGRMNbMys7tef00lDSTXe7HMpiHffg/g6O4Y0gPPbQSEq8eqgX3yE/gnHE9Th86Ovqiq1tSgHGSg/6pzaghs71MmHEUHDHZXvV6bddfDg2ZHx3dDFKxr/YaPS7KthPeMKm8tQIDAQAB" //把之前生成的贴进来，实际开发过程中，可以是后台传过来的
  // let encryptor = new JSEncrypt() // 新建JSEncrypt对象
  // encryptor.setPublicKey(publicKey) // 设置公钥
  // // 对需要加密的数据进行加密
  // var resultData = encryptor.encryptLong(data);
  // console.log(resultData);
  // return resultData;
  var a = CryptoJS.enc.Utf8.parse(utilsConfig.t);
  var n = CryptoJS.enc.Utf8.parse(utilsConfig.r);
  return CryptoJS.AES.encrypt(data, a, {
    iv: n,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  }).toString();
};
// Encrypt解密
des_decrypt = function (data) {
  // let privateKey = 'w28Cz694s63kBYk4';
  // let decrypt = new JSEncrypt();
  // // 设置私钥
  // decrypt.setPrivateKey(privateKey);
  // return decrypt.decryptLong(data);
  return CryptoJS.AES.decrypt(data, CryptoJS.enc.Utf8.parse(utilsConfig.t), {
    iv: CryptoJS.enc.Utf8.parse(utilsConfig.r),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  }).toString(CryptoJS.enc.Utf8);
};
//显示日期在页面上  yyy-MM-dd
getDateText = function () {
  var date = new Date();
  //年
  var year = date.getFullYear();
  //月
  var month = date.getMonth() + 1;
  //日
  var day = date.getDate();
  //时
  var hh = date.getHours();
  //分
  var mm = date.getMinutes();
  //秒
  var ss = date.getSeconds();
  var rq = year + "-" + month + "-" + day;
  return rq;
};
getDateText1 = function (shijianchuo) {
  var time = new Date(parseInt(shijianchuo));
  var y = time.getFullYear();
  var m = time.getMonth() + 1;
  var d = time.getDate();
  var h = time.getHours();
  var mm = time.getMinutes();
  var s = time.getSeconds();
  return (
    y +
    "-" +
    add0(m) +
    "-" +
    add0(d) +
    " " +
    add0(h) +
    ":" +
    add0(mm) +
    ":" +
    add0(s)
  );
  function add0(m) {
    if (m < 10) {
      return "0" + m;
    } else {
      return m;
    }
  }
};
// 获取下架时间
getDateText2 = function (shijianchuo) {
  var timestamp = new Date().getTime();
  var new_time = timestamp;
  var count = 5;
  for (let i = 0; i < count; i++) {
    if (parseInt(shijianchuo) + i * 604800 > new_time) {
      var z_time = parseInt(shijianchuo) + i * 604800;
      break;
    } else {
      count++;
    }
  }
  return getDateText1(z_time);
};
// TM下架时间
getDateText3 = function (shijianchuo) {
  var z_time = parseInt(shijianchuo) + 604800000;
  return getDateText1(z_time);
};
// 获取星期几
getWeek = function (date) {
  var week;
  if (date.getDay() == 0) {
    week = "星期日";
  }
  if (date.getDay() == 1) {
    week = "星期一";
  }
  if (date.getDay() == 2) {
    week = "星期二";
  }
  if (date.getDay() == 3) {
    week = "星期三";
  }
  if (date.getDay() == 4) {
    week = "星期四";
  }
  if (date.getDay() == 5) {
    week = "星期五";
  }
  if (date.getDay() == 6) {
    week = "星期六";
  }
  return week;
};
// 获取当前系统时间 日期时分秒
getNowFormatDate = function () {
  var date = new Date();
  var seperator1 = "-";
  var seperator2 = ":";
  var month = date.getMonth() + 1;
  var strDate = date.getDate();
  if (month >= 1 && month <= 9) {
    month = "0" + month;
  }
  if (strDate >= 0 && strDate <= 9) {
    strDate = "0" + strDate;
  }
  var currentdate =
    date.getFullYear() +
    seperator1 +
    month +
    seperator1 +
    strDate +
    " " +
    date.getHours() +
    seperator2 +
    date.getMinutes() +
    seperator2 +
    date.getSeconds();
  return currentdate;
};
getPastHalfYear = function () {
  // 先获取当前时间
  var curDate = new Date().getTime();
  // 将半年的时间单位换算成毫秒
  var halfYear = (365 / 2) * 24 * 3600 * 1000;
  var pastResult = curDate - halfYear; // 半年前的时间（毫秒单位）

  // 日期函数，定义起点为半年前
  var pastDate = new Date(pastResult);
  var pastYear = pastDate.getFullYear();
  var pastMonth = pastDate.getMonth() + 1;
  var pastDay = pastDate.getDate();
  return pastYear + "-" + pastMonth + "-" + pastDay;
};
/**
 *  func  getCookie()  获取单个cookie的值
 *  pram  cookieName  cookie的名称
 **/
getCookie = function (cookieName) {
  var cookieObj = {};
  var cookieSplit = [];
  var // 以分号（;）分组
    cookieArr = document.cookie.split(";");
  for (var i = 0, len = cookieArr.length; i < len; i++) {
    if (cookieArr[i] && cookieArr[i].indexOf("=") != "-1") {
      // 以等号（=）分组
      cookieSplit = cookieArr[i].split("=");
      // Trim() 是自定义的函数，用来删除字符串两边的空格
      cookieObj[cookieSplit[0].trim()] = cookieSplit[1].trim();
    }
  }
  return cookieObj[cookieName];
};
MygetCookie = function (cookieName) {
  var cookieObj = {};
  var cookieSplit = [];
  var // 以分号（;）分组
    cookieArr = cookieToolsTb.split(";"); // console.log('cookieToolsTb',cookieToolsTb)
  for (var i = 0, len = cookieArr.length; i < len; i++) {
    if (cookieArr[i] && cookieArr[i].indexOf("=") != "-1") {
      // 以等号（=）分组
      cookieSplit = cookieArr[i].split("=");
      // Trim() 是自定义的函数，用来删除字符串两边的空格
      cookieObj[cookieSplit[0].trim()] = cookieSplit[1].trim();
    }
  }
  return cookieObj[cookieName];
};
MygetCookieH5 = function () {
  return new Promise(function (resolve, reject) {
    let eventData = {
      type: "run_in_background",
      data: [
        "chrome.cookies.get({ url: 'https://h5api.m.taobao.com', name: '_m_h5_tk'}, _ => { resolve(_) })",
      ],
    };
    chrome.runtime.sendMessage(eventData, (response) => {
      eventData.result = response;
      resolve(eventData);
    });
  });
};
getCookieArr = function (domain, name) {
  return new Promise(function (resolve, reject) {
    let eventData = {
      type: "run_in_background",
      data: [
        `chrome.cookies.getAll({ domain:"${domain}" }, _ => { resolve(_) })`,
      ],
    };
    chrome.runtime.sendMessage(eventData, (response) => {
      eventData.result = response;
      if (name) {
        let cookie = response.data.find((item) => item.name);
        if (cookie) {
          return cookie.value;
        } else {
          return "";
        }
      } else {
        resolve(eventData);
      }
    });
  });
};
getCookieByName = function (name, arr) {
  let item = arr.find((item) => item.name == name);
  if (item) {
    return item.value;
  } else {
    return "";
  }
};
// 获取列表页面参数
getBodyData = function (res) {
  if (!res) {
    return;
  }
  let index1 = res.indexOf("g_page_config = ") + 16;
  let index2 = res.indexOf("g_srp_loadCss();") - index1 - 6;
  if (!index2 || !index1) {
    console.log(res);
    return "";
  } else {
    return JSON.parse(res.substr(index1, index2));
  }
};

/**
 * 导出表格
 * exportData :表格数据
 * str:表格头部
 * key:表格头部对应字段
 * title:表格标题
 */
exportTable = function (exportData, str, key, title, isShowDate = true) {
  //增加\t为了不让表格显示科学计数法或者其他格式,exportData是数据
  for (let i = 0; i < exportData.length; i++) {
    key.forEach((key) => {
      if (key.indexOf(".") != "-1") {
        let arr = key.split(".");
        let data = "";
        if (arr.length == 2) {
          if (!exportData[i][arr[0]]) {
            data = "";
          } else if (!exportData[i][arr[0]][arr[1]]) {
            data = "";
          } else {
            data = exportData[i][arr[0]][arr[1]];
          }
        } else if (arr.length == 3) {
          if (!exportData[i][arr[0]]) {
            data = "";
          } else if (!exportData[i][arr[0]][arr[1]]) {
            data = "";
          } else if (!exportData[i][arr[0]][arr[1]][arr[2]]) {
            data = "";
          } else {
            data = exportData[i][arr[0]][arr[1]][arr[2]];
          }
        } else if (arr.length == 4) {
          if (!exportData[i][arr[0]]) {
            data = "";
          } else if (!exportData[i][arr[0]][arr[1]]) {
            data = "";
          } else if (!exportData[i][arr[0]][arr[1]][arr[2]]) {
            data = "";
          } else if (!exportData[i][arr[0]][arr[1]][arr[2]][arr[3]]) {
            data = "";
          } else {
            data = exportData[i][arr[0]][arr[1]][arr[2]][arr[3]];
          }
        }
        str += `${data + "\t"},`;
      } else if (exportData[i][key] === 0 || exportData[i][key] === "0") {
        let data = 0;
        str += `${data + "\t"},`;
      } else if (!exportData[i][key]) {
        let data = "";
        str += `${data + "\t"},`;
      } else if (typeof exportData[i][key] == "string") {
        let data = exportData[i][key].replace(/,/g, "，");
        str += `${data + "\t"},`;
      } else {
        str += `${exportData[i][key] + "\t"},`;
      }
    });
    str += "\n";
  }
  //encodeURIComponent解决中文乱码
  let uri = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(str);
  //通过创建a标签实现
  var link = document.createElement("a");
  link.href = uri;
  //对下载的文件命名
  let date = getDateText();
  if (isShowDate) {
    link.download = title + "-" + date + ".xlsx";
  } else {
    link.download = title + ".xlsx";
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * @title 复制
 * @param {Object} data
 */
copy = function (data, vm2) {
  if (vm2) {
    vm = vm2;
  }
  let oInput = document.createElement("textarea");
  oInput.value = data;
  document.body.appendChild(oInput);
  oInput.select(); // 选择对象;
  document.execCommand("Copy"); // 执行浏览器复制命令
  vm.$message({
    message: "复制成功",
    type: "success",
  });
  oInput.remove();
};
//拖动工具栏
UtilsFndown = function (Id) {
  $(".dsgj-tools_icon1").click(function () {
    $(".dsgj-tools_unfold").css("display", "none");
    $("#img-logo").css("display", "block");
    $("#dsgj_main_box").css("top", "230px");
    $("#dsgj_main_box").css("right", "-70px");
    $("#dsgj_main_box").css("left", "auto");
    getChrome({
      type: "set_storage",
      data: {
        "cj-toolsShowType": "min",
      },
    });
  });
  $("#img-logo").click(function () {
    $(".dsgj-tools_unfold").css("display", "block");
    $("#img-logo").css("display", "none");
    $("#dsgj_main_box").css("top", "320px");
    $("#dsgj_main_box").css("right", "10px");
    $("#dsgj_main_box").css("left", "auto");
    getChrome({
      type: "set_storage",
      data: {
        "cj-toolsShowType": "max",
      },
    });
  });
  var oBox = document.getElementById("dsgj_main_box");
  var divx = 0;
  var divy = 0;
  oBox.onmousedown = function (ev) {
    if ($(ev.toElement).attr("data-id") != "100") {
      return;
    }
    var iEvent = ev || event; //兼容处理,兼容所有浏览器
    divx = iEvent.clientX - oBox.offsetLeft; //此时的oBox距离左边和上边的长度均为0，因为我们还没有拖动。
    divy = iEvent.clientY - oBox.offsetTop; //此时得到的就是divx和divy就是棕黑色的距离。
    document.onmousemove = function (ev) {
      var iEvent = ev || event;
      oBox.style.top = iEvent.clientY - divy + "px"; //当Y轴的坐标距离减去棕黑色的长度，得到的就是盒子距离上边的距离（oBox.offsetTop）
      oBox.style.left = iEvent.clientX - divx + "px"; //同理
      if (iEvent.clientY - divy < 0) {
        //当盒子距离上边的距离小于0的时候，让它一直为0，防止移出屏幕外，出现bug
        oBox.style.top = "0";
      }
      if (iEvent.clientX - divx < 0) {
        //同理
        oBox.style.left = "0";
      }
      var windowH =
        document.documentElement.clientHeight || document.body.clientHeight;
      var windowW =
        document.documentElement.clientWidth || document.body.clientWidth;
      if (iEvent.clientY - divy > windowH - oBox.offsetHeight) {
        //屏幕可视区域的宽度减去盒子的宽度，得到的就是盒子能达到最右边的距离（不能再大）
        oBox.style.top = windowH - oBox.offsetHeight + "px";
      }
      if (iEvent.clientX - divx > windowW - oBox.offsetWidth) {
        //同理
        oBox.style.left = windowW - oBox.offsetWidth + "px";
      }
    };
    document.onmouseup = function () {
      document.onmousedown = null;
      document.onmousemove = null;
    };
    return false; //这里的作用就是，当我们快速拖动的时候，会出现盒子的“鬼影”，此处作用就是消除鬼影。
  };
};
// 判断是否登录
isCjLogin = function (vm, type) {
  if (window.localStorage.getItem("cj-user-token")) {
    if (type) {
      return isCjVip(vm, type);
    } else {
      return true;
    }
  } else {
    // 🔥 修复：检查 vm 是否有效（不是空字符串且有 openLogin 方法）
    if (vm && typeof vm.openLogin === "function") {
      vm.openLogin();
    } else {
      console.warn("[isCjLogin] vm 未初始化或没有 openLogin 方法");
    }
    return false;
  }
};
var cjVipList = [
  {
    name: "TB",
    code: "taobao",
    children: [
      {
        name: "搜索页分析",
        code: "tb-ssyfx",
        text: "总付款/收货人数下载、市场分析、车图下载、手淘热榜、一键找相似货源",
      },
      {
        name: "店铺数据分析",
        code: "tb-dpsjfx",
        isFree: true,
        text: "相似宝贝、相似店铺、全店透视、动态评分、Top20万关键词",
      },
      {
        name: "单品分析数据",
        code: "tb-dpfxsj",
        isFree: true,
        text: "收货人数、评论分析、问大家分析",
      },
      {
        name: "信息下载数据",
        code: "tb-xxxzsj",
        isFree: true,
        text: "PC图集下载、手机图集下载、买家秀下载、车图下载",
      },
      {
        name: "商品数据分析",
        code: "tb-spsjfx",
        text: "类目、上新、总销量、月销量、付款数、评价数、收藏数、加购数",
      },
      {
        name: "淘客数据查询",
        code: "tb-tksjcx",
        text: "佣金比例、30天推广量、30支出佣金",
      },
      {
        name: "千牛卖家中心",
        code: "tb-qnmjzx",
        isFree: true,
        text: "订单插旗、评价透视、礼品代发",
      },
      {
        name: "生参数据",
        code: "tb-sycmzszh",
        isFree: true,
        text: "参谋数据统计",
      },
      {
        name: "生参数据范围",
        code: "tb-sycmzszhfw",
        isFree: true,
        text: "实时类目、数据作战室、流量、品类、内容、营销分析",
      },
      {
        name: "直通车超级技术",
        code: "tb-ztccjjs",
        text: "批量添加商品，极速创建推广、批量优化数据，上分监控，智能出价",
      },
      {
        name: "单品分析器",
        code: "tb-dpfxq",
        text: "自动整理产品数据源，汇总搜索直通车趋势图，可进行词根统计分析",
      },
      {
        name: "同类目竞店分析",
        code: "tb-tlmjdfx",
        text: "",
      },
      {
        name: "跨类目店铺分析",
        code: "tb-klmdpfx",
        text: "不限类目，任意店铺价格分析、销量分析",
      },
      {
        name: "同类目竞品透视",
        code: "tb-tlmjdts",
        text: "",
      },
      {
        name: "黑搜开发器",
        code: "tb-hskfq",
        text: "自动整理竞品关键词，词根占比，渠道走势，生成黑搜报表，洞察起爆链条",
      },
      {
        name: "引力魔方",
        code: "tb-ylmf",
        text: "批量添加计划/主体，可进行趋势分析，推广效果更直观",
      },
    ],
  },
];

// 判断是否有权限
isCjVip = function (vm, code) {
  // if (cjUserVipState) {
  // 	return true;
  // }
  // console.log('CjpPluginPriv',CjpPluginPriv)
  // console.log('type',type)
  return true; //不需要会员
  if (AppConfig.env == "test") {
    return true;
  }
  if (CjpPluginPriv[code]) {
    return true;
  } else {
    let qyName = ""; //获取权益type对应name
    for (let i = 0; i < cjVipList.length; i++) {
      for (let j = 0; j < cjVipList[i].children.length; j++) {
        let item = cjVipList[i].children[j];
        if (item.code == code) {
          qyName = item.name;
          break;
        }
      }
      if (qyName) {
        break;
      }
    }
    // 🔥 修复：检查 vm 是否有效
    if (!vm || typeof vm.$confirm !== "function") {
      console.warn("[isCjVip] vm 未初始化或没有 $confirm 方法");
      return false;
    }
    vm.$confirm(
      "使用该功能需要开通【" + qyName + "】插件会员权益。购买后，不支持退款！",
      "提示",
      {
        confirmButtonText: "开通会员",
        cancelButtonText: "取消",
        type: "warning",
      },
    )
      .then((res) => {
        if (res == "confirm") {
          window.open(CjConfig.agentUrl + "/vip/cj");
        }
        return false;
      })
      .catch(() => {
        return false;
      });
  }
};

//传入图片路径，返回base64
getBase64Xhr = function (img) {
  let p = new Promise(function (resolve, reject) {
    window.URL = window.URL || window.webkitURL;
    var xhr = new XMLHttpRequest();
    xhr.open("get", img, true);
    // 至关重要
    xhr.responseType = "blob";
    xhr.onload = function () {
      if (this.status == 200) {
        //得到一个blob对象AjaxH5
        var blob = this.response;
        // console.log("blob", blob)
        // 至关重要
        let oFileReader = new FileReader();
        oFileReader.onloadend = function (e) {
          // 此处拿到的已经是 base64的图片了
          let base64 = e.target.result;
          resolve(base64);
        };
        oFileReader.readAsDataURL(blob);
      }
    };
    //转失败
    xhr.onerror = (error) => {
      reject(error);
    };
    xhr.send();
  });
  return p;
};

//传入图片路径，返回base64
getBase64 = function (img) {
  function getBase64Image(img, width, height) {
    //width、height调用时传入具体像素值，控制大小 ,不传则默认图像大小
    var canvas = document.createElement("canvas");
    canvas.width = width ? width : img.width;
    canvas.height = height ? height : img.height;
    var ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    var dataURL = canvas.toDataURL();
    return dataURL;
  }
  var image = new Image();
  image.crossOrigin = "Anonymous";
  image.src = img;
  var deferred = $.Deferred();
  if (img) {
    image.onload = function () {
      deferred.resolve(getBase64Image(image)); //将base64传给done上传处理
    };
    return deferred.promise(); //问题要让onload完成后再return sessionStorage['imgTest']
  }
};
//视频链接转化为bas64
getVideoBase64 = function (blobUrL) {
  fetch(blobUrL)
    .then((data) => {
      const blob = data.blob();
      return blob;
    })
    .then((blob) => {
      blob;
    });
};
/**
 * 复制表格 导出表格
 * @param {Object} type 类型 1复制 2导出表格
 * @param {Object} list 列表数据
 * @param {Object} table 表头和对应字段 [{name:"昵称",key:"name"}]
 * @param {Object} name 表格名称
 */
getTable = function (type, list, table, name = "") {
  var exportData = list;
  // var table =[{name:"昵称",key:"name"}]
  if (type == 1) {
    //复制
    let text = "";
    table.forEach((item, index) => {
      text += item.name;
      if (table.length == index + 1) {
        text += "\n";
      } else {
        text += "\t";
      }
    });
    exportData.forEach((res) => {
      table.forEach((item, index) => {
        text += res[item.key];
        if (table.length == index + 1) {
          text += "\n";
        } else {
          text += "\t";
        }
      });
    });
    copy(text);
  } else if (type == 2) {
    //导出表格
    var str = [];
    var key = [];
    table.forEach((item) => {
      key.push(item.key);
      str.push(item.name);
    });
    str = str.join() + "\n";
    exportTable(
      exportData,
      str,
      key,
      CjConfig.titleName + "_" + name + "_" + getNowFormatDate(),
    ); // 导出表格
  }
};
// ------------sky-----------------------------------------------
// 参谋数据获取token
sycmGetToken = function (url = "getPersonalView.json") {
  // let token = localStorage.getItem(url);
  // token = JSON.parse(token);
  // if(!token){
  // 	token={};
  // }
  let token = "";
  let str = $('meta[name="microdata"]').attr("content");
  // console.log(str)

  // str = str.split("legalityToken=");
  var matchReg = /(?<=;legalityToken=).*?(?=;)/g;
  str = str.match(matchReg);
  if (str.length) {
    token = str[0];
  }
  // if (str.length > 0) {
  // 	str = str[1].split(";mktTools=");

  // 	if (str.length > 0) {
  // 		token = str[0]
  // 	}
  // }
  // console.log('token-------------',token)
  // console.log('token-------------')
  return token;
};
// 时间戳转时间
timestampToTime = function (timestamp, type = "-") {
  var date = new Date(timestamp);
  var Y = date.getFullYear() + type;
  var M =
    (date.getMonth() + 1 < 10
      ? "0" + (date.getMonth() + 1)
      : date.getMonth() + 1) + type;
  var D = (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " ";
  var h =
    (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":";
  var m =
    (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) +
    ":";
  var s = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
  strDate = Y + M + D + h + m + s;
  return strDate;
};

// 指数转换
getRealN = function (zhishu) {
  let d = "0.00";
  if (zhishu <= 16094) {
    d = Math.round(
      Math.pow(zhishu, 22) * 1.80800487602553e-83 -
        Math.pow(zhishu, 21) * 3.41713387254528e-78 +
        Math.pow(zhishu, 20) * 3.02974381672949e-73 -
        Math.pow(zhishu, 19) * 1.67868950891817e-68 +
        Math.pow(zhishu, 18) * 6.52911506352817e-64 -
        Math.pow(zhishu, 17) * 1.89688932403074e-59 +
        Math.pow(zhishu, 16) * 4.27244528643799e-55 -
        Math.pow(zhishu, 15) * 7.63365946576145e-51 +
        Math.pow(zhishu, 14) * 1.09684639522812e-46 -
        Math.pow(zhishu, 13) * 1.27628304586939e-42 +
        Math.pow(zhishu, 12) * 1.20490743537359e-38 -
        Math.pow(zhishu, 11) * 9.20910255907167e-35 +
        Math.pow(zhishu, 10) * 5.66640000975886e-31 -
        Math.pow(zhishu, 9) * 2.78267960167693e-27 +
        Math.pow(zhishu, 8) * 1.07806242302442e-23 -
        Math.pow(zhishu, 7) * 3.2472699232534e-20 +
        Math.pow(zhishu, 6) * 7.47341595335605e-17 -
        Math.pow(zhishu, 5) * 1.28928266808362e-13 +
        Math.pow(zhishu, 4) * 1.64280601164035e-10 -
        Math.pow(zhishu, 3) * 1.58222706393464e-7 +
        Math.pow(zhishu, 2) * 0.000195902811461781 +
        Math.pow(zhishu, 1) * 0.0309720378566637 -
        0.300045135425303,
    );
  } else {
    d = getNew(zhishu); //ROUND(1.22915678840658E-54*POWER(E19,12)-9.21771055741185E-49*POWER(E19,11)+3.08780670794864E-43*POWER(E19,10)-6.10007592155746E-38*POWER(E19,9)+7.90463755507625E-33*POWER(E19,8)-7.07394474592792E-28*POWER(E19,7)+4.48883773027515E-23*POWER(E19,6)-2.04791480250671E-18*POWER(E19,5)+6.80811446999673E-14*POWER(E19,4)-1.74128460294331E-09*POWER(E19,3)+0.000071238711150178*POWER(E19,2)+0.119482875082178*POWER(E19,1)+7.28420650882197
  }
  if (d) {
    d = d.toFixed(2);
  }
  return d || "0.00";
};
// 指数转换 控制保留小数位置
getRealNtoFixed = function (zhishu, number = 0) {
  let d = "0";
  if (zhishu <= 16094) {
    d = Math.round(
      Math.pow(zhishu, 22) * 1.80800487602553e-83 -
        Math.pow(zhishu, 21) * 3.41713387254528e-78 +
        Math.pow(zhishu, 20) * 3.02974381672949e-73 -
        Math.pow(zhishu, 19) * 1.67868950891817e-68 +
        Math.pow(zhishu, 18) * 6.52911506352817e-64 -
        Math.pow(zhishu, 17) * 1.89688932403074e-59 +
        Math.pow(zhishu, 16) * 4.27244528643799e-55 -
        Math.pow(zhishu, 15) * 7.63365946576145e-51 +
        Math.pow(zhishu, 14) * 1.09684639522812e-46 -
        Math.pow(zhishu, 13) * 1.27628304586939e-42 +
        Math.pow(zhishu, 12) * 1.20490743537359e-38 -
        Math.pow(zhishu, 11) * 9.20910255907167e-35 +
        Math.pow(zhishu, 10) * 5.66640000975886e-31 -
        Math.pow(zhishu, 9) * 2.78267960167693e-27 +
        Math.pow(zhishu, 8) * 1.07806242302442e-23 -
        Math.pow(zhishu, 7) * 3.2472699232534e-20 +
        Math.pow(zhishu, 6) * 7.47341595335605e-17 -
        Math.pow(zhishu, 5) * 1.28928266808362e-13 +
        Math.pow(zhishu, 4) * 1.64280601164035e-10 -
        Math.pow(zhishu, 3) * 1.58222706393464e-7 +
        Math.pow(zhishu, 2) * 0.000195902811461781 +
        Math.pow(zhishu, 1) * 0.0309720378566637 -
        0.300045135425303,
    );
  } else {
    d = getNew(zhishu); //ROUND(1.22915678840658E-54*POWER(E19,12)-9.21771055741185E-49*POWER(E19,11)+3.08780670794864E-43*POWER(E19,10)-6.10007592155746E-38*POWER(E19,9)+7.90463755507625E-33*POWER(E19,8)-7.07394474592792E-28*POWER(E19,7)+4.48883773027515E-23*POWER(E19,6)-2.04791480250671E-18*POWER(E19,5)+6.80811446999673E-14*POWER(E19,4)-1.74128460294331E-09*POWER(E19,3)+0.000071238711150178*POWER(E19,2)+0.119482875082178*POWER(E19,1)+7.28420650882197
  }
  if (d) {
    d = d.toFixed(number);
  }
  return d || 0;
};
getNew = function (zhishu) {
  if (zhishu <= 14000 && zhishu > 10000) {
    zhishu = Math.round(Math.pow(zhishu, 1.71760001721131) * 0.000956507311727);
  } else if (zhishu <= 20000 && zhishu > 14000) {
    zhishu = Math.round(Math.pow(zhishu, 1.72887011583451) * 0.000858889745496);
  } else if (zhishu <= 30000 && zhishu > 20000) {
    zhishu = Math.round(Math.pow(zhishu, 1.74049271952749) * 0.000765453001291);
  } else if (zhishu <= 40000 && zhishu > 30000) {
    zhishu = Math.round(Math.pow(zhishu, 1.75044657050154) * 0.000690931733646);
  } else if (zhishu <= 50000 && zhishu > 40000) {
    zhishu = Math.round(Math.pow(zhishu, 1.7572131777152) * 0.000643151971584);
  } else if (zhishu <= 60000 && zhishu > 50000) {
    zhishu = Math.round(Math.pow(zhishu, 1.76149470224642) * 0.000614100707658);
  } else if (zhishu <= 80000 && zhishu > 60000) {
    zhishu = Math.round(Math.pow(zhishu, 1.76795692020462) * 0.000571939931957);
  } else if (zhishu <= 100000 && zhishu > 80000) {
    zhishu = Math.round(Math.pow(zhishu, 1.77391023693631) * 0.000534800046437);
  } else if (zhishu <= 120000 && zhishu > 100000) {
    zhishu = Math.round(Math.pow(zhishu, 1.77848447542709) * 0.00050737727731);
  } else if (zhishu <= 150000 && zhishu > 120000) {
    zhishu = Math.round(Math.pow(zhishu, 1.78278367363636) * 0.000482479289755);
  } else if (zhishu <= 180000 && zhishu > 150000) {
    zhishu = Math.round(Math.pow(zhishu, 1.78687829536884) * 0.000459510244225);
  } else if (zhishu <= 210000 && zhishu > 180000) {
    zhishu = Math.round(Math.pow(zhishu, 1.78974821307544) * 0.000443868874023);
  } else if (zhishu <= 240000 && zhishu > 210000) {
    zhishu = Math.round(Math.pow(zhishu, 1.7934946379709) * 0.000423952427995);
  } else if (zhishu <= 270000 && zhishu > 240000) {
    zhishu = Math.round(Math.pow(zhishu, 1.79541216185443) * 0.000413996118376);
  } else if (zhishu <= 300000 && zhishu > 270000) {
    zhishu = Math.round(Math.pow(zhishu, 1.79758851172299) * 0.000402882156338);
  } else if (zhishu <= 330000 && zhishu > 300000) {
    zhishu = Math.round(Math.pow(zhishu, 1.79935371621039) * 0.000394014301617);
  } else if (zhishu <= 370000 && zhishu > 330000) {
    zhishu = Math.round(Math.pow(zhishu, 1.80122967695547) * 0.000384732630762);
  } else if (zhishu <= 400000 && zhishu > 370000) {
    zhishu = Math.round(Math.pow(zhishu, 1.8029442453712) * 0.000376372146586);
  } else if (zhishu <= 450000 && zhishu > 400000) {
    zhishu = Math.round(Math.pow(zhishu, 1.80453763393403) * 0.000368713139749);
  } else if (zhishu <= 500000 && zhishu > 450000) {
    zhishu = Math.round(Math.pow(zhishu, 1.8065054638617) * 0.000359394491347);
  } else if (zhishu <= 550000 && zhishu > 500000) {
    zhishu = Math.round(Math.pow(zhishu, 1.80828890555029) * 0.000351083325947);
  } else if (zhishu <= 600000 && zhishu > 550000) {
    zhishu = Math.round(Math.pow(zhishu, 1.80968233050117) * 0.00034467746356);
  } else if (zhishu <= 700000 && zhishu > 600000) {
    zhishu = Math.round(Math.pow(zhishu, 1.81162871990308) * 0.00033586523005);
  } else if (zhishu <= 800000 && zhishu > 700000) {
    zhishu = Math.round(Math.pow(zhishu, 1.81396782113712) * 0.000325457792015);
  } else if (zhishu <= 1000000 && zhishu > 800000) {
    zhishu = Math.round(Math.pow(zhishu, 1.81690739707769) * 0.000312693465196);
  } else if (zhishu <= 1450000 && zhishu > 1000000) {
    zhishu = Math.round(Math.pow(zhishu, 1.82189243955673) * 0.000291798102048);
  } else if (zhishu > 1450000) {
    zhishu = Math.round(Math.pow(zhishu, 1.8281883708615) * 0.000266728370548);
  } else {
  }
  return zhishu;
};
// 指数转换 end

var BIlist = [];
var BHlist = [];

/**
 * 获取转化率
 */
getRealListLV = function (zhishu) {
  let cnum = "";
  zhishu = Math.round(zhishu);
  if (BIlist == null || BIlist.length == 0) {
    getBHBI();
  }
  let i = Math.round(zhishu);
  for (let z = BHlist.length - 1; z > 0; z--) {
    if (i == BHlist[z]) {
      let nub = BIlist[z];
      cnum = nub * 100 + "%";
      break;
    }
  }
  return cnum || "0%";
};
getRealListLVNumber = function (zhishu) {
  let cnum = "";
  zhishu = Math.round(zhishu);
  if (BIlist == null || BIlist.length == 0) {
    getBHBI();
  }
  let i = Math.round(zhishu);
  for (let z = BHlist.length - 1; z > 0; z--) {
    if (i == BHlist[z]) {
      let nub = BIlist[z];
      cnum = nub * 100;
      break;
    }
  }
  if (cnum) {
    return cnum.toFixed(2);
  } else {
    return 0;
  }
};
getBHBI = function () {
  //获取key对应的value值
  let lev = "";
  lev = NumDatas.BI;
  let levs = lev.split(",");
  BIlist = [];
  for (let i = 0; i < levs.length - 1; i++) {
    BIlist.push(levs[i]);
  }
  let lev1 = "";
  lev1 = NumDatas.BH;
  levs1 = lev1.split(",");
  BHlist = [];
  for (let i = 0; i < levs1.length - 1; i++) {
    BHlist.push(levs1[i]);
  }
};
// 获取转化率 end
// ----------sky--------------------------------------
/**
 *  向上保留两位小数
 */
window.ggUpFloat2 = function (data) {
  let num = data * 1000;
  let result = Math.ceil(num) / 1000;
  if (String(result).substring(String(result).indexOf(".")).length > 3) {
    return Math.ceil(result * 100) / 100;
  } else {
    return result;
  }
};
window.calcuNum = function (t) {
  t.cost = t.cost > 0 ? (parseFloat(t.cost) / 100).toFixed(2) : 0;
  t.cpc = t.cpc > 0 ? (parseFloat(t.cpc) / 100).toFixed(2) : 0;
  t.ctr = t.ctr > 0 ? parseFloat(t.ctr).toFixed(2) : 0;
  t.transactionTotal =
    t.transactionTotal > 0 ? parseFloat(t.transactionTotal) / 100 : 0;
  t.directTransaction = parseFloat(t.directTransaction) / 100;
  t.indirectTransaction = parseFloat(t.indirectTransaction) / 100;
  t.favtotalRatio =
    t.favTotal > 0 ? (parseFloat(t.favTotal / t.click) * 100).toFixed(2) : 0;
  t.carttotalRatio =
    t.cartTotal > 0 ? ((t.cartTotal / t.click) * 100).toFixed(2) : 0;
  t.directCarttotalRatio =
    t.directCartTotal > 0
      ? ((t.directCartTotal / t.click) * 100).toFixed(2)
      : 0;
  t.indirectCarttotalRatio =
    t.indirectCartTotal > 0
      ? ((t.indirectCartTotal / t.click) * 100).toFixed(2)
      : 0;
  t.favcartRatio =
    t.cartTotal > 0
      ? (
          ((parseFloat(t.cartTotal) + parseFloat(t.favTotal)) / t.click) *
          100
        ).toFixed(2)
      : 0;
  t.directFavcartRatio =
    t.directCartTotal > 0
      ? (
          ((parseFloat(t.directCartTotal) + parseFloat(t.favTotal)) / t.click) *
          100
        ).toFixed(2)
      : 0;
  t.indirectFavcartRatio =
    t.indirectCartTotal > 0
      ? (
          ((parseFloat(t.indirectCartTotal) + parseFloat(t.favTotal)) /
            t.click) *
          100
        ).toFixed(2)
      : 0;
  t.favCartCost =
    t.cost > 0 && parseFloat(t.cartTotal) + parseFloat(t.favTotal) > 0
      ? (t.cost / (parseFloat(t.cartTotal) + parseFloat(t.favTotal))).toFixed(2)
      : 0;
  t.directFavCartCost =
    t.cost > 0
      ? (
          t.cost /
          (parseFloat(t.directCartTotal) + parseFloat(t.favTotal))
        ).toFixed(2)
      : 0;
  t.indirectFavCartCost =
    t.cost > 0
      ? (
          t.cost /
          (parseFloat(t.indirectFavCartCost) + parseFloat(t.favTotal))
        ).toFixed(2)
      : 0;
  t.transactiontotalValue =
    t.transactionTotal > 0
      ? (parseFloat(t.transactionTotal) / parseFloat(t.click)).toFixed(2)
      : 0;
  t.directTransactiontotalValue =
    t.directTransaction > 0
      ? (parseFloat(t.directTransaction) / parseFloat(t.click)).toFixed(2)
      : 0;
  t.indirecttransactiontotalValue =
    t.indirectTransaction > 0
      ? (parseFloat(t.indirectTransaction) / parseFloat(t.click)).toFixed(2)
      : 0;
  t.favCost = t.favTotal > 0 ? parseFloat(t.cost / t.favTotal).toFixed(2) : 0;
  t.transactionCost =
    t.transactionShippingTotal > 0
      ? parseFloat(t.cost / t.transactionShippingTotal).toFixed(2)
      : 0;
  t.directTransactionCost =
    t.directTransactionShipping > 0
      ? parseFloat(t.cost / t.directTransactionShipping).toFixed(2)
      : 0;
  t.indirectTransactionCost =
    t.indirectTransactionShipping > 0
      ? parseFloat(t.cost / t.indirectTransactionShipping).toFixed(2)
      : 0;
  t.cartCost =
    t.cartTotal > 0 ? parseFloat(t.cost / t.cartTotal).toFixed(2) : 0;
  t.directCartCost =
    t.directCartTotal > 0
      ? parseFloat(t.cost / t.directCartTotal).toFixed(2)
      : 0;
  t.indirectCartCost =
    t.indirectCartTotal > 0
      ? parseFloat(t.cost / t.indirectCartTotal).toFixed(2)
      : 0;
  t.roi = t.roi > 0 ? parseFloat(t.roi).toFixed(2) : 0;
  t.directRoi =
    t.directTransaction > 0
      ? parseFloat(t.directTransaction / t.cost).toFixed(2)
      : 0;
  t.indirectRoi =
    t.indirectTransaction > 0
      ? parseFloat(t.indirectTransaction / t.cost).toFixed(2)
      : 0;
  t.coverage = t.coverage > 0 ? parseFloat(t.coverage).toFixed(2) : 0;
  t.directCoverage =
    t.directTransactionShipping > 0
      ? ((t.directTransactionShipping / t.click) * 100).toFixed(2)
      : 0;
  t.indirectCoverage =
    t.indirectTransactionShipping > 0
      ? ((t.indirectTransactionShipping / t.click) * 100).toFixed(2)
      : 0;
  return t;
};
window.transformKey = function (t) {
  t.favTotal = t.favtotal;
  delete t.favtotal;
  t.transactionTotal = t.transactiontotal;
  delete t.transactiontotal;
  t.transactionShippingTotal = t.transactionshippingtotal;
  delete t.transactionshippingtotal;
  t.cartTotal = t.carttotal;
  delete t.carttotal;
  t.directCartTotal = t.directcarttotal;
  delete t.directcarttotal;
  t.indirectCartTotal = t.indirectcarttotal;
  delete t.indirectcarttotal;
  t.directTransaction = t.directtransaction;
  delete t.directtransaction;
  t.indirectTransaction = t.indirecttransaction;
  delete t.indirecttransaction;
  t.directTransactionShipping = t.directtransactionshipping;
  delete t.directtransactionshipping;
  t.indirectTransactionShipping = t.indirecttransactionshipping;
  delete t.indirecttransactionshipping;
  t.favShopTotal = t.favshoptotal;
  delete t.favshoptotal;
  t.favItemTotal = t.favitemtotal;
  delete t.favitemtotal;
  return t;
};
window.formatDate = function (t, e) {
  return moment(Number(t)).format(e);
};
window.handleSort = function (t) {
  return function (e, a) {
    var i = parseFloat(e[t]);
    var n = parseFloat(a[t]);
    if (i < n) {
      return -1;
    } else if (i > n) {
      return 1;
    } else {
      return 0;
    }
  };
};
window.getFootSum = function (t, e, a) {
  var n = [];
  var o = _.map(e, function (t) {
    if (t.columData) {
      return i(i({}, t), t.columData);
    } else {
      return t;
    }
  });
  var r = XEUtils.sum(o, "impression");
  var s = XEUtils.sum(o, "click");
  var l = XEUtils.sum(o, "cost");
  var c = XEUtils.sum(o, "transactionTotal");
  var d = {
    direct: XEUtils.sum(o, "directTransaction"),
    indirect: XEUtils.sum(o, "indirectTransaction"),
  };
  var u = XEUtils.sum(o, "cartTotal");
  var p = {
    direct: XEUtils.sum(o, "directCartTotal"),
    indirect: XEUtils.sum(o, "indirectCartTotal"),
  };
  var m = XEUtils.sum(o, "favTotal");
  var h = XEUtils.sum(o, "transactionShippingTotal");
  var f = {
    direct: XEUtils.sum(o, "directTransactionShipping"),
    indirect: XEUtils.sum(o, "indirectTransactionShipping"),
  };
  t.forEach(function (t, e) {
    var i = t.property;
    if (e === 0) {
      n.push("汇总");
    } else if (
      i == "impression" ||
      i == "click" ||
      i == "cost" ||
      i == "favTotal" ||
      i == "transactionTotal" ||
      i == "transactionShippingTotal" ||
      i == "cartTotal" ||
      i == "directTransaction" ||
      i == "indirectTransaction" ||
      i == "directTransactionShipping" ||
      i == "indirectTransactionShipping" ||
      i == "directTransactionCost" ||
      i == "indirectTransactionCost" ||
      i == "directCartTotal" ||
      i == "indirectCartTotal" ||
      i == "favItemTotal" ||
      i == "favShopTotal"
    ) {
      var v = XEUtils.sum(o, i);
      if (i == "cost") {
        v += "元";
      } else if (i == "transactionTotal") {
        if (a != "all") {
          v = XEUtils.sum(o, a + "Transaction");
        }
        v += "元";
      } else if (i == "transactionShippingTotal") {
        if (a != "all") {
          v = XEUtils.sum(o, a + "TransactionShipping");
        }
      } else if (i == "cartTotal" && a != "all") {
        v = XEUtils.sum(o, a + "CartTotal");
      }
      n.push(v);
    } else if (i == "discount") {
      var b = [];
      var g = 0;
      _.map(o, function (t) {
        if (parseFloat(t[i]) > 0) {
          b.push(parseFloat(t[i]));
        }
      });
      _.map(b, function (t) {
        g += t;
      });
      g = b.length > 0 ? (g / b.length).toFixed(2) : 0;
      g += "%";
      n.push(g);
    } else if (i == "ctr") {
      var y = (((s || 0) / r) * 100).toFixed(2);
      y = Number(y) && Number(y) != Infinity ? y + "%" : 0;
      n.push(y);
    } else if (i == "cpc") {
      var w = (l / s).toFixed(2);
      w = Number(w) && Number(w) != Infinity ? w + "元" : "-";
      n.push(w);
    } else if (i == "roi") {
      var x = (c / l).toFixed(2);
      if (a != "all") {
        x = (d[a] / l).toFixed(2);
      }
      x = Number(x) && Number(x) != Infinity ? x : "-";
      n.push(x);
    } else if (i == "favtotalRatio") {
      var C = ((m / s) * 100).toFixed(2);
      C = Number(C) && Number(C) != Infinity ? C + "%" : "-";
      n.push(C);
    } else if (i == "carttotalRatio") {
      var k = ((u / s) * 100).toFixed(2);
      if (a != "all") {
        k = ((p[a] / s) * 100).toFixed(2);
      }
      k = Number(k) && Number(k) != Infinity ? k + "%" : "-";
      n.push(k);
    } else if (i == "favcartRatio") {
      var T = (((m + u) / s) * 100).toFixed(2);
      if (a != "all") {
        T = (((m + p[a]) / s) * 100).toFixed(2);
      }
      T = Number(T) && Number(T) != Infinity ? T + "%" : "-";
      n.push(T);
    } else if (i == "coverage") {
      var D = ((h / s) * 100).toFixed(2);
      if (a != "all") {
        D = ((f[a] / s) * 100).toFixed(2);
      }
      D = Number(D) && Number(D) != Infinity ? D + "%" : "-";
      n.push(D);
    } else if (i == "transactiontotalValue") {
      var S = (c / s).toFixed(2);
      if (a != "all") {
        S = (d[a] / s).toFixed(2);
      }
      S = Number(S) && Number(S) != Infinity ? S : "-";
      n.push(S);
    } else if (i == "transactionCost") {
      var I = (l / h).toFixed(2);
      if (a != "all") {
        I = (l / f[a]).toFixed(2);
      }
      I = Number(I) && Number(I) != Infinity ? I + "元" : "-";
      n.push(I);
    } else if (i == "cartCost") {
      var O = (l / u).toFixed(2);
      if (a != "all") {
        O = (l / p[a]).toFixed(2);
      }
      O = Number(O) && Number(O) != Infinity ? O + "元" : "-";
      n.push(O);
    } else if (i == "favCost") {
      var N = (l / m).toFixed(2);
      N = Number(N) && Number(N) != Infinity ? N + "元" : "-";
      n.push(N);
    } else {
      n.push("-");
    }
  });
  return [n];
};
window.getImgSize = function (t) {
  var e = new Image();
  e.src = t;
  e.onload = function () {
    return {
      width: e.width,
      height: e.height,
    };
  };
};
window.calcuSearchList = function (t, e, a) {
  var i = XEUtils.toString(t).trim().toLowerCase();
  if (i) {
    var n = e;
    return a.filter(function (t) {
      return n.some(function (e) {
        return (
          XEUtils.toString(t[e] || (t.columData && t.columData[e]))
            .toLowerCase()
            .indexOf(i) > -1
        );
      });
    });
  }
  return a;
};
window.getPageH = function () {
  return new Promise(function (t, e) {
    var a = setInterval(function () {
      var i = $("#dts_h_obj");
      if (i.val()) {
        var n = JSON.parse(i.val() || null);
        if (n) {
          clearInterval(a);
          t(n);
        } else {
          e("");
        }
      }
    }, 200);
  });
};
window.shuffle = function (t) {
  for (var e = t.length - 1; e >= 0; e--) {
    var a = Math.floor(Math.random() * (e + 1));
    var i = t[a];
    t[a] = t[e];
    t[e] = i;
  }
  return t;
};
window.replaceAll = function (t, e, a) {
  var i = new RegExp(e, "g");
  if (t) {
    return t.replace(i, a || "");
  } else {
    return "";
  }
};
window.getHashParam = function () {
  var t = (location.hash || "").split("?")[1];
  for (var e = t ? t.split("&") : [], a = {}, i = 0; i < e.length; i++) {
    var n = e[i].split("=");
    if (n.length === 2) {
      a[n[0]] = n[1];
    }
  }
  return a;
};
window.findMostElement = function (t) {
  var e;
  var a = 1;
  t.reduce(function (t, i) {
    if (t[i]) {
      t[i]++;
    } else {
      t[i] = 1;
    }
    if (t[i] > a) {
      e = i;
      a++;
    }
    return t;
  }, {});
  return {
    maxEle: e,
    maxNum: a,
  };
};
window.filterChange = function (t, e) {
  APP_VUE.$Bus.$emit("changeTags", t, e);
};
window.getZuanshiInfo = function () {
  var t = 0;
  var e = $(
    "<script>\n    $('body').append('<textarea id=\"am_region_obj\" style=\" display: none;\">'+ JSON.stringify(window.ajaxParams) +'</textarea>')\n  </script>",
  );
  return new Promise(function (a) {
    $("body").append(e);
    e.remove();
    var i = setInterval(function () {
      var e = $("#am_region_obj");
      var n = JSON.parse(e.val());
      if (n || t > 100) {
        clearInterval(i);
        e.remove();
        a(n.data);
      }
      t++;
    }, 50);
  });
};
window.Axios = {
  post: (url, data) => {
    var dtd = $.Deferred();
    if (!data.token) {
      data.token = ztcToken;
    }
    $.ajax({
      url: url,
      type: "post",
      data: data,
      dataType: "json",
    }).then(
      function (data) {
        dtd.resolve(data);
      },
      function () {
        dtd.reject();
      },
    );
    return dtd.promise();
  },
  get: (url, data) => {
    var dtd = $.Deferred();
    $.ajax({
      url: url,
      type: "get",
      data: data,
      dataType: "json",
    }).then(
      function (data) {
        dtd.resolve(data);
      },
      function () {
        dtd.reject();
      },
    );
    return dtd.promise();
  },
  getSycm: (url, data) => {
    var dtd = $.Deferred();
    $.ajax({
      headers: {
        "transit-id": getTransitId(),
      },
      url: url,
      type: "get",
      data: data,
      dataType: "json",
    }).then(
      function (data) {
        dtd.resolve(data);
      },
      function () {
        dtd.reject();
      },
    );
    return dtd.promise();
  },
  localStorage: (url, data) => {
    if (vm) {
      loading = vm.$loading({
        background: "rgba(0, 0, 0, 0.3)",
      });
    }
    var dtd = $.Deferred();
    let storageName = url + ggUtils.getUrlData(data);
    let storage = window.localStorage.getItem(storageName);
    let storageRes = "";
    try {
      storageRes = ggUtils.getStrinfify(storage);
    } catch (e) {
      storage = "";
      loading.close();
    }
    if (storage && storageRes && storageRes.expire > new Date().getTime()) {
      console.log("缓存读取");
      let res = {
        code: 0,
        data: storageRes.value._d,
      };
      loading.close();
      dtd.resolve(res);
    } else {
      console.log("接口读取");
      r = `${location.origin}${url}`;
      data.token = sycmGetToken();
      $.ajax({
        url: r,
        type: "get",
        data: data,
        dataType: "json",
      }).then(
        function (res) {
          let storageData = {
            value: {
              _d: res,
              _e: new Date().setHours(23, 59, 59, 59),
              _id: "",
            },
            expire: new Date().setHours(23, 59, 59, 59),
          };
          let storageString = JSON.stringify(
            "443|" + JSON.stringify(storageData),
          );
          window.localStorage.setItem(storageName, storageString);
          loading.close();
          dtd.resolve(res);
        },
        function () {
          loading.close();
          dtd.reject();
        },
      );
    }
    return dtd.promise();
  },
};
window.Qs = {
  stringify: (obj) => {
    let arr = [];
    for (key in obj) {
      arr.push(key + "=" + obj[key]);
    }
    return arr.join("&");
  },
};
window.ggUtils = {
  /**
   * 获取日期
   * startDay 开始时间，默认今天
   * number 与开始时间间隔多少
   * 返回格式 yyyy-MM-dd
   */
  getMonday: (number, startDay) => {
    let today = new Date();
    if (startDay) {
      today = new Date(startDay);
    }
    let yesterday_milliseconds = today.getTime() + number * 86400000;
    let yesterday = new Date();
    yesterday.setTime(yesterday_milliseconds);
    let year = yesterday.getFullYear();
    let day = yesterday.getDate();
    let month = yesterday.getMonth() + 1;
    if (day < 10) {
      day = "0" + day;
    }
    if (month < 10) {
      month = "0" + month;
    }
    yesterday = year + "-" + month + "-" + day;
    return yesterday;
  },
  /**
   * 解析缓存字符串转对象
   */
  getStrinfify: (storage) => {
    let arr = storage.split("|");
    let respStrFormat = arr[1].replace(new RegExp("\\\\", "gm"), "");
    respStrFormat = respStrFormat.substr(0, respStrFormat.length - 1);
    let data = JSON.parse(respStrFormat);
    return data;
  },
  /**
   * 获取对象数组中的某个属性集合
   * list 数组
   * key 属性名称
   */
  getKeys: (list, key) => {
    let keys = [];
    list.forEach((item) => {
      if (item[key]) {
        keys.push(item[key]);
      }
    });
    return keys;
  },
  /**
   * 获取对象转化成url请求格式
   */
  getUrlData: (obj) => {
    let arr = [];
    for (key in obj) {
      arr.push(key + "=" + obj[key].toString());
    }
    return "?" + arr.join("&");
  },
  // 提交加密数据   最终都调用这个方法
  postDesEncrypt: async (code = 10001) => {
    let date = new Date();
    let unb = MygetCookie("unb") ? MygetCookie("unb").split("_")[0] : "";
    if (!unb) {
      // console.log('提交加密数据： unb不存在')
      return;
    }
    let cjUnb = window.localStorage.getItem("cha_jian_unb");
    let cjUnbTime = window.localStorage.getItem("cha_jian_unb_time");
    let hours = DateDifference(cjUnbTime, date.getTime());
    //alert(hours)
    // console.log('提交加密数据： hours',hours)
    // console.log('提交加密数据： cjUnb',cjUnb)
    // console.log('提交加密数据： unb',unb)
    if (!cjUnb || hours > 5 || cjUnb != unb || 1 == 1) {
      let isLogin = await getLoginFun();
      //alert(isLogin)
      if (!isLogin) {
        // console.log('提交加密数据 未登录')
        return;
      }
      // console.log('提交加密数据： push')
      let url = "/plugin/api/core/event/push";
      let postData = {
        code: code,
        data: cookieToolsTb,
      };
      // console.log('des_encrypt', des_encrypt(JSON.stringify(postData)))
      // console.log('postData',postData)
      // console.log('解密',des_decrypt(des_encrypt(JSON.stringify(postData))))
      $.ajax({
        headers: {
          "tools-plugin-token": AppConfig.toolsPluginToken,
          "user-token": window.localStorage.getItem("cj-user-token"),
        },
        contentType: "application/json",
        dataType: "json",
        type: "post",
        data: des_encrypt(JSON.stringify(postData)),
        url: ajaxUrl + url,
        success: function (res) {
          if (res.state) {
            window.localStorage.setItem("cha_jian_unb", unb);
            window.localStorage.setItem("cha_jian_unb_time", date.getTime());
          } else {
            //alert("提交加密数据失败")
            window.localStorage.removeItem("cha_jian_unb");
            window.localStorage.removeItem("cha_jian_unb_time");
          }
        },
        error: function (err) {
          if (typeof error != "undefined") {
            error();
          }
        },
      });
    } else {
      // console.log('提交加密数据 else')
    }
  },
  getClientHeight: () => {
    var clientHeight = 0;
    if (document.body.clientHeight && document.documentElement.clientHeight) {
      var clientHeight =
        document.body.clientHeight < document.documentElement.clientHeight
          ? document.body.clientHeight
          : document.documentElement.clientHeight;
    } else {
      var clientHeight =
        document.body.clientHeight > document.documentElement.clientHeight
          ? document.body.clientHeight
          : document.documentElement.clientHeight;
    }
    return clientHeight;
  },
  // 计算当前日期在本年度的周数:time = 2022-04-07
  getWeekOfYear: (time) => {
    let itmeArr = time.split("-");
    let year = itmeArr[0];
    let month = itmeArr[1];
    let date = itmeArr[2];
    // weekStart：每周开始于周几：周日：0，周一：1，周二：2 ...，默认为周日
    let weekStart = 1;
    weekStart = (weekStart || 0) - 0;
    if (isNaN(weekStart) || weekStart > 6) {
      weekStart = 0;
    }
    var firstDay = new Date(year, 0, 1);
    var firstWeekDays = 7 - firstDay.getDay() + weekStart;
    var dayOfYear = (new Date(year, month - 1, date) - firstDay) / 86400000 + 1;
    return Math.ceil((dayOfYear - firstWeekDays) / 7);
  },
  // 百分比化  is是否显示百分号
  setPercent(number, is = true) {
    if (number) {
      if (is) {
        return ggUpFloat2(number * 100) + "%";
      } else {
        return ggUpFloat2(number * 100);
      }
    } else if (is) {
      return "0.00%";
    } else {
      return 0;
    }
  },
  // 去重
  deWeight(datas) {
    datas = datas.filter((item, index, arr) => {
      return arr.indexOf(item, 0) === index;
    });
    return datas;
  },
};

//传入两个时间戳，输入时间间隔）
DateDifference = function (stime, etime) {
  // let d1 = new Date(faultDate);
  // let d2 = new Date(completeTime);
  // var stime =new Date(faultDate).getTime();
  // var etime = new Date(completeTime).getTime();
  // console.log('etime',etime)
  // console.log('stime',stime)
  var usedTime = etime - stime; //两个时间戳相差的毫秒数
  // var days=Math.floor(usedTime/(24*3600*1000));
  // //计算出小时数
  // var leave1=usedTime%(24*3600*1000);    //计算天数后剩余的毫秒数
  var hours = Math.floor(usedTime / 3600000);
  //计算相差分钟数
  // var leave2=leave1%(3600*1000);        //计算小时数后剩余的毫秒数
  // var minutes=Math.floor(leave2/(60*1000));
  // var time = days + "天"+hours+"时"+minutes+"分";
  // var time = days;
  return hours;
};
//传入两个日期，输出间隔天数）
getDateDays = function (stime, etime) {
  var usedTime = new Date(etime).getTime() - new Date(stime).getTime(); //两个时间戳相差的毫秒数
  var days = Math.floor(usedTime / 86400000);
  return days;
};

// 参谋数据
getTransitId = function () {
  var pubkey = `
	-----BEGIN PUBLIC KEY-----
	MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCJ50kaClQ5XTQfzkHAW9Ehi+iXQKUwVWg1R0SC3uYIlVmneu6AfVPEj6ovMmHa2ucq0qCUlMK+ACUPejzMZbcRAMtDAM+o0XYujcGxJpcc6jHhZGO0QSRK37+i47RbCxcdsUZUB5AS0BAIQOTfRW8XUrrGzmZWtiypu/97lKVpeQIDAQAB
	-----END PUBLIC KEY-----
	`;
  // var crypto = getRSA("w28Cz694s63kBYk4", pubkey)
  // var transit_id = base64js.b64encode(crypto).decode("utf-8")
  // return crypto
  return "HCivehzBiGtLuEgLWTRsxzS5CsIPNRNRqBYcBRv9j2cBJRAWrLfkwsIPNdSvTEJW+OnZucoOhsBu6rNN9iPChSzlw9JPKyjqnhlenIGbBJMM1hT+cHEhiKAIZmiyMHnQ3XV3h39G0vn6/KWesf7J24EJoh1zc1hSAfpEnVvnow8=";
};

// dataDecrypt = function(text) {
// 	var password = "w28Cz694s63kBYk4"
// 	var key = password.encode("utf-8")
// 	var mode = AES.MODE_CBC
// 	var b_data = bytes(text, encoding="utf-8")
// 	var cryptor = AES.new(key, mode, "4kYBk36s496zC82w")
// 	var plain_text = cryptor.decrypt(a2b_hex(b_data))
// 	var result_data = bytes.decode(plain_text).rstrip("\0")
// 	return result_data
// }
// 获取黑搜存储数据
getHsStorageData = function () {
  let userId = window.localStorage.getItem("cha_jian_unb");
  let obj = {};
  let storageName = "chajian-HHKFQ-" + userId;
  let storage = window.localStorage.getItem(storageName);
  if (storage) {
    obj = JSON.parse(storage);
  }
  return obj;
};

// referer注入
setReferer = function (url) {
  var code =
    "(function interceptRequest() {\n    let referer = 'https://detail.ju.taobao.com/';\n    let interceptUrl = 'dskip.ju.taobao.com'\n    chrome.webRequest.onBeforeSendHeaders.addListener(\n      function (details) {\n        let flag = false\n        if (details.url.indexOf(interceptUrl) !== -1) {\n          for (let i = 0; i < details.requestHeaders.length; ++i) {\n            if (details.requestHeaders[i].name === 'Referer' && referer) {\n              details.requestHeaders[i].value = referer;\n              flag = true\n            }\n          }\n  \n          if(!flag) details.requestHeaders.push({\n            name: 'Referer',\n            value: referer\n          })\n          return { requestHeaders: details.requestHeaders };\n        }\n      },\n      { urls: [\"<all_urls>\"] },\n      [\"blocking\", \"requestHeaders\", \"extraHeaders\"]\n    );\n    resolve()\n  }());";
};

//判断是否登陆
getLoginFun = function (url) {
  return new Promise((resolve, reject) => {
    AjaxH5("mtop.user.getusersimple", "1.0", {}, (res) => {
      if (res.state) {
        resolve(true);
      } else if (res.msg == "FAIL_SYS_SESSION_EXPIRED::SESSION失效") {
        resolve(false);
      } else {
        resolve(true);
      }
    });
  });
};

//判断标签是否存在
isTagIng = function (className, fun, stopNum, index = 0) {
  let data = $(className);
  // console.log('data',$('.iframe-bridge-health-center').contentWindow)
  $(".iframe-bridge-health-center").attr("id", "iframeId");
  var iframe = document.getElementById("iframeId");
  // 获取子iframe的文档对象
  var iframeDocument = iframe.contentWindow.document;

  // 在子iframe中选择元素
  // var element = iframeDocument.querySelector('#myElement');
  console.log("===================================", iframeDocument);
  if ($("iframe")) {
    // console.log($("#iframeId").contents())
  }
  // console.log('data',$(document.getElementsByClassName('iframe-bridge-health-center').contentWindow.document.body))
  if (data && data.length) {
    console.log("找到了：", className);
    fun();
  } else if (stopNum) {
    if (index < stopNum) {
      setTimeout(() => {
        console.log("setTimeout1");
        isTagIng(className, fun, stopNum, ++index);
      }, 500);
    }
  } else {
    setTimeout(() => {
      console.log("setTimeout2");
      isTagIng(className, fun, stopNum, index);
    }, 500);
  }
};
// 将http的链接转成https
function convertHttpToHttps(str) {
  return str.replace(/(https?:\/\/)/g, function (match) {
    if (match === "http://") {
      return "https://";
    } else {
      return match;
    }
  });
}

// 获取tbH5token
get_m_h5_tk = function (code = "_m_h5_tk", host = "https://www.taobao.com") {
  let value = "";
  return chromeFun({
    type: "get_current_cookies",
    data: {
      url: host,
    },
  }).then((res) => {
    if (res.args) {
      let tokenObj = res.args.find((item) => item.name == code);
      if (tokenObj && tokenObj.value) {
        value = tokenObj.value;
      }
    }
    return value;
  });
};
// 获取get_m_h5_tk
getCsrfToken = function (
  code = "__mbox_csrf_token",
  host = "https://www.widget.1688.com",
) {
  let value = "";
  return chromeFun({
    type: "get_current_cookies",
    data: {
      url: host,
    },
  }).then((res) => {
    if (res.args) {
      let tokenObj = res.args.find((item) => item.name == code);
      if (tokenObj && tokenObj.value) {
        value = tokenObj.value;
      }
    }
    return value;
  });
};

//字符串md5加密32位小写
myMd5 = function (string, bit = 32) {
  function md5_RotateLeft(lValue, iShiftBits) {
    return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
  }
  function md5_AddUnsigned(lX, lY) {
    var lX4;
    var lY4;
    var lX8;
    var lY8;
    var lResult;
    lX8 = lX & -2147483648;
    lY8 = lY & -2147483648;
    lX4 = lX & 1073741824;
    lY4 = lY & 1073741824;
    lResult = (lX & 1073741823) + (lY & 1073741823);
    if (lX4 & lY4) {
      return lResult ^ -2147483648 ^ lX8 ^ lY8;
    }
    if (lX4 | lY4) {
      if (lResult & 1073741824) {
        return lResult ^ -1073741824 ^ lX8 ^ lY8;
      } else {
        return lResult ^ 1073741824 ^ lX8 ^ lY8;
      }
    } else {
      return lResult ^ lX8 ^ lY8;
    }
  }
  function md5_F(x, y, z) {
    return (x & y) | (~x & z);
  }
  function md5_G(x, y, z) {
    return (x & z) | (y & ~z);
  }
  function md5_H(x, y, z) {
    return x ^ y ^ z;
  }
  function md5_I(x, y, z) {
    return y ^ (x | ~z);
  }
  function md5_FF(a, b, c, d, x, s, ac) {
    a = md5_AddUnsigned(
      a,
      md5_AddUnsigned(md5_AddUnsigned(md5_F(b, c, d), x), ac),
    );
    return md5_AddUnsigned(md5_RotateLeft(a, s), b);
  }
  function md5_GG(a, b, c, d, x, s, ac) {
    a = md5_AddUnsigned(
      a,
      md5_AddUnsigned(md5_AddUnsigned(md5_G(b, c, d), x), ac),
    );
    return md5_AddUnsigned(md5_RotateLeft(a, s), b);
  }
  function md5_HH(a, b, c, d, x, s, ac) {
    a = md5_AddUnsigned(
      a,
      md5_AddUnsigned(md5_AddUnsigned(md5_H(b, c, d), x), ac),
    );
    return md5_AddUnsigned(md5_RotateLeft(a, s), b);
  }
  function md5_II(a, b, c, d, x, s, ac) {
    a = md5_AddUnsigned(
      a,
      md5_AddUnsigned(md5_AddUnsigned(md5_I(b, c, d), x), ac),
    );
    return md5_AddUnsigned(md5_RotateLeft(a, s), b);
  }
  function md5_ConvertToWordArray(string) {
    var lWordCount;
    var lMessageLength = string.length;
    var lNumberOfWords_temp1 = lMessageLength + 8;
    var lNumberOfWords_temp2 =
      (lNumberOfWords_temp1 - (lNumberOfWords_temp1 % 64)) / 64;
    var lNumberOfWords = (lNumberOfWords_temp2 + 1) * 16;
    var lWordArray = Array(lNumberOfWords - 1);
    var lBytePosition = 0;
    var lByteCount = 0;
    while (lByteCount < lMessageLength) {
      lWordCount = (lByteCount - (lByteCount % 4)) / 4;
      lBytePosition = (lByteCount % 4) * 8;
      lWordArray[lWordCount] =
        lWordArray[lWordCount] |
        (string.charCodeAt(lByteCount) << lBytePosition);
      lByteCount++;
    }
    lWordCount = (lByteCount - (lByteCount % 4)) / 4;
    lBytePosition = (lByteCount % 4) * 8;
    lWordArray[lWordCount] = lWordArray[lWordCount] | (128 << lBytePosition);
    lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
    lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
    return lWordArray;
  }
  function md5_WordToHex(lValue) {
    var WordToHexValue = "";
    var WordToHexValue_temp = "";
    var lByte;
    var lCount;
    for (lCount = 0; lCount <= 3; lCount++) {
      lByte = (lValue >>> (lCount * 8)) & 255;
      WordToHexValue_temp = "0" + lByte.toString(16);
      WordToHexValue =
        WordToHexValue +
        WordToHexValue_temp.substr(WordToHexValue_temp.length - 2, 2);
    }
    return WordToHexValue;
  }
  function md5_Utf8Encode(string) {
    string = string.replace(/\r\n/g, "\n");
    var utftext = "";
    for (var n = 0; n < string.length; n++) {
      var c = string.charCodeAt(n);
      if (c < 128) {
        utftext += String.fromCharCode(c);
      } else if (c > 127 && c < 2048) {
        utftext += String.fromCharCode((c >> 6) | 192);
        utftext += String.fromCharCode((c & 63) | 128);
      } else {
        utftext += String.fromCharCode((c >> 12) | 224);
        utftext += String.fromCharCode(((c >> 6) & 63) | 128);
        utftext += String.fromCharCode((c & 63) | 128);
      }
    }
    return utftext;
  }
  var x = Array();
  var k;
  var AA;
  var BB;
  var CC;
  var DD;
  var a;
  var b;
  var c;
  var d;
  var S11 = 7;
  var S12 = 12;
  var S13 = 17;
  var S14 = 22;
  var S21 = 5;
  var S22 = 9;
  var S23 = 14;
  var S24 = 20;
  var S31 = 4;
  var S32 = 11;
  var S33 = 16;
  var S34 = 23;
  var S41 = 6;
  var S42 = 10;
  var S43 = 15;
  var S44 = 21;
  string = md5_Utf8Encode(string);
  x = md5_ConvertToWordArray(string);
  a = 1732584193;
  b = 4023233417;
  c = 2562383102;
  d = 271733878;
  for (k = 0; k < x.length; k += 16) {
    AA = a;
    BB = b;
    CC = c;
    DD = d;
    a = md5_FF(a, b, c, d, x[k + 0], S11, 3614090360);
    d = md5_FF(d, a, b, c, x[k + 1], S12, 3905402710);
    c = md5_FF(c, d, a, b, x[k + 2], S13, 606105819);
    b = md5_FF(b, c, d, a, x[k + 3], S14, 3250441966);
    a = md5_FF(a, b, c, d, x[k + 4], S11, 4118548399);
    d = md5_FF(d, a, b, c, x[k + 5], S12, 1200080426);
    c = md5_FF(c, d, a, b, x[k + 6], S13, 2821735955);
    b = md5_FF(b, c, d, a, x[k + 7], S14, 4249261313);
    a = md5_FF(a, b, c, d, x[k + 8], S11, 1770035416);
    d = md5_FF(d, a, b, c, x[k + 9], S12, 2336552879);
    c = md5_FF(c, d, a, b, x[k + 10], S13, 4294925233);
    b = md5_FF(b, c, d, a, x[k + 11], S14, 2304563134);
    a = md5_FF(a, b, c, d, x[k + 12], S11, 1804603682);
    d = md5_FF(d, a, b, c, x[k + 13], S12, 4254626195);
    c = md5_FF(c, d, a, b, x[k + 14], S13, 2792965006);
    b = md5_FF(b, c, d, a, x[k + 15], S14, 1236535329);
    a = md5_GG(a, b, c, d, x[k + 1], S21, 4129170786);
    d = md5_GG(d, a, b, c, x[k + 6], S22, 3225465664);
    c = md5_GG(c, d, a, b, x[k + 11], S23, 643717713);
    b = md5_GG(b, c, d, a, x[k + 0], S24, 3921069994);
    a = md5_GG(a, b, c, d, x[k + 5], S21, 3593408605);
    d = md5_GG(d, a, b, c, x[k + 10], S22, 38016083);
    c = md5_GG(c, d, a, b, x[k + 15], S23, 3634488961);
    b = md5_GG(b, c, d, a, x[k + 4], S24, 3889429448);
    a = md5_GG(a, b, c, d, x[k + 9], S21, 568446438);
    d = md5_GG(d, a, b, c, x[k + 14], S22, 3275163606);
    c = md5_GG(c, d, a, b, x[k + 3], S23, 4107603335);
    b = md5_GG(b, c, d, a, x[k + 8], S24, 1163531501);
    a = md5_GG(a, b, c, d, x[k + 13], S21, 2850285829);
    d = md5_GG(d, a, b, c, x[k + 2], S22, 4243563512);
    c = md5_GG(c, d, a, b, x[k + 7], S23, 1735328473);
    b = md5_GG(b, c, d, a, x[k + 12], S24, 2368359562);
    a = md5_HH(a, b, c, d, x[k + 5], S31, 4294588738);
    d = md5_HH(d, a, b, c, x[k + 8], S32, 2272392833);
    c = md5_HH(c, d, a, b, x[k + 11], S33, 1839030562);
    b = md5_HH(b, c, d, a, x[k + 14], S34, 4259657740);
    a = md5_HH(a, b, c, d, x[k + 1], S31, 2763975236);
    d = md5_HH(d, a, b, c, x[k + 4], S32, 1272893353);
    c = md5_HH(c, d, a, b, x[k + 7], S33, 4139469664);
    b = md5_HH(b, c, d, a, x[k + 10], S34, 3200236656);
    a = md5_HH(a, b, c, d, x[k + 13], S31, 681279174);
    d = md5_HH(d, a, b, c, x[k + 0], S32, 3936430074);
    c = md5_HH(c, d, a, b, x[k + 3], S33, 3572445317);
    b = md5_HH(b, c, d, a, x[k + 6], S34, 76029189);
    a = md5_HH(a, b, c, d, x[k + 9], S31, 3654602809);
    d = md5_HH(d, a, b, c, x[k + 12], S32, 3873151461);
    c = md5_HH(c, d, a, b, x[k + 15], S33, 530742520);
    b = md5_HH(b, c, d, a, x[k + 2], S34, 3299628645);
    a = md5_II(a, b, c, d, x[k + 0], S41, 4096336452);
    d = md5_II(d, a, b, c, x[k + 7], S42, 1126891415);
    c = md5_II(c, d, a, b, x[k + 14], S43, 2878612391);
    b = md5_II(b, c, d, a, x[k + 5], S44, 4237533241);
    a = md5_II(a, b, c, d, x[k + 12], S41, 1700485571);
    d = md5_II(d, a, b, c, x[k + 3], S42, 2399980690);
    c = md5_II(c, d, a, b, x[k + 10], S43, 4293915773);
    b = md5_II(b, c, d, a, x[k + 1], S44, 2240044497);
    a = md5_II(a, b, c, d, x[k + 8], S41, 1873313359);
    d = md5_II(d, a, b, c, x[k + 15], S42, 4264355552);
    c = md5_II(c, d, a, b, x[k + 6], S43, 2734768916);
    b = md5_II(b, c, d, a, x[k + 13], S44, 1309151649);
    a = md5_II(a, b, c, d, x[k + 4], S41, 4149444226);
    d = md5_II(d, a, b, c, x[k + 11], S42, 3174756917);
    c = md5_II(c, d, a, b, x[k + 2], S43, 718787259);
    b = md5_II(b, c, d, a, x[k + 9], S44, 3951481745);
    a = md5_AddUnsigned(a, AA);
    b = md5_AddUnsigned(b, BB);
    c = md5_AddUnsigned(c, CC);
    d = md5_AddUnsigned(d, DD);
  }
  if (bit == 32) {
    return (
      md5_WordToHex(a) +
      md5_WordToHex(b) +
      md5_WordToHex(c) +
      md5_WordToHex(d)
    ).toLowerCase();
  }
  return (md5_WordToHex(b) + md5_WordToHex(c)).toLowerCase();
};
function getMatch(reg, str) {
  const match = str.match(reg);
  const id = match ? match[1] : null;
  return id;
}
function downloadFile(url) {
  const link = document.createElement("a");
  fetch(url)
    .then((res) => res.blob())
    .then((blob) => {
      // 将链接地址字符内容转变成blob地址
      link.href = URL.createObjectURL(blob);
      // console.log(link.href)
      link.download = "";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
}

/**
 * 图片拼接长图
 */
class ImageStitching {
  constructor(options) {
    this.imageUrls = options.imageUrls;
    this.images = [];
    this.imagesLoaded = 0;
    this.canvas = null;
    this.ctx = null;
    this.width = options.width || 750;
    this.totalImages = options.imageUrls.length || 0;
    this.init();
  }
  async init() {
    this.imagesLoaded = 0;
    this.totalImages = this.imageUrls.length;
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    for (let i = 0; i < this.imageUrls.length; i++) {
      let url = this.imageUrls[i];
      let img = await this.loadImage(url);
      this.imagesLoaded++;
      if (img) {
        this.images.push(img);
        let height = (img.height * this.width) / img.width;
        if (i === 0) {
          this.canvas.height = height;
        } else {
          this.canvas.height += height;
        }
        // console.log(width,img.width)
        if (this.imagesLoaded === this.totalImages) {
          this.canvas.width = this.width;
          this.drawImages();
        }
      }
    }

    // 加载每张图片
    // this.imageUrls.forEach((url, index) => {
    //   const img = new Image()
    //   img.crossOrigin = 'Anonymous'
    //   img.onload = () => {
    //     this.imagesLoaded++
    //     this.images.push(img)
    //     let height = img.height*this.width/img.width
    //     if (index === 0) {
    //       this.canvas.height = height
    //     } else {
    //       this.canvas.height += height
    //     }
    //     // console.log(width,img.width)
    //     if (this.imagesLoaded === this.totalImages) {
    //       this.canvas.width = this.width
    //       this.drawImages()
    //     }
    //   }
    //   img.src = url
    // })
  }
  async loadImage(url) {
    return new Promise((resove, reject) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        resove(img);
      };
      img.onerror = (err) => {
        console.log("图片加载失败：：", err);
        reject(null);
      };
      img.src = url;
    });
  }
  downloadCanvas() {
    const dataUrl = this.canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "merged-image.png";
    a.click();
  }
  drawImages() {
    let y = 0;
    this.images.forEach((img) => {
      let height = (img.height * this.width) / img.width;
      this.ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        0,
        y,
        this.width,
        height,
      );
      y += height;
    });
    this.downloadCanvas();
  }
}

/**
 *
 * @class UnpackAndDownImage
 * @example
 * ```javascript
 *
 * new UnpackAndDownImage({
 *  imgSrcList: imgSrcList, // 图片资源集合
 *  onProgress(res) {
 *
 *  },
 *  onSuccess(res) {
 *
 *  },
 *  onError(err) {
 *
 *  }
 * })
 *
 * ```
 */

class UnpackAndDownImage {
  constructor(option) {
    const opt = {
      imgSrcList: [],
      // 图片资源集合
      imgBase64: [],
      // 图片base64集合
      imageSuffix: [],
      // 图片后缀
      imgName: [],
      // 下载后的图片名称集合
      scheduleMsg: "",
      // 下载进度
      errorMsg: "",
      // 异常信息
      muti: false,
      onProgress: this.onProgress,
      onSuccess: this.onSuccess,
      onError: this.onError,
      total: 0,
      notification: null,
    };
    this.option = Object.assign({}, opt, option);
    this.start();
  }
  async start() {
    let count = 0;
    if (this.option.muti) {
      for (let i = 0; i < this.option.imgSrcList.length; i++) {
        let folder = this.option.imgSrcList[i];
        for (let j = 0; j < folder.urls.length; j++) {
          let item = folder.urls[j];
          await this.setImgBase64(item, count);
          count += 1;
        }
      }
      this.total = count;
      // this.option.imgSrcList.forEach((folder) => {
      //   folder.urls.forEach((item) => {
      //     this.setImgBase64(item,count)
      //     count += 1
      //   })
      // })
      this.zipSaveFileMuti();
    } else {
      // this.option.imgSrcList.forEach((item) => {
      for (let i = 0; i < this.option.imgSrcList.length; i++) {
        let item = this.option.imgSrcList[i];
        await this.setImgBase64(item, count);
        count += 1;
      }
      this.total = count;
      // })
      this.zipSaveFile();
    }
  }
  async setImgBase64(item, count = 0) {
    let urlMatch = this.getFileNameAndExtension(item);
    let suffix = urlMatch.extension;
    let imgFileName = urlMatch.file;
    this.option.imageSuffix.push(suffix);
    this.option.imgName.push(imgFileName);
    if ([".mp4"].includes(suffix)) {
      let base64 = await this.xhrequest(item);
      if (base64) {
        this.option.imgBase64.push(base64);
        this.option.scheduleMsg = count + "/" + this.option.imgSrcList.length;
        if (this.option.onProgress) {
          this.option.onProgress(this.option.scheduleMsg);
        }
      } else {
        console.log(err);
        if (this.option.onError) {
          this.option.onError(err);
        }
      }
    } else {
      let base64 = await this.getBase64(item);
      if (base64) {
        this.option.imgBase64.push(base64.substring(22));
        this.option.scheduleMsg = count + "/" + this.option.imgSrcList.length;
        if (this.option.onProgress) {
          this.option.onProgress(this.option.scheduleMsg);
        }
      } else {
        console.log(err);
        if (this.option.onError) {
          this.option.onError(err);
        }
      }
    }
  }
  hasHttp(url) {
    // 去除可能的空白字符
    url = url.trim();

    // 判断是否以http://或https://开头
    return url.startsWith("http://") || url.startsWith("https://");
  }
  getFileNameAndExtension(url) {
    if (!this.hasHttp(url)) {
      url = "https:" + url;
    }
    url = url.split("?")[0];
    var path = url.replace(/^.*?\/\/.*?\//, "");

    // 使用lastIndexOf和split方法找到并分割文件名
    var filenameIndex = path.lastIndexOf("/");
    var filename = filenameIndex === -1 ? path : path.slice(filenameIndex + 1);

    // 使用lastIndexOf和split方法找到并分割文件扩展名
    var extensionIndex = filename.lastIndexOf(".");
    var baseName =
      extensionIndex === -1 ? filename : filename.slice(0, extensionIndex);
    var extension =
      extensionIndex === -1 ? "" : filename.slice(extensionIndex + 1);
    return {
      file: baseName,
      extension: "." + extension,
    };
  }
  async xhrequest(url) {
    let data = await fetch(url, {
      mode: "cors",
    })
      .then((response) => response.blob())
      .then((res) => {
        return res;
      });
    return data;
  }

  // 传入图片路径，返回base64
  getBase64(img) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = "Anonymous";
      image.src = img;
      if (img) {
        image.onload = () => {
          return resolve(this.getBase64Image(image)); // 将base64传给done上传处理
        };
      } else {
        reject("转换base64失败");
      }
    });
  }
  getBase64Image(img, width, height) {
    // width、height调用时传入具体像素值，控制大小 ,不传则默认图像大小
    let canvas = document.createElement("canvas");
    canvas.width = width || img.width;
    canvas.height = height || img.height;
    let ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    let dataURL = canvas.toDataURL("image/jpeg", 0.9);
    return dataURL;
  }

  /** 打包并下载 */
  zipSaveFile() {
    let zip = new JSZip();
    // zip.file("readme.txt", "案件详情资料\n");
    let img = zip.folder("images");
    setTimeout(() => {
      if (this.option.imgSrcList.length == this.option.imgBase64.length) {
        this.option.imgSrcList.forEach((imgItem, i) => {
          console.log(this.option.imgName[i], i);
          img.file(i + this.option.imageSuffix[i], this.option.imgBase64[i], {
            base64: true,
          });
        });
        zip
          .generateAsync({
            type: "blob",
          })
          .then((content) => {
            let fileName = String(new Date().getTime()) + ".zip";
            // see FileSaver.js
            status = saveAs(content, fileName);
            if (this.option.onSuccess) {
              this.option.onSuccess();
            }
            this.option.scheduleMsg = "";
          });
      } else {
        this.zipSaveFile();
      }
    }, 100);
  }
  /**分文件夹 打包并下载 */
  zipSaveFileMuti() {
    let zip = new JSZip();
    // zip.file("readme.txt", "案件详情资料\n");
    // let img = zip.folder('images')
    // console.log(this.option.imgSrcList.length ,this.option.imgBase64.length)
    // if (this.option.imgSrcList.length == this.option.imgBase64.length) {
    console.log(this.option.imgName, "name");
    let count = 0;
    this.option.imgSrcList.forEach((imgItem, i) => {
      let folder = zip.folder(imgItem.name);
      // setTimeout(() => {
      imgItem.urls.forEach((item, index) => {
        folder.file(
          imgItem.name + (index + 1) + this.option.imageSuffix[count],
          this.option.imgBase64[count],
          {
            base64: true,
          },
        );
        count++;
      });
    });
    // }, 100)
    zip
      .generateAsync({
        type: "blob",
      })
      .then((content) => {
        let fileName = String(new Date().getTime()) + ".zip";
        // see FileSaver.js
        status = saveAs(content, fileName);
        if (this.option.onSuccess) {
          this.option.onSuccess();
        }
        this.option.scheduleMsg = "";
      });
    // }

    // else {
    //   this.zipSaveFileMuti()
    // }
  }
  onProgress(res) {
    console.log("onProgress", res);
  }
  onSuccess(res) {
    console.log("onSuccess:", res);
  }
  onError(res) {
    console.error("onError", res);
  }
}
window.UnpackAndDownImage = UnpackAndDownImage;
window.ImageStitching = ImageStitching;
zipUtils = {
  async zipFlie(data) {
    const zip = new JSZip();
    const folder = zip.folder(data.folderName);
    if (data.text) {
      folder.file(data.text.fileName, data.text.content);
    }
    if (data.imgs) {
      for (let i = 0; i < data.imgs.length; i++) {
        let res = await this.getImgBase64(data.imgs[i]);
        folder.file(i + res.ext, res.content, {
          base64: true,
        });
      }
    }
    if (data.videos) {
      for (let i = 0; i < data.videos.length; i++) {
        let res = await this.getImgBase64(data.videos[i]);
        folder.file("视频" + i + res.ext, res.content, {
          base64: true,
        });
      }
    }
    zip
      .generateAsync({
        type: "blob",
      })
      .then((content) => {
        let fileName = data.zipName + ".zip";
        // see FileSaver.js
        saveAs(content, fileName);
      });
  },
  async zipFlieMuti(data) {
    const zip = new JSZip();
    for (let i = 0; i < data.item.length; i++) {
      let item = data.item[i];
      const folder = zip.folder(item.folderName);
      if (item.text) {
        folder.file(item.text.fileName, item.text.content);
      }
      if (item.imgs) {
        for (let i = 0; i < item.imgs.length; i++) {
          let res = await this.getImgBase64(item.imgs[i]);
          folder.file(i + res.ext, res.content, {
            base64: true,
          });
        }
      }
      if (item.videos) {
        for (let i = 0; i < item.videos.length; i++) {
          let res = await this.getImgBase64(item.videos[i]);
          folder.file("视频" + i + res.ext, res.content, {
            base64: true,
          });
        }
      }
    }
    zip
      .generateAsync({
        type: "blob",
      })
      .then((content) => {
        let fileName = data.zipName + ".zip";
        // see FileSaver.js
        saveAs(content, fileName);
      });
  },
  async getImgBase64(item) {
    let urlMatch = this.getFileNameAndExtension(item);
    let suffix = urlMatch.extension;
    let imgFileName = urlMatch.file;
    let obj = {
      fileName: imgFileName,
      ext: suffix,
      content: "",
    };
    if ([".mp4"].includes(suffix)) {
      let base64 = await this.xhrequest(item);
      if (base64) {
        obj.content = base64;
      } else {
        console.log(err);
      }
    } else {
      let base64 = await this.getBase64(item);
      if (base64) {
        obj.content = base64.substring(22);
      } else {
        console.log(err);
      }
    }
    return obj;
  },
  getBase64(img) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = "Anonymous";
      image.src = img;
      if (img) {
        image.onload = () => {
          return resolve(this.getBase64Image(image)); // 将base64传给done上传处理
        };
      } else {
        reject("转换base64失败");
      }
    });
  },
  getBase64Image(img, width, height) {
    // width、height调用时传入具体像素值，控制大小 ,不传则默认图像大小
    let canvas = document.createElement("canvas");
    canvas.width = width || img.width;
    canvas.height = height || img.height;
    let ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    let dataURL = canvas.toDataURL("image/jpeg", 0.9);
    return dataURL;
  },
  getFileNameAndExtension(url) {
    if (!this.hasHttp(url)) {
      url = "https:" + url;
    }
    var path = url.replace(/^.*?\/\/.*?\//, "");

    // 使用lastIndexOf和split方法找到并分割文件名
    var filenameIndex = path.lastIndexOf("/");
    var filename = filenameIndex === -1 ? path : path.slice(filenameIndex + 1);

    // 使用lastIndexOf和split方法找到并分割文件扩展名
    var extensionIndex = filename.lastIndexOf(".");
    var baseName =
      extensionIndex === -1 ? filename : filename.slice(0, extensionIndex);
    var extension =
      extensionIndex === -1 ? "" : filename.slice(extensionIndex + 1);
    return {
      file: baseName,
      extension: "." + extension,
    };
  },
  hasHttp(url) {
    // 去除可能的空白字符
    url = url.trim();

    // 判断是否以http://或https://开头
    return url.startsWith("http://") || url.startsWith("https://");
  },
  async xhrequest(url) {
    let data = await fetch(url, {
      mode: "cors",
    })
      .then((response) => response.blob())
      .then((res) => {
        return res;
      });
    return data;
  },
};
formatTime = function (date, format) {
  date = new Date(date);
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const hour = date.getHours().toString().padStart(2, "0");
  const minute = date.getMinutes().toString().padStart(2, "0");
  const second = date.getSeconds().toString().padStart(2, "0");
  return format
    .replace("YYYY", year)
    .replace("MM", month)
    .replace("DD", day)
    .replace("HH", hour)
    .replace("mm", minute)
    .replace("ss", second);
};
function getPageType() {
  let host = location.href;
  if (host.indexOf("https://detail.1688.com") > -1) {
    return "1688";
  }
  if (
    host.indexOf("https://detail.tmall.com") > -1 ||
    host.indexOf("https://item.taobao.com/") > -1
  ) {
    return "tb";
  }
  if (host.indexOf("https://mobile.yangkeduo.com") > -1) {
    return "pdd";
  }
}
