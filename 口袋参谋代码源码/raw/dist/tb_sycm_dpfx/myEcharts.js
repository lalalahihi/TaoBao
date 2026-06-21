EchartsBbbgfxSjfx = {
	// 绘制图表
	open : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart1(data,items,checkList,EchartsId);
		}, 200)
	},
	openStVsZtc : function(data1,data2,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart2(data1,data2,items,checkList,EchartsId);
		}, 200)
	},
	// 30天搜索趋势
	openSsqs : function(data,items,EchartsId) {
		setTimeout(() => {
			this.Chart3(data,items,EchartsId);
		}, 200)
	},
	ChartTool1 : function(data,items,checkList,EchartsId) {
		let series = [];
		let legendData = [];
		if(checkList.findIndex(item => item == 'uv') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['uv'].value)
			})
			series.push({
			  name:'访客数',
			  data:seriesData,
			  type: 'line',
			})
			
			legendData.push('访客数');
		}
		if(checkList.findIndex(item => item == 'payByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payByrCnt'].value)
			})
			series.push({
				name:'支付买家数',
				data:seriesData,
				type: 'line',
			})
			legendData.push('支付买家数');
		}
		if(checkList.findIndex(item => item == 'cartByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cartByrCnt'].value)
			})
			series.push({
			  name:'加购人数',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('加购人数');
		}
		if(checkList.findIndex(item => item == 'cltCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cltCnt'].value)
			})
			series.push({
			 name:'收藏人数',
			 data:seriesData,
			 type: 'line',
			})
			legendData.push('收藏人数');
		}
		if(checkList.findIndex(item => item == 'payRate') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payRate'].value)
			})
			series.push({
			  name:'转化率',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('转化率');
		}
		
		return {series,legendData};
	},
	
	Chart1 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool1(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	ChartTool2 : function(data1,data2,items,checkList,EchartsId) {
		let series = [
			{
			  name:'手淘搜索',
			  data:[],
			  type: 'line',
			},
			{
			  name:'直通车',
			  data:[],
			  type: 'line',
			}
		];
		
		data1.forEach(res => {
			series[0].data.push(res[checkList].value);
		})
		data2.forEach(res => {
			series[1].data.push(res[checkList].value);
		})
		return series;
	},
	
	Chart2 : function(data1,data2,items,checkList,EchartsId) {
		let series = this.ChartTool2(data1,data2,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['手淘搜索','直通车']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	Chart3 : function(data,items,EchartsId) {
		let series = [
			{
			  name:'搜索人数',
			  data:data.self.seIpvUvHits,
			  type: 'line',
			},
			{
			  name:'点击人数',
			  data:data.self.clickHits,
			  type: 'line',
			},
			{
			  name:'支付金额',
			  data:data.self.tradeIndex,
			  type: 'line',
			},
			{
			  name:'点击率',
			  data:data.self.clickRate,
			  type: 'line',
			},
			{
			  name:'支付转化率',
			  data:data.self.payConvRate,
			  type: 'line',
			},
			
		];
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['搜索人数','点击人数','支付金额','点击率','支付转化率']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	
	
}



EchartsFirst4Sjfx = {
	// 绘制图表
	open : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart1(data,items,checkList,EchartsId);
		}, 200)
	},
	openStVsZtc : function(data1,data2,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart2(data1,data2,items,checkList,EchartsId);
		}, 200)
	},
	// 30天搜索趋势
	openSsqs : function(data,items,EchartsId) {
		setTimeout(() => {
			this.Chart3(data,items,EchartsId);
		}, 200)
	},
	ChartTool1 : function(data,items,checkList,EchartsId) {
		let series = [];
		let legendData = [];
		if(checkList.findIndex(item => item == 'uv') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['uv'].value)
			})
			series.push({
			  name:'访客数',
			  data:seriesData,
			  type: 'line',
			})
			
			legendData.push('访客数');
		}
		if(checkList.findIndex(item => item == 'payByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payByrCnt'].value)
			})
			series.push({
				name:'支付买家数',
				data:seriesData,
				type: 'line',
			})
			legendData.push('支付买家数');
		}
		if(checkList.findIndex(item => item == 'cartByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cartByrCnt'].value)
			})
			series.push({
			  name:'加购人数',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('加购人数');
		}
		if(checkList.findIndex(item => item == 'cltCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cltCnt'].value)
			})
			series.push({
			 name:'收藏人数',
			 data:seriesData,
			 type: 'line',
			})
			legendData.push('收藏人数');
		}
		if(checkList.findIndex(item => item == 'payRate') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payRate'].value)
			})
			series.push({
			  name:'转化率',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('转化率');
		}
		
		return {series,legendData};
	},
	
	Chart1 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool1(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	ChartTool2 : function(data1,data2,items,checkList,EchartsId) {
		let series = [
			{
			  name:'手淘搜索',
			  data:[],
			  type: 'line',
			},
			{
			  name:'直通车',
			  data:[],
			  type: 'line',
			}
		];
		
		data1.forEach(res => {
			series[0].data.push(res[checkList].value);
		})
		data2.forEach(res => {
			series[1].data.push(res[checkList].value);
		})
		return series;
	},
	
	Chart2 : function(data1,data2,items,checkList,EchartsId) {
		let series = this.ChartTool2(data1,data2,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['手淘搜索','直通车']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	Chart3 : function(data,items,EchartsId) {
		let series = [
			{
			  name:'搜索人数',
			  data:data.self.seIpvUvHits,
			  type: 'line',
			},
			{
			  name:'点击人数',
			  data:data.self.clickHits,
			  type: 'line',
			},
			{
			  name:'支付金额',
			  data:data.self.tradeIndex,
			  type: 'line',
			},
			{
			  name:'点击率',
			  data:data.self.clickRate,
			  type: 'line',
			},
			{
			  name:'支付转化率',
			  data:data.self.payConvRate,
			  type: 'line',
			},
			
		];
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['搜索人数','点击人数','支付金额','点击率','支付转化率']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	
	
}


EchartsFirst4 = {
	// 绘制图表
	open : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart1(data,items,checkList,EchartsId);
		}, 200)
	},
	openStVsZtc : function(data1,data2,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart2(data1,data2,items,checkList,EchartsId);
		}, 200)
	},
	// 30天搜索趋势
	openSsqs : function(data,items,EchartsId) {
		setTimeout(() => {
			this.Chart3(data,items,EchartsId);
		}, 200)
	},
	ChartTool1 : function(data,items,checkList,EchartsId) {
		let series = [];
		let legendData = [];
		if(checkList.findIndex(item => item == 'uv') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['uv'].value)
			})
			series.push({
			  name:'访客数',
			  data:seriesData,
			  type: 'line',
			})
			
			legendData.push('访客数');
		}
		if(checkList.findIndex(item => item == 'payByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payByrCnt'].value)
			})
			series.push({
				name:'支付买家数',
				data:seriesData,
				type: 'line',
			})
			legendData.push('支付买家数');
		}
		if(checkList.findIndex(item => item == 'cartByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cartByrCnt'].value)
			})
			series.push({
			  name:'加购人数',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('加购人数');
		}
		if(checkList.findIndex(item => item == 'cltCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cltCnt'].value)
			})
			series.push({
			 name:'收藏人数',
			 data:seriesData,
			 type: 'line',
			})
			legendData.push('收藏人数');
		}
		if(checkList.findIndex(item => item == 'payRate') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				let payRate = item.uv.value ? (item.payByrCnt.value / item.uv.value).toFixed(2) : 0
				seriesData.push(payRate)
			})
			series.push({
			  name:'转化率',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('转化率');
		}
		
		return {series,legendData};
	},
	
	Chart1 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool1(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	ChartTool2 : function(data1,data2,items,checkList,EchartsId) {
		let series = [
			{
			  name:'手淘搜索',
			  data:[],
			  type: 'line',
			},
			{
			  name:'直通车',
			  data:[],
			  type: 'line',
			}
		];
		if(checkList == 'payRate') {
			data1.forEach(item => {
				let payRate = item.uv.value ? (item.payByrCnt.value / item.uv.value).toFixed(2) : 0
				series[0].data.push(payRate);
			})
			data2.forEach(item => {
				let payRate = item.uv.value ? (item.payByrCnt.value / item.uv.value).toFixed(2) : 0
				series[1].data.push(payRate);
			})
		}else{
			data1.forEach(res => {
				series[0].data.push(res[checkList].value);
			})
			data2.forEach(res => {
				series[1].data.push(res[checkList].value);
			})
		}
		
		return series;
	},
	
	Chart2 : function(data1,data2,items,checkList,EchartsId) {
		let series = this.ChartTool2(data1,data2,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['手淘搜索','直通车']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	Chart3 : function(data,items,EchartsId) {
		let series = [
			{
			  name:'搜索人数',
			  data:data.self.seIpvUvHits,
			  type: 'line',
			},
			{
			  name:'点击人数',
			  data:data.self.clickHits,
			  type: 'line',
			},
			{
			  name:'支付金额',
			  data:data.self.tradeIndex,
			  type: 'line',
			},
			{
			  name:'点击率',
			  data:data.self.clickRate,
			  type: 'line',
			},
			{
			  name:'支付转化率',
			  data:data.self.payConvRate,
			  type: 'line',
			},
			
		];
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['搜索人数','点击人数','支付金额','点击率','支付转化率']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	
	
}

EchartsFirst2Sjfx = {
	// 绘制图表
	open : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart1(data,items,checkList,EchartsId);
		}, 200)
	},
	openStVsZtc : function(data1,data2,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart2(data1,data2,items,checkList,EchartsId);
		}, 200)
	},
	// 30天搜索趋势
	openSsqs : function(data,items,EchartsId) {
		setTimeout(() => {
			this.Chart3(data,items,EchartsId);
		}, 200)
	},
	ChartTool1 : function(data,items,checkList,EchartsId) {
		let series = [];
		let legendData = [];
		if(checkList.findIndex(item => item == 'uv') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['uv'].value)
			})
			series.push({
			  name:'访客数',
			  data:seriesData,
			  type: 'line',
			})
			
			legendData.push('访客数');
		}
		if(checkList.findIndex(item => item == 'payByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payByrCnt'].value)
			})
			series.push({
				name:'支付买家数',
				data:seriesData,
				type: 'line',
			})
			legendData.push('支付买家数');
		}
		if(checkList.findIndex(item => item == 'cartByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cartByrCnt'].value)
			})
			series.push({
			  name:'加购人数',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('加购人数');
		}
		if(checkList.findIndex(item => item == 'cltCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cltCnt'].value)
			})
			series.push({
			 name:'收藏人数',
			 data:seriesData,
			 type: 'line',
			})
			legendData.push('收藏人数');
		}
		if(checkList.findIndex(item => item == 'payRate') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payRate'].value)
			})
			series.push({
			  name:'转化率',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('转化率');
		}
		
		return {series,legendData};
	},
	
	Chart1 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool1(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	ChartTool2 : function(data1,data2,items,checkList,EchartsId) {
		let series = [
			{
			  name:'手淘搜索',
			  data:[],
			  type: 'line',
			},
			{
			  name:'直通车',
			  data:[],
			  type: 'line',
			}
		];
		
		data1.forEach(res => {
			series[0].data.push(res[checkList].value);
		})
		data2.forEach(res => {
			series[1].data.push(res[checkList].value);
		})
		return series;
	},
	
	Chart2 : function(data1,data2,items,checkList,EchartsId) {
		let series = this.ChartTool2(data1,data2,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['手淘搜索','直通车']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	Chart3 : function(data,items,EchartsId) {
		let series = [
			{
			  name:'搜索人数',
			  data:data.self.seIpvUvHits,
			  type: 'line',
			},
			{
			  name:'点击人数',
			  data:data.self.clickHits,
			  type: 'line',
			},
			{
			  name:'支付金额',
			  data:data.self.tradeIndex,
			  type: 'line',
			},
			{
			  name:'点击率',
			  data:data.self.clickRate,
			  type: 'line',
			},
			{
			  name:'支付转化率',
			  data:data.self.payConvRate,
			  type: 'line',
			},
			
		];
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: ['搜索人数','点击人数','支付金额','点击率','支付转化率']
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	
	
}


EchartsFirst2Dbfx = {
	// 绘制图表
	open : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart1(data,items,checkList,EchartsId);
		}, 200)
	},
	openStVsZtc : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart2(data,items,checkList,EchartsId);
		}, 200)
	},
	// 30天搜索趋势
	openSsqs : function(data,items,checkList,EchartsId) {
		setTimeout(() => {
			this.Chart3(data,items,checkList,EchartsId);
		}, 200)
	},
	ChartTool1 : function(data,items,checkList,EchartsId) {
		let series = [];
		let legendData = [];
		if(checkList.findIndex(item => item == 'uv') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['uv'].value)
			})
			series.push({
			  name:'访客数',
			  data:seriesData,
			  type: 'line',
			})
			
			legendData.push('访客数');
		}
		if(checkList.findIndex(item => item == 'payByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payByrCnt'].value)
			})
			series.push({
				name:'支付买家数',
				data:seriesData,
				type: 'line',
			})
			legendData.push('支付买家数');
		}
		if(checkList.findIndex(item => item == 'cartByrCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cartByrCnt'].value)
			})
			series.push({
			  name:'加购人数',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('加购人数');
		}
		if(checkList.findIndex(item => item == 'cltCnt') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['cltCnt'].value)
			})
			series.push({
			 name:'收藏人数',
			 data:seriesData,
			 type: 'line',
			})
			legendData.push('收藏人数');
		}
		if(checkList.findIndex(item => item == 'payRate') != '-1') {
			let seriesData = [];
			data.forEach(item => {
				seriesData.push(item['payRate'].value)
			})
			series.push({
			  name:'转化率',
			  data:seriesData,
			  type: 'line',
			})
			legendData.push('转化率');
		}
		
		return {series,legendData};
	},
	
	Chart1 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool1(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	ChartTool2 : function(data,items,checkList,EchartsId) {
		let arr = data[0];
		let series = [];
		let legendData = [];
		arr.forEach(item => {
			legendData.push(item.pageName.value)
			series.push({
			  name:item.pageName.value,
			  data:[],
			  type: 'line',
			})
		})
		
		series.forEach((item,index) => {
			data.forEach(a => {
				item.data.push(a[index][checkList].value)
			})
		})
		return {series,legendData};
	},
	
	Chart2 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool2(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	ChartTool3 : function(data,items,checkList,EchartsId) {
		let series = [];
		let legendData = [];
		data.forEach(item => {
			legendData.push(item.self.keyword )
			series.push({
			  name:item.self.keyword,
			  data:[],
			  type: 'line',
			})
		})
		
		series.forEach((item,index) => {
			item.data = data[index].self[checkList]
		})
		return {series,legendData};
	},
	Chart3 : function(data,items,checkList,EchartsId) {
		let {series,legendData} = this.ChartTool3(data,items,checkList,EchartsId);
		option = {
		  tooltip: {
			trigger: 'axis'
		  },
		  legend: {
			data: legendData
		  },
		  xAxis: {
		    type: 'category',
		    data: items
		  },
		  yAxis: {
		    type: 'value'
		  },
		  series: series
		};
		var myChart = echarts.init(document.getElementById(EchartsId));//修改日限额
		myChart.clear();
		option && myChart.setOption(option);
	},
	
	
	
}