function feedbackInit(){
	$('.fb-finish').hide();
	$('.fb-box').hide();
	$('#fb-input2').hide();
	$('#fb-input1').show();
	$('#fb-checkbox').attr('checked',false);
	$("#fb-context").val("");
	$("#fb-error").hide();
}

function submitFeedback(){
	$("#fb-error").hide();
	var context = $("#fb-context").val();
	var fbsender = $("#fb-sender").val();
	var fbchecked = $("#fb-checkbox").attr("checked");
	var isEmail = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(fbsender);
	var isQQ = /^[0-9]+$/.test(fbsender);

	if(fbchecked && fbsender == ''){
		$("#fb-error").html("请输入您的邮箱或者QQ。");
		$("#fb-error").show();
		$("#fb-sender").select();
		return false;
	}else if(fbchecked && !(isEmail || isQQ)){
		$("#fb-error").html("请输入正确的邮箱或者QQ。");
		$("#fb-error").show();
		$("#fb-sender").select();
		return false;
	}else if(context == ''){
		$("#fb-error").html("请输入您的建议。");
		$("#fb-error").show();
		$("#fb-context").select();
		return false;
	}else if(context.length < 10){
		$("#fb-error").html("填写的建议请不少于10个字。");
		$("#fb-error").show();
		$("#fb-context").select();
		return false;
	}else{
		
		var pageUrl = window.location.href;
		var frame = $("<iframe width=\"0\" height=\"0\" frameborder=\"0\" scrolling=\"0\"></iframe>");
		var url = "//www.trackingmore.com/mailsend.php?context=" + encodeURIComponent(encodeURIComponent(context)) + "&sender=" + ((fbchecked&&isEmail)?fbsender:"") + "&fqq=" + ((fbchecked&&isQQ)?fbsender:"")+"&pageurl="+pageUrl;
		frame.appendTo('body');  
		frame.attr("src", url);
		frame.load(function(){
			$('.fb-box').hide();
			$('.fb-finish').show();
		});
	}
}

function clearConnector(){
    $('#fb-input2').hide();
	$('#fb-input1').show();
	$('#fb-checkbox').attr('checked',false);
	return false;
}

function gototop(){
	acceleration = 0.3;
	time = 15;
	var x=0,y=0;

	if (document.documentElement) {
	   x = document.documentElement.scrollLeft || 0;
	   y = document.documentElement.scrollTop  || 0;
	}

	var speed = 1 + acceleration;
	window.scrollTo(x, Math.floor(y / speed));
	if(y > 0) {
		var invokeFunction = "gototop()";
		window.setTimeout(invokeFunction, time);
	}
}

function gotobottom(){
	window.scrollTo(document.documentElement.scrollLeft, document.documentElement.scrollHeight);
}

// $(function(){
	// $(".menu-top").mouseleave(function(){
		// $("#moreList").hide();
		// $("#serviceList").hide(); 
		// $(".menu-top").find(".tab-link").removeClass("link-open");
	// });
	// $("#serviceList").mouseleave(function(){
		// $(this).hide();
		// $("#serviceLink").removeClass("link-open");
	// }).delegate("a", "click", function(){
		// $("#serviceList").hide();
		// $("#serviceLink").removeClass("link-open");
	// });
	// $("#serviceLink").mouseenter(function(){
		// $("#moreList").hide();
		// $("#serviceList").show(); 
		// $(".menu-top").find(".tab-link").removeClass("link-open");
		// $(this).addClass("link-open");
	// });

// });

$(function(){
	$("#serviceList").mouseleave(function(){
		$(this).hide();
		$("#serviceLink").removeClass("link-open");
	}).delegate("a", "click", function(){
		$("#serviceList").hide();
		$("#serviceLink").removeClass("link-open");
	});
	$("#serviceLink").mouseenter(function(){
		$("#serviceList").show(); 
		$(".menu-top").find(".tab-link").removeClass("link-open");
		$(this).addClass("link-open");
	});
	$(".service-tab").mouseleave(function(){
		$("#serviceList").hide();
	});
});


$(function(){
	$("#serviceLists").mouseleave(function(){
		$(this).hide();
		$("#serviceLinks").removeClass("link-open");
	}).delegate("a", "click", function(){
		$("#serviceLists").hide();
		$("#serviceLinks").removeClass("link-open");
	});
	$("#serviceLinks").mouseenter(function(){
		$("#serviceLists").show(); 
		$(".menu-top").find(".tab-link").removeClass("link-open");
		$(this).addClass("link-open");
	});
	$(".service-tab").mouseleave(function(){
		$("#serviceLists").hide();
	});
});

function submitThisForm(obj) {

	//var $frm = $(obj).parent('form');
	var $frm = $(obj).closest("form");
	var numbers = $.trim($frm.find("textarea").val());
	if (numbers == "") {
		alert(LC.NumbersRequired);
		return
	}
	var nums = [],
		ignoreNums = [],
		re = /^[A-Za-z0-9-]+$/,
		lines = numbers.split("\n");
		

	//以下是处理IE中indexOf不兼容的定义方法
	if(!Array.indexOf){
		Array.prototype.indexOf = function(obj){
			for(var i=0; i<this.length; i++){
				if(this[i]==obj){
					return i;
				}
			}
			return -1;
		}
	}

	for (var i = 0, sum = 0; i < lines.length; ++i) {
		var line = $.trim(lines[i]).toUpperCase();
		if (!re.test(line) || nums.indexOf(line) > 0 || ignoreNums.indexOf(line) > 0) {
			continue
		}
		if (++sum <= 40) {
			nums.push(line)
		} else {
			ignoreNums.push(line)
		}
	}
	if (nums.length == 0) {
		alert(LC.NumbersRequired);
		return
	}
	function doSumbit() {
		var target = $frm.attr("target");
		var express = $frm.children("input[name='express']").val();
		var lang = $frm.children("input[name='lang']").val();
		var action = '//track.trackingmore.com/'+express+'/'+lang+'-'+nums.join(",")+'.html';
		var $frm2 = $('<form method="get" action="' + action + '" target="' + target + '"></form>').appendTo("body");
		$frm2.submit();
		$frm2.remove()
	}
	if (ignoreNums.length > 0) {
		$.confirm(null, LC.NumbersOverflow + "<br/>" + ignoreNums.join("<br/>"), function(dlg, result) {
			dlg.hide();
			if (result != "yes") {
				return
			}
			doSumbit()
		})
	} else {
		doSumbit()
	}
}

function submitThisFormNew(obj) {

	//var $frm = $(obj).parent('form');
	var $frm = $(obj).closest("form");
	var numbers = $.trim($("#tracknumber").val());
	if (numbers == "") {
		alert(LC.NumbersRequired);
		return
	}
	var nums = [],
		ignoreNums = [],
		re = /^[A-Za-z0-9-]+$/,
		lines = numbers.split("\n");
		

	//以下是处理IE中indexOf不兼容的定义方法
	if(!Array.indexOf){
		Array.prototype.indexOf = function(obj){
			for(var i=0; i<this.length; i++){
				if(this[i]==obj){
					return i;
				}
			}
			return -1;
		}
	}

	for (var i = 0, sum = 0; i < lines.length; ++i) {
		var line = $.trim(lines[i]).toUpperCase();
		if (!re.test(line) || nums.indexOf(line) > 0 || ignoreNums.indexOf(line) > 0) {
			continue
		}
		if (++sum <= 40) {
			nums.push(line)
		} else {
			ignoreNums.push(line)
		}
	}
	if (nums.length == 0) {
		alert(LC.NumbersRequired);
		return
	}
	function doSumbit() {
		var target = $frm.attr("target");
		var express = $frm.children("input[name='express']").val();
		var lang = $frm.children("input[name='lang']").val();
		var action = '//track.trackingmore.com/'+express+'/'+lang+'-'+nums.join(",")+'.html';
		var $frm2 = $('<form method="get" action="' + action + '" target="' + target + '"></form>').appendTo("body");
		$frm2.submit();
		$frm2.remove()
	}
	if (ignoreNums.length > 0) {
		$.confirm(null, LC.NumbersOverflow + "<br/>" + ignoreNums.join("<br/>"), function(dlg, result) {
			dlg.hide();
			if (result != "yes") {
				return
			}
			doSumbit()
		})
	} else {
		doSumbit()
	}
}


function submitThisFormNewtTackingpage(obj) {

	//var $frm = $(obj).parent('form');
	var $frm = $(obj).closest("form");
	var numbers = $.trim($("#tracknumber").val());
	if (numbers == "") {
		alert(LC.NumbersRequired);
		return
	}
	var nums = [],
		ignoreNums = [],
		re = /^[A-Za-z0-9-]+$/,
		lines = numbers.split("\n");
		

	//以下是处理IE中indexOf不兼容的定义方法
	if(!Array.indexOf){
		Array.prototype.indexOf = function(obj){
			for(var i=0; i<this.length; i++){
				if(this[i]==obj){
					return i;
				}
			}
			return -1;
		}
	}

	for (var i = 0, sum = 0; i < lines.length; ++i) {
		var line = $.trim(lines[i]).toUpperCase();
		if (!re.test(line) || nums.indexOf(line) > 0 || ignoreNums.indexOf(line) > 0) {
			continue
		}
		if (++sum <= 40) {
			nums.push(line)
		} else {
			ignoreNums.push(line)
		}
	}
	if (nums.length == 0) {
		alert(LC.NumbersRequired);
		return
	}
	
	function doSumbit() {
		var target = $frm.attr("target");
		var lang = $frm.children("input[name='lang']").val();
		var url = $frm.children("input[name='url']").val();
		var action = '//'+url+'/'+lang+'/'+nums.join(",");
		var $frm2 = $('<form method="get" action="' + action + '" target="' + target + '"></form>').appendTo("body");
		$frm2.submit();
		$frm2.remove()
	}
	if (ignoreNums.length > 0) {
		$.confirm(null, LC.NumbersOverflow + "<br/>" + ignoreNums.join("<br/>"), function(dlg, result) {
			dlg.hide();
			if (result != "yes") {
				return
			}
			doSumbit()
		})
	} else {
		doSumbit()
	}
}
function submitThisFormNewtTackingpageOther(obj) {
	//var $frm = $(obj).parent('form');
	var $frm = $(obj).closest("form");
	var numbers = $.trim($("#tracknumber").val());
	if (numbers == "") {
		alert(LC.NumbersRequired);
		return
	}
	var nums = [],
		ignoreNums = [],
		re = /^[A-Za-z0-9-]+$/,
		lines = numbers.split("\n");
		

	//以下是处理IE中indexOf不兼容的定义方法
	if(!Array.indexOf){
		Array.prototype.indexOf = function(obj){
			for(var i=0; i<this.length; i++){
				if(this[i]==obj){
					return i;
				}
			}
			return -1;
		}
	}

	for (var i = 0, sum = 0; i < lines.length; ++i) {
		var line = $.trim(lines[i]).toUpperCase();
		if (!re.test(line) || nums.indexOf(line) > 0 || ignoreNums.indexOf(line) > 0) {
			continue
		}
		if (++sum <= 40) {
			nums.push(line)
		} else {
			ignoreNums.push(line)
		}
	}
	if (nums.length == 0) {
		alert(LC.NumbersRequired);
		return
	}
	
	function doSumbitOther() {
		// HISTORY_URL	= "<?php echo $HISTORY_URL ?>";
		// console.log(HISTORY_URL);
		var url = $frm.children("input[name='url']").val();
		var lang = $frm.children("input[name='lang']").val();
		var urls = '//'+url+'/'+lang+'/'+nums.join(",");
		$.get(urls, function(data){
		    // $(".jumbotron").css('display','none');
		    // console.log(data);
		    var oldHTML=document.getElementsByTagName('html')[0].innerHTML;
		    var newHTML=document.getElementsByTagName('html')[0].innerHTML;
		    document.getElementsByTagName('html')[0].innerHTML=data;
		    var head= document.getElementsByTagName('head')[0];
			var script= document.createElement('script');
			script.type= 'text/javascript';
			script.onload = script.onreadystatechange = function() {
			if (!this.readyState || this.readyState === "loaded" || this.readyState === "complete" ) {
			// Handle memory leak in IE
			script.onload = script.onreadystatechange = null;
			} };
			script.src= '//s.trackingmore.com/??template1.js?time=20171016';
			head.appendChild(script); 
		  });
		var state = {
			title: 123,
			url: urls,
			otherkey: 123
		};
		window.history.pushState(state, document.title, urls);
		window.history.replaceState(state, document.title, "https:"+urls);
	}
	if (ignoreNums.length > 0) {
		$.confirm(null, LC.NumbersOverflow + "<br/>" + ignoreNums.join("<br/>"), function(dlg, result) {
			dlg.hide();
			if (result != "yes") {
				return
			}
			doSumbitOther()
		})
	} else {
		doSumbitOther()
	}
}

function submitSingleTrackForm(obj) {
	var $frm = $(obj).closest("form");
	var numbers = $.trim($("#tracknumber").val());
	numbers = numbers.replace(/\s+/g,"");  
	re = /^[A-Za-z0-9-_]{4,}$/;
	if (numbers == "" || !re.test(numbers)) {
		alert(LC.NumbersRequired);
		return
	}
	
	function doSumbit() {
		var target = $frm.attr("target");
		var myDate = new Date();
		var s=myDate.getSeconds();
		var target = s;
	
		var lang = $("#Lang").val();
		var action = '//www.trackingmore.com/track/'+lang+'/'+numbers;
		var $frm2 = $('<form method="post" action="' + action + '" target="' + target + '"></form>').appendTo("body");
		$frm2.submit();
		$frm2.remove()
	}
	doSumbit()
}

function EmailSubscribeSet(obj) {
	var $frm = $(obj).closest("tbody");
	var express = $frm.attr("expresscode");
	var id = $frm.attr("id");
	var track_number = $("#"+id+" tr td.s-num p b").text();
	$("#jsTrkAlerts").show();
	/*$("#express p").html(express);
	$("#track_number p").html(track_number);*/
}




function critique_demo(obj) {
	var $frm = $(obj).closest("tbody");
	var express = $frm.attr("expresscode");
	
	var language = $("#langkey").val();
	$('form[id=review]').attr('action','//www.trackingmore.com/evaluate-'+express+'/'+language+'.html');
	$("#complany_code_text").val(express);
	var id = $frm.attr("id");
	var track_number = $("#"+id+" tr td.s-num p b").text();

	var newTelVal = '';
	if(track_number.length>0){
		for(var i = 0; i < track_number.length; i++){
            if(i < 3 || i >= track_number.length-3){
                newTelVal += track_number[i];
            }else{
                newTelVal += '*';
            }
        }
	}
	var statu = $("#"+id+" tr td.s-packState div").text();
	$("#critique").show();
	$("#headline").val(newTelVal+' '+statu);
	
}


function critique_demo_t(obj) {
	var $frm = $(obj).closest("tbody");
	var express = $frm.attr("expresscode");
	
	var language = $("#langkey").val();
	$('form[id=review]').attr('action','//www.trackingmore.com/evaluate-'+express+'/'+language+'.html');
	$("#complany_code_text").val(express);
	var id = $frm.attr("id");
	var track_number = $(".s-num b").text();
	var newTelVal = '';
	if(track_number.length>0){
		for(var i = 0; i < track_number.length; i++){
            if(i < 3 || i >= track_number.length-3){
                newTelVal += track_number[i];
            }else{
                newTelVal += '*';
            }
        }
	}
	var statu = $(".s-packState div").text();
	$("#critique").show();
	$("#headline").val(newTelVal+' '+statu);
	
}

function  submitAdminSingleTrackForm(obj){ 
	var $frm = $(obj).closest("form");
	$frm.submit();
}

$(document).ready(function() {
    jQuery.jqtab = function(tabtit,tabcon) {
        $(tabtit+" li").click(function() {
            $(tabtit+" li").removeClass("thistab");
            $(this).addClass("thistab");
            $(tabcon).hide();
            var activeTab = $(this).find("a").attr("tab");
            $("#"+activeTab).show();
            return false;
        });
        
    };
    $.jqtab("#tabs",".tab_cons");
    
});




