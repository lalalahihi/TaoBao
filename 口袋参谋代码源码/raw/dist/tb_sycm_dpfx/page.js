sycmCgfxHppt = `
<div class="sycm-cgfx">
    <el-dialog title="单品词根分析器"  :visible.sync="dialogVisible" width="96%" top="20px"  append-to-body :close-on-click-modal="false"> 
        <span slot="title">
			<div class="gg-flex-spb">
				<div class="el-dialog-title">单品词根分析器</div>
				<dialog-top-new v-if="dialogVisible" @close="dialogVisible = false"></dialog-top>
			</div>
         </span>
		<div>
			<el-tabs v-model="activeName" @tab-click="handleClick">
				<el-tab-pane label="关键词分析" name="first1">
					<gjcfx-page></gjcfx-page>
				</el-tab-pane>
				<el-tab-pane label="曝光宝贝分析" name="first2">
					<bbbgfx-page></bbbgfx-page>
				</el-tab-pane>
			</el-tabs>
		</div>
    </el-dialog>
</div>
`;

bbbgfxPageHttp = `
<div class="bbbgfx-page">
	<bbbgfx-sjfx ref="bbbgfxSjfx"></bbbgfx-sjfx>
	<div class="gjcfx-page-top">
		<div class="goods-col">
			<el-input
			  type="textarea"
			  :rows="7"
			  placeholder="注：请输入本店铺商品id"
			  v-model="textarea">
			</el-input>
		</div>
			
		<div class="goods-col">
			<el-card shadow="never" style="min-height: 150px;text-align: start;">
				<div class="goods-info-title">日期</div>
				<el-radio-group v-model="radio" style="margin-bottom: 20px;" @change="getDateRange">
					<el-radio :label="1">最近一天</el-radio>
					<el-radio :label="7">最近7天</el-radio>
					<el-radio :label="30">最近30天</el-radio>
					<el-radio label="-1">自定义日期</el-radio>
				</el-radio-group>
				<div class="block">
					<el-date-picker v-model="date" type="daterange" range-separator="至" start-placeholder="开始日期"
						value-format="yyyy-MM-dd"
						:picker-options="pickerOptions"
						end-placeholder="结束日期">
					</el-date-picker>
				</div>
			</el-card>
		</div>
		<div>
			<div>
				<el-button type="primary" style="width: 200px;margin-left: 5px;" @click="onSubmit()">立即分析</el-button>
			</div>
			<div>
				<el-button type="warning" style="width: 200px;margin-left: 5px;margin-top: 10px;" @click="getTable()">导出表格</el-button>
			</div>
		</div>
	
	</div>
	
	<div class="" style="margin-top: 10px;">
		<el-table :data="data" style="width: 100%;,min-height: 470px;" height="calc(100vh - 450px)"  size="mini" :cell-style="cellStyle" :header-cell-style="headCellStyle">
			<el-table-column type="index" width="50"></el-table-column>
			<el-table-column label="操作" width="80px">
				<template slot-scope="scope">
					<el-button size="mini" @click="openQs(scope.row)">走势</el-button>
				</template>
			</el-table-column>
			<el-table-column label="主图" width="100px">
				<template slot-scope="scope">
					<img :src="scope.row.item.pictUrl" style="width: 80px;height: 80px;"/>
				</template>
			</el-table-column>
			<el-table-column prop="item.itemId" label="宝贝ID" min-width="120px">
			</el-table-column>
			<el-table-column prop="pageName.title" label="宝贝名称" width="150px">
				<template slot-scope="scope">
					<el-tooltip class="item" effect="dark" :content="scope.row.item.title" placement="top-start">
					  <div class="gg-text-overflow" style="width: 120px;">{{scope.row.item.title}}</div>
					</el-tooltip>
				</template>
			</el-table-column>
			<el-table-column prop="itmExpPv.value"  label="信息流曝光" min-width="120px" sortable>
			</el-table-column>
			<el-table-column label="手淘搜索" >
				<el-table-column prop="stss.uv.value"  label="访客数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="stss.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="stss.cltCnt.value" label="收藏人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="stss.payItmCnt.value" label="支付件数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="stss.payRate.value" label="支付转化率" min-width="120px" sortable>
					<template slot-scope="scope">
						{{setPercent(scope.row.stss.payRate.value / 100)}}
					</template>
				</el-table-column>
			</el-table-column>
			<el-table-column label="直通车" >
				<el-table-column prop="ztc.uv.value"  label="访客数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="ztc.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="ztc.cartByrCnt.value" label="收藏人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="ztc.payItmCnt.value" label="支付件数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="ztc.payRate.value" label="支付转化率" min-width="120px" sortable>
					<template slot-scope="scope">
						{{setPercent(scope.row.ztc.payRate.value  / 100)}}
					</template>
				</el-table-column>
			</el-table-column>
		</el-table>
	</div>
</div>
`;


bbbgfxSjfxHttp = `
<div>
	<el-dialog width="80%" top="30px" title="关键词数据趋势分析" :visible.sync="innerVisible" append-to-body>
		<div class="bbbgfx-sjfx" v-if="innerVisible">
			<div class="gjcfx-page-top">
				<div class="goods-info">
					<div class="img-view">
						<img v-if="userInfo.pic_path" style="margin-bottom: 10px;" :src="userInfo.pic_path" />
					</div>
				</div>

				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;">
						<div class="goods-info-title">宝贝信息</div>
						<div class="goods-info-text">
							<div class="goods-info-name">标题：</div>
							<div class="goods-info-value">{{userInfo.title || ''}}</div>
						</div>
					</el-card>
				</div>

				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;text-align: start;">
						<div class="goods-info-title">日期</div>
						<el-radio-group v-model="radio" style="margin-bottom: 10px;" @change="getDateRange">
							<el-radio :label="7">最近7天</el-radio>
							<el-radio :label="30">最近30天</el-radio>
							<el-radio label="-1">自定义日期</el-radio>
						</el-radio-group>
						<div class="block">
							<el-date-picker v-model="date" type="daterange" range-separator="至" start-placeholder="开始日期"
								size="mini" value-format="yyyy-MM-dd" :picker-options="pickerOptions"
								end-placeholder="结束日期">
							</el-date-picker>
						</div>
					</el-card>
				</div>

				<div>
					<el-button type="primary" style="width: 200px;margin-left: 5px;" @click="analyse()">查询</el-button>
				</div>
			</div>

			<div class="gjcfx-content">
				<el-tabs v-model="activeName" type="card" v-loading="tabsLoading" @tab-click="handleClick">
					<el-tab-pane label="单品数据源" name="1">
						<el-table :data="tableDataAllDpbg" style="width: 100%" size="mini"   height="calc(100vh - 450px)" row-key="pageName.value"  :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
							<el-table-column prop="date" label="宝贝ID" min-width="200px">
								<template slot-scope="scope">
									{{userInfo.itemId}}
								</template>
							</el-table-column>
							<el-table-column prop="date" label="日期" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="pageName.value" label="流量来源" min-width="120px" sortable>
							</el-table-column>
						<!-- 	<el-table-column prop="name" label="来源明细" min-width="120px">
							</el-table-column> -->
							<el-table-column prop="uv.value" label="访客数" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="pv.value" label="浏览量" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="pv.ratio" label="浏览量占比" min-width="120px" sortable>
								<template slot-scope="scope">
									{{setPercent(scope.row.pv.ratio)}}
								</template>
							</el-table-column>
							<el-table-column prop="jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
							</el-table-column>
							<el-table-column prop="jpUv.value" label="跳出本店人数" min-width="140px" sortable>
							</el-table-column>
							<el-table-column prop="cltCnt.value" label="收藏人数" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="cartByrCnt.value" label="加购人数" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="crtByrCnt.value" label="下单买家数" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="crtRate.value" label="下单转化率" min-width="120px" sortable>
								<template slot-scope="scope">
									{{setPercent(scope.row.crtRate.value)}}
								</template>
							</el-table-column>
							<el-table-column prop="payItmCnt.value" label="支付件数" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="payAmt.value" label="支付金额" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="payRate.value" label="支付转化率" min-width="120px" sortable>
								<template slot-scope="scope">
									{{setPercent(scope.row.payRate.value)}}
								</template>
							</el-table-column>
						</el-table>
					</el-tab-pane>

					<el-tab-pane label="搜索点击趋势图" name="2">
						<div class="Echarts-texts">
							<div class="Echarts-title">{{userInfo.title}}</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="stVsZtcEchartsId" v-if="activeName == 2"
							style="width: 95%;height: 400px;margin: 0 auto;"></div>
					</el-tab-pane>

					<el-tab-pane label="搜索点击表格" name="3">
						<el-table :data="data3" style="width: 100%;min-height: 470px;" height="calc(100vh - 450px)"
							size="mini" :cell-style="cellStyle" :header-cell-style="headCellStyle">
							<el-table-column type="index" width="50"></el-table-column>
							<el-table-column prop="item.date" label="日期" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="item.itemId" label="宝贝ID" min-width="120px" sortable>
							</el-table-column>
							<el-table-column prop="itmExpPv.value" label="信息流曝光" min-width="120px" sortable>
							</el-table-column>
							<el-table-column label="手淘搜索">
								<el-table-column prop="stss.uv.value" label="访客数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="stss.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="stss.cltCnt.value" label="收藏人数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="stss.payItmCnt.value" label="支付件数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="stss.payRate.value" label="支付转化率" min-width="120px" sortable>
									<template slot-scope="scope">
										{{setPercent(scope.row.stss.payRate.value)}}
									</template>
								</el-table-column>
							</el-table-column>
							<el-table-column label="直通车">
								<el-table-column prop="ztc.uv.value" label="访客数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="ztc.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="ztc.cltCnt.value" label="收藏人数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="ztc.payItmCnt.value" label="支付件数" min-width="120px" sortable>
								</el-table-column>
								<el-table-column prop="ztc.payRate.value" label="支付转化率" min-width="120px" sortable>
									<template slot-scope="scope">
										{{setPercent(scope.row.ztc.payRate.value)}}
									</template>
								</el-table-column>
							</el-table-column>
						</el-table>
					</el-tab-pane>
				</el-tabs>
			</div>
		</div>
	</el-dialog>
</div>
`;


gjcfxPageHttp = `
<div class="gjcfx-page">
	<gjcfx-goods ref="gjcfxGoods" @getUserInfo="getUserInfo"></gjcfx-goods>
	<gjcfx-first2-dbfx ref="gjcfxFirst2Dbfx"></gjcfx-first2-dbfx>
	
	<div class="gjcfx-page-top">
		<div class="goods-info">
			<div class="img-view">
				<img v-if="userInfo.pic_path" style="margin-bottom: 10px;" :src="userInfo.pic_path" />
				<el-button type="primary" @click="openGoods()">选择商品</el-button>
			</div>
		</div>

		<div class="goods-col">
			<el-card shadow="never" style="min-height: 150px;">
				<div class="goods-info-title">宝贝信息</div>
				<div class="goods-info-text">
					<div class="goods-info-name">标题：</div>
					<div class="goods-info-value">{{userInfo.title || ''}}</div>
				</div>
				<!-- <div class="goods-info-text">
					<div class="goods-info-name">类目：</div>
					<div class="goods-info-value">{{userInfo.categoryName || ''}}</div>
				</div> -->
				<div class="goods-info-text">
					<div class="goods-info-name">宝贝ID：</div>
					<div class="goods-info-value">{{userInfo.id || ''}}</div>
				</div>
			</el-card>
		</div>

		<div class="goods-col">
			<el-card shadow="never" style="min-height: 150px;text-align: start;">
				<div class="goods-info-title">日期</div>
				<el-radio-group v-model="radio" style="margin-bottom: 20px;" @change="getDateRange">
					<el-radio :label="1">最近一天</el-radio>
					<el-radio :label="7">最近7天</el-radio>
					<el-radio :label="30">最近30天</el-radio>
					<el-radio label="-1">自定义日期</el-radio>
				</el-radio-group>
				<div class="block">
					<el-date-picker v-model="date" type="daterange" range-separator="至" start-placeholder="开始日期"
						value-format="yyyy-MM-dd"
						:picker-options="pickerOptions"
						end-placeholder="结束日期">
					</el-date-picker>
				</div>
			</el-card>
		</div>
		
		<div>
			<div>
				<el-button type="primary" style="width: 200px;margin-left: 5px;" @click="analyse()">立即分析</el-button>
			</div>
			<div>
				<el-button v-if="activeName != 'first4'" type="warning" style="width: 200px;margin-left: 5px;margin-top: 10px;" @click="getTable()">导出表格</el-button>
			</div>
			<div>
				<el-button v-if="activeName == 'first2'" style="width: 200px;margin-left: 5px;margin-top: 10px;" @click="onDbfx()">对比关键词数据</el-button>
			</div>
		</div>
		
	</div>

	<el-tabs v-model="activeName" type="card" @tab-click="handleClick" style="margin-top: 30px;">
		<el-tab-pane label="数据源" name="first1">
			<gjcfx-first1 ref="first1" @updList="updList"></gjcfx-first1>
		</el-tab-pane>
		<el-tab-pane label="关键词统计分析" name="first2">
			<gjcfx-first2 ref="first2" :list="dataList"></gjcfx-first2>
		</el-tab-pane>
		<el-tab-pane label="词根统计分析" name="first3">
			<gjcfx-first3 ref="first3" :list="dataList"></gjcfx-first3>
		</el-tab-pane>
		<el-tab-pane  label="搜索直通车汇总趋势图" name="first4" :list="dataList">
			<gjcfx-first4 v-if="activeName == 'first4'" ref="first4" :list="dataList" :date="date"></gjcfx-first4>
		</el-tab-pane>
	</el-tabs>
</div>
`;


gjcfxGoodsHttp = `
<div class="gjcfx-goods">
	<el-dialog width="90%" title="选择商品" :visible.sync="innerVisible" top="30px" append-to-body :close-on-click-modal='false'
		:before-close="handleClose">
		<el-form :inline="true" :model="formInline" class="demo-form-inline"  @submit.native.prevent>
		  <el-form-item label="宝贝名称">
		    <el-input v-model="formInline.id" style="width: 450px;" @change="onSubmit" clearable placeholder="请输入宝贝名称或宝贝ID查询"></el-input>
		  </el-form-item>
		  <el-form-item>
		    <el-button type="primary" @click="onSubmit">查询</el-button>
			<el-button type="success" @click="getPersonalView(0)">刷新数据</el-button>
		  </el-form-item>
		</el-form>
		<el-table @row-dblclick="onEle" size="mini" class="gjcfx-goods-table" ref="multipleTable" height="calc(100vh - 300px)" :data="tableData" tooltip-effect="dark" style="width: 100%" @selection-change="handleSelectionChange">
			<el-table-column label="序号" width="50">
				<template slot-scope="scope">
					{{ page == 1 ?  10 * (page - 1) + scope.$index + 1 : 20 * (page - 1) + scope.$index + 1 - 10}}
				</template>
			</el-table-column>
			<!-- <el-table-column type="selection" width="55"></el-table-column> -->
			<el-table-column label="主图" width="80px">
				<template slot-scope="scope">
					<img style="width: 50px;height: 50px;" :src="scope.row.pic_path" />
				</template>
			</el-table-column>
			<el-table-column prop="item_id" label="宝贝ID" width="150"></el-table-column>
			<el-table-column prop="title" label="标题"></el-table-column>
		<!-- 	<el-table-column prop="itemModel.categoryName" label="类目">
			</el-table-column> -->
			<el-table-column label="操作" width="100">
				<template slot-scope="scope">
					<el-button size="mini" @click="onEle(scope.row)">选择</el-button>
				</template>
			</el-table-column>
		</el-table>
		<div style="margin-top: 10px;display: flex;justify-content: flex-end;">共{{tableDataAll.length}}条数据</div>
	<!-- 	<div style="margin-top: 10px;display: flex;justify-content: flex-end;">
			<el-pagination
			  @size-change="handleSizeChange"
			  @current-change="handleCurrentChange"
			  :page-size="size"
			  layout="prev, pager, next"
			  :total="total">
			</el-pagination>
		</div> -->
		
	</el-dialog>
</div>
`;


gjcfxFirst4Http = `
<div class="gjcfx-first4" style="min-height: calc(100vh - 450px);">
	<el-tabs v-model="activeName" @tab-click="handleClick">
	    <el-tab-pane label="汇总趋势图" name="1">
			<div class="Echarts-texts">
				<div class="Echarts-title">汇总趋势 - 手淘搜索</div>
				<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
			</div>
			<div  id="first4EchartsId1"  style="width: 95%;height: 200px;margin: 0 auto;"></div>
			<div class="Echarts-texts">
				<div class="Echarts-title">汇总趋势 - 直通车</div>
				<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
			</div>
			<div  id="first4EchartsId2"  style="width: 95%;height: 200px;margin: 0 auto;"></div>
		</el-tab-pane>
	    <el-tab-pane label="手淘搜索VS直通车" name="2">
			 <el-radio-group v-model="checkList1" @change="groupChange1">
			    <el-radio label="uv">访客数</el-radio>
			    <el-radio label="payByrCnt">支付买家数</el-radio>
			    <!-- <el-radio label="payByrCnt">支付件数</el-radio> -->
				<el-radio label="cltCnt">收藏人数</el-radio>
				<el-radio label="cartByrCnt">加购人数</el-radio>
				<el-radio label="payRate">支付转化率</el-radio>
			  </el-radio-group>
			<div class="Echarts-texts">
				<div class="Echarts-title">汇总对比</div>
				<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
			</div>
			<div  id="first4EchartsId3"  style="width: 95%;height: 400px;margin: 0 auto;"></div>
		</el-tab-pane>
	</el-tabs>
</div>
`;


gjcfxFirst3SjfxHttp = `
<div >
	<el-dialog width="80%" top="30px" title="关键词数据趋势分析" :visible.sync="innerVisible" append-to-body>
		<div class="gjcfx-first2-sjfx" v-if="innerVisible">
			<div class="gjcfx-page-top">
				<div class="goods-info">
					<div class="img-view">
						<img v-if="userInfo.pic_path" style="margin-bottom: 10px;" :src="userInfo.pic_path" />
					</div>
				</div>
			
				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;">
						<div class="goods-info-title">宝贝信息</div>
						<div class="goods-info-text">
							<div class="goods-info-name">标题：</div>
							<div class="goods-info-value">{{userInfo.title || ''}}</div>
						</div>
					</el-card>
				</div>
			
				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;text-align: start;">
						<div class="goods-info-title">日期</div>
						<el-radio-group v-model="radio" style="margin-bottom: 10px;" @change="getDateRange">
							<el-radio :label="7">最近7天</el-radio>
							<el-radio :label="30">最近30天</el-radio>
							<el-radio label="-1">自定义日期</el-radio>
						</el-radio-group>
						<div class="block">
							<el-date-picker v-model="date" type="daterange" range-separator="至" start-placeholder="开始日期" size="mini"
								value-format="yyyy-MM-dd"
								:picker-options="pickerOptions"
								end-placeholder="结束日期">
							</el-date-picker>
						</div>
					</el-card>
				</div>
			
				<div>
					<el-button type="primary" style="width: 200px;margin-left: 5px;" @click="analyse()">查询</el-button>
				</div>
			</div>
		
		
			<div class="gjcfx-content">
				<div class="gjcfx-content-l">
					<div class="gjcfx-content-l-title">关键词</div>
					<div class="gjcfx-content-l-list">
						<div class="gjcfx-content-l-list-row gg-text-overflow" :class="keywordIndex == index ? 'gjcfx-content-l-list-row-ele': ''"
						v-for="(item,index) in keywordList" :key="index" @click="open(item.pageName.value,index)">{{item.pageName.value}}</div>
					</div>
				</div>
				<div class="gjcfx-content-r">
				 <el-tabs v-model="activeName" type="card" @tab-click="handleClick" v-loading="tabsLoading">
					<el-tab-pane label="关键词趋势" name="1">
						<el-checkbox-group v-model="checkList" @change="groupChange">
						  <el-checkbox label="uv">访客数</el-checkbox>
						  <el-checkbox label="payByrCnt">支付买家数</el-checkbox>
						  <el-checkbox label="cartByrCnt">加购人数</el-checkbox>
						  <el-checkbox label="cltCnt">收藏人数</el-checkbox>
						  <el-checkbox label="payRate">支付转化率</el-checkbox>
						</el-checkbox-group>
						<div class="Echarts-texts">
							<div class="Echarts-title">{{keyword}} - 手淘搜索</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div  id="gjcfxFirst4SjfxEchartsId"  style="width: 95%;height: 200px;margin: 0 auto;"></div>
						<div class="Echarts-texts">
							<div class="Echarts-title">{{keyword}} - 直通车</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="gjcfxFirst4SjfxZtcEchartsId" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="手淘vs直通车" name="2">
						<el-radio-group v-model="checkList1" @change="groupChange1">
							<el-radio label="uv">访客数</el-radio>
							<el-radio label="payByrCnt">支付买家数</el-radio>
							<el-radio label="payItmCnt">支付件数</el-radio>
							<el-radio label="cartByrCnt">加购人数</el-radio>
							<el-radio label="cltCnt">收藏人数</el-radio>
							<el-radio label="payRate">支付转化率</el-radio>
						</el-radio-group>
						<div class="Echarts-texts">
							<div class="Echarts-title">{{keyword}}</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="stVsZtc4EchartsId" v-if="activeName == 2" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="市场搜索趋势" name="3">
						<el-button @click="searchAnalyze()" v-if="!ssqsList">查看30天市场搜索趋势</el-button>
						<div class="Echarts-texts" v-if="ssqsList">
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
							<div class="Echarts-title">{{keyword}}</div>
						</div>
						<div id="ssqs4EchartsId" v-show="ssqsList" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="关联关键词" name="4">
						<first2-sjfx-xs v-if="activeName == 4" :keyword="keyword" type="cgfx" @openQs="open"></first2-sjfx-xs>
					</el-tab-pane>
				  </el-tabs>
				   
				</div>
			</div>
		</div>
	</el-dialog>
</div>
`;

gjcfxFirst3Http = `
<div class="gjcfx-first2">
	<gjcfx-first3-sjfx ref="gjcfxFirst3Sjfx"></gjcfx-first3-sjfx>
	<div class="gjcfx-first2-content">
		<div class="gjcfx-first2-l">
			<el-card shadow="hover">
			    <div class="keyword">词根</div>
				<el-input
				  type="textarea"
				  :rows="14"
				  v-model="textarea">
				</el-input>
			</el-card>
			<el-button style="margin-top: 20px;width: 200px;" type="danger" @click="sousuo(2)">关键词分析</el-button>
			<el-button style="margin-top: 20px;width: 200px;margin-left: 0;" type="primary" @click="sousuo(1)">标题分析</el-button>
		</div>
		<div class="gjcfx-first2-r">
			<el-table :data="tableData" style="width: 100%;,min-height: 470px;" height="calc(100vh - 450px)"   size="mini" :cell-style="cellStyle" :header-cell-style="headCellStyle">
				<el-table-column type="index" width="50"></el-table-column>
				<el-table-column label="操作" width="80px">
					<template slot-scope="scope">
						<el-button size="mini" @click="openQs(scope.row.pageName.value,scope.$index)">走势</el-button>
					</template>
				</el-table-column>
				<el-table-column prop="pageName.value" label="关键词" width="150px" sortable>
					<template slot-scope="scope">
						<el-tooltip class="item" effect="dark" :content="scope.row.pageName.value" placement="top-start">
						  <div class="gg-text-overflow" style="width: 120px;">{{scope.row.pageName.value}}</div>
						</el-tooltip>
					</template>
				</el-table-column>
				<el-table-column label="手淘搜索" >
					<el-table-column prop="uv.value"  label="访客数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="pv.value" label="浏览量" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.pv ? scope.row.pv.value.toFixed(0) : 0}}
						</template>
					</el-table-column>
					<el-table-column prop="pv.ratio" label="浏览量占比" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="jpUv.value" label="跳出本店人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="cltCnt.value" label="收藏人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="cartByrCnt.value" label="加购人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="crtByrCnt.value" label="下单买家人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="crtRate.value" label="下单转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							{{setPercent(scope.row.crtRate.value)}}
						</template>
					</el-table-column>
					<el-table-column prop="payItmCnt.value" label="支付件数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="payByrCnt.value" label="支付买家数" min-width="120px" sortable>
					</el-table-column>	
					<el-table-column label="支付转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							 {{scope.row.uv.value ? setPercent(scope.row.payByrCnt.value / scope.row.uv.value) : ''}}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="直通车" >
					<el-table-column prop="ztc.uv.value"  label="访客数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.pv.value" label="浏览量" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.pv.ratio" label="浏览量占比" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.ztc.pv ? setPercent(scope.row.ztc.pv.ratio) : 0}}
						</template>
					</el-table-column>
					<el-table-column prop="ztc.jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.jpUv.value" label="跳出本店人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.cltCnt.value" label="收藏人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.crtByrCnt.value" label="下单买家人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.crtRate.value" label="下单转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							{{setPercent(scope.row.ztc.crtRate.value)}}
						</template>
					</el-table-column>
					<el-table-column prop="ztc.payItmCnt.value" label="支付件数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.payByrCnt.value" label="支付买家数" min-width="120px" sortable>
					</el-table-column>	
					<el-table-column  label="支付转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.ztc.uv.value ? setPercent(scope.row.ztc.payByrCnt.value / scope.row.ztc.uv.value) : ''}}
						</template>
					</el-table-column>
				</el-table-column>
			</el-table>
		</div>
	</div>
</div>
`;

first2SjfxXsHttp = `
<div class="first2-sjfx-xs">
	<gjcfx-first2-sjfx ref="gjcfxFirst2Sjfx"></gjcfx-first2-sjfx>
	<el-table :data="data" style="width: 100%" height="calc(100vh - 405px)" size="mini" :cell-style="cellStyle" :header-cell-style="headCellStyle">
		<el-table-column type="index" width="50"></el-table-column>
		<el-table-column label="操作" width="80px">
			<template slot-scope="scope">
				<el-button size="mini" @click="openQs(scope.row.pageName.value)">走势</el-button>
			</template>
		</el-table-column>
		<el-table-column prop="pageName.value" label="关键词" width="150px" sortable>
			<template slot-scope="scope">
				<el-tooltip class="item" effect="dark" :content="scope.row.pageName.value" placement="top-start">
				  <div class="gg-text-overflow" style="width: 120px;">{{scope.row.pageName.value}}</div>
				</el-tooltip>
			</template>
		</el-table-column>
		<el-table-column label="手淘搜索" >
			<el-table-column prop="uv.value"  label="访客数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="pv.value" label="浏览量" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="pv.ratio" label="浏览量占比" min-width="120px" sortable>
				<template slot-scope="scope">
					{{setPercent(scope.row.pv.ratio)}}
				</template>
			</el-table-column>
			<el-table-column prop="jpSelfUv.value" label="店内跳转人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="jpUv.value" label="跳出本店人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="cltCnt.value" label="收藏人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="cartByrCnt.value" label="加购人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="crtByrCnt.value" label="下单买家人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="crtRate.value" label="下单转化率" min-width="120px" sortable>
				<template slot-scope="scope">
					{{setPercent(scope.row.crtRate.value)}}
				</template>
			</el-table-column>
			<el-table-column prop="payItmCnt.value" label="支付件数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="payByrCnt.value" label="支付买家数" min-width="120px" sortable>
			</el-table-column>	
			<el-table-column prop="payRate.value" label="支付转化率" min-width="120px" sortable>
				<template slot-scope="scope">
					{{setPercent(scope.row.payRate.value)}}
				</template>
			</el-table-column>
		</el-table-column>
		<el-table-column label="直通车" >
			<el-table-column prop="ztc.uv.value"  label="访客数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.pv.value" label="浏览量" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.pv.ratio" label="浏览量占比" min-width="120px" sortable>
				<template slot-scope="scope">
					{{setPercent(scope.row.ztc.pv.ratio)}}
				</template>
			</el-table-column>
			<el-table-column prop="ztc.jpSelfUv.value" label="店内跳转人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.jpUv.value" label="跳出本店人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.cltCnt.value" label="收藏人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.crtByrCnt.value" label="下单买家人数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.crtRate.value" label="下单转化率" min-width="120px" sortable>
				<template slot-scope="scope">
					{{setPercent(scope.row.ztc.crtRate.value)}}
				</template>
			</el-table-column>
			<el-table-column prop="ztc.payItmCnt.value" label="支付件数" min-width="120px" sortable>
			</el-table-column>
			<el-table-column prop="ztc.payByrCnt.value" label="支付买家数" min-width="120px" sortable>
			</el-table-column>	
			<el-table-column prop="ztc.payRate.value" label="支付转化率" min-width="120px" sortable>
				<template slot-scope="scope">
					{{setPercent(scope.row.ztc.payRate.value)}}
				</template>
			</el-table-column>
		</el-table-column>
	</el-table>
</div>
`;

gjcfxFirst2SjfxHttp = `
<div >
	<el-dialog width="80%" top="30px" title="关键词数据趋势分析" :visible.sync="innerVisible" append-to-body>
		<div class="gjcfx-first2-sjfx" v-if="innerVisible">
			<div class="gjcfx-page-top">
				<div class="goods-info">
					<div class="img-view">
						<img v-if="userInfo.pic_path" style="margin-bottom: 10px;" :src="userInfo.pic_path" />
					</div>
				</div>
			
				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;">
						<div class="goods-info-title">宝贝信息</div>
						<div class="goods-info-text">
							<div class="goods-info-name">标题：</div>
							<div class="goods-info-value">{{userInfo.title || ''}}</div>
						</div>
					</el-card>
				</div>
			
				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;text-align: start;">
						<div class="goods-info-title">日期</div>
						<el-radio-group v-model="radio" style="margin-bottom: 10px;" @change="getDateRange">
							<el-radio :label="7">最近7天</el-radio>
							<el-radio :label="30">最近30天</el-radio>
							<el-radio label="-1">自定义日期</el-radio>
						</el-radio-group>
						<div class="block">
							<el-date-picker v-model="date" type="daterange" range-separator="至" start-placeholder="开始日期" size="mini"
								value-format="yyyy-MM-dd"
								:picker-options="pickerOptions"
								end-placeholder="结束日期">
							</el-date-picker>
						</div>
					</el-card>
				</div>
			
				<div>
					<el-button type="primary" style="width: 200px;margin-left: 5px;" @click="analyse()">查询</el-button>
				</div>
			</div>
		
		
			<div class="gjcfx-content">
				<div class="gjcfx-content-l">
					<div class="gjcfx-content-l-title">关键词</div>
					<div class="gjcfx-content-l-list">
						<div class="gjcfx-content-l-list-row gg-text-overflow" :class="keywordIndex == index ? 'gjcfx-content-l-list-row-ele': ''"
						v-for="(item,index) in keywordList" :key="index" @click="open(item.pageName.value,index)">{{item.pageName.value}}</div>
					</div>
				</div>
				<div class="gjcfx-content-r">
				 <el-tabs v-model="activeName" type="card" @tab-click="handleClick" v-loading="tabsLoading">
					<el-tab-pane label="关键词趋势" name="1">
						<el-checkbox-group v-model="checkList" @change="groupChange">
						  <el-checkbox label="uv">访客数</el-checkbox>
						  <el-checkbox label="payByrCnt">支付买家数</el-checkbox>
						  <el-checkbox label="cartByrCnt">加购人数</el-checkbox>
						  <el-checkbox label="cltCnt">收藏人数</el-checkbox>
						  <el-checkbox label="payRate">支付转化率</el-checkbox>
						</el-checkbox-group>
						<div class="Echarts-texts">
							<div class="Echarts-title">{{keyword}} - 手淘搜索</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div  id="gjcfxFirst2SjfxEchartsId"  style="width: 95%;height: 200px;margin: 0 auto;"></div>
						<div class="Echarts-texts">
							<div class="Echarts-title">{{keyword}} - 直通车</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="gjcfxFirst2SjfxZtcEchartsId" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="手淘vs直通车" name="2">
						<el-radio-group v-model="checkList1" @change="groupChange1">
							<el-radio label="uv">访客数</el-radio>
							<el-radio label="payByrCnt">支付买家数</el-radio>
							<el-radio label="payItmCnt">支付件数</el-radio>
							<el-radio label="cartByrCnt">加购人数</el-radio>
							<el-radio label="cltCnt">收藏人数</el-radio>
							<el-radio label="payRate">支付转化率</el-radio>
						</el-radio-group>
						<div class="Echarts-texts">
							<div class="Echarts-title">{{keyword}}</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="stVsZtcEchartsId" v-if="activeName == 2" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="市场搜索趋势" name="3">
						<el-button @click="searchAnalyze()" v-if="!ssqsList">查看30天市场搜索趋势</el-button>
						<div class="Echarts-texts" v-if="ssqsList">
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
							<div class="Echarts-title">{{keyword}}</div>
						</div>
						<div id="ssqsEchartsId" v-show="ssqsList" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="关联关键词" name="4">
						<first2-sjfx-xs v-if="activeName == 4" :keyword="keyword" @openQs="open"></first2-sjfx-xs>
					</el-tab-pane>
				  </el-tabs>
				   
				</div>
			</div>
		</div>
	</el-dialog>
</div>
`;


gjcfxFirst2DbfxHttp = `
<div >
	<el-dialog width="80%" top="30px" title="关键词数据对比" :visible.sync="innerVisible" append-to-body>
		<div class="gjcfx-first2-sjfx" v-if="innerVisible">
			<div class="gjcfx-page-top">
				<div class="goods-info">
					<div class="img-view">
						<img v-if="userInfo.pic_path" style="margin-bottom: 10px;" :src="userInfo.pic_path" />
					</div>
				</div>
			
				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;">
						<div class="goods-info-title">宝贝信息</div>
						<div class="goods-info-text">
							<div class="goods-info-name">标题：</div>
							<div class="goods-info-value">{{userInfo.title || ''}}</div>
						</div>
					</el-card>
				</div>
			
				<div class="goods-col">
					<el-card shadow="never" style="min-height: 100px;text-align: start;">
						<div class="goods-info-title">日期</div>
						<el-radio-group v-model="radio" style="margin-bottom: 10px;" @change="getDateRange">
							<el-radio :label="7">最近7天</el-radio>
							<el-radio :label="30">最近30天</el-radio>
							<el-radio label="-1">自定义日期</el-radio>
						</el-radio-group>
						<div class="block">
							<el-date-picker v-model="date" type="daterange" range-separator="至" start-placeholder="开始日期" size="mini"
								value-format="yyyy-MM-dd"
								:picker-options="pickerOptions"
								end-placeholder="结束日期">
							</el-date-picker>
						</div>
					</el-card>
				</div>
			
				<div>
					<el-button type="primary" style="width: 200px;margin-left: 5px;" @click="analyse()">查询</el-button>
				</div>
			</div>
		
		
			<div class="gjcfx-content">
				 <el-tabs v-model="activeName" type="card" @tab-click="handleClick" v-loading="tabsLoading">
					<el-tab-pane label="手淘搜索&数据对比指数" name="1">
						<el-radio-group v-model="checkList1" @change="groupChange1">
							<el-radio label="uv">访客数</el-radio>
							<el-radio label="payByrCnt">支付买家数</el-radio>
							<el-radio label="payItmCnt">支付件数</el-radio>
							<el-radio label="cartByrCnt">加购人数</el-radio>
							<el-radio label="cltCnt">收藏人数</el-radio>
							<el-radio label="payRate">支付转化率</el-radio>
						</el-radio-group>
						<div class="Echarts-texts">
							<div class="Echarts-title">手淘搜索数据对比</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="stEchartsId" style="width: 95%;height: 200px;margin: 0 auto;"></div>
						<div class="Echarts-texts">
							<div class="Echarts-title">直通车数据对比</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="ZtcEchartsId" style="width: 95%;height: 200px;margin: 0 auto;"></div>
					</el-tab-pane>
					<el-tab-pane label="市场搜索趋势对比" name="3">
						<el-button @click="searchAnalyze()" v-if="!ssqsList.length">查看30天市场搜索趋势</el-button>
						<el-radio-group v-model="checkList" @change="groupChange" v-if="ssqsList.length">
							<el-radio label="seIpvUvHits">搜索人数</el-radio>
							<el-radio label="clickHits">点击人数</el-radio>
							<el-radio label="tradeIndex">支付金额</el-radio>
							<el-radio label="clickRate">点击率</el-radio>
							<el-radio label="payConvRate">支付转化率</el-radio>
						</el-radio-group>
						<div class="Echarts-texts" v-if="ssqsList.length">
							<div class="Echarts-title">市场搜索趋势对比</div>
							<div class="Echarts-text">数据来源：参谋数据单品词根分析</div>
						</div>
						<div id="ssqsEchartsId" v-show="ssqsList.length" style="width: 95%;height: 400px;margin: 0 auto;"></div>
					</el-tab-pane>
				  </el-tabs>
			</div>
		</div>
	</el-dialog>
</div>
`;

gjcfxFirst2Http = `
<div class="gjcfx-first2">
	<gjcfx-first2-sjfx ref="gjcfxFirst2Sjfx"></gjcfx-first2-sjfx>
	<div class="gjcfx-first2-content">
		<div class="gjcfx-first2-l">
			<el-card shadow="hover">
			    <div class="keyword">关键词</div>
				<el-input
				  type="textarea"
				  :rows="14"
				  v-model="textarea">
				</el-input>
			</el-card>
			<el-checkbox style="margin-top: 20px;" v-model="radio">精准匹配</el-checkbox>
			<el-button style="margin-top: 20px;" type="danger" @click="sousuo">快速查询</el-button>
		</div>
		<div class="gjcfx-first2-r" >
			<el-table :data="data" style="width: 100%;,min-height: 470px;" height="calc(100vh - 450px)"  @selection-change="handleSelectionChange" size="mini" :cell-style="cellStyle" :header-cell-style="headCellStyle">
				<el-table-column type="index" width="50"></el-table-column>
				<el-table-column type="selection" width="55"></el-table-column>
				<el-table-column label="操作" width="80px">
					<template slot-scope="scope">
						<el-button size="mini" @click="openQs(scope.row.pageName.value,scope.$index)">走势</el-button>
					</template>
				</el-table-column>
				<el-table-column prop="pageName.value" label="关键词" width="150px" sortable>
					<template slot-scope="scope">
						<el-tooltip class="item" effect="dark" :content="scope.row.pageName.value" placement="top-start">
						  <div class="gg-text-overflow" style="width: 120px;">{{scope.row.pageName.value}}</div>
						</el-tooltip>
					</template>
				</el-table-column>
				<el-table-column label="手淘搜索" >
					<el-table-column prop="uv.value"  label="访客数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="pv.value" label="浏览量" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.pv.value ? scope.row.pv.value.toFixed(0) : 0}}
						</template>
					</el-table-column>
					<el-table-column prop="pv.ratio" label="浏览量占比" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="jpUv.value" label="跳出本店人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="cltCnt.value" label="收藏人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="cartByrCnt.value" label="加购人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="crtByrCnt.value" label="下单买家人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="crtRate.value" label="下单转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							{{setPercent(scope.row.crtRate.value)}}
						</template>
					</el-table-column>
					<el-table-column prop="payItmCnt.value" label="支付件数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="payByrCnt.value" label="支付买家数" min-width="120px" sortable>
					</el-table-column>	
					<el-table-column  label="支付转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.uv.value ? setPercent(scope.row.payByrCnt.value / scope.row.uv.value) : ''}}
						</template>
					</el-table-column>
				</el-table-column>
				<el-table-column label="直通车">
					<el-table-column prop="ztc.uv.value"  label="访客数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.pv.value" label="浏览量" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.ztc && scope.row.ztc.pv.value ? scope.row.ztc.pv.value.toFixed(0) : 0}}
						</template>
					</el-table-column>
					<el-table-column prop="ztc.pv.ratio" label="浏览量占比" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.ztc && scope.row.ztc.pv.ratio ? setPercent(scope.row.ztc.pv.ratio) : ''}}
						</template>
					</el-table-column>
					<el-table-column prop="ztc.jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.jpUv.value" label="跳出本店人数" min-width="140px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.cltCnt.value" label="收藏人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.cartByrCnt.value" label="加购人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.crtByrCnt.value" label="下单买家人数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.crtRate.value" label="下单转化率" min-width="140px" sortable>
						<template slot-scope="scope">
							{{scope.row.ztc && scope.row.ztc.crtRate.value ? setPercent(scope.row.ztc.crtRate.value) : 0}}
						</template>
					</el-table-column>
					<el-table-column prop="ztc.payItmCnt.value" label="支付件数" min-width="120px" sortable>
					</el-table-column>
					<el-table-column prop="ztc.payByrCnt.value" label="支付买家数" min-width="120px" sortable>
					</el-table-column>	
					<el-table-column  label="支付转化率" min-width="120px" sortable>
						<template slot-scope="scope">
							{{scope.row.ztc && scope.row.ztc.uv.value ? setPercent(scope.row.ztc.payByrCnt.value / scope.row.ztc.uv.value) : ''}}
						</template>
					</el-table-column>
				</el-table-column>
			</el-table>
		</div>
	</div>
</div>
`;


gjcfxFirst1ZtcHttp = `
<div class="gjcfx-first1-ztc">
<el-table :data="tableData" style="width: 100%" height="calc(100vh - 500px)" size="mini">
				<el-table-column type="index" width="50"></el-table-column>
				<el-table-column prop="pageName.value" label="关键词" width="150px" sortable>
					<template slot-scope="scope">
						<el-tooltip class="item" effect="dark" :content="scope.row.pageName.value" placement="top-start">
						  <div class="gg-text-overflow" style="width: 120px;">{{scope.row.pageName.value}}</div>
						</el-tooltip>
					</template>
				</el-table-column>
				<el-table-column prop="date" label="日期" min-width="200px" sortable>
					<template slot-scope="scope">
						{{dateRange}}
					</template>
				</el-table-column>
				<el-table-column prop="type" label="来源" min-width="120px" sortable>
					<template slot-scope="scope">
						无线
					</template>
				</el-table-column>
				<el-table-column prop="uv.value" label="访客数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="pv.value" label="浏览量" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="pv.ratio" label="浏览量占比" min-width="120px" sortable>
					<template slot-scope="scope">
						{{setPercent(scope.row.pv.ratio)}}
					</template>
				</el-table-column>
				<el-table-column prop="jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
				</el-table-column>
				<el-table-column prop="jpUv.value" label="跳出本店人数" min-width="140px" sortable>
				</el-table-column>
				<el-table-column prop="cltCnt.value" label="收藏人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="cartByrCnt.value" label="加购人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="crtByrCnt.value" label="下单买家人数" min-width="140px" sortable>
				</el-table-column>
				<el-table-column prop="crtRate.value" label="下单转化率" min-width="120px" sortable>
					<template slot-scope="scope">
						{{setPercent(scope.row.crtRate.value)}}
					</template>
				</el-table-column>
				<el-table-column prop="payItmCnt.value" label="支付件数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="payByrCnt.value" label="支付买家数" min-width="120px" sortable>
				</el-table-column>	
				<el-table-column label="支付转化率" min-width="120px" sortable>
				<template slot-scope="scope">
					{{scope.row.uv.value ? setPercent(scope.row.payByrCnt.value / scope.row.uv.value) : ''}}
				</template>
				</el-table-column>
			</el-table>
	
</div>
`;

gjcfxFirst1Http = `
<div class="gjcfx-first1">
	<el-tabs v-model="activeName" >
	    <el-tab-pane label="手淘搜索" name="1" >
			<el-table :data="tableData" style="width: 100%" height="calc(100vh - 500px)" size="mini">
				<el-table-column type="index" width="50"></el-table-column>
				<el-table-column prop="pageName.value" label="关键词" width="150px" sortable>
					<template slot-scope="scope">
						<el-tooltip class="item" effect="dark" :content="scope.row.pageName.value" placement="top-start">
						  <div class="gg-text-overflow" style="width: 120px;">{{scope.row.pageName.value}}</div>
						</el-tooltip>
					</template>
				</el-table-column>
				<el-table-column prop="date" label="日期" min-width="200px" sortable>
					<template slot-scope="scope">
						{{dateRange}}
					</template>
				</el-table-column>
				<el-table-column prop="type" label="来源" min-width="120px" sortable>
					<template slot-scope="scope">
						无线
					</template>
				</el-table-column>
				<el-table-column prop="uv.value" label="访客数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="pv.value" label="浏览量" min-width="120px" sortable>
					<template slot-scope="scope">
						{{scope.row.pv.value ? scope.row.pv.value.toFixed(0) : 0}}
					</template>
				</el-table-column>
				<el-table-column prop="pv.ratio" label="浏览量占比" min-width="120px" sortable>
					<template slot-scope="scope">
						{{setPercent(scope.row.pv.ratio)}}
					</template>
				</el-table-column>
				<el-table-column prop="jpSelfUv.value" label="店内跳转人数" min-width="140px" sortable>
				</el-table-column>
				<el-table-column prop="jpUv.value" label="跳出本店人数" min-width="140px" sortable>
				</el-table-column>
				<el-table-column prop="cltCnt.value" label="收藏人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="cartByrCnt.value" label="加购人数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="crtByrCnt.value" label="下单买家人数" min-width="140px" sortable>
				</el-table-column>
				<el-table-column prop="crtRate.value" label="下单转化率" min-width="120px" sortable>
					<template slot-scope="scope">
						{{setPercent(scope.row.crtRate.value)}}
					</template>
				</el-table-column>
				<el-table-column prop="payItmCnt.value" label="支付件数" min-width="120px" sortable>
				</el-table-column>
				<el-table-column prop="payByrCnt.value" label="支付买家数" min-width="120px" sortable>
				</el-table-column>	
				<el-table-column  label="支付转化率" min-width="120px" sortable>
					<template slot-scope="scope">
						{{scope.row.uv.value ? setPercent(scope.row.payByrCnt.value / scope.row.uv.value) : ''}}
					</template>
				</el-table-column>
			</el-table>
		</el-tab-pane>
	    <el-tab-pane label="直通车" name="2">
			<gjcfx-first1-ztc ref="gjcfxFirst1Ztc" @updList="updList"></gjcfx-first1-ztc>
		</el-tab-pane>
	  </el-tabs>
	
</div>
`;


