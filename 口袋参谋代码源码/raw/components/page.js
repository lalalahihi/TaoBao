loginAppHttp = `
<div id="loginApp-gg" v-if="isLogin">
	<div class="login" >
	  <i class="el-icon-close icon-close-gg" style="color:#000!important;" @click="close()"></i>
	  <div class="login-left">
	    <div class="login-yuan1"></div>
	    <div class="login-yuan2"></div>
	    <div class="login-yuan3"></div>
	    <!-- <div class="login-left-title">邀请最高可享50%利润分成</div> -->
		<div class="gg-flex-center" style="margin-top:20px;">
		  <img  style="width:350px" :src="AppConfig.cdnHost + '/assets/login-new.png'"/>
		</div>
	    <div class="login-left-img">
	      <img style="width: 140px;height: 140px;" :src="kfImgUrl" />
	    </div>
		<div class="gg-flex-center">
		  <img class="cj-btn-icon" :src="AppConfig.cdnHost + '/assets/login-new-text.png'"/>
		</div>
	    <!-- <div style="text-align: start;margin-left:125px;">
	      <div class="login-left-text">1、添加好友专属客服</div>
	      <div class="login-left-text">2、添加客服享免费次数</div>
	      <div class="login-left-text">3、添加客服领取最新干货</div>
	    </div> -->
	
	  </div>
	  <div class="login-right">
	    <div class="van">
	      <div v-if="isOpenWxggh" class="van-col " :class="loginType == 'wx' ? 'chec' : ''" @click="loginType = 'wx'" >微信登陆</div>
		  <div class="van-col" :class="loginType == 'number' ? 'chec' : ''" @click="loginType = 'number'">账号登陆</div>
	    </div>
		<div class="account-number" v-if="loginType == 'wx'">
			<login-wx :user="user" @closeLogin="close()"></login-wx>
		</div>
		<div class="account-number" v-else-if="loginType == 'number'">
		  <div class="form-row">
		    <i class="el-icon-user login-icon"></i>
		    <input placeholder="请输入手机号" maxlength="11" v-model="form.username"/>
		  </div>
		  <div class="form-row">
		    <i class="el-icon-lock login-icon" ></i>
		    <input placeholder="请输入密码" type="password" v-model="form.password"/>
		  </div>
		
		  <div class="gg-flex-spb">
		    <el-checkbox v-model="checked"><span style="font-size: 16px;">记住密码</span></el-checkbox>
		    <div class="fjmm" @click="toPage('?state=forgetPassword')">忘记密码</div>
		  </div>
		  <div class="register" @click="toPage('?state=register')">还没有账号？点我注册</div>
		  <div class="login-btn" @click="login()">登 陆</div>
		</div>
	  </div>
	</div>
</div>


`;

loginWxAppHttp = `
<div id="loginWxApp-gg" style="display: flex;justify-content: center;">
	<div>
	  <div class="wx-top-tishi" style="display: flex;justify-content: center;align-items: center;">
	    <img :src="cdnHost + '/assets/weixin-login.png'" style="width:30px;font-size:14px"/>
	    <div style="margin-left: 6px;font-size: 14px;">打开微信扫码登陆</div>
	  </div>
	 <img v-if="wxQrCode.qrCodeUrl" :src="wxQrCode.qrCodeUrl" style="width: 220px;height: 220px;" />
	 <div v-if="isPastDue" style="color: red;cursor: pointer;" @click="getWxQrCode()">二维码已过期，请点我刷新</div>
	 <div class="register" style="margin-top: 15px;" @click="toPage('?state=register')">还没有账号？点我注册</div>
	</div>
</div>
`;

loginWxAppHttpKdcmOld = `
<div id="loginWxApp-gg" style="display: flex;justify-content: center;">
	<div>
	  <div class="wx-top-tishi" style="display: flex;justify-content: center;align-items: center;margin-top:30px">
	    <div style="font-size: 26px;font-family: Avenir,Helvetica,Arial,sans-serif;"" >微信扫码登陆/注册</div>
	  </div>
	  <div class="qr-content" style="text-align: center;">
	    <img :src="cdnHost + '/assets/kdcm/kdcm-wx.png'" class="wx-img-center" />
	    <img :src="wxQrCode.qrCodeUrl" style="width: 100%;height: 100%;" />
	  </div>

	 <div v-if="isPastDue" style="color: red;cursor: pointer;" @click="getWxQrCode()">二维码已过期，请点我刷新</div>
	 <div style="text-align: center;">
	   <div style="font-size:20px;font-family: Avenir,Helvetica,Arial,sans-serif;" v-if="isKdType() == 'kdcm' ">欢迎使用口袋参谋</div>
	   <div style="font-size:20px;font-family: Avenir,Helvetica,Arial,sans-serif;" v-if="isKdType() == 'kdqbt' ">欢迎使用口袋情报通</div>
	   <div class="btn-tip" >新用户请扫码，关注公众号完成注册</div>
	   <div style="font-size:16px;color: rgb(134, 134, 134);font-family: Avenir,Helvetica,Arial,sans-serif;">登陆即表示您已同意 <span style="color: #fd4e4e;">《隐私政策》</span></div>
	 </div>
	</div>
</div>
`;



loginAppHttpKdcmOld = `
<div id="loginApp-gg" v-if="isLogin">
	<div class="login" >
	 <i class="el-icon-circle-close close"  @click="close()"></i>
	 <i class="close-bg"></i>
	  <div class="tsk-view" v-show="loginType == 'number'" v-if="isOpenWxggh">
		<div class="zfx"></div> 
		<div class="sjx"></div> 
		<div class="sjx-text">微信扫码登陆</div>
		<div class="toggle" @click="loginType = 'wx'">
			<img :src="cdnHost + '/assets/kdcm/kdcm-wx-icon.png'"style="width:100%;height:100%" alt="">
		</div>
	  </div>
	  <div class="tsk-view" v-show="loginType == 'wx'" v-if="isOpenWxggh">
	  		<div class="zfx"></div> 
	  		<div class="sjx"></div> 
	  		<div class="sjx-text">账号密码登陆</div>
	  		<div class="toggle-pc" @click="loginType = 'number'">
	  			<img :src="cdnHost + '/assets/kdcm/kdcm-pc-icon.png'"style="width:100%;height:100%" alt="">
	  		</div>
	  </div>
	  <div class="login-left" style="width:484px">
	    <img  style="width:100%;position: absolute;top: 0;" v-if="isKdType() == 'kdcm'" :src="AppConfig.cdnHost + '/assets/kdcm/login-left.png'"/>
		<img  style="width:100%;position: absolute;top: 0;;" v-if="isKdType() == 'kdqbt'" :src="AppConfig.cdnHost + '/assets/kdcm/login-left-qbt.png'"/>
	    <div class="login-left-img">
	      <img style="width: 140px;height: 140px;" :src="kfImgUrl" />
	    </div>
	  </div>
	  <div class="login-right">
		<div class="account-number" v-if="loginType == 'wx'">
			<login-wx :user="user" @closeLogin="close()"></login-wx>
		</div>
		
		<div class="account-number" v-else-if="loginType == 'number'">
		  <div class="login-right-kdcm">
		  	    <div class="van">
		  	      <div class="van-col">账号登陆</div>
		  	    </div>
		  		<div class="account-number">
		  		  <div class="form-row">
		  			<img :src="cdnHost + '/assets/09-3.png'" style="margin-right: 10px;"/>
		  		    <input placeholder="请输入你的手机号码" maxlength="11" v-model="form.username" @keyup.enter.native="login()"/>
		  		  </div>
		  		  <div class="form-row">
		  			<img :src="cdnHost + '/assets/09-4.png'" style="margin-right: 10px;margin-left: 5px;"/>
		  		    <input placeholder="请输入你的密码" type="password" v-model="form.password"/>
		  		  </div>
		  		
		  		  <div class="gg-flex-spb">
		  		    <el-checkbox style="color: #fd4e4e;" v-model="checked"><span style="font-size: 16px;color: #A6A9AD;">记住我，公共场合请勿勾选</span></el-checkbox>
		  		    <div class="fjmm" @click="toPage('?state=forgetPassword')">忘记密码？</div>
		  		  </div>
		  		  <div class="login-btn-kdcm" @click="login()">登 陆</div>
		  		  <!-- <div class="register" style="color: rgb(166, 169, 173);">登陆即表示您已同意<span style="color: #409EFF;">《隐私政策》</span></div> -->
		  		  <div class="register" @click="toPage('?state=register')">还没有账号？点我注册</div>
		  		</div>
		  	  </div>
		</div>
	  </div>
	</div>
</div>

`;


loginWxAppHttpKdcm = `
<div id="loginWxApp-gg" style="display: flex;justify-content: center;">
	<div>
	  <div class="wx-top-tishi" style="display: flex;justify-content: center;align-items: center;margin-top:30px">
	    <div style="font-size: 26px;font-family: Avenir,Helvetica,Arial,sans-serif;"" >微信扫码登陆/注册</div>
	  </div>
	  <div class="qr-content" style="text-align: center;">
	    <img :src="cdnHost + '/assets/kdcm/kdcm-wx.png'" class="wx-img-center" />
	    <img :src="wxQrCode.qrCodeUrl" style="width: 100%;height: 100%;" />
	  </div>

	 <div v-if="isPastDue" style="color: red;cursor: pointer;text-align: center;" @click="getWxQrCode()">二维码已过期，请点我刷新</div>
	 <div style="text-align: center;">
	   <div style="font-size:20px;font-family: Avenir,Helvetica,Arial,sans-serif;" v-if="isKdType() == 'kdcm' ">欢迎使用口袋参谋</div>
	   <div style="font-size:20px;font-family: Avenir,Helvetica,Arial,sans-serif;" v-else-if="isKdType() == 'kdqbt' ">欢迎使用口袋情报通</div>
	   <div class="btn-tip">新用户扫码关注公众号完成注册</div>
	   <div style="font-size:14px;color: rgb(134, 134, 134);font-family: Avenir,Helvetica,Arial,sans-serif;">登陆即同意用户协议和隐私政策</div>
	 </div>
	 <div class="kf-view">
		 <div>
			 加客服微信·进500人商家群
		 </div>
		 <div >
		   <el-popover
			 placement="top"
			 trigger="hover">
			 <img style="width: 140px;height: 140px;" :src="kfImgUrl" />
			 <div slot="reference" style="color:#409eff;border-bottom:1px solid #409eff">客服微信 ></div>
		   </el-popover>
		 </div>
	 </div>
	</div>
</div>
`;

loginAppHttpKdcm = `
<div id="loginApp-gg" v-if="isLogin">
	<div class="login" >
	 <i class="el-icon-circle-close close"  @click="close()"></i>
	 <i class="close-bg"></i>
	  <div class="tsk-view" v-show="loginType == 'number'" v-if="isOpenWxggh">
		<div class="zfx"></div> 
		<div class="sjx"></div> 
		<div class="sjx-text" @click="loginType = 'wx'">微信扫码登陆</div>
		<div class="toggle" @click="loginType = 'wx'">
			<img :src="cdnHost + '/assets/kdcm/kdcm-wx-icon.png'"style="width:100%;height:100%" alt="">
		</div>
	  </div>
	  <div class="tsk-view" v-show="loginType == 'wx'" v-if="isOpenWxggh">
	  		<div class="zfx"></div> 
	  		<div class="sjx"></div> 
	  		<div class="sjx-text" @click="loginType = 'number'">账号密码登陆</div>
	  		<div class="toggle-pc" @click="loginType = 'number'">
	  			<img :src="cdnHost + '/assets/kdcm/kdcm-pc-icon.png'"style="width:100%;height:100%" alt="">
	  		</div>
	  </div>
	  <div class="login-left" >
			<div class="web-title" v-if="isKdType() == 'kdcm' ">口袋参谋</div>
			<div class="web-title" v-else-if="isKdType() == 'kdqbt' ">口袋情报通</div>
			<div class="web-text">插件支持TB、TM、PDD、JD、1688</div>
			
			<div class="texts">	
				<div class="text-col">
					<span class="text-col-index">①</span><span>指数转化插件·准确率99%</span>
				</div>
				<div class="text-col">
					<span class="text-col-index">②</span><span>黑搜神器·汇总竞品流量报表</span>
				</div>
				<div class="text-col">
					<span class="text-col-index">③</span><span>查降权号·规避降权 杜绝蒙骗</span>
				</div>
				<div class="text-col">
					<span class="text-col-index">④</span><span>查搜索词·标题优化 蓝海选款</span>
				</div>
				<div class="text-col">
					<span class="text-col-index">⑤</span><span>查宝贝排名·看关键词推广效果</span>
				</div>
				<div class="text-col">
					<span class="text-col-index">⑥</span><span>竞品监控·任意类目数据 一览无余</span>
				</div>
			</div>
			
			<div class="text-botton" @click="toPage('/downloadPlugin/index')">查看更多黑科技功能 ></div>
	  
	  </div>
	  <div class="login-right">
		<div class="account-number" v-if="loginType == 'wx'">
			<login-wx :user="user" @closeLogin="close()"></login-wx>
		</div>
		
		<div class="account-number" v-else-if="loginType == 'number'">
          <div class="login-right-kdcm" v-if="type == 'login'">
			<div class="van">
			  <div class="van-col">账号登陆</div>
			</div>
			<div class="account-number">
			  <div class="form-row">
				<img :src="cdnHost + '/assets/09-3.png'" style="margin-right: 10px;width:28px;height:28px"/>
				<input placeholder="请输入你的手机号码" maxlength="11" v-model="form.username" @keyup.enter.native="login()"/>
			  </div>
			  <div class="form-row">
				<img :src="cdnHost + '/assets/09-4.png'" style="margin-right: 10px;margin-left: 5px;width:28px;height:28px"/>
				<input placeholder="请输入你的密码" type="password" v-model="form.password"/>
			  </div>
			
			  <div class="gg-flex-spb">
				<el-checkbox style="color: #409eff;" v-model="checked"><span style="font-size: 16px;color: #A6A9AD;">记住密码</span></el-checkbox>
				<div class="fjmm" @click="toPage('?state=forgetPassword')">忘记密码？</div>
			  </div>
			  <div class="login-btn-kdcm" @click="login()">登 陆</div>
			  <div class="register" @click="type = 'register'">还没有账号？点我注册</div>
			</div>
			<div class="kf-view">
			 <div>
				 加客服微信·进500人商家群
			 </div>
			 <div >
			   <el-popover
				 placement="top"
				 trigger="hover">
				 <img style="width: 140px;height: 140px;" :src="kfImgUrl" />
				 <div slot="reference" style="color:#409eff;border-bottom:1px solid #409eff">客服微信 ></div>
			   </el-popover>
			 </div>
			</div>
		  </div>
		  
		  <div class="login-right-kdcm" v-else-if="type == 'register'">
				<div class="van" style="margin-top: 10px">
				  <div class="van-col" style="">注册账号</div>
				</div>
				<div class="account-number">
				  <div class="form-row2">
					<el-input v-model="form.username"  placeholder="请输入手机号"></el-input>
				  </div>
				  <div class="form-row2">
					<el-input v-model="form.password" type="password" placeholder="请输入密码"></el-input>
				  </div>
				  <div class="form-row2">
				  	<el-input v-model="form.confirmPwd" type="password" placeholder="请再次输入密码"></el-input>
				  </div>
				  <div class="form-row2">
				  	<el-input v-model="form.code" placeholder="请输入验证码"></el-input>
					<img class="register-code"  :src="codeSiginImg" @click="changeSiginImg()" />
				  </div>
				  <div class="form-row2">
				  	<el-input v-model="form.yzm" placeholder="请输入短信验证码"></el-input>
					<div class="postCode" @click="getCode()">发送验证码</div>
				  </div>
		
				  <div class="login-btn-kdcm" @click="onRegister()">注 册 登 陆</div>
				  <div class="register" @click="type = 'login'">已有账号？返回登陆</div>
				</div>
				<div class="kf-view">
				 <div>
					 加客服微信·进500人商家群
				 </div>
				 <div >
				   <el-popover
					 placement="top"
					 trigger="hover">
					 <img style="width: 140px;height: 140px;" :src="kfImgUrl" />
					 <div slot="reference" style="color:#409eff;border-bottom:1px solid #409eff">客服微信 ></div>
				   </el-popover>
				 </div>
				</div>
		  </div>
		</div>
	  </div>
	</div>
</div>

`;


loginAppHttp111 = `
<div id="loginApp-gg">
	<el-dialog
		append-to-body
	  :close-on-click-modal="false"
	  :title="loginType == 1 ? '登陆':'注册'"
	  :visible.sync="isLogin"
	  width="400px">
	 <div class="">
			<div class="loginApp-gg" style="padding: 0px 20px;">
				<form class="el-form" v-if="loginType == 1">
					<div  style="text-align: center; margin: 0px 0px 20px;font-size: 16px;font-weight: 600;">账号密码登录</div>
					<div class="el-form-item">
						<input type="text" style="width: 100%;" autocomplete="off" v-model="form.username" maxlength="11" placeholder="请输入手机号" class="el-input__inner">
					</div>
					<div class="el-form-item" style="margin-bottom: 5px;">
						<input type="password" style="width: 100%;" autocomplete="off" v-model="form.password" placeholder="请输入密码" class="el-input__inner">
					</div>
					<div class="el-form-item">
						<!-- <div class="el-form-item__content">
							<a @click="loginType = 2;changeImg()">短信验证码登录</a>
							<a style="float: right;color: rgb(51, 51, 51);" @click="toPage('/login')">找回密码</a>
						</div> -->
					</div>
					<div  style="margin-bottom: 10px;">
						<el-button type="primary" :loading="isLoading" style="width: 100%;"  @click="login()">登 录</el-button>
					</div>
					<div style="text-align: center;">
						<div class="el-form-item__content">
							<a style="float: left;color: rgb(51, 51, 51);" @click="toPage('/login')">找回密码</a>
							<a style="color: rgb(51, 51, 51); float: right;" @click="toPage('/register')">立即注册&gt;</a>
						</div>
					</div>
				</form>
				
				<form class="el-form" v-else-if="loginType == 2">
					<input type="text" style="width: 0; height: 0; position: absolute; z-index: -1;" />
					<input type="password" style="width: 0; height: 0; position: absolute; z-index: -1;" />
					<div style="text-align: center; margin: 0px 0px 20px;font-size: 16px;font-weight: 600;">注册账号</div>
					<div class="el-form-item">
						<span>*</span><el-input type="text" maxlength="11" v-model="form.username" placeholder="请输入手机号"></el-input>
					</div>
					<div class="el-form-item">
						<span>*</span><el-input type="password" v-model="form.password" placeholder="请输入密码"></el-input>
					</div>
					<div class="el-form-item">
						<span>*</span><el-input type="password" v-model="form.confirmPwd" placeholder="请输入确认密码"></el-input>
					</div>
					<div class="el-form-item">
						<span>*</span><el-input maxlength="8"  v-model="form.code" placeholder="请输入图形验证码"></el-input>
						<div class="r-block points">
						   <img style="height: 40px;width: 100px;border-radius: 0 4px 4px 0;" v-if="config && config.agentUrl" :src="codeImg" @click="changeImg" />
						</div>
					</div>
					<div class="el-form-item">
						<span>*</span>
						<el-input maxlength="8" v-model="form.yzm" placeholder="请输入短信验证码"></el-input>
						<div class="getRegCode points" @click="getRegCode()" v-if="getCodes == '获取短信验证码'">获取短信验证码</div>
						<div class="points" style="color: #A6A9AD;font-size: 12px;margin-right: 10px;" v-else>{{getCodes}}</div>
					</div>
					<div class="el-form-item">
						<el-input v-model="form.inviteCode" placeholder="请输入上级邀请码"></el-input>
					</div>
				
					<div style="margin-bottom: 10px;">
						<el-button type="primary" :loading="isLoading" style="width: 100%;"  @click="toPage('/register')">注 册</el-button>
					</div>
					
					<div class="gg-flex-center">
						<a  style="color: rgb(51, 51, 51);margin-top: 10px;" @click="loginType = 1">立即登录&gt;</a>
					</div>
				</form>
			</div>
	</div>
	</el-dialog>
</div>

`;


toolAppHttp = `
<div id="dsgj_main_box" >
	<login ref="login" :user="user"></login>
	<!-- 词根分析 -->
	<sycm-cgfx v-if="isSycm && isShow" ref="sycmCgfx"></sycm-cgfx>
	<!-- 黑搜开发器 -->
	<sycm-hskfq v-if="isSycm && isShow" ref="sycmHskfq"></sycm-hskfq>
	<!-- 直通车上分机 -->
	<!-- <ztc-sfj v-if="isSycm && isShow" ref="ztcsfj"></ztc-sfj> -->
	<div class="dsgj-tools_unfold">
		<div title="按住移动工具箱" data-id="100" class="dsgj-tools_hd" data-spm-anchor-id="a1z09.1.0.i1.403a3606N1XrEN">
			<i  data-id="100" class="el-icon-s-cooperation dsgj-tools_icon0"></i>工具箱
			<i title="点击收缩工具箱" class="el-icon-caret-right dsgj-tools_icon1"></i>
		</div>
		<div class="dsgj-tools_bd">
			<ul>
			    <li @click="getUserInfo('hskfq')" v-if="isSycm"><i class="el-icon-search dsgj-tools_icon0"></i>销量提升术<span class="dsgj-badge_icon dsgj-badge_new">new</span></li>
				<li @click="getUserInfo('cgfx')" v-if="isSycm"><i class="el-icon-paperclip dsgj-tools_icon0"></i>单品分析器<span class="dsgj-badge_icon dsgj-badge_new">new</span></li>
				<!-- <li @click="getUserInfo('ztcsfj')" v-if="isSycm"><i class="el-icon-upload dsgj-tools_icon0"></i>直通车上分机<span class="dsgj-badge_icon dsgj-badge_new">new</span></li> -->
				<!-- <li @click="toPage(1)"><i class="el-icon-sold-out dsgj-tools_icon0"></i>SKU销量监控</li> -->
				<!-- <li @click="toPage(2)"><i class="el-icon-rank dsgj-tools_icon0"></i>店铺上新监控</li> -->
				<li @click="toPage(3)"><i class="el-icon-view dsgj-tools_icon0"></i>黑号透视<span class="dsgj-badge_icon dsgj-badge_hot">hot</span></li>
				<li @click="toPage(4)"><i class="el-icon-star-off dsgj-tools_icon0"></i>万相台无界<span class="dsgj-badge_icon dsgj-badge_hot">hot</span></li>
				<li @click="toPage(5)"><i class="el-icon-document dsgj-tools_icon0"></i>详情页工具</li>
				<li @click="toPage(6)"><i class="el-icon-time dsgj-tools_icon0"></i>宝贝卡首页</li>
				<li @click="toPage(7)"><i class="el-icon-menu dsgj-tools_icon0"></i>个人中心</li>
			</ul>
		</div>
		<div class="dsgj-tools_ft">
			<p>
				<a style="cursor: pointer;color: #36c;display: flex;justify-content: center;" :href="data.agentUrl" target="_blank"  title="">
					<div class="gg-text-overflow" style="width: 120px;">{{data.titleName}}</div>
				</a>
			</p>
			<p style="font-size: 13px;">v{{versions}}
				<!-- <span title="刷新插件缓存" class="el-icon-refresh" style="font-size: 14px; cursor: pointer;"></span> -->
			</p>
		</div>
	</div>
	<div class="dsgj-tools_shrink" id="img-logo" style="display: none;">
		<!-- <div><img src="https://assets.diantoushi.com/cnd/img/dsgj-tools_shrink.png" alt="工具箱" title="点击打开工具箱"></div> -->
		<div>
			<img style="width: 40;height: 40px;position: absolute;top: 8px;left: 8px;border-radius: 5px;" :src="data.agentDetailLogo" alt="工具箱" title="点击打开工具箱">
			<img style="width: 60;height: 126px;" src="https://file.dianshangjiaofu.com/temporary/avatar/16335995146116162" alt="工具箱" title="点击打开工具箱">
		</div>
	</div>
	<!-- <div class="el-dialog__wrapper yk-model-no-padding" style="display: none;">
			<div role="dialog" aria-modal="true" aria-label="提示" class="el-dialog" style="margin-top: 15vh; width: 740px;">
				<div class="el-dialog__header">
					<div>
						<div class="yk-model-title yk-flex-start">
							<div class="yk-flex-sun-shrink" style="font-weight: bold; font-size: 16px;">工具箱</div>
							<div class="yk-dsgj-hint">www.diantoushi.com</div>
						</div>
					</div><button type="button" aria-label="Close" class="el-dialog__headerbtn"><i
							class="el-dialog__close el-icon el-icon-close"></i></button>
				</div>
			</div>
		</div>
		<div class="el-dialog__wrapper" style="display: none;">
			<div role="dialog" aria-modal="true" aria-label="dialog" class="el-dialog"
				style="margin-top: 50px; width: 800px;">
				<div class="el-dialog__header"><span class="el-dialog__title"></span><button type="button"
						aria-label="Close" class="el-dialog__headerbtn"><i
							class="el-dialog__close el-icon el-icon-close"></i></button></div>
			</div>
		</div> -->
</div>

`;
toolAppHttpKdcm = `
<div id="dsgj_main_box" >
	<login ref="login" :user="user"></login>
	<!-- 词根分析 -->
	<sycm-cgfx v-if="isSycm && isShow" ref="sycmCgfx"></sycm-cgfx>
	<!-- 黑搜开发器 -->
	<sycm-hskfq v-if="isSycm && isShow" ref="sycmHskfq"></sycm-hskfq>
	<!-- 直通车上分机 -->
	<!-- <ztc-sfj v-if="isSycm && isShow" ref="ztcsfj"></ztc-sfj> -->
	<div class="dsgj-tools_unfold" style="display: none;">
		<div title="按住移动工具箱" data-id="100" class="kdcm-tools_hd" data-spm-anchor-id="a1z09.1.0.i1.403a3606N1XrEN">
			<span data-id="100" v-if="isKdType() == 'kdcm'">口袋参谋</span>
			<span data-id="100" v-else-if="isKdType() == 'kdqbt'">口袋情报通</span>
			<div ><img class="kdcm-tools_img el-icon-caret-right dsgj-tools_icon1" :src="AppConfig.cdnHost + '/assets/13-0.png'" ></div>
			<!-- <i title="点击收缩工具箱" class="el-icon-caret-right dsgj-tools_icon1"></i> -->
		</div>
		<div class="kdcm-tools_bd">
			<ul>
			    <li @click="getUserInfo('hskfq')" >
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/1.png'" >销量提升术</div>
					<i class="el-icon-arrow-right"></i>
				</li>
				<li @click="toPageKdcm(4)">
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/2.png'"  >万相台无界</div>
					<i class="el-icon-arrow-right"></i>
				</li>
	<!-- 			<li @click="toPageKdcm(1)">
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/2.png'" >竞品监控</div>
					<i class="el-icon-arrow-right"></i>
				</li> -->
				<li @click="getUserInfo('cgfx')" >
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/3.png'"  >单品分析器</div>
					<i class="el-icon-arrow-right"></i>
				</li>
				<li @click="toPageKdcm(2)">
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/4.png'"  >照妖镜查号</div>
					<i class="el-icon-arrow-right"></i>
				</li>
				<li @click="toPageKdcm(3)">
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/5.png'"  >宝贝卡首页</div>
					<i class="el-icon-arrow-right"></i>
				</li>
				
				<li @click="toPageKdcm(5)">
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/7.png'"  >详情页工具</div>
					<i class="el-icon-arrow-right"></i>
				</li>
				<li @click="toPageKdcm(6)">
					<div><img :src="AppConfig.cdnHost + '/assets/images/tool/8.png'"  >口袋礼品网</div>
					<i class="el-icon-arrow-right"></i>
				</li>
			<!-- 	<li @click="toPageKdcm(7)">
					<div><img :src="AppConfig.cdnHost + '/assets/13-9.png'" >个人中心</div>
					<i class="el-icon-arrow-right"></i>
				</li> -->
			</ul>
		</div>
		<div class="kdcm-list">
		
			<div class="kdcm-row" @click="toPageKdcm(9)">
				<img class="icon" :src="AppConfig.cdnHost + '/assets/13-9.png'"  style="margin-right: 4px;">
				<div>首页</div>
			</div>
			<div class="kdcm-row" @click="toPageKdcm(7)">
				<img class="icon" :src="AppConfig.cdnHost + '/assets/13-10.png'" style="margin-right: 4px;">
				<div>个人中心</div>
			</div>
			<div class="kdcm-row">
				<div class="cj-kf" style="margin:0;">
				  <div class="cj-kf-view">
					  <img src="${CjConfig.kfImg}" width="160" height="160">
					  <div style="text-align: center;color: #666;margin-top: 5px;">请用微信扫一扫添加微信客服</div>
				  </div>
				  <div style="display: flex; flex-direction: column; align-items: center;">
					 <img class="icon" :src="AppConfig.cdnHost + '/assets/13-11.png'" style="margin-right: 5px;">
					 <div>客服</div>
				  </div>
				</div>
			</div>
			
			
			
		</div>
		<div class="dsgj-tools_ft">
			<p  v-if="isKdType() == 'kdcm'">
				<a style="cursor: pointer;color: #36c;display: flex;justify-content: center;" href="https://www.koudai89.com" target="_blank"  title="">
					<div class="gg-text-overflow" style="width: 130px;">www.koudai89.com</div>
				</a>
			</p>
			<p v-if="isKdType() == 'kdqbt'">
				<a style="cursor: pointer;color: #36c;display: flex;justify-content: center;" href="https://www.koudai69.com" target="_blank"  title="">
					<div class="gg-text-overflow" style="width: 130px;">www.koudai69.com</div>
				</a>
			</p>
		</div>
	</div>
	<div class="dsgj-tools_shrink" id="img-logo" style="display: none;">
		<div>
			<img :src="AppConfig.cdnHost + '/assets/13-12.png'" alt="工具箱" title="点击打开工具箱">
			<!-- <img style="width: 60;height: 126px;" src="https://file.dianshangjiaofu.com/temporary/avatar/16335995146116162" alt="工具箱" title="点击打开工具箱"> -->
		</div>
	</div>
</div>

`;


myTableAppHttp = `
<div id="myTablelApp">
	<div class="gg-flex-end" style="padding: 10px;background: #fafafa;width: clac(100% - 20px);">
		<div>
			<el-input placeholder="搜索关键词" size="mini" clearable v-model="input" @change="onInput"
				style="width: 200px;margin-right: 12px;"></el-input>
			<el-button size="mini" icon="el-icon-document-copy" @click="getTableList(1)">复制表格</el-button>
			<el-button size="mini" icon="el-icon-download" @click="getTableList(2)">导出表格</el-button>
		</div>
	</div>
	<el-table :data="tableData" style="width: 100%" :size="size" :header-cell-style="{'color':'#000','background':'#fafafa'}">
		<el-table-column :prop="item.key" :label="item.name" :width="item.width || ''" v-for="(item,index) in table" :key="index"></el-table-column>
		
	</el-table>
</div>

`;

dialogTopNewAppHttp = `
<div id="dialogTopNewApp">
	<div class="top-btns">
		<div class="top-btn">
			<i class="el-icon-headset top-btn-icon"></i>
			客服
			<div class="wrap">
				<div class="wrap-view">
					<div class="wrap-view-text">请用微信扫一扫添加微信客服</div>
					<img class="wrap-view-img" :src="data.kfImgUrl" />
				</div>
			</div>
		</div>
		<div class="top-btn" id="wrap-user">
			<i class="el-icon-user top-btn-icon"></i>
			用户信息
			<div class="wrap">
				<div class="wrap-view">
					<div class="wrap-view-log-out">
						<div @click="close()">退出登录</div>
					</div>
					<div class="wrap-view-user-info">
						<img class="wrap-view-user-img" :src="data.userImg" />
						<div class="wrap-view-user-texts">
							<div class="wrap-view-user-name">{{data.userName}}</div>
							<div class="wrap-view-user-vip">
								类型：{{data.levelName}}
							</div>
						</div>
					</div>
					
					<div class="wrap-view-user-per">
						<div>账号余额:</div>
						<div>{{data.money}}积分</div>
					</div>
					<div class="wrap-view-cz-btn" @click="toPage('/personalCenter/recharge')">
						充值
					</div>
				</div>
			</div>
		</div>
		<div class="top-btn" @click="goHome()">
			<i class="el-icon-s-home top-btn-icon"></i>
			<div style="cursor: pointer;" >主页</div>
<!-- 			<div class="wrap">
				<div class="wrap-view">
					<div class="wrap-view-list">
						<div class="wrap-view-row" @click="toPage('/skuMonitoring/index')">SKU监控</div>
						<div class="wrap-view-row" @click="toPage('/salesMonitoring/index')">销量监控</div>
						<div class="wrap-view-row" @click="toPage('/navigation/seaword')">蓝海词查询</div>
						<div class="wrap-view-row" @click="toPage('/shopMonitor/index')">店铺监控新</div>
					</div>
				</div>
			</div> -->
		</div>
	</div>
</div>

`;

dialogTopNewAppHttpKdcm = `
<div id="dialogTopNewApp">
	<div class="top-btns">
		<div style="">
			<el-link style="margin-right:20px;margin-top:5px;font-size:14px;color:#409EFF;font-weight: 600;"  href="https://www.koudai89.com" :underline="false" target="_blank" v-if="isKdType() == 'kdcm'">口袋参谋：www.koudai89.com</el-link>
		 	<el-link style="margin-right:20px;margin-top:5px;font-size:14px;color:#409EFF;font-weight: 600;"  href="https://www.koudai69.com" :underline="false" target="_blank" v-else="isKdType() == 'kdqbt'">口袋情报通：www.koudai69.com</el-link>
		</div>
		<div class="top-btn">
			<img class="cj-mr-5" :src="AppConfig.cdnHost + '/assets/14-1.png'"/>
			客服
			<div class="wrap">
				<div class="wrap-view" style="width:210px">
					<div class="wrap-view-text">请用微信扫一扫添加微信客服</div>
					<img class="wrap-view-img" :src="data.kfImgUrl" />
				</div>
			</div>
		</div>
		<div class="top-btn" id="wrap-user">
			<img class="cj-mr-5" :src="AppConfig.cdnHost + '/assets/14-2.png'"/>
			用户信息
			<div class="wrap">
				<div class="wrap-view">
					<div class="wrap-view-log-out">
						<div @click="close()">退出登录</div>
					</div>
					<div class="wrap-view-user-info">
						<img class="wrap-view-user-img" :src="data.userImg" />
						<div class="wrap-view-user-texts">
							<div class="wrap-view-user-name">{{data.userName}}</div>
							<div class="wrap-view-user-vip">
								类型：{{data.levelName}}
							</div>
						</div>
					</div>
					
					<div class="wrap-view-user-per">
						<div>账号余额:</div>
						<div>{{data.money}}积分</div>
					</div>
					<div class="wrap-view-cz-btn" @click="toPage('/personalCenter/recharge')">
						充值
					</div>
				</div>
			</div>
		</div>
		<div class="top-btn" @click="goHome()">
			<img class="cj-mr-5" :src="AppConfig.cdnHost + '/assets/14-3.png'"/>
			<div style="cursor: pointer;">主页</div>
	<!-- 		<div class="wrap">
				<div class="wrap-view" style="width:80px">
					<div class="wrap-view-list">
						<div class="wrap-view-row" @click="toPage('/skuMonitoring/index')">SKU监控</div>
						<div class="wrap-view-row" @click="toPage('/salesMonitoring/index')">销量监控</div>
						<div class="wrap-view-row" @click="toPage('/navigation/seaword')">蓝海词查询</div>
						<div class="wrap-view-row" @click="toPage('/shopMonitor/index')">店铺监控新</div>
					</div>
				</div>
			</div> -->
		</div>
	</div>
</div>

`;

dialogTopAppHttp = `
<div id="dialogTopApp">
	<login ref="login" :user="user"></login>
	<div class="gg-flex-center" style="position: absolute;top: 18px;right: 60px;align-items: center;">
	<!--<div class="gg-top-tishi"><i class="el-icon-video-play"></i>教程</div>
			<div class="gg-top-tishi"><i class="el-icon-headset"></i>客服</div> -->
		<div class="gg-top-tishi" @click="goHome()"><i class="el-icon-s-home gg-color" ></i><span class="gg-text-overflow" style="max-width: 180px;">{{title}}</span></div>
		<div style="line-height: 28px;" v-if="user.userInfo">
			账号：{{user.userInfo.username}}
			<el-button  size="mini" style="margin-left: 10px;" @click="loginOut()">退出</el-button>
		</div>
		<div v-else><el-button  size="mini" type="primary" @click="openLogin()">登陆</el-button></div>
	</div>
</div>

`;



ctxzAppHttp = `
<div>
	<el-dialog title="车图下载" :visible.sync="dialogVisible7" append-to-body :close-on-click-modal="false" width="95%" top="30px">
		<span slot="title">
			<div class="gg-flex-spb">
				<div class="el-dialog-title">车图下载</div>
				<dialog-top-new v-if="dialogVisible7" @close="dialogVisible7 = false"></dialog-top>
			</div>
		 </span>
		<div id="ctxzApp" style="z-index: 2;background: #FFFFFF;position: relative;margin-top: 20px;">
			<div style="display: flex;align-items: center;">
				<el-input placeholder="请输入关键词" v-model="ctxzInput" size="medium" style="width: 600px;"></el-input>
				<el-button style="margin:0 12px" size="medium" type="primary" icon="el-icon-search" @click="sousuo">搜索</el-button>
				<el-select style="width:100px" size="medium" v-model="pSize" placeholder="请选择">
				    <el-option label="50条" :value="50"> </el-option>
					<el-option label="100条" :value="100"> </el-option>
					<el-option label="150条" :value="150"> </el-option>
					<el-option label="200条" :value="200"> </el-option>
				</el-select>
			</div>
		
		<!-- 	<div class="tj-div">
				<div class="tj-title">推荐搜索词：</div>
				<div style="display: flex;align-items: center;flex-wrap: wrap;flex: 1;">
					<el-button style="margin: 6px 6px;" size="mini" plain @click="getCheTuSearch(item)"
						v-for="(item,index) in ctxzGjcList" :key="index">{{item}}</el-button>
				</div>
			</div> -->
	
			<div class="ct-shuaixuan">
				<div class="gg-flex" style="align-items: center;">
					<el-checkbox v-model="ctssChecked1" @change="ctxzAll()">全选（{{ctxzList.length}}）</el-checkbox>
					<el-checkbox v-model="ctssChecked2">商品信息</el-checkbox>
	
					<div style="margin-left: 40px;">排序：</div>
					<el-radio-group v-model="ctssRadio" size="mini" style="margin-left: 20px;" @change="onSort">
						<el-radio label="1"><span style="font-size: 12px;">默认</span></el-radio>
						<el-radio label="2"><span style="font-size: 12px;">价格升序</span></el-radio>
						<el-radio label="3"><span style="font-size: 12px;">价格降序</span></el-radio>
					</el-radio-group>
	
					<div style="margin-left: 40px;">价格区间：</div>
					<el-input v-model="ctxzInputMin" size="mini" style="width: 80px;" clearable></el-input>
					<span style="margin: 0 10px;">~</span>
					<el-input v-model="ctxzInputMax" size="mini" style="width: 80px;" clearable></el-input>
					<el-button type="primary" size="mini" style="margin-left: 10px;" @click="onPer()">确定</el-button>
				</div>
				<div class="gg-flex" style="align-items: center;">
					<div style="margin-right: 20px;">当前选中{{ctxzLength}}张图片</div>
					<el-dropdown split-button type="primary" @click="getDowImage(1)" size="mini">
						下载图片
						<el-dropdown-menu slot="dropdown">
							<el-dropdown-item @click.native="getDowImage(1)">下载原图</el-dropdown-item>
							<el-dropdown-item @click.native="getDowImage(2)">下载缩列图</el-dropdown-item>
						</el-dropdown-menu>
						<el-tooltip class="item" effect="dark" content="缩略图下载尺寸为260*260；原图下载保留原有尺寸，下载时间相对较长"
							placement="top-start">
							<i class="el-icon-question"
								style=" position: absolute;right: -38px;color: #E6A23C;top: -11px;z-index: 9;font-size: 15px;"></i>
						</el-tooltip>
					</el-dropdown>
					<el-button type="primary" size="mini" style="margin-left: 20px;" @click="getTableCtxzList()">导出
					</el-button>
				</div>
			</div>
			<div class="item-table-wrapper infinite-list" style="height: calc(100vh - 280px);overflow-y: auto;">
				<div class="wrapper__bd p4p-image-group " v-for="(item,index) in ctxzList" :key="index"
					@click="ctxzEle(item,index)">
					<div class="el-card is-never-shadow p4p-image-wrapper "
						:class=" item.is ? 'checked p4p-image-wrapper-checked':''">
						<div class="el-card__body" style="padding: 0px;">
							<div class="wrapper__hd">
								<div class="el-image"><img :src="item.product_url + '_260x260.jpg'"
										class="el-image__inner" style="object-fit: contain;">
								</div> <em class="checked-badge "></em>
							</div>
							<div class="wrapper__bd" v-show="ctssChecked2">
								<div class="item"><span class="price">￥{{item.min_price || item.max_price}}</span>
									<a :href="item.detail_url" target="_blank"><i class="el-icon-link"></i></a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</el-dialog>
	<el-dialog title="车图下载" :visible.sync="dialogVisible8" width="500" top="30px">
		<div style="z-index: 2;background: #FFFFFF;position: relative;">
			<div style="display: flex;align-items: center;justify-content: flex-end;">
				<el-button style="margin-left: 12px;padding-right: 5px;" icon="el-icon-document-copy" size="mini"
					@click="copyCtxzText()">复制表格 </el-button>
				<el-button style="margin-left: 12px;padding-right: 5px;" icon="el-icon-bottom" size="mini"
					@click="getTableCTXZ()">导出表格</el-button>
			</div>
			<el-table :data="tableCtxzList" stripe style="width: 100%;" height="calc(100vh - 250px)" size="mini">
				<el-table-column label="商品id" sortable>
					<template slot-scope="scope">
						<div class="gg-flex-center" style="justify-content: flex-start;">
							<el-image style="width: 30px; height: 30px;margin-right: 5px;"
								:src="scope.row.product_url+'_250x250.jpg'" :preview-src-list="[scope.row.product_url]">
							</el-image>
							<el-link type="primary" :underline="false" target="_blank"
								@click="toStrbPage(scope.row,'tbss')">
								<div style="font-size: 12px;">{{scope.row.product_id}}</div>
							</el-link>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="min_price" label="促销价" sortable width="180"></el-table-column>
			</el-table>
			<div style="margin-top: 10px;color: #999999;">总记录数为 {{tableCtxzList.length}} 条</div>
		</div>
	</el-dialog>
</div>
`;



blockAppHttp = `
<div id="blockApp">
	<el-dialog
	  title="访问验证-验证完成后刷新本页面"
	  :close-on-click-modal="false"
	  :visible.sync="isShow"
	  append-to-body
	  width="400px">
	 <div class="" style="padding:25px 5px;">
		<!-- <iframe width="100%" height="450px"  class="iframe" :src="http" frameborder="0" /> -->
		<!-- <div style="text-align: right;">
			<el-button type="primary" @click="open()" >刷新页面</el-button>
		</div> -->
		<div style="margin-top: 10px;display: flex;align-items: center;"><el-link type="primary" :href="http" target="_blank">点击这里</el-link>去验证</div>
		<div style="margin-top: 10px;display: flex;align-items: center;">在新窗口验证完毕后，回到这里<el-link type="primary" @click="open()">刷新页面</el-link>即可。</div>
		<div style="color: #999999;font-size: 10px;margin-top: 15px;">* 如果一直需要验证，请先登录TB主账号！</div>
	</div>
	</el-dialog>
</div>
`;


userCenterHttp = `
<div id="userCenter" class="userCenter">
	<el-dialog
	  title="用户信息"
	  :close-on-click-modal="false"
	  :visible.sync="isShow"
	  append-to-body
	  top="30px"
	  width="1200px">
	 <div class="" >
		<div class="user-center-top">
			<div class="gg-flex-center">
				<div class="user-center-text">用户：{{userInfo.username}}<el-button size="mini" class="color1 gg-pointer" style="margin-left: 10px;" @click="close()">退出</el-button></div>
				<div class="user-center-text">账户余额：<span class="color1">{{userInfo.money}}积分</span></div>
				<div class="user-center-text" v-if="userInfo.buy_vip_list && userInfo.buy_vip_list.cjVip">
					用户类型：
					<span class="color1">{{userInfo.buy_vip_list.cjVip.name}}</span>
					<el-button type="primary" size="mini" @click="dialogVisibleCj = true" style="margin-left:10px">权益详情</el-button>
				</div>
				<div class="user-center-text" v-else>用户类型：<span class="color1">普通用户</span></div>
				<el-button type="primary" size="mini" @click="getPluginPriv" style="margin-left:10px" icon="el-icon-refresh">刷新权益信息</el-button>
			</div>
			<div class="gg-flex-center">
				<div class="user-center-btn" @click="toPage('/invite/index')">我的邀请</div>
				<div class="user-center-btn" @click="toPage('/personalCenter/recharge')">账户充值</div>
			</div>
		</div>
		
		<div class="gg-flex" style="justify-content: space-between;height: calc(100vh - 250px);">
			<div style="flex: 1;">
				<el-tabs v-model="activeName" type="card" @tab-click="handleClick">
					<el-tab-pane name="first1">
						<span slot="label">
							<img style="width: 16px;height:16px ;vertical-align:inherit " src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjBFRDI2ODA2NDgzNjExRUM5MkFEOUU4N0RCMzZGQzk5IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjBFRDI2ODA3NDgzNjExRUM5MkFEOUU4N0RCMzZGQzk5Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MEVEMjY4MDQ0ODM2MTFFQzkyQUQ5RTg3REIzNkZDOTkiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MEVEMjY4MDU0ODM2MTFFQzkyQUQ5RTg3REIzNkZDOTkiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz6F9AHcAAAG8UlEQVR42mxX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" alt="">
							TB工具
						</span>
					</el-tab-pane>
					<el-tab-pane name="first2">
						<span slot="label">
							<img style="width: 16px;height:16px ; vertical-align:inherit" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjE4RTc0MkVENDgzNjExRUM5NEUwRDgxODBDRjU5MTlBIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjE4RTc0MkVFNDgzNjExRUM5NEUwRDgxODBDRjU5MTlBIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MThFNzQyRUI0ODM2MTFFQzk0RTBEODE4MENGNTkxOUEiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MThFNzQyRUM0ODM2MTFFQzk0RTBEODE4MENGNTkxOUEiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7twWpTAAAEyElEQVR42nRXu49WVRCfc7l8bmxstNNCExuWSEfU+MQtWJ+x0X9gDWviI9sRY2FhDcFEwwokxtYQsTASQzRqZ2UBGBsSxW5t1tfnfsCMc87MmTNz7seFb+89jzszZ36/edxEh18FIIJyJeJHOsCjDR6t8+B+XryD8nrK27BsK2PgvSBjqGM3LyLL8x4gXeOnizw+y/ereRayLN6U6PArUMYJZjxxghdf5/GQjckbZLM3gJpwVSj71LisvDxgM8gMI2QZZ1jUFt/neWYsexOxcviSn9aqJ4pQkteSCanOUiWgBornylyaKhXj8nqigSePIeGDPLHOexaDyjnJy2siwp1c1egeFVpPWPeK8OJOe6vJMXhVBogXj/CeE3liYKGr/HBMXgA9iTdAMYUmzLu2mKR3QhSYqJ2dHER5rRmHm/xnlSGgDV7fp1C0k9WTUDuVQIGZDqpccE9VVYIJL8g8080D6yTcyBAcrSf1+CWHYfOEGIYdFKSGZff69wIJKfikQnF05MUHgiIhPItXYSVC0LkfmzEdXBW+hMsMF76Qn2PdIz/MEphut6ivJzICVe43mCLbq4sxOWVElj88f9T42QguxDwU1LvY5YVUVRIt8QY69rtIUpnJJMvuESjiq7zW95xAQb+Rcoly6MPYG5V84qrkRRiN3TrRoEBnlJBm5aevy3ix/Qnc/OhTGF44Aivvvwu3u3DnD/jrqWc7IlYdwqXBkifF1NqSTzPEZ5Tp3PQa7rkb7rryI4wvrQdugTvY4I7oQszjKekVAUNCg86w/06fgz8PPgq7Bx+B3dWHYX76jK3dufVWS3AJi6xakIaQ1SzEWiERKDCm5Wizm2we3PvgY7h59WfzxP6XnzMOWWRQgQAB+rRJzc1oxlGnPtaKejqudxyGcsLF9z80OO67V3X7qNBqaGFhx/Ie8FnSFSacciBwyA7STBYoNZo0KkbJ1WhR0MJLcnwtLBA44ApUsAq6sOyJG7MoFAO6sCCASWznf/teXJsK7Cut5QnpiGZPPGbrt367HhOe5hP1gOcQj1PM7/k+PvNki+/rv0844M3If1fe3oT9qwdE+c4OLM5fcCW9yR8tNdZOh5XPTr4H49OPL43tzOwbX3zlsqaG2uZr5bfsmn923hkbPTt6q3wvsOxafPsdzN88fhuMl1+7x9+Bvc8vNO8kcgRmb/97aI08ByCEHYbaTi6lgqt4ZAahIyIGXoR0nMBaOakFfQcMreHoi44P0xCq1gW7wzjShTxSs2gSDiw4/c4SdMWCtARDy5DSnPRwOeHJ5XqiSXM6DVv6O6fia8XmiTtjgbIekNC1YVU4Wmol9YSPohjg6in5/2s24CLUTta+fFz3GtqHvvbXwgIuKmjybQAmF/owvDTww7kcqo39GPo7qn2gr+e+xe4bF4Wu77K0rLaEQ3CLb2dzMbrMwrapI1dzFYVi1QoKWQa1b4GuMxI4XPT7zjjhNs9eHjQlbrGbLjWFHgrsulvsCldfGyhEiOeKK2jf8HirVEltQxa8jQs2fUgRsBhuRrQIhccbQ9dT8W8fp7wxe/v5XK2lH7D4ZSMI3+DfQ/w7xS/8wgs3fIwTRFxD+XXhWb4jGm3/4bkrfGeZcIjn8yfZvHrufwEGAIg2Ak8AelzCAAAAAElFTkSuQmCC" alt="">
							JD工具
						</span>
					</el-tab-pane>
					<el-tab-pane name="first3">
						<span slot="label">
							<img style="width: 16px;height:16px ;vertical-align:inherit " src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjFCRTQ2RUQwNDgzNjExRUNCNEU1RkEyRjc1MkQ2NTEyIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjFCRTQ2RUQxNDgzNjExRUNCNEU1RkEyRjc1MkQ2NTEyIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MUJFNDZFQ0U0ODM2MTFFQ0I0RTVGQTJGNzUyRDY1MTIiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MUJFNDZFQ0Y0ODM2MTFFQ0I0RTVGQTJGNzUyRDY1MTIiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5s2JlPAAAH50lEQVR42nRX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" alt="">
							PDD工具
						</span>
					</el-tab-pane>
					<el-tab-pane name="first4">
						<span slot="label">
							<img style="width: 16px;height:16px ;vertical-align:inherit " src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjJBOEE4OUMxNDgzNjExRUM5QjE5ODdDOTdCNUVEODVEIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjJBOEE4OUMyNDgzNjExRUM5QjE5ODdDOTdCNUVEODVEIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MkE4QTg5QkY0ODM2MTFFQzlCMTk4N0M5N0I1RUQ4NUQiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MkE4QTg5QzA0ODM2MTFFQzlCMTk4N0M5N0I1RUQ4NUQiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz6qhCXIAAAGFklEQVR42nxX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" alt="">
							1688工具
						</span>
					</el-tab-pane>
					<!-- <el-tab-pane  name="first5">
						<span slot="label">
							<img style="width: 16px;height:16px ; " src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjVDRTk2RDlENDgzNjExRUNCQkNGRUZBMUMyRDc5NUNCIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjVDRTk2RDlFNDgzNjExRUNCQkNGRUZBMUMyRDc5NUNCIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6NUNFOTZEOUI0ODM2MTFFQ0JCQ0ZFRkExQzJENzk1Q0IiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6NUNFOTZEOUM0ODM2MTFFQ0JCQ0ZFRkExQzJENzk1Q0IiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7N5UPIAAADnUlEQVR42sSXWUwTURSG/4F22GQppcgqixJAjLgbTTSGoAEr0UQiPohLUsXlRU30wReN0RdNNJgINgJRA9FIUIzBFfXFxDcVUpEEVEwpICBlq8DYdjy3jE2rstSWcpIvnduZuee/955z51xublAM/rCFhIbIJZIIP7hnY8Rn4glRRjQ53uQcBPDEJeIQ4YOZMStxnThGjLA/ZA7O64hszKyxgRURKdIMC79HetkLzh0tS5pt2xJk0G8D4QvvmoXI9JECztvOIfnUsBjIcacXxTcdFvQYbdc/L5SirfIu+q3m6b6ewwQkuyMgiOPwMHG8C110EqqDI6Ed6Jju68k+Ugb8n8llTs2MExosi5vnSg+8W/nOBQY4t/15rNeeQ+6aNS7lpUdNsSQdpQ+rUFh+BQEnj9AYee8KYObv74eLBdvxukiDMlWq9wTo79TB3D9kb8fOjYSaD5n0Hdm0epb5Qp6fB75gG3wzUqHiSPcqNdqsgtNjvTdr8f58CZSZ6YhYnYnQRSmInKrrKQNNqUBgFXW6KA0HW/XI85sDlTIcYlgq0jrf/fV8fU8Hah80Ivf5c6wNCEWszM8NAZRmgbe1yIyKxHWRh3LFcqfboiD8+/srWlFr6rUBd2aA370DyoUp0FpkUCrCYGppQ+vZEsi7jUj3UNxMKkBOa76nRQ/VyuXoe/sB/J7TMI+ZUDxggNFixohoQchMCmABt3l4fJq/XCxHkDCK7Z06jIpWjxYIEwug6E+MiR5f75Ex3DP1ODlnAco5BqzZ6lkBaNOD48ZdROzbBrmv81eb35WPKOOAvR3WO2gLQI8twY8HT/ApJBzz4+OQuHUjsk0jqKi5i8Ge75Crs8Ef3ovdre204ySg68UbJJg5NAom174nVBGJE94MC8GJW6U4nrXB/t9nfTsqDQZ850Ta5QKxaeliKjVFNK8rxBAJy+to9JwAZsErl+DZjWtISoifoM4V8W7ncWQ0tSOvsxENY8OulUVz+OBTk5VkQkcXXt2vwwKDERHxMeAjFJJjK75WP0a35gySDH3Y392MN6ODrsbgMJuBj3SRNmXlQPv/3tBoqMOjEcXJEU4lZZ9FwNMffSjpN6DLIvxPFn5gAlhJfhSzY8UsDculEtnbxnyWMQE6QjsLAphP3e+NiJ3V6r3o/KXk074TsghSE1elA+RMmVUa+RbJpy0NHdfkEVHDzhisviRCPXBqYltjC3GbOEBUEPaTyy8BBgAx8g2k+Wzn4QAAAABJRU5ErkJggg==" alt="">
							抖音工具
						</span>
					</el-tab-pane> -->
				 </el-tabs>
				 
				<el-table :data="tableData" style="width: 840px;" height="calc(100vh - 300px)" border :header-cell-style="{background:' rgba(0,0,0,0.02)'}">
					<el-table-column prop="date" label="工具名称" header-align="center" align="center">
						<template slot-scope="scope">
							{{scope.row.name}}
						</template>
					</el-table-column>
				<!-- 	<el-table-column prop="name" label="状态" header-align="center" align="center">
						<template slot-scope="scope">
							<el-tag type="success" size="mini" v-if="scope.row.state == 0">免费</el-tag>
						</template>
					</el-table-column> -->
					<el-table-column prop="address" label="操作" header-align="center" align="center">
						<template slot-scope="scope">
							<el-button type="text" size="small" @click="toPage(scope.row.url,false)">去使用</el-button>
						</template>
					</el-table-column>
				 </el-table>
			</div>
			
			<div class="ranking-list-view">
				<div class="ranking-list-title">
					提成排行榜TOP10
				</div>
				<div class="ranking-list">
					<div class="ranking-list-head">
						<span class="ranking-list-col">排名</span>
						<span class="ranking-list-col">用户昵称</span>
						<span class="ranking-list-col">累计提成</span>
					</div>
					<div class="ranking-list-row" v-for="(item,index) in topData" :key="index">
						<span class="ranking-list-col">{{item.index}}</span>
						<span class="ranking-list-col">{{item.fullName}}</span>
						<span class="ranking-list-col">{{item.totalMoney}}</span>
					</div>
				</div>
			</div>
		</div>
	
	</div>
	</el-dialog>
	
	<el-dialog title="插件会员权益" :visible.sync="dialogVisibleCj" width="800px" top="80px" append-to-body :modal-append-to-body="false">
	  <el-table :data="qyList" style="width: 100%" height="calc(100vh - 300px)" border>
	    <el-table-column type="index" label="序号" width="50" align='center'> </el-table-column>
	    <el-table-column prop="itemTitle" label="权益名称" align='center'> </el-table-column>
	    <el-table-column prop="endTime" label="过期时间"  align='center'>
	    </el-table-column>
	  </el-table>
	</el-dialog>
</div>
`;



openVipAppHttp = `
<div id="open-vip">
	<el-dialog
	  title="该功能需要开通会员才可使用"
	  :close-on-click-modal="false"
	  :visible.sync="isShow"
	  append-to-body
	  width="400px">
	 <div class="" style="display: flex;justify-content: center;flex-direction:column;align-items: center;">
		<img :src="imgUrl">
		<div style="color: #666; margin-top: 2px;">加客服微信送三天试用会员</div>
		<el-button style="margin-top:20px" type="primary" @click="toOpenVip">开通会员</el-button>
	</div>
	</el-dialog>
</div>
`;


copyBtnHtml = `
<el-popover placement="bottom" width="500" trigger="hover" popper-class="mg0">
    <div class="mgb10">
      <el-button type="primary" size="mini" @click="copyFn">复制</el-button>
      <el-button type="primary" size="mini" @click="exportText"
        >导出文本</el-button
      >
      <el-button type="primary" size="mini" @click="exportExcel(false)"
        >导出Excel</el-button
      >
      <!-- <el-button type="primary" size="mini">导出Excel(兼容)</el-button> -->
      <el-button type="primary" size="mini" @click="exportExcel(true)"
        >导出CSV</el-button
      >
    </div>
    <div>
      <span class="mgr10">配置导出字段</span
      ><el-checkbox
        :indeterminate="isIndeterminate"
        v-model="checkAll"
        @change="handleCheckAllChange"
        >全选</el-checkbox
      >
      <el-divider style="margin: 10px 0"></el-divider>
      <el-checkbox-group v-model="checkFields">
        <el-checkbox
          v-for="item in fieldArr"
          :label="item.code"
          :key="item.label"
          >{{ item.label }}</el-checkbox
        >
      </el-checkbox-group>
    </div>
    <el-button slot="reference" type="primary" size="mini">复制导出</el-button>
  </el-popover>
`
mainPicHtml = `
<el-dialog :visible.sync="dialogVisible" width="70%" @close="close">
    <div class="fsb df-ac">
      <div>
        <el-select v-model="from" size="mini">
          <el-option
            v-for="item in fromList"
            :label="item.label"
            :value="item.label"
            :key="item.label"
          ></el-option>
        </el-select>
        <span>
          总共:{{ tableData.length }}条数据，
          <span v-if="mainImgs.length">主图({{ mainImgs.length }})</span>
          <span v-if="skus.length"> SKU({{ skus.length }})</span>
          <span v-if="detailImgs.length"> 详情图({{ detailImgs.length }})</span>
          <span v-if="videos.length"> 视频({{ videos.length }})</span>
        </span>
      </div>
      <div>
        <el-popover placement="bottom" trigger="hover" width="120px">
          <div class="pop-item" @click="exportSingle">单文件夹</div>
          <div class="pop-item" @click="exportMuti">多文件夹</div>
          <el-button slot="reference" type="primary" size="mini"
            ><i class="el-icon-download"></i> 批量下载</el-button
          >
        </el-popover>
        <el-popover placement="bottom" trigger="hover" width="120px">
          <div>
            <div
              class="pop-item"
              v-for="item in detailType"
              :key="item.id"
              @click="downLoadItem(item)"
            >
              {{ item.name }}
            </div>
          </div>
          <el-button slot="reference" type="primary" size="mini"
            ><i class="el-icon-download"></i> 主图详情SKU视频</el-button
          >
        </el-popover>
        <copyBtn
          :list="multipleSelection"
          :fieldArr="fieldArr"
          :checkFields="checkFields"
          :check="true"
        ></copyBtn>
        <!-- <el-popover placement="bottom"  trigger="hover">
          
          <el-button slot="reference" type="primary" size="mini" ><i class="el-icon-download"></i> 复制导出</el-button >
        </el-popover> -->

        <!-- <el-button type="primary" size="mini"><i class="el-icon-download"></i> 教程</el-button> -->
      </div>
    </div>
    <el-table
      :data="filterData"
      height="400px"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55"> </el-table-column>
      <el-table-column label="序号" type="index">
        <!-- <template slot-scope="scope">{{ scope.row.date }}</template> -->
      </el-table-column>
      <el-table-column prop="img" label="内容">
        <template slot-scope="scope">
          <el-popover placement="right" trigger="hover">
            <img
              v-if="scope.row.from != '视频'"
              :src="scope.row.url"
              style="height: 400px;max-width: 400px;"
            />
            <img
              slot="reference"
              v-if="scope.row.from != '视频'"
              :src="scope.row.url"
              alt=""
              style="height: 40px"
            />
            <video
              slot="reference"
              v-else
              :src="scope.row.url"
              alt=""
              style="height: 40px"
            />
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="from" label="来源" />
      <el-table-column prop="name" label="文件名" width="600">
	  	<template slot-scope="scope"> 
			<div v-if="type==2&&scope.row.from=='SKU'">
				<div>{{scope.row.name}}</div>
				<div>{{scope.row.sku}}</div>
				<div>价格：{{scope.row.price}} 库存：{{scope.row.stock}}</div>
			</div>
			<div v-else>{{scope.row.name}}</div>
		</template>
	  </el-table-column>
      <el-table-column prop="type" label="宝贝类型">
        <template slot-scope="scope">
          <img :src="scope.row.type" alt="" style="height: 20px"
        /></template>
      </el-table-column>
      <el-table-column label="详情">
        <template slot-scope="scope">
          <el-button size="mini" type="primary" @click="downloadOne(scope.row)"
            >下载</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">关闭</el-button>
    </span>
  </el-dialog>

`

commentHtml = `
<el-dialog :visible.sync="show" width="70%" @close="close" append-to-body>
    <el-tabs v-model="activeName" @tab-click="changeTab">
      <el-tab-pane label="下载评论" name="1">
        <div class="tip-count mgb10">已加载 {{ tableData.length }} 条评论内容， 其中含有图片或者视频的 {{ num1 }} 条， 含有追评的 {{ num2 }} 条 <el-button type="primary" size="mini" @click="loadMore">加载下一页</el-button></div>
        <div class="df-ac fsb mgb10">
          <div>
            <el-select size="mini" v-model="type" style="width: 120px">
              <el-option v-for="item in typeList" :key="item.id" :value="item.value" :label="item.label"></el-option>
            </el-select>
            <el-select size="mini" multiple collapse-tags v-model="skus" @change="setCheck" style="width: 700px">
              <el-option v-for="(item, i) in skuList" :key="i" :value="item" :label="item"></el-option>
            </el-select>
          </div>
          <div>
            <el-popover placement="top" trigger="hover">
              <div>配置下载的文件类型</div>
              <div>
                <el-checkbox-group v-model="types">
                  <el-checkbox :label="1">文本</el-checkbox>
                  <el-checkbox :label="2">图片</el-checkbox>
                  <el-checkbox :label="3">视频</el-checkbox>
                </el-checkbox-group>
              </div>
              <el-button slot="reference" type="primary" size="mini">下载配置</el-button>
            </el-popover>
            <el-button type="primary" size="mini" @click="downloadMuti" style="margin-left: 10px">批量下载</el-button>
            <copyBtn :list="selectArr" :fieldArr="fieldArr" :checkFields="checkFields" :check="true" style="margin-left: 10px"></copyBtn>
          </div>
        </div>
        <el-table :data="filterData" ref="multipleTable" height="480px" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55"> </el-table-column>
          <el-table-column label="序号" type="index"> </el-table-column>
          <el-table-column label="类型" prop="commentType">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.type == 1" type="primary" size="mini">初评</el-tag>
              <el-tag v-if="scope.row.type == 2" type="success" size="mini">追评</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="内容" prop="content">
            <template slot-scope="scope">
              <i class="el-icon-document-copy mgr5" @click="copyBtn(scope.row.content)"></i><span>{{ scope.row.content }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="img" label="图片/视频">
            <template slot-scope="scope">
              <el-popover placement="left" trigger="hover" v-for="item in scope.row.videos" :key="item.coverUrl">
                <img :src="item.coverUrl" style="height: 400px" />
                <img slot="reference" src="@/assets/cj/video.jpg" alt="" style="height: 50px; padding: 2px" />
              </el-popover>
              <el-popover placement="left" trigger="hover" v-for="item in scope.row.photos" :key="item.url">
                <img :src="item.url" style="height: 400px" />
                <img slot="reference" :src="item.url" alt="" style="height: 50px; padding: 2px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column prop="sku" label="SKU">
            <template slot-scope="scope">
              <span v-html="scope.row.sku"></span>
            </template>
          </el-table-column>
          <el-table-column prop="date" label="评论时间" />
          <el-table-column label="详情">
            <template slot-scope="scope">
              <el-button size="mini" type="primary" @click="downloadOne(scope.row)">下载</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="评论分析" name="2">
        <div class="tip-count mgb10">已加载 {{ tableData.length }} 条评论内容， 其中含有图片或者视频的 {{ num1 }} 条， 含有追评的 {{ num2 }} 条 <el-button type="primary" size="mini" @click="loadMore">加载下一页</el-button></div>
        <div class="df">
          <div style="width: 50%">
            <h3>评论分析</h3>
            <div id="pie1" style="height: 300px;"></div>
            
          </div>
          <div style="width: 50%">
            <h3> SKU分析</h3>
            <div id="pie2" style="height: 300px;"></div>

          </div>
        </div>
        <el-table :data="commentTable" height="200px">
          <el-table-column align="center" width="600" label="SKU分类" prop="sku">
            <template slot-scope="{ row }">
              <div v-html="row.sku"></div>
            </template>
          </el-table-column>
          <el-table-column align="center" label="评论数" prop="comment" />
          <el-table-column align="center" label="有买家秀" prop="mjx" />
          <el-table-column align="center" label="有追评" prop="zp" />
          <el-table-column align="center" label="匿名评论" prop="nm" />
          <el-table-column align="center" label="默认评论" prop="mr" />
          <el-table-column align="center" label="评论占比" prop="zb" />
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="SKU分析" name="3">
        <div class="tip-count mgb10">已加载 {{ tableData.length }} 条评论内容， 其中含有图片或者视频的 {{ num1 }} 条， 含有追评的 {{ num2 }} 条 <el-button type="primary" size="mini" @click="loadMore">加载下一页</el-button></div>
        <div class="df">
          <div style="width: 50%">
            <div id="pie3" style="height: 300px;"></div>
            
          </div>
          <div style="width: 50%">
            <div id="pie4" style="height: 300px;"></div>

          </div>
        </div>
        <el-table :data="skuTable" height="200px">
          <el-table-column align="center" width="600" label="SKU分类" prop="sku">
            <template slot-scope="{ row }">
              <div v-html="row.sku"></div>
            </template>
          </el-table-column>
          <el-table-column align="center" label="评论数" prop="comment" />
          <el-table-column align="center" label="有买家秀" prop="mjx" />
          <el-table-column align="center" label="有追评" prop="zp" />
          <el-table-column align="center" label="匿名评论" prop="nm" />
          <el-table-column align="center" label="默认评论" prop="mr" />
          <el-table-column align="center" label="评论占比" prop="zb" />
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <span slot="footer" class="dialog-footer">
      <el-button @click="show = false" size="mini" type="primary">关闭</el-button>
    </span>
  </el-dialog>

`
