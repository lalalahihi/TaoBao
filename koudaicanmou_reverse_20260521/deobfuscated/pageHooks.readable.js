 (function () {

    'use strict';

  
    var href = window.location.href;

  
    function blockBeforeUnload() {

      var w = window;

      if (w.__KDDS_BEFOREUNLOAD_BLOCKED__) return;

      w.__KDDS_BEFOREUNLOAD_BLOCKED__ = true;

      w.originalAdd = w.addEventListener;

      var myAdd = function () {

        if (arguments[0] === 'beforeunload') return;

        return w.originalAdd.apply(this,  arguments);

      
}
;

      myAdd.toString = function () {

        return w.originalAdd.toString();

      
}
;

      Object.defineProperty(w,  'addEventListener',  {

        value: myAdd, 
        configurable: true
      
}
);

    
}

   
    if (href.includes('sell.publish.tmall.com/tmall/publish.htm') && !window.__TMALL_BATCH_HOOK_INITIALIZED__) {

      (function () {

        window.__TMALL_BATCH_HOOK_INITIALIZED__ = true;

        
  
        var _tmallRealFetch = window.fetch;

        if (!window.tmall_sku_template_data) window.tmall_sku_template_data = null;

        if (!window.tmall_uploaded_file_path) window.tmall_uploaded_file_path = null;

  
        function processSkuTemplateResponse(url,  responseText,  status,  method) {

          if (url && url.includes('sell.publish.tmall.com/excel/sku/exportSkuTemplate') && url.includes('templateType=excel') && url.includes('catId=')) {

            try {

              var urlObj = new URL(url);

              var catId = urlObj.searchParams.get('catId');

              var oldDiv = document.querySelector('.tmall_sku_template_hook');

              if (oldDiv) oldDiv.remove();

              window.tmall_sku_template_data = {

                url: url, 
                catId: catId, 
                data: responseText, 
                timestamp: Date.now(), 
                status: status, 
                method: method
              
}
;

              var div = document.createElement('div');

              div.innerHTML = encodeURIComponent(responseText || '');

              div.className = 'tmall_sku_template_hook';

              div.style.display = 'none';

              div.setAttribute('data-url',  url);

              div.setAttribute('data-cat-id',  catId || '');

              div.setAttribute('data-timestamp',  Date.now());

              div.setAttribute('data-status',  status);

              document.body.appendChild(div);

            
}
 catch (e) {

                console.error('解析天猫SKU模板响应失败:',  e);

            
}

          
}

          if (url && url.includes('sell.publish.tmall.com') && url.includes('upload')) {

            try {

              var data = JSON.parse(responseText || '{

}
');

              var filePath = (data && data.data && data.data.filePath) || data.filePath || (data.result && data.result.filePath);

              if (filePath) window.tmall_uploaded_file_path = filePath;

            
}
 catch (e) {

}

          
}

        
}

  
        function modifyImportSkuTemplateRequest(body) {

          try {

            if (!body) return body;

            var bodyStr = body.toString();

            var params = new URLSearchParams(bodyStr);

            var jsonBodyStr = params.get('jsonBody');

            if (!jsonBodyStr) return body;

            var jsonBody;

            try {

              jsonBody = JSON.parse(jsonBodyStr);

            
}
 catch (e) {

              jsonBody = JSON.parse(decodeURIComponent(jsonBodyStr));

            
}

            if (!jsonBody.filePath || jsonBody.filePath === '') {

              if (window.tmall_uploaded_file_path) {

                jsonBody.filePath = window.tmall_uploaded_file_path;

                params.set('jsonBody',  JSON.stringify(jsonBody));

                return params.toString();

              
}

            
}

            return body;

          
}
 catch (e) {

            console.error('修改 importSkuTemplate 请求失败:',  e);

            return body;

          
}

        
}

  
        function TMALL_HOOK_FETCH() {

          if (!window.fetch || typeof _tmallRealFetch !== 'function') return;

          var hookedFetch = function () {

            var args = Array.prototype.slice.call(arguments);

            var url = typeof args[0] === 'string' ? args[0] : ((args[0] && args[0].url) || '');

            if (url.includes('importSkuTemplate') && args[1] && args[1].body) {

              args[1].body = modifyImportSkuTemplateRequest(args[1].body);

            
}

            return _tmallRealFetch.apply(this,  args).then(function (response) {

              var cloned = response.clone();

              cloned.text().then(function (txt) {

                var responseUrl = response.url || url;

                processSkuTemplateResponse(responseUrl,  txt,  response.status,  'Fetch');

              
}
).catch(function () {

}
);

              return response;

            
}
);

          
}
;

          hookedFetch.__tmall_hooked__ = true;

          window.fetch = hookedFetch;

        
}

  
        var originalXHROpen = XMLHttpRequest.prototype.open;

        var originalXHRSend = XMLHttpRequest.prototype.send;

        XMLHttpRequest.prototype.open = function (method,  url) {

          this._url = url;

          this._method = method;

          return originalXHROpen.apply(this,  arguments);

        
}
;

        XMLHttpRequest.prototype.send = function (send_data) {

          var url = this._url || '';

          if (url.includes('importSkuTemplate')) {

            send_data = modifyImportSkuTemplateRequest(send_data);

          
}

          this.addEventListener('load',  function () {

            try {

              var responseText = (this.responseType === '' || this.responseType === 'text') ? this.responseText : (this.responseType === 'json' ? JSON.stringify(this.response) : this.response);

              processSkuTemplateResponse(this.responseURL || '',  responseText,  this.status,  'XMLHttpRequest');

            
}
 catch (e) {

}

          
}
);

          return originalXHRSend.apply(this,  [send_data]);

        
}
;

  
        TMALL_HOOK_FETCH();

        setInterval(function () {

          if (!window.fetch || !window.fetch.__tmall_hooked__) TMALL_HOOK_FETCH();

        
}
,  5000);

      
}
)();

    
}

   
    if (href.match(/mobile\.yangkeduo\.com\/goods\d*\.html/) && !window.__PDD_HOOK_INITIALIZED__) {

      window.__PDD_HOOK_INITIALIZED__ = true;

      (function () {

        function kdcm_xml_send() {

          window.hook_data = [];

          var originSend = XMLHttpRequest.prototype.send;

          XMLHttpRequest.prototype.send = function (n) {

            this.addEventListener('load',  function () {

              try {

                if (this.responseURL && this.responseURL.includes('mobile.yangkeduo.com/proxy/api/api/oak/integration/render?pdduid')) {

                  var i = JSON.parse(this.responseText || '{

}
');

                  window.hook_data.push(i);

                  var t = document.createElement('div');

                  t.innerHTML = encodeURIComponent(this.responseText || '');

                  t.className = 'hook_data';

                  t.style.display = 'none';

                  t.setAttribute('data-url',  this.responseURL);

                  document.body.appendChild(t);

                  t = document.createElement('div');

                  t.innerHTML = encodeURIComponent(n || '');

                  t.className = 'hook_send_data';

                  t.style.display = 'none';

                  t.setAttribute('data-url',  this.responseURL);

                  document.body.appendChild(t);

                
}

              
}
 catch (e) {

}

            
}
);

            return originSend.apply(this,  arguments);

          
}
;

        
}

  
        kdcm_xml_send();

        (function (o) {

          localStorage.setItem('rs_key_1',  localStorage.getItem('rs_key') || '');

          o.hook_date_now = [];

          var _realDateNow = o.Date.now;

          var myDateNow = function () {

            var t = _realDateNow.apply(o.Date,  arguments);

            o.hook_date_now.push(t);

            return t;

          
}
;

          myDateNow.toString = function () {

            return _realDateNow.toString();

          
}
;

          Object.defineProperty(o.Date,  'now',  {

            value: myDateNow, 
            configurable: true
          
}
);

          o.hook_crypto = [];

          var _realGetRandomValues = o.crypto.getRandomValues.bind(o.crypto);

          var myGetRandomValues = function () {

            var t = _realGetRandomValues.apply(o.crypto,  arguments);

            o.hook_crypto.push({

              timestamp: _realDateNow.call(o.Date), 
              value: t
            
}
);

            return t;

          
}
;

          myGetRandomValues.toString = function () {

            return _realGetRandomValues.toString();

          
}
;

          Object.defineProperty(o.crypto,  'getRandomValues',  {

            value: myGetRandomValues, 
            configurable: true
          
}
);

        
}
)(window);

  
        setInterval(function () {

          if (!XMLHttpRequest.prototype.send.toString().includes('kdcm_xml_send')) {

            kdcm_xml_send();

          
}

        
}
,  1000);

      
}
)();

    
}

  
    
    if (href.includes('wares-jdm.jd.com/newPublish') || href.includes('wares-jdm.jd.com/popPublish')) {

      blockBeforeUnload();

    
}

  
   
    if (href.includes('item.upload.taobao.com/sell') || href.includes('sell.publish.tmall.com/tmall/publish.htm') || href.includes('fxg.jinritemai.com/ffa/g/create?')) {

      blockBeforeUnload();

  
     
      (function () {

        var cv = localStorage.getItem('custom_value');

        var cj = localStorage.getItem('Json');

        if (cv && !cj) {

          cv = JSON.parse(cv);

          var _J = window.Json || {

}
,  _J2 = window.Json2 || {

}
;

          Object.defineProperty(window,  'Json',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              if (localStorage.getItem('custom_value')) {

                _J.models.formValues.sku = JSON.parse(cv.sku);

                _J.components.sku.props.value = JSON.parse(cv.sku);

                _J.models.formValues.customSaleProp = JSON.parse(cv.customSaleProp);

                if (_J.components.customSaleProp) _J.components.customSaleProp.props.value = JSON.parse(cv.customSaleProp);

                localStorage.removeItem('custom_value');

              
}

              return _J;

            
}
, 
            set: function (val) {

              val.models.formValues.sku = JSON.parse(cv.sku);

              val.components.sku.props.value = JSON.parse(cv.sku);

              val.models.formValues.customSaleProp = JSON.parse(cv.customSaleProp);

              val.components.customSaleProp.props.value = JSON.parse(cv.customSaleProp);

              _J = val;

              localStorage.removeItem('custom_value');

            
}

          
}
);

          Object.defineProperty(window,  'Json2',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              return _J2;

            
}
, 
            set: function (val) {

              val.components.sku.props.value = JSON.parse(cv.sku);

              val.components.customSaleProp.props.value = JSON.parse(cv.customSaleProp);

              _J2 = val;

              localStorage.removeItem('custom_value');

            
}

          
}
);

        
}

      
}
)();

   
      (function () {

        var cvl = localStorage.getItem('custom_value_list');

        var cj = localStorage.getItem('Json');

        var detailTextLoad = localStorage.getItem('detail_text_load');

        if (cvl && !cj && !detailTextLoad) {

          try {

            cvl = JSON.parse(cvl);

          
}
 catch (e) {

            cvl = [];

          
}

          var _J = window.Json || {

}
,  _J2 = window.Json2 || {

}
;

          function applyList(target) {

            if (!target || !target.models || !target.models.formValues) return;

            for (var i = 0;
 i < cvl.length;
 i++) {

              var item = cvl[i];

              if (!item || !item.key) continue;

              target.models.formValues[item.key] = item.value;

              if (target.components && target.components[item.key] && target.components[item.key].props) {

                target.components[item.key].props.value = item.value;

              
}

            
}

          
}

          Object.defineProperty(window,  'Json',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              applyList(_J);

              localStorage.removeItem('custom_value_list');

              return _J;

            
}
, 
            set: function (val) {

              _J = val;

            
}

          
}
);

          Object.defineProperty(window,  'Json2',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              return _J2;

            
}
, 
            set: function (val) {

              applyList(val);

              localStorage.removeItem('custom_value_list');

              _J2 = val;

            
}

          
}
);

        
}

      
}
)();

  
      
      (function () {

        var cj = localStorage.getItem('Json');

        if (cj) {

          cj = JSON.parse(cj);

          var _J = cj;

          Object.defineProperty(window,  'Json',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              return _J;

            
}
, 
            set: function () {

              _J = cj;

            
}

          
}
);

          Object.defineProperty(window,  'Json2',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              return _J;

            
}
, 
            set: function (val) {

              for (var k of Object.keys(val.components)) {

                if (cj.components[k]) val.components[k] = cj.components[k];

              
}

              val.models.formValues = cj.models.formValues;

              _J = val;

            
}

          
}
);

        
}

      
}
)();

  
       
      (function () {

        var ci = localStorage.getItem('custom_img');

        var cj = localStorage.getItem('Json');

        if (ci && !cj) {

          ci = JSON.parse(ci);

          var _J = window.Json || {

}
;

          function applyImg(arr) {

            for (var i = 0;
 i < arr.length;
 i++) {

              var item = arr[i];

              var key = item.skuUniqueName ? item.skuUniqueName.value : item.props.map(function (p) {

                return p.id + '-' + p.value;

              
}
).join('_');

              if (ci[key]) item.skuPicture = [ci[key]];

            
}

          
}

          Object.defineProperty(window,  'Json',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              if (localStorage.getItem('custom_img')) {

                applyImg(_J.models.formValues.sku);

                applyImg(_J.components.sku.props.value);

                localStorage.removeItem('custom_img');

              
}

              return _J;

            
}
, 
            set: function (val) {

              applyImg(val.models.formValues.sku);

              applyImg(val.components.sku.props.value);

              _J = val;

              localStorage.removeItem('custom_img');

            
}

          
}
);

          Object.defineProperty(window,  'Json2',  {

            configurable: true, 
            enumerable: true, 
            get: function () {

              return _J;

            
}
, 
            set: function (val) {

              applyImg(val.components.sku.props.value);

              _J = val;

              localStorage.removeItem('custom_img');

            
}

          
}
);

        
}

      
}
)();

    
}

  
}
)();

  