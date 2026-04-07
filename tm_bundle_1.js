!function(a){"use strict";function b(a,b){var c=(65535&a)+(65535&b),d=(a>>16)+(b>>16)+(c>>16);return d<<16|65535&c}function c(a,b){return a<<b|a>>>32-b}function d(a,d,e,f,g,h){return b(c(b(b(d,a),b(f,h)),g),e)}function e(a,b,c,e,f,g,h){return d(b&c|~b&e,a,b,f,g,h)}function f(a,b,c,e,f,g,h){return d(b&e|c&~e,a,b,f,g,h)}function g(a,b,c,e,f,g,h){return d(b^c^e,a,b,f,g,h)}function h(a,b,c,e,f,g,h){return d(c^(b|~e),a,b,f,g,h)}function i(a,c){a[c>>5]|=128<<c%32,a[(c+64>>>9<<4)+14]=c;var d,i,j,k,l,m=1732584193,n=-271733879,o=-1732584194,p=271733878;for(d=0;d<a.length;d+=16)i=m,j=n,k=o,l=p,m=e(m,n,o,p,a[d],7,-680876936),p=e(p,m,n,o,a[d+1],12,-389564586),o=e(o,p,m,n,a[d+2],17,606105819),n=e(n,o,p,m,a[d+3],22,-1044525330),m=e(m,n,o,p,a[d+4],7,-176418897),p=e(p,m,n,o,a[d+5],12,1200080426),o=e(o,p,m,n,a[d+6],17,-1473231341),n=e(n,o,p,m,a[d+7],22,-45705983),m=e(m,n,o,p,a[d+8],7,1770035416),p=e(p,m,n,o,a[d+9],12,-1958414417),o=e(o,p,m,n,a[d+10],17,-42063),n=e(n,o,p,m,a[d+11],22,-1990404162),m=e(m,n,o,p,a[d+12],7,1804603682),p=e(p,m,n,o,a[d+13],12,-40341101),o=e(o,p,m,n,a[d+14],17,-1502002290),n=e(n,o,p,m,a[d+15],22,1236535329),m=f(m,n,o,p,a[d+1],5,-165796510),p=f(p,m,n,o,a[d+6],9,-1069501632),o=f(o,p,m,n,a[d+11],14,643717713),n=f(n,o,p,m,a[d],20,-373897302),m=f(m,n,o,p,a[d+5],5,-701558691),p=f(p,m,n,o,a[d+10],9,38016083),o=f(o,p,m,n,a[d+15],14,-660478335),n=f(n,o,p,m,a[d+4],20,-405537848),m=f(m,n,o,p,a[d+9],5,568446438),p=f(p,m,n,o,a[d+14],9,-1019803690),o=f(o,p,m,n,a[d+3],14,-187363961),n=f(n,o,p,m,a[d+8],20,1163531501),m=f(m,n,o,p,a[d+13],5,-1444681467),p=f(p,m,n,o,a[d+2],9,-51403784),o=f(o,p,m,n,a[d+7],14,1735328473),n=f(n,o,p,m,a[d+12],20,-1926607734),m=g(m,n,o,p,a[d+5],4,-378558),p=g(p,m,n,o,a[d+8],11,-2022574463),o=g(o,p,m,n,a[d+11],16,1839030562),n=g(n,o,p,m,a[d+14],23,-35309556),m=g(m,n,o,p,a[d+1],4,-1530992060),p=g(p,m,n,o,a[d+4],11,1272893353),o=g(o,p,m,n,a[d+7],16,-155497632),n=g(n,o,p,m,a[d+10],23,-1094730640),m=g(m,n,o,p,a[d+13],4,681279174),p=g(p,m,n,o,a[d],11,-358537222),o=g(o,p,m,n,a[d+3],16,-722521979),n=g(n,o,p,m,a[d+6],23,76029189),m=g(m,n,o,p,a[d+9],4,-640364487),p=g(p,m,n,o,a[d+12],11,-421815835),o=g(o,p,m,n,a[d+15],16,530742520),n=g(n,o,p,m,a[d+2],23,-995338651),m=h(m,n,o,p,a[d],6,-198630844),p=h(p,m,n,o,a[d+7],10,1126891415),o=h(o,p,m,n,a[d+14],15,-1416354905),n=h(n,o,p,m,a[d+5],21,-57434055),m=h(m,n,o,p,a[d+12],6,1700485571),p=h(p,m,n,o,a[d+3],10,-1894986606),o=h(o,p,m,n,a[d+10],15,-1051523),n=h(n,o,p,m,a[d+1],21,-2054922799),m=h(m,n,o,p,a[d+8],6,1873313359),p=h(p,m,n,o,a[d+15],10,-30611744),o=h(o,p,m,n,a[d+6],15,-1560198380),n=h(n,o,p,m,a[d+13],21,1309151649),m=h(m,n,o,p,a[d+4],6,-145523070),p=h(p,m,n,o,a[d+11],10,-1120210379),o=h(o,p,m,n,a[d+2],15,718787259),n=h(n,o,p,m,a[d+9],21,-343485551),m=b(m,i),n=b(n,j),o=b(o,k),p=b(p,l);return[m,n,o,p]}function j(a){var b,c="";for(b=0;b<32*a.length;b+=8)c+=String.fromCharCode(a[b>>5]>>>b%32&255);return c}function k(a){var b,c=[];for(c[(a.length>>2)-1]=void 0,b=0;b<c.length;b+=1)c[b]=0;for(b=0;b<8*a.length;b+=8)c[b>>5]|=(255&a.charCodeAt(b/8))<<b%32;return c}function l(a){return j(i(k(a),8*a.length))}function m(a,b){var c,d,e=k(a),f=[],g=[];for(f[15]=g[15]=void 0,e.length>16&&(e=i(e,8*a.length)),c=0;16>c;c+=1)f[c]=909522486^e[c],g[c]=1549556828^e[c];return d=i(f.concat(k(b)),512+8*b.length),j(i(g.concat(d),640))}function n(a){var b,c,d="0123456789abcdef",e="";for(c=0;c<a.length;c+=1)b=a.charCodeAt(c),e+=d.charAt(b>>>4&15)+d.charAt(15&b);return e}function o(a){return unescape(encodeURIComponent(a))}function p(a){return l(o(a))}function q(a){return n(p(a))}function r(a,b){return m(o(a),o(b))}function s(a,b){return n(r(a,b))}function t(a,b,c){return b?c?r(b,a):s(b,a):c?p(a):q(a)}"function"==typeof define&&define.amd?define(function(){return t}):a.TM=t}(this);var TME=function (a,b,d,c,s,t){return c=c||'trackingmore',s=s||Math.floor(d/888),s=s.toString(),t=t||s.length,setCookie("trackingmore",TM(s.substring(t-6)+TM(c))),TM(TM(c)+"::"+a+":"+TM(Math.floor(d/1000))+":"+TM(b))};$.extend({message:function(j){var e={message:" 操作成功",time:"2000",type:"success",showClose:false,autoClose:true,onClose:function(){}};if(typeof j==="string"){e.message=j}if(typeof j==="object"){e=$.extend({},e,j)}var c=e.showClose?'<a class="c-message--close">×</a>':"";var i='<div class="c-message messageFadeInDown"><div class="c-message--main"><i class=" c-message--icon c-message--'+e.type+'"></i>'+c+'<div class="c-message--tip">'+e.message+"</div></div></div>";var h=this;var f=$("body");var g=$(i);var d;var a,b;a=function(){g.addClass("messageFadeOutUp");g.one("webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend",function(){b()})};b=function(){g.remove();e.onClose(e);clearTimeout(d)};$(".c-message").remove();f.append(g);g.css({"margin-left":"-"+g.width()/2+"px"});g.one("webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend",function(){g.removeClass("messageFadeInDown")});f.on("click",".c-message--close",function(k){a()});if(e.autoClose){d=setTimeout(function(){a()},e.time)}}});var Hashtable = (function() {
	var FUNCTION = "function";
	var arrayRemoveAt = (typeof Array.prototype.splice == FUNCTION) ?
	function(arr, idx) {
		arr.splice(idx, 1)
	} : function(arr, idx) {
		var itemsAfterDeleted, i, len;
		if (idx === arr.length - 1) {
			arr.length = idx
		} else {
			itemsAfterDeleted = arr.slice(idx + 1);
			arr.length = idx;
			for (i = 0, len = itemsAfterDeleted.length; i < len; ++i) {
				arr[idx + i] = itemsAfterDeleted[i]
			}
		}
	};

	function hashObject(obj) {
		var hashCode;
		if (typeof obj == "string") {
			return obj
		} else {
			if (typeof obj.hashCode == FUNCTION) {
				hashCode = obj.hashCode();
				return (typeof hashCode == "string") ? hashCode : hashObject(hashCode)
			} else {
				if (typeof obj.toString == FUNCTION) {
					return obj.toString()
				} else {
					try {
						return String(obj)
					} catch (ex) {
						return Object.prototype.toString.call(obj)
					}
				}
			}
		}
	}
	function equals_fixedValueHasEquals(fixedValue, variableValue) {
		return fixedValue.equals(variableValue)
	}
	function equals_fixedValueNoEquals(fixedValue, variableValue) {
		return (typeof variableValue.equals == FUNCTION) ? variableValue.equals(fixedValue) : (fixedValue === variableValue)
	}
	function createKeyValCheck(kvStr) {
		return function(kv) {
			if (kv === null) {
				throw new Error("null is not a valid " + kvStr)
			} else {
				if (typeof kv == "undefined") {
					throw new Error(kvStr + " must not be undefined")
				}
			}
		}
	}
	var checkKey = createKeyValCheck("key"),
		checkValue = createKeyValCheck("value");

	function Bucket(hash, firstKey, firstValue, equalityFunction) {
		this[0] = hash;
		this.entries = [];
		this.addEntry(firstKey, firstValue);
		if (equalityFunction !== null) {
			this.getEqualityFunction = function() {
				return equalityFunction
			}
		}
	}
	var EXISTENCE = 0,
		ENTRY = 1,
		ENTRY_INDEX_AND_VALUE = 2;

	function createBucketSearcher(mode) {
		return function(key) {
			var i = this.entries.length,
				entry, equals = this.getEqualityFunction(key);
			while (i--) {
				entry = this.entries[i];
				if (equals(key, entry[0])) {
					switch (mode) {
					case EXISTENCE:
						return true;
					case ENTRY:
						return entry;
					case ENTRY_INDEX_AND_VALUE:
						return [i, entry[1]]
					}
				}
			}
			return false
		}
	}
	function createBucketLister(entryProperty) {
		return function(aggregatedArr) {
			var startIndex = aggregatedArr.length;
			for (var i = 0, len = this.entries.length; i < len; ++i) {
				aggregatedArr[startIndex + i] = this.entries[i][entryProperty]
			}
		}
	}
	Bucket.prototype = {
		getEqualityFunction: function(searchValue) {
			return (typeof searchValue.equals == FUNCTION) ? equals_fixedValueHasEquals : equals_fixedValueNoEquals
		},
		getEntryForKey: createBucketSearcher(ENTRY),
		getEntryAndIndexForKey: createBucketSearcher(ENTRY_INDEX_AND_VALUE),
		removeEntryForKey: function(key) {
			var result = this.getEntryAndIndexForKey(key);
			if (result) {
				arrayRemoveAt(this.entries, result[0]);
				return result[1]
			}
			return null
		},
		addEntry: function(key, value) {
			this.entries[this.entries.length] = [key, value]
		},
		keys: createBucketLister(0),
		values: createBucketLister(1),
		getEntries: function(entries) {
			var startIndex = entries.length;
			for (var i = 0, len = this.entries.length; i < len; ++i) {
				entries[startIndex + i] = this.entries[i].slice(0)
			}
		},
		containsKey: createBucketSearcher(EXISTENCE),
		containsValue: function(value) {
			var i = this.entries.length;
			while (i--) {
				if (value === this.entries[i][1]) {
					return true
				}
			}
			return false
		}
	};

	function searchBuckets(buckets, hash) {
		var i = buckets.length,
			bucket;
		while (i--) {
			bucket = buckets[i];
			if (hash === bucket[0]) {
				return i
			}
		}
		return null
	}
	function getBucketForHash(bucketsByHash, hash) {
		var bucket = bucketsByHash[hash];
		return (bucket && (bucket instanceof Bucket)) ? bucket : null
	}
	function Hashtable(hashingFunctionParam, equalityFunctionParam) {
		var that = this;
		var buckets = [];
		var bucketsByHash = {};
		var hashingFunction = (typeof hashingFunctionParam == FUNCTION) ? hashingFunctionParam : hashObject;
		var equalityFunction = (typeof equalityFunctionParam == FUNCTION) ? equalityFunctionParam : null;
		this.put = function(key, value) {
			checkKey(key);
			checkValue(value);
			var hash = hashingFunction(key),
				bucket, bucketEntry, oldValue = null;
			bucket = getBucketForHash(bucketsByHash, hash);
			if (bucket) {
				bucketEntry = bucket.getEntryForKey(key);
				if (bucketEntry) {
					oldValue = bucketEntry[1];
					bucketEntry[1] = value
				} else {
					bucket.addEntry(key, value)
				}
			} else {
				bucket = new Bucket(hash, key, value, equalityFunction);
				buckets[buckets.length] = bucket;
				bucketsByHash[hash] = bucket
			}
			return oldValue
		};
		this.get = function(key) {
			checkKey(key);
			var hash = hashingFunction(key);
			var bucket = getBucketForHash(bucketsByHash, hash);
			if (bucket) {
				var bucketEntry = bucket.getEntryForKey(key);
				if (bucketEntry) {
					return bucketEntry[1]
				}
			}
			return null
		};
		this.containsKey = function(key) {
			checkKey(key);
			var bucketKey = hashingFunction(key);
			var bucket = getBucketForHash(bucketsByHash, bucketKey);
			return bucket ? bucket.containsKey(key) : false
		};
		this.containsValue = function(value) {
			checkValue(value);
			var i = buckets.length;
			while (i--) {
				if (buckets[i].containsValue(value)) {
					return true
				}
			}
			return false
		};
		this.clear = function() {
			buckets.length = 0;
			bucketsByHash = {}
		};
		this.isEmpty = function() {
			return !buckets.length
		};
		var createBucketAggregator = function(bucketFuncName) {
				return function() {
					var aggregated = [],
						i = buckets.length;
					while (i--) {
						buckets[i][bucketFuncName](aggregated)
					}
					return aggregated
				}
			};
		this.keys = createBucketAggregator("keys");
		this.values = createBucketAggregator("values");
		this.entries = createBucketAggregator("getEntries");
		this.remove = function(key) {
			checkKey(key);
			var hash = hashingFunction(key),
				bucketIndex, oldValue = null;
			var bucket = getBucketForHash(bucketsByHash, hash);
			if (bucket) {
				oldValue = bucket.removeEntryForKey(key);
				if (oldValue !== null) {
					if (!bucket.entries.length) {
						bucketIndex = searchBuckets(buckets, hash);
						arrayRemoveAt(buckets, bucketIndex);
						delete bucketsByHash[hash]
					}
				}
			}
			return oldValue
		};
		this.size = function() {
			var total = 0,
				i = buckets.length;
			while (i--) {
				total += buckets[i].entries.length
			}
			return total
		};
		this.each = function(callback) {
			var entries = that.entries(),
				i = entries.length,
				entry;
			while (i--) {
				entry = entries[i];
				callback(entry[0], entry[1])
			}
		};
		this.putAll = function(hashtable, conflictCallback) {
			var entries = hashtable.entries();
			var entry, key, value, thisValue, i = entries.length;
			var hasConflictCallback = (typeof conflictCallback == FUNCTION);
			while (i--) {
				entry = entries[i];
				key = entry[0];
				value = entry[1];
				if (hasConflictCallback && (thisValue = that.get(key))) {
					value = conflictCallback(key, thisValue, value)
				}
				that.put(key, value)
			}
		};
		this.clone = function() {
			var clone = new Hashtable(hashingFunctionParam, equalityFunctionParam);
			clone.putAll(that);
			return clone
		}
	}
	return Hashtable
})();

function HashSet(hashingFunction, equalityFunction) {
	var hashTable = new Hashtable(hashingFunction, equalityFunction);
	this.add = function(o) {
		hashTable.put(o, true)
	};
	this.addAll = function(arr) {
		var i = arr.length;
		while (i--) {
			hashTable.put(arr[i], true)
		}
	};
	this.values = function() {
		return hashTable.keys()
	};
	this.remove = function(o) {
		return hashTable.remove(o) ? o : null
	};
	this.contains = function(o) {
		return hashTable.containsKey(o)
	};
	this.clear = function() {
		hashTable.clear()
	};
	this.size = function() {
		return hashTable.size()
	};
	this.isEmpty = function() {
		return hashTable.isEmpty()
	};
	this.clone = function() {
		var h = new HashSet(hashingFunction, equalityFunction);
		h.addAll(hashTable.keys());
		return h
	};
	this.intersection = function(hashSet) {
		var intersection = new HashSet(hashingFunction, equalityFunction);
		var values = hashSet.values(),
			i = values.length,
			val;
		while (i--) {
			val = values[i];
			if (hashTable.containsKey(val)) {
				intersection.add(val)
			}
		}
		return intersection
	};
	this.union = function(hashSet) {
		var union = this.clone();
		var values = hashSet.values(),
			i = values.length,
			val;
		while (i--) {
			val = values[i];
			if (!hashTable.containsKey(val)) {
				union.add(val)
			}
		}
		return union
	};
	this.isSubsetOf = function(hashSet) {
		var values = hashTable.keys(),
			i = values.length;
		while (i--) {
			if (!hashSet.contains(values[i])) {
				return false
			}
		}
		return true
	}
}
var dateFormat = function() {
		var token = /d{1,4}|m{1,4}|yy(?:yy)?|([HhMsTt])\1?|[LloSZ]|"[^"]*"|'[^']*'/g,
			timezone = /\b(?:[PMCEA][SDP]T|(?:Pacific|Mountain|Central|Eastern|Atlantic) (?:Standard|Daylight|Prevailing) Time|(?:GMT|UTC)(?:[-+]\d{4})?)\b/g,
			timezoneClip = /[^-+\dA-Z]/g,
			pad = function(val, len) {
				val = String(val);
				len = len || 2;
				while (val.length < len) {
					val = "0" + val
				}
				return val
			};
		return function(date, mask, utc) {
			var dF = dateFormat;
			if (arguments.length == 1 && Object.prototype.toString.call(date) == "[object String]" && !/\d/.test(date)) {
				mask = date;
				date = undefined
			}
			date = date ? new Date(date) : new Date;
			if (isNaN(date)) {
				throw SyntaxError("invalid date")
			}
			mask = String(dF.masks[mask] || mask || dF.masks["default"]);
			if (mask.slice(0, 4) == "UTC:") {
				mask = mask.slice(4);
				utc = true
			}
			var _ = utc ? "getUTC" : "get",
				d = date[_ + "Date"](),
				D = date[_ + "Day"](),
				m = date[_ + "Month"](),
				y = date[_ + "FullYear"](),
				H = date[_ + "Hours"](),
				M = date[_ + "Minutes"](),
				s = date[_ + "Seconds"](),
				L = date[_ + "Milliseconds"](),
				o = utc ? 0 : date.getTimezoneOffset(),
				flags = {
					d: d,
					dd: pad(d),
					ddd: dF.i18n.dayNames[D],
					dddd: dF.i18n.dayNames[D + 7],
					m: m + 1,
					mm: pad(m + 1),
					mmm: dF.i18n.monthNames[m],
					mmmm: dF.i18n.monthNames[m + 12],
					yy: String(y).slice(2),
					yyyy: y,
					h: H % 12 || 12,
					hh: pad(H % 12 || 12),
					H: H,
					HH: pad(H),
					M: M,
					MM: pad(M),
					s: s,
					ss: pad(s),
					l: pad(L, 3),
					L: pad(L > 99 ? Math.round(L / 10) : L),
					t: H < 12 ? "a" : "p",
					tt: H < 12 ? "am" : "pm",
					T: H < 12 ? "A" : "P",
					TT: H < 12 ? "AM" : "PM",
					Z: utc ? "UTC" : (String(date).match(timezone) || [""]).pop().replace(timezoneClip, ""),
					o: (o > 0 ? "-" : "+") + pad(Math.floor(Math.abs(o) / 60) * 100 + Math.abs(o) % 60, 4),
					S: ["th", "st", "nd", "rd"][d % 10 > 3 ? 0 : (d % 100 - d % 10 != 10) * d % 10]
				};
			return mask.replace(token, function($0) {
				return $0 in flags ? flags[$0] : $0.slice(1, $0.length - 1)
			})
		}
	}();
dateFormat.masks = {
	"default": "ddd mmm dd yyyy HH:MM:ss",
	shortDate: "m/d/yy",
	mediumDate: "mmm d, yyyy",
	longDate: "mmmm d, yyyy",
	fullDate: "dddd, mmmm d, yyyy",
	shortTime: "h:MM TT",
	mediumTime: "h:MM:ss TT",
	longTime: "h:MM:ss TT Z",
	isoDate: "yyyy-mm-dd",
	isoTime: "HH:MM:ss",
	isoDateTime: "yyyy-mm-dd'T'HH:MM:ss",
	isoUtcDateTime: "UTC:yyyy-mm-dd'T'HH:MM:ss'Z'"
};
dateFormat.i18n = {
	dayNames: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
	monthNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
};
Date.prototype.format = function(mask, utc) {
	return dateFormat(this, mask, utc)
};
(function(jQuery) {
	var nfLocales = new Hashtable();
	var nfLocalesLikeUS = ["ae", "au", "ca", "cn", "eg", "gb", "hk", "il", "in", "jp", "sk", "th", "tw", "us"];
	var nfLocalesLikeDE = ["at", "br", "de", "dk", "es", "gr", "it", "nl", "pt", "tr", "vn"];
	var nfLocalesLikeFR = ["cz", "fi", "fr", "ru", "se", "pl"];
	var nfLocalesLikeCH = ["ch"];
	var nfLocaleFormatting = [
		[".", ","],
		[",", "."],
		[",", " "],
		[".", "'"]
	];
	var nfAllLocales = [nfLocalesLikeUS, nfLocalesLikeDE, nfLocalesLikeFR, nfLocalesLikeCH];

	function FormatData(dec, group, neg) {
		this.dec = dec;
		this.group = group;
		this.neg = neg
	}
	function init() {
		for (var localeGroupIdx = 0; localeGroupIdx < nfAllLocales.length; localeGroupIdx++) {
			localeGroup = nfAllLocales[localeGroupIdx];
			for (var i = 0; i < localeGroup.length; i++) {
				nfLocales.put(localeGroup[i], localeGroupIdx)
			}
		}
	}
	function formatCodes(locale, isFullLocale) {
		if (nfLocales.size() == 0) {
			init()
		}
		var dec = ".";
		var group = ",";
		var neg = "-";
		if (isFullLocale == false) {
			if (locale.indexOf("_") != -1) {
				locale = locale.split("_")[1].toLowerCase()
			} else {
				if (locale.indexOf("-") != -1) {
					locale = locale.split("-")[1].toLowerCase()
				}
			}
		}
		var codesIndex = nfLocales.get(locale);
		if (codesIndex) {
			var codes = nfLocaleFormatting[codesIndex];
			if (codes) {
				dec = codes[0];
				group = codes[1]
			}
		}
		return new FormatData(dec, group, neg)
	}
	jQuery.fn.formatNumber = function(options, writeBack, giveReturnValue) {
		return this.each(function() {
			if (writeBack == null) {
				writeBack = true
			}
			if (giveReturnValue == null) {
				giveReturnValue = true
			}
			var text;
			if (jQuery(this).is(":input")) {
				text = new String(jQuery(this).val())
			} else {
				text = new String(jQuery(this).text())
			}
			var returnString = jQuery.formatNumber(text, options);
			if (writeBack) {
				if (jQuery(this).is(":input")) {
					jQuery(this).val(returnString)
				} else {
					jQuery(this).text(returnString)
				}
			}
			if (giveReturnValue) {
				return returnString
			}
		})
	};
	jQuery.formatNumber = function(numberString, options) {
		var options = jQuery.extend({}, jQuery.fn.formatNumber.defaults, options);
		var formatData = formatCodes(options.locale.toLowerCase(), options.isFullLocale);
		var dec = formatData.dec;
		var group = formatData.group;
		var neg = formatData.neg;
		var validFormat = "0#-,.";
		var prefix = "";
		var negativeInFront = false;
		for (var i = 0; i < options.format.length; i++) {
			if (validFormat.indexOf(options.format.charAt(i)) == -1) {
				prefix = prefix + options.format.charAt(i)
			} else {
				if (i == 0 && options.format.charAt(i) == "-") {
					negativeInFront = true;
					continue
				} else {
					break
				}
			}
		}
		var suffix = "";
		for (var i = options.format.length - 1; i >= 0; i--) {
			if (validFormat.indexOf(options.format.charAt(i)) == -1) {
				suffix = options.format.charAt(i) + suffix
			} else {
				break
			}
		}
		options.format = options.format.substring(prefix.length);
		options.format = options.format.substring(0, options.format.length - suffix.length);
		var number = new Number(numberString);
		return jQuery._formatNumber(number, options, suffix, prefix, negativeInFront)
	};
	jQuery._formatNumber = function(number, options, suffix, prefix, negativeInFront) {
		var options = jQuery.extend({}, jQuery.fn.formatNumber.defaults, options);
		var formatData = formatCodes(options.locale.toLowerCase(), options.isFullLocale);
		var dec = formatData.dec;
		var group = formatData.group;
		var neg = formatData.neg;
		var forcedToZero = false;
		if (isNaN(number)) {
			if (options.nanForceZero == true) {
				number = 0;
				forcedToZero = true
			} else {
				return null
			}
		}
		if (suffix == "%") {
			number = number * 100
		}
		var returnString = "";
		if (options.format.indexOf(".") > -1) {
			var decimalPortion = dec;
			var decimalFormat = options.format.substring(options.format.lastIndexOf(".") + 1);
			if (options.round == true) {
				number = new Number(number.toFixed(decimalFormat.length))
			} else {
				var numStr = number.toString();
				numStr = numStr.substring(0, numStr.lastIndexOf(".") + decimalFormat.length + 1);
				number = new Number(numStr)
			}
			var decimalValue = number % 1;
			var decimalString = new String(decimalValue.toFixed(decimalFormat.length));
			decimalString = decimalString.substring(decimalString.lastIndexOf(".") + 1);
			for (var i = 0; i < decimalFormat.length; i++) {
				if (decimalFormat.charAt(i) == "#" && decimalString.charAt(i) != "0") {
					decimalPortion += decimalString.charAt(i);
					continue
				} else {
					if (decimalFormat.charAt(i) == "#" && decimalString.charAt(i) == "0") {
						var notParsed = decimalString.substring(i);
						if (notParsed.match("[1-9]")) {
							decimalPortion += decimalString.charAt(i);
							continue
						} else {
							break
						}
					} else {
						if (decimalFormat.charAt(i) == "0") {
							decimalPortion += decimalString.charAt(i)
						}
					}
				}
			}
			returnString += decimalPortion
		} else {
			number = Math.round(number)
		}
		var ones = Math.floor(number);
		if (number < 0) {
			ones = Math.ceil(number)
		}
		var onesFormat = "";
		if (options.format.indexOf(".") == -1) {
			onesFormat = options.format
		} else {
			onesFormat = options.format.substring(0, options.format.indexOf("."))
		}
		var onePortion = "";
		if (!(ones == 0 && onesFormat.substr(onesFormat.length - 1) == "#") || forcedToZero) {
			var oneText = new String(Math.abs(ones));
			var groupLength = 9999;
			if (onesFormat.lastIndexOf(",") != -1) {
				groupLength = onesFormat.length - onesFormat.lastIndexOf(",") - 1
			}
			var groupCount = 0;
			for (var i = oneText.length - 1; i > -1; i--) {
				onePortion = oneText.charAt(i) + onePortion;
				groupCount++;
				if (groupCount == groupLength && i != 0) {
					onePortion = group + onePortion;
					groupCount = 0
				}
			}
			if (onesFormat.length > onePortion.length) {
				var padStart = onesFormat.indexOf("0");
				if (padStart != -1) {
					var padLen = onesFormat.length - padStart;
					var pos = onesFormat.length - onePortion.length - 1;
					while (onePortion.length < padLen) {
						var padChar = onesFormat.charAt(pos);
						if (padChar == ",") {
							padChar = group
						}
						onePortion = padChar + onePortion;
						pos--
					}
				}
			}
		}
		if (!onePortion && onesFormat.indexOf("0", onesFormat.length - 1) !== -1) {
			onePortion = "0"
		}
		returnString = onePortion + returnString;
		if (number < 0 && negativeInFront && prefix.length > 0) {
			prefix = neg + prefix
		} else {
			if (number < 0) {
				returnString = neg + returnString
			}
		}
		if (!options.decimalSeparatorAlwaysShown) {
			if (returnString.lastIndexOf(dec) == returnString.length - 1) {
				returnString = returnString.substring(0, returnString.length - 1)
			}
		}
		returnString = prefix + returnString + suffix;
		return returnString
	};
	jQuery.fn.parseNumber = function(options, writeBack, giveReturnValue) {
		if (writeBack == null) {
			writeBack = true
		}
		if (giveReturnValue == null) {
			giveReturnValue = true
		}
		var text;
		if (jQuery(this).is(":input")) {
			text = new String(jQuery(this).val())
		} else {
			text = new String(jQuery(this).text())
		}
		var number = jQuery.parseNumber(text, options);
		if (number) {
			if (writeBack) {
				if (jQuery(this).is(":input")) {
					jQuery(this).val(number.toString())
				} else {
					jQuery(this).text(number.toString())
				}
			}
			if (giveReturnValue) {
				return number
			}
		}
	};
	jQuery.parseNumber = function(numberString, options) {
		var options = jQuery.extend({}, jQuery.fn.parseNumber.defaults, options);
		var formatData = formatCodes(options.locale.toLowerCase(), options.isFullLocale);
		var dec = formatData.dec;
		var group = formatData.group;
		var neg = formatData.neg;
		var valid = "1234567890.-";
		while (numberString.indexOf(group) > -1) {
			numberString = numberString.replace(group, "")
		}
		numberString = numberString.replace(dec, ".").replace(neg, "-");
		var validText = "";
		var hasPercent = false;
		if (numberString.charAt(numberString.length - 1) == "%" || options.isPercentage == true) {
			hasPercent = true
		}
		for (var i = 0; i < numberString.length; i++) {
			if (valid.indexOf(numberString.charAt(i)) > -1) {
				validText = validText + numberString.charAt(i)
			}
		}
		var number = new Number(validText);
		if (hasPercent) {
			number = number / 100;
			var decimalPos = validText.indexOf(".");
			if (decimalPos != -1) {
				var decimalPoints = validText.length - decimalPos - 1;
				number = number.toFixed(decimalPoints + 2)
			} else {
				number = number.toFixed(validText.length - 1)
			}
		}
		return number
	};
	jQuery.fn.parseNumber.defaults = {
		locale: "us",
		decimalSeparatorAlwaysShown: false,
		isPercentage: false,
		isFullLocale: false
	};
	jQuery.fn.formatNumber.defaults = {
		format: "#,###.00",
		locale: "us",
		decimalSeparatorAlwaysShown: false,
		nanForceZero: true,
		round: true,
		isFullLocale: false
	};
	Number.prototype.toFixed = function(precision) {
		return jQuery._roundNumber(this, precision)
	};
	jQuery._roundNumber = function(number, decimalPlaces) {
		var power = Math.pow(10, decimalPlaces || 0);
		var value = String(Math.round(number * power) / power);
		if (decimalPlaces > 0) {
			var dp = value.indexOf(".");
			if (dp == -1) {
				value += ".";
				dp = 0
			} else {
				dp = value.length - (dp + 1)
			}
			while (dp < decimalPlaces) {
				value += "0";
				dp++
			}
		}
		return value
	}
})(jQuery);
(function($) {
	$.fn.jqm = function(o) {
		var p = {
			overlay: 50,
			overlayClass: "jqmOverlay",
			closeClass: "jqmClose",
			trigger: ".jqModal",
			ajax: F,
			ajaxText: "",
			target: F,
			modal: F,
			toTop: F,
			onShow: F,
			onHide: F,
			onLoad: F
		};
		return this.each(function() {
			if (this._jqm) {
				return H[this._jqm].c = $.extend({}, H[this._jqm].c, o)
			}
			s++;
			this._jqm = s;
			H[s] = {
				c: $.extend(p, $.jqm.params, o),
				a: F,
				w: $(this).addClass("jqmID" + s),
				s: s
			};
			if (p.trigger) {
				$(this).jqmAddTrigger(p.trigger)
			}
		})
	};
	$.fn.jqmAddClose = function(e) {
		return hs(this, e, "jqmHide")
	};
	$.fn.jqmAddTrigger = function(e) {
		return hs(this, e, "jqmShow")
	};
	$.fn.jqmShow = function(t) {
		return this.each(function() {
			t = t || window.event;
			$.jqm.open(this._jqm, t)
		})
	};
	$.fn.jqmHide = function(t) {
		return this.each(function() {
			t = t || window.event;
			$.jqm.close(this._jqm, t)
		})
	};
	$.jqm = {
		hash: {},
		open: function(s, t) {
			var h = H[s],
				c = h.c,
				cc = "." + c.closeClass,
				z = (parseInt(h.w.css("z-index"))),
				z = (z > 0) ? z : 3000,
				o = $("<div></div>").css({
					height: "100%",
					width: "100%",
					position: "fixed",
					left: 0,
					top: 0,
					"z-index": z - 1,
					opacity: c.overlay / 100
				});
			if (h.a) {
				return F
			}
			h.t = t;
			h.a = true;
			h.w.css("z-index", z);
			if (c.modal) {
				if (!A[0]) {
					L("bind")
				}
				A.push(s)
			} else {
				if (c.overlay > 0) {
					h.w.jqmAddClose(o)
				} else {
					o = F
				}
			}
			h.o = (o) ? o.addClass(c.overlayClass).appendTo("body") : F;
			if (ie6) {
				$("html,body").css({
					height: "100%",
					width: "100%"
				});
				if (o) {
					o = o.css({
						position: "absolute"
					})[0];
					for (var y in {
						Top: 1,
						Left: 1
					}) {
						o.style.setExpression(y.toLowerCase(), "(_=(document.documentElement.scroll" + y + " || document.body.scroll" + y + "))+'px'")
					}
				}
			}
			if (c.ajax) {
				var r = c.target || h.w,
					u = c.ajax,
					r = (typeof r == "string") ? $(r, h.w) : $(r),
					u = (u.substr(0, 1) == "@") ? $(t).attr(u.substring(1)) : u;
				r.html(c.ajaxText).load(u, function() {
					if (c.onLoad) {
						c.onLoad.call(this, h)
					}
					if (cc) {
						h.w.jqmAddClose($(cc, h.w))
					}
					e(h)
				})
			} else {
				if (cc) {
					h.w.jqmAddClose($(cc, h.w))
				}
			}
			if (c.toTop && h.o) {
				h.w.before('<span id="jqmP' + h.w[0]._jqm + '"></span>').insertAfter(h.o)
			}(c.onShow) ? c.onShow(h) : h.w.show();
			e(h);
			return F
		},
		close: function(s) {
			var h = H[s];
			if (!h.a) {
				return F
			}
			h.a = F;
			if (A[0]) {
				A.pop();
				if (!A[0]) {
					L("unbind")
				}
			}
			if (h.c.toTop && h.o) {
				$("#jqmP" + h.w[0]._jqm).after(h.w).remove()
			}
			if (h.c.onHide) {
				h.c.onHide(h)
			} else {
				h.w.hide();
				if (h.o) {
					h.o.remove()
				}
			}
			return F
		},
		params: {}
	};
	var s = 0,
		H = $.jqm.hash,
		A = [],
		ie6 = $.support.msie && ($.support.version == "6.0"),
		F = false,
		i = $('<iframe src="javascript:false;document.write(\'\');" class="jqm"></iframe>').css({
			opacity: 0
		}),
		e = function(h) {
			if (ie6) {
				if (h.o) {
					h.o.html('<p style="width:100%;height:100%"/>').prepend(i)
				} else {
					if (!$("iframe.jqm", h.w)[0]) {
						h.w.prepend(i)
					}
				}
			}
			f(h)
		},
		f = function(h) {
			try {
				$(":input:visible", h.w)[0].focus()
			} catch (_) {}
		},
		L = function(t) {
			$(document)[t]("keypress", m)[t]("keydown", m)[t]("mousedown", m)
		},
		m = function(e) {
			var h = H[A[A.length - 1]],
				r = (!$(e.target).parents(".jqmID" + h.s)[0]);
			if (r) {
				f(h)
			}
			return !r
		},
		hs = function(w, t, c) {
			return w.each(function() {
				var s = this._jqm;
				$(t).each(function() {
					if (!this[c]) {
						this[c] = [];
						$(this).click(function() {
							for (var i in {
								jqmShow: 1,
								jqmHide: 1
							}) {
								for (var s in this[i]) {
									if (H[this[i][s]]) {
										H[this[i][s]].w[i](this)
									}
								}
							}
							return F
						})
					}
					this[c].push(s)
				})
			})
		}
})(jQuery);
(function($) {
	$.fn.bgiframe = ($.support.msie && /msie 6\.0/i.test(navigator.userAgent) ?
	function(s) {
		s = $.extend({
			top: "auto",
			left: "auto",
			width: "auto",
			height: "auto",
			opacity: true,
			src: "javascript:false;"
		}, s);
		var html = '<iframe class="bgiframe"frameborder="0"tabindex="-1"src="' + s.src + '"style="display:block;position:absolute;z-index:-1;' + (s.opacity !== false ? "filter:Alpha(Opacity='0');" : "") + "top:" + (s.top == "auto" ? "expression(((parseInt(this.parentNode.currentStyle.borderTopWidth)||0)*-1)+'px')" : prop(s.top)) + ";left:" + (s.left == "auto" ? "expression(((parseInt(this.parentNode.currentStyle.borderLeftWidth)||0)*-1)+'px')" : prop(s.left)) + ";width:" + (s.width == "auto" ? "expression(this.parentNode.offsetWidth+'px')" : prop(s.width)) + ";height:" + (s.height == "auto" ? "expression(this.parentNode.offsetHeight+'px')" : prop(s.height)) + ';"/>';
		return this.each(function() {
			if ($(this).children("iframe.bgiframe").length === 0) {
				this.insertBefore(document.createElement(html), this.firstChild)
			}
		})
	} : function() {
		return this
	});
	$.fn.bgIframe = $.fn.bgiframe;

	function prop(n) {
		return n && n.constructor === Number ? n + "px" : n
	}
})(jQuery);
jQuery.cookie = function(key, value, options) {
	if (arguments.length > 1 && (value === null || typeof value !== "object")) {
		options = jQuery.extend({}, options);
		if (value === null) {
			options.expires = -1
		}
		if (typeof options.expires === "number") {
			var days = options.expires,
				t = options.expires = new Date();
			t.setDate(t.getDate() + days)
		}
		return (document.cookie = [encodeURIComponent(key), "=", options.raw ? String(value) : encodeURIComponent(String(value)), options.expires ? "; expires=" + options.expires.toUTCString() : "", options.path ? "; path=" + options.path : "", options.domain ? "; domain=" + options.domain : "", options.secure ? "; secure" : ""].join(""))
	}
	options = value || {};
	var result, decode = options.raw ?
	function(s) {
		return s
	} : decodeURIComponent;
	return (result = new RegExp("(?:^|; )" + encodeURIComponent(key) + "=([^;]*)").exec(document.cookie)) ? decode(result[1]) : null
};


		

if (typeof JSON !== "object") {
	JSON = {}
}(function() {
	function f(n) {
		return n < 10 ? "0" + n : n
	}
	if (typeof Date.prototype.toJSON !== "function") {
		Date.prototype.toJSON = function(key) {
			return isFinite(this.valueOf()) ? this.getUTCFullYear() + "-" + f(this.getUTCMonth() + 1) + "-" + f(this.getUTCDate()) + "T" + f(this.getUTCHours()) + ":" + f(this.getUTCMinutes()) + ":" + f(this.getUTCSeconds()) + "Z" : null
		};
		String.prototype.toJSON = Number.prototype.toJSON = Boolean.prototype.toJSON = function(key) {
			return this.valueOf()
		}
	}
	var cx = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
		escapable = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
		gap, indent, meta = {
			"\b": "\\b",
			"\t": "\\t",
			"\n": "\\n",
			"\f": "\\f",
			"\r": "\\r",
			'"': '\\"',
			"\\": "\\\\"
		},
		rep;

	function quote(string) {
		escapable.lastIndex = 0;
		return escapable.test(string) ? '"' + string.replace(escapable, function(a) {
			var c = meta[a];
			return typeof c === "string" ? c : "\\u" + ("0000" + a.charCodeAt(0).toString(16)).slice(-4)
		}) + '"' : '"' + string + '"'
	}
	function str(key, holder) {
		var i, k, v, length, mind = gap,
			partial, value = holder[key];
		if (value && typeof value === "object" && typeof value.toJSON === "function") {
			value = value.toJSON(key)
		}
		if (typeof rep === "function") {
			value = rep.call(holder, key, value)
		}
		switch (typeof value) {
		case "string":
			return quote(value);
		case "number":
			return isFinite(value) ? String(value) : "null";
		case "boolean":
		case "null":
			return String(value);
		case "object":
			if (!value) {
				return "null"
			}
			gap += indent;
			partial = [];
			if (Object.prototype.toString.apply(value) === "[object Array]") {
				length = value.length;
				for (i = 0; i < length; i += 1) {
					partial[i] = str(i, value) || "null"
				}
				v = partial.length === 0 ? "[]" : gap ? "[\n" + gap + partial.join(",\n" + gap) + "\n" + mind + "]" : "[" + partial.join(",") + "]";
				gap = mind;
				return v
			}
			if (rep && typeof rep === "object") {
				length = rep.length;
				for (i = 0; i < length; i += 1) {
					if (typeof rep[i] === "string") {
						k = rep[i];
						v = str(k, value);
						if (v) {
							partial.push(quote(k) + (gap ? ": " : ":") + v)
						}
					}
				}
			} else {
				for (k in value) {
					if (Object.prototype.hasOwnProperty.call(value, k)) {
						v = str(k, value);
						if (v) {
							partial.push(quote(k) + (gap ? ": " : ":") + v)
						}
					}
				}
			}
			v = partial.length === 0 ? "{}" : gap ? "{\n" + gap + partial.join(",\n" + gap) + "\n" + mind + "}" : "{" + partial.join(",") + "}";
			gap = mind;
			return v
		}
	}
	if (typeof JSON.stringify !== "function") {
		JSON.stringify = function(value, replacer, space) {
			var i;
			gap = "";
			indent = "";
			if (typeof space === "number") {
				for (i = 0; i < space; i += 1) {
					indent += " "
				}
			} else {
				if (typeof space === "string") {
					indent = space
				}
			}
			rep = replacer;
			if (replacer && typeof replacer !== "function" && (typeof replacer !== "object" || typeof replacer.length !== "number")) {
				throw new Error("JSON.stringify")
			}
			return str("", {
				"": value
			})
		}
	}
	if (typeof JSON.parse !== "function") {
		JSON.parse = function(text, reviver) {
			var j;

			function walk(holder, key) {
				var k, v, value = holder[key];
				if (value && typeof value === "object") {
					for (k in value) {
						if (Object.prototype.hasOwnProperty.call(value, k)) {
							v = walk(value, k);
							if (v !== undefined) {
								value[k] = v
							} else {
								delete value[k]
							}
						}
					}
				}
				return reviver.call(holder, key, value)
			}
			text = String(text);
			cx.lastIndex = 0;
			if (cx.test(text)) {
				text = text.replace(cx, function(a) {
					return "\\u" + ("0000" + a.charCodeAt(0).toString(16)).slice(-4)
				})
			}
			if (/^[\],:{}\s]*$/.test(text.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g, "@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, "]").replace(/(?:^|:|,)(?:\s*\[)+/g, ""))) {
				j = eval("(" + text + ")");
				return typeof reviver === "function" ? walk({
					"": j
				}, "") : j
			}
			throw new SyntaxError("JSON.parse")
		}
	}
}());
(function($, undefined) {
	var uuid = 0,
		runiqueId = /^ui-id-\d+$/;
	$.ui = $.ui || {};
	if ($.ui.version) {
		return
	}
	$.extend($.ui, {
		version: "1.10.0",
		keyCode: {
			BACKSPACE: 8,
			COMMA: 188,
			DELETE: 46,
			DOWN: 40,
			END: 35,
			ENTER: 13,
			ESCAPE: 27,
			HOME: 36,
			LEFT: 37,
			NUMPAD_ADD: 107,
			NUMPAD_DECIMAL: 110,
			NUMPAD_DIVIDE: 111,
			NUMPAD_ENTER: 108,
			NUMPAD_MULTIPLY: 106,
			NUMPAD_SUBTRACT: 109,
			PAGE_DOWN: 34,
			PAGE_UP: 33,
			PERIOD: 190,
			RIGHT: 39,
			SPACE: 32,
			TAB: 9,
			UP: 38
		}
	});
	$.fn.extend({
		_focus: $.fn.focus,
		focus: function(delay, fn) {
			return typeof delay === "number" ? this.each(function() {
				var elem = this;
				setTimeout(function() {
					$(elem).focus();
					if (fn) {
						fn.call(elem)
					}
				}, delay)
			}) : this._focus.apply(this, arguments)
		},
		scrollParent: function() {
			var scrollParent;
			if (($.ui.ie && (/(static|relative)/).test(this.css("position"))) || (/absolute/).test(this.css("position"))) {
				scrollParent = this.parents().filter(function() {
					return (/(relative|absolute|fixed)/).test($.css(this, "position")) && (/(auto|scroll)/).test($.css(this, "overflow") + $.css(this, "overflow-y") + $.css(this, "overflow-x"))
				}).eq(0)
			} else {
				scrollParent = this.parents().filter(function() {
					return (/(auto|scroll)/).test($.css(this, "overflow") + $.css(this, "overflow-y") + $.css(this, "overflow-x"))
				}).eq(0)
			}
			return (/fixed/).test(this.css("position")) || !scrollParent.length ? $(document) : scrollParent
		},
		zIndex: function(zIndex) {
			if (zIndex !== undefined) {
				return this.css("zIndex", zIndex)
			}
			if (this.length) {
				var elem = $(this[0]),
					position, value;
				while (elem.length && elem[0] !== document) {
					position = elem.css("position");
					if (position === "absolute" || position === "relative" || position === "fixed") {
						value = parseInt(elem.css("zIndex"), 10);
						if (!isNaN(value) && value !== 0) {
							return value
						}
					}
					elem = elem.parent()
				}
			}
			return 0
		},
		uniqueId: function() {
			return this.each(function() {
				if (!this.id) {
					this.id = "ui-id-" + (++uuid)
				}
			})
		},
		removeUniqueId: function() {
			return this.each(function() {
				if (runiqueId.test(this.id)) {
					$(this).removeAttr("id")
				}
			})
		}
	});

	function focusable(element, isTabIndexNotNaN) {
		var map, mapName, img, nodeName = element.nodeName.toLowerCase();
		if ("area" === nodeName) {
			map = element.parentNode;
			mapName = map.name;
			if (!element.href || !mapName || map.nodeName.toLowerCase() !== "map") {
				return false
			}
			img = $("img[usemap=#" + mapName + "]")[0];
			return !!img && visible(img)
		}
		return (/input|select|textarea|button|object/.test(nodeName) ? !element.disabled : "a" === nodeName ? element.href || isTabIndexNotNaN : isTabIndexNotNaN) && visible(element)
	}
	function visible(element) {
		return $.expr.filters.visible(element) && !$(element).parents().addBack().filter(function() {
			return $.css(this, "visibility") === "hidden"
		}).length
	}
	$.extend($.expr[":"], {
		data: $.expr.createPseudo ? $.expr.createPseudo(function(dataName) {
			return function(elem) {
				return !!$.data(elem, dataName)
			}
		}) : function(elem, i, match) {
			return !!$.data(elem, match[3])
		},
		focusable: function(element) {
			return focusable(element, !isNaN($.attr(element, "tabindex")))
		},
		tabbable: function(element) {
			var tabIndex = $.attr(element, "tabindex"),
				isTabIndexNaN = isNaN(tabIndex);
			return (isTabIndexNaN || tabIndex >= 0) && focusable(element, !isTabIndexNaN)
		}
	});
	if (!$("<a>").outerWidth(1).jquery) {
		$.each(["Width", "Height"], function(i, name) {
			var side = name === "Width" ? ["Left", "Right"] : ["Top", "Bottom"],
				type = name.toLowerCase(),
				orig = {
					innerWidth: $.fn.innerWidth,
					innerHeight: $.fn.innerHeight,
					outerWidth: $.fn.outerWidth,
					outerHeight: $.fn.outerHeight
				};

			function reduce(elem, size, border, margin) {
				$.each(side, function() {
					size -= parseFloat($.css(elem, "padding" + this)) || 0;
					if (border) {
						size -= parseFloat($.css(elem, "border" + this + "Width")) || 0
					}
					if (margin) {
						size -= parseFloat($.css(elem, "margin" + this)) || 0
					}
				});
				return size
			}
			$.fn["inner" + name] = function(size) {
				if (size === undefined) {
					return orig["inner" + name].call(this)
				}
				return this.each(function() {
					$(this).css(type, reduce(this, size) + "px")
				})
			};
			$.fn["outer" + name] = function(size, margin) {
				if (typeof size !== "number") {
					return orig["outer" + name].call(this, size)
				}
				return this.each(function() {
					$(this).css(type, reduce(this, size, true, margin) + "px")
				})
			}
		})
	}
	if (!$.fn.addBack) {
		$.fn.addBack = function(selector) {
			return this.add(selector == null ? this.prevObject : this.prevObject.filter(selector))
		}
	}
	if ($("<a>").data("a-b", "a").removeData("a-b").data("a-b")) {
		$.fn.removeData = (function(removeData) {
			return function(key) {
				if (arguments.length) {
					return removeData.call(this, $.camelCase(key))
				} else {
					return removeData.call(this)
				}
			}
		})($.fn.removeData)
	}
	$.ui.ie = !! /msie [\w.]+/.exec(navigator.userAgent.toLowerCase());
	$.support.selectstart = "onselectstart" in document.createElement("div");
	$.fn.extend({
		disableSelection: function() {
			return this.bind(($.support.selectstart ? "selectstart" : "mousedown") + ".ui-disableSelection", function(event) {
				event.preventDefault()
			})
		},
		enableSelection: function() {
			return this.unbind(".ui-disableSelection")
		}
	});
	$.extend($.ui, {
		plugin: {
			add: function(module, option, set) {
				var i, proto = $.ui[module].prototype;
				for (i in set) {
					proto.plugins[i] = proto.plugins[i] || [];
					proto.plugins[i].push([option, set[i]])
				}
			},
			call: function(instance, name, args) {
				var i, set = instance.plugins[name];
				if (!set || !instance.element[0].parentNode || instance.element[0].parentNode.nodeType === 11) {
					return
				}
				for (i = 0; i < set.length; i++) {
					if (instance.options[set[i][0]]) {
						set[i][1].apply(instance.element, args)
					}
				}
			}
		},
		hasScroll: function(el, a) {
			if ($(el).css("overflow") === "hidden") {
				return false
			}
			var scroll = (a && a === "left") ? "scrollLeft" : "scrollTop",
				has = false;
			if (el[scroll] > 0) {
				return true
			}
			el[scroll] = 1;
			has = (el[scroll] > 0);
			el[scroll] = 0;
			return has
		}
	})
})(jQuery);
(function($, undefined) {
	var uuid = 0,
		slice = Array.prototype.slice,
		_cleanData = $.cleanData;
	$.cleanData = function(elems) {
		for (var i = 0, elem;
		(elem = elems[i]) != null; i++) {
			try {
				$(elem).triggerHandler("remove")
			} catch (e) {}
		}
		_cleanData(elems)
	};
	$.widget = function(name, base, prototype) {
		var fullName, existingConstructor, constructor, basePrototype, proxiedPrototype = {},
			namespace = name.split(".")[0];
		name = name.split(".")[1];
		fullName = namespace + "-" + name;
		if (!prototype) {
			prototype = base;
			base = $.Widget
		}
		$.expr[":"][fullName.toLowerCase()] = function(elem) {
			return !!$.data(elem, fullName)
		};
		$[namespace] = $[namespace] || {};
		existingConstructor = $[namespace][name];
		constructor = $[namespace][name] = function(options, element) {
			if (!this._createWidget) {
				return new constructor(options, element)
			}
			if (arguments.length) {
				this._createWidget(options, element)
			}
		};
		$.extend(constructor, existingConstructor, {
			version: prototype.version,
			_proto: $.extend({}, prototype),
			_childConstructors: []
		});
		basePrototype = new base();
		basePrototype.options = $.widget.extend({}, basePrototype.options);
		$.each(prototype, function(prop, value) {
			if (!$.isFunction(value)) {
				proxiedPrototype[prop] = value;
				return
			}
			proxiedPrototype[prop] = (function() {
				var _super = function() {
						return base.prototype[prop].apply(this, arguments)
					},
					_superApply = function(args) {
						return base.prototype[prop].apply(this, args)
					};
				return function() {
					var __super = this._super,
						__superApply = this._superApply,
						returnValue;
					this._super = _super;
					this._superApply = _superApply;
					returnValue = value.apply(this, arguments);
					this._super = __super;
					this._superApply = __superApply;
					return returnValue
				}
			})()
		});
		constructor.prototype = $.widget.extend(basePrototype, {
			widgetEventPrefix: existingConstructor ? basePrototype.widgetEventPrefix : name
		}, proxiedPrototype, {
			constructor: constructor,
			namespace: namespace,
			widgetName: name,
			widgetFullName: fullName
		});
		if (existingConstructor) {
			$.each(existingConstructor._childConstructors, function(i, child) {
				var childPrototype = child.prototype;
				$.widget(childPrototype.namespace + "." + childPrototype.widgetName, constructor, child._proto)
			});
			delete existingConstructor._childConstructors
		} else {
			base._childConstructors.push(constructor)
		}
		$.widget.bridge(name, constructor)
	};
	$.widget.extend = function(target) {
		var input = slice.call(arguments, 1),
			inputIndex = 0,
			inputLength = input.length,
			key, value;
		for (; inputIndex < inputLength; inputIndex++) {
			for (key in input[inputIndex]) {
				value = input[inputIndex][key];
				if (input[inputIndex].hasOwnProperty(key) && value !== undefined) {
					if ($.isPlainObject(value)) {
						target[key] = $.isPlainObject(target[key]) ? $.widget.extend({}, target[key], value) : $.widget.extend({}, value)
					} else {
						target[key] = value
					}
				}
			}
		}
		return target
	};
	$.widget.bridge = function(name, object) {
		var fullName = object.prototype.widgetFullName || name;
		$.fn[name] = function(options) {
			var isMethodCall = typeof options === "string",
				args = slice.call(arguments, 1),
				returnValue = this;
			options = !isMethodCall && args.length ? $.widget.extend.apply(null, [options].concat(args)) : options;
			if (isMethodCall) {
				this.each(function() {
					var methodValue, instance = $.data(this, fullName);
					if (!instance) {
						return $.error("cannot call methods on " + name + " prior to initialization; attempted to call method '" + options + "'")
					}
					if (!$.isFunction(instance[options]) || options.charAt(0) === "_") {
						return $.error("no such method '" + options + "' for " + name + " widget instance")
					}
					methodValue = instance[options].apply(instance, args);
					if (methodValue !== instance && methodValue !== undefined) {
						returnValue = methodValue && methodValue.jquery ? returnValue.pushStack(methodValue.get()) : methodValue;
						return false
					}
				})
			} else {
				this.each(function() {
					var instance = $.data(this, fullName);
					if (instance) {
						instance.option(options || {})._init()
					} else {
						$.data(this, fullName, new object(options, this))
					}
				})
			}
			return returnValue
		}
	};
	$.Widget = function() {};
	$.Widget._childConstructors = [];
	$.Widget.prototype = {
		widgetName: "widget",
		widgetEventPrefix: "",
		defaultElement: "<div>",
		options: {
			disabled: false,
			create: null
		},
		_createWidget: function(options, element) {
			element = $(element || this.defaultElement || this)[0];
			this.element = $(element);
			this.uuid = uuid++;
			this.eventNamespace = "." + this.widgetName + this.uuid;
			this.options = $.widget.extend({}, this.options, this._getCreateOptions(), options);
			this.bindings = $();
			this.hoverable = $();
			this.focusable = $();
			if (element !== this) {
				$.data(element, this.widgetFullName, this);
				this._on(true, this.element, {
					remove: function(event) {
						if (event.target === element) {
							this.destroy()
						}
					}
				});
				this.document = $(element.style ? element.ownerDocument : element.document || element);
				this.window = $(this.document[0].defaultView || this.document[0].parentWindow)
			}
			this._create();
			this._trigger("create", null, this._getCreateEventData());
			this._init()
		},
		_getCreateOptions: $.noop,
		_getCreateEventData: $.noop,
		_create: $.noop,
		_init: $.noop,
		destroy: function() {
			this._destroy();
			this.element.unbind(this.eventNamespace).removeData(this.widgetName).removeData(this.widgetFullName).removeData($.camelCase(this.widgetFullName));
			this.widget().unbind(this.eventNamespace).removeAttr("aria-disabled").removeClass(this.widgetFullName + "-disabled ui-state-disabled");
			this.bindings.unbind(this.eventNamespace);
			this.hoverable.removeClass("ui-state-hover");
			this.focusable.removeClass("ui-state-focus")
		},
		_destroy: $.noop,
		widget: function() {
			return this.element
		},
		option: function(key, value) {
			var options = key,
				parts, curOption, i;
			if (arguments.length === 0) {
				return $.widget.extend({}, this.options)
			}
			if (typeof key === "string") {
				options = {};
				parts = key.split(".");
				key = parts.shift();
				if (parts.length) {
					curOption = options[key] = $.widget.extend({}, this.options[key]);
					for (i = 0; i < parts.length - 1; i++) {
						curOption[parts[i]] = curOption[parts[i]] || {};
						curOption = curOption[parts[i]]
					}
					key = parts.pop();
					if (value === undefined) {
						return curOption[key] === undefined ? null : curOption[key]
					}
					curOption[key] = value
				} else {
					if (value === undefined) {
						return this.options[key] === undefined ? null : this.options[key]
					}
					options[key] = value
				}
			}
			this._setOptions(options);
			return this
		},
		_setOptions: function(options) {
			var key;
			for (key in options) {
				this._setOption(key, options[key])
			}
			return this
		},
		_setOption: function(key, value) {
			this.options[key] = value;
			if (key === "disabled") {
				this.widget().toggleClass(this.widgetFullName + "-disabled ui-state-disabled", !! value).attr("aria-disabled", value);
				this.hoverable.removeClass("ui-state-hover");
				this.focusable.removeClass("ui-state-focus")
			}
			return this
		},
		enable: function() {
			return this._setOption("disabled", false)
		},
		disable: function() {
			return this._setOption("disabled", true)
		},
		_on: function(suppressDisabledCheck, element, handlers) {
			var delegateElement, instance = this;
			if (typeof suppressDisabledCheck !== "boolean") {
				handlers = element;
				element = suppressDisabledCheck;
				suppressDisabledCheck = false
			}
			if (!handlers) {
				handlers = element;
				element = this.element;
				delegateElement = this.widget()
			} else {
				element = delegateElement = $(element);
				this.bindings = this.bindings.add(element)
			}
			$.each(handlers, function(event, handler) {
				function handlerProxy() {
					if (!suppressDisabledCheck && (instance.options.disabled === true || $(this).hasClass("ui-state-disabled"))) {
						return
					}
					return (typeof handler === "string" ? instance[handler] : handler).apply(instance, arguments)
				}
				if (typeof handler !== "string") {
					handlerProxy.guid = handler.guid = handler.guid || handlerProxy.guid || $.guid++
				}
				var match = event.match(/^(\w+)\s*(.*)$/),
					eventName = match[1] + instance.eventNamespace,
					selector = match[2];
				if (selector) {
					delegateElement.delegate(selector, eventName, handlerProxy)
				} else {
					element.bind(eventName, handlerProxy)
				}
			})
		},
		_off: function(element, eventName) {
			eventName = (eventName || "").split(" ").join(this.eventNamespace + " ") + this.eventNamespace;
			element.unbind(eventName).undelegate(eventName)
		},
		_delay: function(handler, delay) {
			function handlerProxy() {
				return (typeof handler === "string" ? instance[handler] : handler).apply(instance, arguments)
			}
			var instance = this;
			return setTimeout(handlerProxy, delay || 0)
		},
		_hoverable: function(element) {
			this.hoverable = this.hoverable.add(element);
			this._on(element, {
				mouseenter: function(event) {
					$(event.currentTarget).addClass("ui-state-hover")
				},
				mouseleave: function(event) {
					$(event.currentTarget).removeClass("ui-state-hover")
				}
			})
		},
		_focusable: function(element) {
			this.focusable = this.focusable.add(element);
			this._on(element, {
				focusin: function(event) {
					$(event.currentTarget).addClass("ui-state-focus")
				},
				focusout: function(event) {
					$(event.currentTarget).removeClass("ui-state-focus")
				}
			})
		},
		_trigger: function(type, event, data) {
			var prop, orig, callback = this.options[type];
			data = data || {};
			event = $.Event(event);
			event.type = (type === this.widgetEventPrefix ? type : this.widgetEventPrefix + type).toLowerCase();
			event.target = this.element[0];
			orig = event.originalEvent;
			if (orig) {
				for (prop in orig) {
					if (!(prop in event)) {
						event[prop] = orig[prop]
					}
				}
			}
			this.element.trigger(event, data);
			return !($.isFunction(callback) && callback.apply(this.element[0], [event].concat(data)) === false || event.isDefaultPrevented())
		}
	};
	$.each({
		show: "fadeIn",
		hide: "fadeOut"
	}, function(method, defaultEffect) {
		$.Widget.prototype["_" + method] = function(element, options, callback) {
			if (typeof options === "string") {
				options = {
					effect: options
				}
			}
			var hasOptions, effectName = !options ? method : options === true || typeof options === "number" ? defaultEffect : options.effect || defaultEffect;
			options = options || {};
			if (typeof options === "number") {
				options = {
					duration: options
				}
			}
			hasOptions = !$.isEmptyObject(options);
			options.complete = callback;
			if (options.delay) {
				element.delay(options.delay)
			}
			if (hasOptions && $.effects && $.effects.effect[effectName]) {
				element[method](options)
			} else {
				if (effectName !== method && element[effectName]) {
					element[effectName](options.duration, options.easing, callback)
				} else {
					element.queue(function(next) {
						$(this)[method]();
						if (callback) {
							callback.call(element[0])
						}
						next()
					})
				}
			}
		}
	})
})(jQuery);
(function($, undefined) {
	$.ui = $.ui || {};
	var cachedScrollbarWidth, max = Math.max,
		abs = Math.abs,
		round = Math.round,
		rhorizontal = /left|center|right/,
		rvertical = /top|center|bottom/,
		roffset = /[\+\-]\d+%?/,
		rposition = /^\w+/,
		rpercent = /%$/,
		_position = $.fn.position;

	function getOffsets(offsets, width, height) {
		return [parseInt(offsets[0], 10) * (rpercent.test(offsets[0]) ? width / 100 : 1), parseInt(offsets[1], 10) * (rpercent.test(offsets[1]) ? height / 100 : 1)]
	}
	function parseCss(element, property) {
		return parseInt($.css(element, property), 10) || 0
	}
	function getDimensions(elem) {
		var raw = elem[0];
		if (raw.nodeType === 9) {
			return {
				width: elem.width(),
				height: elem.height(),
				offset: {
					top: 0,
					left: 0
				}
			}
		}
		if ($.isWindow(raw)) {
			return {
				width: elem.width(),
				height: elem.height(),
				offset: {
					top: elem.scrollTop(),
					left: elem.scrollLeft()
				}
			}
		}
		if (raw.preventDefault) {
			return {
				width: 0,
				height: 0,
				offset: {
					top: raw.pageY,
					left: raw.pageX
				}
			}
		}
		return {
			width: elem.outerWidth(),
			height: elem.outerHeight(),
			offset: elem.offset()
		}
	}
	$.position = {
		scrollbarWidth: function() {
			if (cachedScrollbarWidth !== undefined) {
				return cachedScrollbarWidth
			}
			var w1, w2, div = $("<div style='display:block;width:50px;height:50px;overflow:hidden;'><div style='height:100px;width:auto;'></div></div>"),
				innerDiv = div.children()[0];
			$("body").append(div);
			w1 = innerDiv.offsetWidth;
			div.css("overflow", "scroll");
			w2 = innerDiv.offsetWidth;
			if (w1 === w2) {
				w2 = div[0].clientWidth
			}
			div.remove();
			return (cachedScrollbarWidth = w1 - w2)
		},
		getScrollInfo: function(within) {
			var overflowX = within.isWindow ? "" : within.element.css("overflow-x"),
				overflowY = within.isWindow ? "" : within.element.css("overflow-y"),
				hasOverflowX = overflowX === "scroll" || (overflowX === "auto" && within.width < within.element[0].scrollWidth),
				hasOverflowY = overflowY === "scroll" || (overflowY === "auto" && within.height < within.element[0].scrollHeight);
			return {
				width: hasOverflowX ? $.position.scrollbarWidth() : 0,
				height: hasOverflowY ? $.position.scrollbarWidth() : 0
			}
		},
		getWithinInfo: function(element) {
			var withinElement = $(element || window),
				isWindow = $.isWindow(withinElement[0]);
			return {
				element: withinElement,
				isWindow: isWindow,
				offset: withinElement.offset() || {
					left: 0,
					top: 0
				},
				scrollLeft: withinElement.scrollLeft(),
				scrollTop: withinElement.scrollTop(),
				width: isWindow ? withinElement.width() : withinElement.outerWidth(),
				height: isWindow ? withinElement.height() : withinElement.outerHeight()
			}
		}
	};
	$.fn.position = function(options) {
		if (!options || !options.of) {
			return _position.apply(this, arguments)
		}
		options = $.extend({}, options);
		var atOffset, targetWidth, targetHeight, targetOffset, basePosition, dimensions, target = $(options.of),
			within = $.position.getWithinInfo(options.within),
			scrollInfo = $.position.getScrollInfo(within),
			collision = (options.collision || "flip").split(" "),
			offsets = {};
		dimensions = getDimensions(target);
		if (target[0].preventDefault) {
			options.at = "left top"
		}
		targetWidth = dimensions.width;
		targetHeight = dimensions.height;
		targetOffset = dimensions.offset;
		basePosition = $.extend({}, targetOffset);
		$.each(["my", "at"], function() {
			var pos = (options[this] || "").split(" "),
				horizontalOffset, verticalOffset;
			if (pos.length === 1) {
				pos = rhorizontal.test(pos[0]) ? pos.concat(["center"]) : rvertical.test(pos[0]) ? ["center"].concat(pos) : ["center", "center"]
			}
			pos[0] = rhorizontal.test(pos[0]) ? pos[0] : "center";
			pos[1] = rvertical.test(pos[1]) ? pos[1] : "center";
			horizontalOffset = roffset.exec(pos[0]);
			verticalOffset = roffset.exec(pos[1]);
			offsets[this] = [horizontalOffset ? horizontalOffset[0] : 0, verticalOffset ? verticalOffset[0] : 0];
			options[this] = [rposition.exec(pos[0])[0], rposition.exec(pos[1])[0]]
		});
		if (collision.length === 1) {
			collision[1] = collision[0]
		}
		if (options.at[0] === "right") {
			basePosition.left += targetWidth
		} else {
			if (options.at[0] === "center") {
				basePosition.left += targetWidth / 2
			}
		}
		if (options.at[1] === "bottom") {
			basePosition.top += targetHeight
		} else {
			if (options.at[1] === "center") {
				basePosition.top += targetHeight / 2
			}
		}
		atOffset = getOffsets(offsets.at, targetWidth, targetHeight);
		basePosition.left += atOffset[0];
		basePosition.top += atOffset[1];
		return this.each(function() {
			var collisionPosition, using, elem = $(this),
				elemWidth = elem.outerWidth(),
				elemHeight = elem.outerHeight(),
				marginLeft = parseCss(this, "marginLeft"),
				marginTop = parseCss(this, "marginTop"),
				collisionWidth = elemWidth + marginLeft + parseCss(this, "marginRight") + scrollInfo.width,
				collisionHeight = elemHeight + marginTop + parseCss(this, "marginBottom") + scrollInfo.height,
				position = $.extend({}, basePosition),
				myOffset = getOffsets(offsets.my, elem.outerWidth(), elem.outerHeight());
			if (options.my[0] === "right") {
				position.left -= elemWidth
			} else {
				if (options.my[0] === "center") {
					position.left -= elemWidth / 2
				}
			}
			if (options.my[1] === "bottom") {
				position.top -= elemHeight
			} else {
				if (options.my[1] === "center") {
					position.top -= elemHeight / 2
				}
			}
			position.left += myOffset[0];
			position.top += myOffset[1];
			if (!$.support.offsetFractions) {
				position.left = round(position.left);
				position.top = round(position.top)
			}
			collisionPosition = {
				marginLeft: marginLeft,
				marginTop: marginTop
			};
			$.each(["left", "top"], function(i, dir) {
				if ($.ui.position[collision[i]]) {
					$.ui.position[collision[i]][dir](position, {
						targetWidth: targetWidth,
						targetHeight: targetHeight,
						elemWidth: elemWidth,
						elemHeight: elemHeight,
						collisionPosition: collisionPosition,
						collisionWidth: collisionWidth,
						collisionHeight: collisionHeight,
						offset: [atOffset[0] + myOffset[0], atOffset[1] + myOffset[1]],
						my: options.my,
						at: options.at,
						within: within,
						elem: elem
					})
				}
			});
			if (options.using) {
				using = function(props) {
					var left = targetOffset.left - position.left,
						right = left + targetWidth - elemWidth,
						top = targetOffset.top - position.top,
						bottom = top + targetHeight - elemHeight,
						feedback = {
							target: {
								element: target,
								left: targetOffset.left,
								top: targetOffset.top,
								width: targetWidth,
								height: targetHeight
							},
							element: {
								element: elem,
								left: position.left,
								top: position.top,
								width: elemWidth,
								height: elemHeight
							},
							horizontal: right < 0 ? "left" : left > 0 ? "right" : "center",
							vertical: bottom < 0 ? "top" : top > 0 ? "bottom" : "middle"
						};
					if (targetWidth < elemWidth && abs(left + right) < targetWidth) {
						feedback.horizontal = "center"
					}
					if (targetHeight < elemHeight && abs(top + bottom) < targetHeight) {
						feedback.vertical = "middle"
					}
					if (max(abs(left), abs(right)) > max(abs(top), abs(bottom))) {
						feedback.important = "horizontal"
					} else {
						feedback.important = "vertical"
					}
					options.using.call(this, props, feedback)
				}
			}
			elem.offset($.extend(position, {
				using: using
			}))
		})
	};
	$.ui.position = {
		fit: {
			left: function(position, data) {
				var within = data.within,
					withinOffset = within.isWindow ? within.scrollLeft : within.offset.left,
					outerWidth = within.width,
					collisionPosLeft = position.left - data.collisionPosition.marginLeft,
					overLeft = withinOffset - collisionPosLeft,
					overRight = collisionPosLeft + data.collisionWidth - outerWidth - withinOffset,
					newOverRight;
				if (data.collisionWidth > outerWidth) {
					if (overLeft > 0 && overRight <= 0) {
						newOverRight = position.left + overLeft + data.collisionWidth - outerWidth - withinOffset;
						position.left += overLeft - newOverRight
					} else {
						if (overRight > 0 && overLeft <= 0) {
							position.left = withinOffset
						} else {
							if (overLeft > overRight) {
								position.left = withinOffset + outerWidth - data.collisionWidth
							} else {
								position.left = withinOffset
							}
						}
					}
				} else {
					if (overLeft > 0) {
						position.left += overLeft
					} else {
						if (overRight > 0) {
							position.left -= overRight
						} else {
							position.left = max(position.left - collisionPosLeft, position.left)
						}
					}
				}
			},
			top: function(position, data) {
				var within = data.within,
					withinOffset = within.isWindow ? within.scrollTop : within.offset.top,
					outerHeight = data.within.height,
					collisionPosTop = position.top - data.collisionPosition.marginTop,
					overTop = withinOffset - collisionPosTop,
					overBottom = collisionPosTop + data.collisionHeight - outerHeight - withinOffset,
					newOverBottom;
				if (data.collisionHeight > outerHeight) {
					if (overTop > 0 && overBottom <= 0) {
						newOverBottom = position.top + overTop + data.collisionHeight - outerHeight - withinOffset;
						position.top += overTop - newOverBottom
					} else {
						if (overBottom > 0 && overTop <= 0) {
							position.top = withinOffset
						} else {
							if (overTop > overBottom) {
								position.top = withinOffset + outerHeight - data.collisionHeight
							} else {
								position.top = withinOffset
							}
						}
					}
				} else {
					if (overTop > 0) {
						position.top += overTop
					} else {
						if (overBottom > 0) {
							position.top -= overBottom
						} else {
							position.top = max(position.top - collisionPosTop, position.top)
						}
					}
				}
			}
		},
		flip: {
			left: function(position, data) {
				var within = data.within,
					withinOffset = within.offset.left + within.scrollLeft,
					outerWidth = within.width,
					offsetLeft = within.isWindow ? within.scrollLeft : within.offset.left,
					collisionPosLeft = position.left - data.collisionPosition.marginLeft,
					overLeft = collisionPosLeft - offsetLeft,
					overRight = collisionPosLeft + data.collisionWidth - outerWidth - offsetLeft,
					myOffset = data.my[0] === "left" ? -data.elemWidth : data.my[0] === "right" ? data.elemWidth : 0,
					atOffset = data.at[0] === "left" ? data.targetWidth : data.at[0] === "right" ? -data.targetWidth : 0,
					offset = -2 * data.offset[0],
					newOverRight, newOverLeft;
				if (overLeft < 0) {
					newOverRight = position.left + myOffset + atOffset + offset + data.collisionWidth - outerWidth - withinOffset;
					if (newOverRight < 0 || newOverRight < abs(overLeft)) {
						position.left += myOffset + atOffset + offset
					}
				} else {
					if (overRight > 0) {
						newOverLeft = position.left - data.collisionPosition.marginLeft + myOffset + atOffset + offset - offsetLeft;
						if (newOverLeft > 0 || abs(newOverLeft) < overRight) {
							position.left += myOffset + atOffset + offset
						}
					}
				}
			},
			top: function(position, data) {
				var within = data.within,
					withinOffset = within.offset.top + within.scrollTop,
					outerHeight = within.height,
					offsetTop = within.isWindow ? within.scrollTop : within.offset.top,
					collisionPosTop = position.top - data.collisionPosition.marginTop,
					overTop = collisionPosTop - offsetTop,
					overBottom = collisionPosTop + data.collisionHeight - outerHeight - offsetTop,
					top = data.my[1] === "top",
					myOffset = top ? -data.elemHeight : data.my[1] === "bottom" ? data.elemHeight : 0,
					atOffset = data.at[1] === "top" ? data.targetHeight : data.at[1] === "bottom" ? -data.targetHeight : 0,
					offset = -2 * data.offset[1],
					newOverTop, newOverBottom;
				if (overTop < 0) {
					newOverBottom = position.top + myOffset + atOffset + offset + data.collisionHeight - outerHeight - withinOffset;
					if ((position.top + myOffset + atOffset + offset) > overTop && (newOverBottom < 0 || newOverBottom < abs(overTop))) {
						position.top += myOffset + atOffset + offset
					}
				} else {
					if (overBottom > 0) {
						newOverTop = position.top - data.collisionPosition.marginTop + myOffset + atOffset + offset - offsetTop;
						if ((position.top + myOffset + atOffset + offset) > overBottom && (newOverTop > 0 || abs(newOverTop) < overBottom)) {
							position.top += myOffset + atOffset + offset
						}
					}
				}
			}
		},
		flipfit: {
			left: function() {
				$.ui.position.flip.left.apply(this, arguments);
				$.ui.position.fit.left.apply(this, arguments)
			},
			top: function() {
				$.ui.position.flip.top.apply(this, arguments);
				$.ui.position.fit.top.apply(this, arguments)
			}
		}
	};
	(function() {
		var testElement, testElementParent, testElementStyle, offsetLeft, i, body = document.getElementsByTagName("body")[0],
			div = document.createElement("div");
		testElement = document.createElement(body ? "div" : "body");
		testElementStyle = {
			visibility: "hidden",
			width: 0,
			height: 0,
			border: 0,
			margin: 0,
			background: "none"
		};
		if (body) {
			$.extend(testElementStyle, {
				position: "absolute",
				left: "-1000px",
				top: "-1000px"
			})
		}
		for (i in testElementStyle) {
			testElement.style[i] = testElementStyle[i]
		}
		testElement.appendChild(div);
		testElementParent = body || document.documentElement;
		testElementParent.insertBefore(testElement, testElementParent.firstChild);
		div.style.cssText = "position: absolute; left: 10.7432222px;";
		offsetLeft = $(div).offset().left;
		$.support.offsetFractions = offsetLeft > 10 && offsetLeft < 11;
		testElement.innerHTML = "";
		testElementParent.removeChild(testElement)
	})()
}(jQuery));
[].indexOf || (Array.prototype.indexOf = function(value) {
	for (var i = this.length; i-- && this[i] !== value;) {}
	return i
});
[].first || (Array.prototype.first = function(options) {
	var settings = {
		predicate: null,
		start: 0
	};
	if ($.isFunction(options)) {
		$.extend(settings, {
			predicate: options
		})
	} else {
		$.extend(settings, options)
	}
	if (!settings.start) {
		settings.start = 0
	}
	for (var i = settings.start; i < this.length; ++i) {
		var item = this[i];
		if (settings.predicate(item)) {
			return item
		}
	}
	return null
});
[].where || (Array.prototype.where = function(options) {
	var settings = {
		predicate: null,
		start: 0
	};
	if ($.isFunction(options)) {
		$.extend(settings, {
			predicate: options
		})
	} else {
		$.extend(settings, options)
	}
	if (!settings.start) {
		settings.start = 0
	}
	var result = [];
	for (var i = settings.start; i < this.length; ++i) {
		var item = this[i];
		if (settings.predicate(item)) {
			result.push(item)
		}
	}
	return result
});
String.prototype.format = function() {
	var args = arguments;
	return this.replace(/\{(\d+)\}/g, function(m, i) {
		return args[i]
	})
};
String.format = function() {
	if (arguments.length == 0) {
		return null
	}
	var str = arguments[0];
	for (var i = 1; i < arguments.length; i++) {
		var re = new RegExp("\\{" + (i - 1) + "\\}", "gm");
		str = str.replace(re, arguments[i])
	}
	return str
};
(function($) {
	$.fn.hasBinded = function(event, handler) {
		var $evts = $(this).data("events")[event];
		if (!$evts) {
			return false
		}
		var obj = $evts.first(function(e) {
			return e.handler === handler
		});
		return obj != null
	};
	$.extend({
		generateGuid: function(split) {
			function s4() {
				return (((1 + Math.random()) * 65536) | 0).toString(16).substring(1)
			}
			if (split == null) {
				split = "-"
			}
			return (s4() + s4() + split + s4() + split + s4() + split + s4() + split + s4() + s4() + s4())
		},
		parseBool: function(str) {
			return /true/i.test(str)
		},
		isEmail: function(value) {
			var re = "/^(?:[\w\!\#\$\%\&\'\*\+\-\\\/\=\?\^\`\{\|\}\~]+\.)*[\w\!\#\$\%\&\'\*\+\-\\\/\=\?\^\`\{\|\}\~]+@(?:(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9\-](?!\.)){0,61}[a-zA-Z0-9]?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9\-](?!$)){0,61}[a-zA-Z0-9]?)|(?:\[(?:(?:[01]?\d{1,2}|2[0-4]\d|25[0-5])\.){3}(?:[01]?\d{1,2}|2[0-4]\d|25[0-5])\]))$/";
			return re.test(value)
		},
		isDate: function(value) {
			return !isNaN(new Date(value))
		},
		isIsoDate: function(value) {
			var mt = value.match(/^(\d{4})\-(\d{1,2})-(\d{1,2})$/);
			if (!mt) {
				return false
			}
			try {
				var dt = new Date(RegExp.$1, RegExp.$2, RegExp.$3);
				return true
			} catch (e) {
				return false
			}
		},
		parseDate: function(value) {
			if (typeof value === "string") {
				var a = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2}(?:\.\d*)?)(?:([\+-])(\d{2})\:(\d{2}))?Z?$/.exec(value);
				if (a) {
					var utcMilliseconds = Date.UTC(+a[1], +a[2] - 1, +a[3], +a[4], +a[5], +a[6]);
					return new Date(utcMilliseconds)
				}
			} else {
				return null
			}
		},
		pageWidth: function() {
			if ($.support.msie) {
				return document.compatMode == "CSS1Compat" ? document.documentElement.clientWidth : document.body.clientWidth
			} else {
				return self.innerWidth
			}
		},
		pageHeight: function() {
			if ($.support.msie) {
				return document.compatMode == "CSS1Compat" ? document.documentElement.clientHeight : document.body.clientHeight
			} else {
				return self.innerHeight
			}
		},
		getTimestamp: function() {
			return (new Date()).toGMTString()
		},
		formatWith: function(fmt, argObj) {
			var re = /\{(?!\{)([\w]+)(,([\+\-]?\d+))?(:((\{\{|\}\}|[^\{\}])*)?)?\}/ig;
			return fmt.replace(re, function() {
				var v = eval("(argObj." + arguments[1] + ")");
				var v_fmt = (arguments[5] ? arguments[5] : "").replace("{{", "{").replace("}}", "}");
				if (!isNaN(v)) {
					return $.formatNumber(v, {
						format: v_fmt,
						locale: "cn"
					})
				} else {
					if ($.isDate(v)) {
						return new Date(v).format(v_fmt, false)
					} else {
						return v
					}
				}
			})
		},
		join: function(strs) {
			var o = [];
			if ($.isArray(strs)) {
				o = strs
			} else {
				for (var i = 0; i < arguments.length; ++i) {
					o[i] = arguments[i]
				}
			}
			return o.join("")
		},
		swapInputVal: function($input1, $input2) {
			var tmp = $input1.val();
			$input1.val($input2.val());
			$input2.val(tmp)
		},
		getQueryString: function(url, name) {
			var reg = new RegExp("(^|\\?|&)" + name + "=([^&]*)(\\s|&|$)", "i");
			if (reg.test(url)) {
				return unescape(RegExp.$2.replace(/\+/g, " "))
			}
			return ""
		}
	})
})(jQuery);
(function($) {
	$.fn.outerHtml = function() {
		$t = $(this);
		if ("outerHTML" in $t[0]) {
			return $t[0].outerHTML
		} else {
			var content = $t.wrap("<div></div>").parent().html();
			$t.unwrap();
			return content
		}
	}
})(jQuery);
(function($) {
	$.fn.tabs = function($panes, options) {
		var F = null;
		var S = {
			currentCss: "current",
			event: "mouseenter",
			speed: 0,
			locatePane: function($tab, $tabs, $panes) {
				var idx = $tabs.index($tab[0]);
				return $panes[idx]
			},
			onShowing: F
		};
		var $tabs = $(this);
		$panes = $($panes);
		$.extend(true, S, options);
		var $currentTabs = $(this).filter("." + S.currentCss + ":eq(0)");
		if ($currentTabs.length == 0) {
			$currentTabs = $tabs.eq(0)
		}
		var $currentPane = S.locatePane($currentTabs, $tabs, $panes);
		$panes.hide();
		if ($currentPane) {
			$($currentPane).show()
		}
		return $(this).each(function(idx) {
			$(this).bind(S.event, function(e) {
				e.preventDefault();
				var $tab = $(this);
				var $oldPane = $panes.filter(":visible");
				var $newPane = S.locatePane($tab, $tabs, $panes);

				function resetCss() {
					$tabs.removeClass(S.currentCss);
					$tab.addClass(S.currentCss)
				}
				if (!$newPane) {
					resetCss();
					$oldPane.hide(S.speed);
					return
				} else {
					$newPane = $($newPane)
				}
				if ($oldPane && $newPane && $oldPane.get(0) == $newPane.get(0)) {
					resetCss();
					return
				}
				function showPane($pane) {
					if ($pane.length == 0) {
						return
					}
					if (S.onShowing && $.isFunction(S.onShowing)) {
						S.onShowing({
							tab: $tab,
							tabs: $tabs,
							pane: $pane,
							panes: $panes
						})
					}
					$pane.show(S.speed)
				}
				if ($oldPane.length > 0) {
					resetCss();
					$oldPane.hide(S.speed, function() {
						showPane($newPane)
					})
				} else {
					resetCss();
					showPane($newPane)
				}
			})
		})
	}
})(jQuery);
(function($) {
	function tips(opt) {
		var all_pos = ["bl", "bc", "br", "lt", "lc", "lb", "tl", "tc", "tr", "rt", "rc", "rb"];
		this.options = {
			tipId: "global-tip",
			pos: {
				my: "left+12 top",
				at: "right center",
				collision: "flipfit flipfit",
				using: function(p, e) {
					for (var i = 0; i < all_pos.length; ++i) {
						$(this).removeClass("tip-pos-" + all_pos[i])
					}
					var cssClass = e.important == "horizontal" ? (e.horizontal.substr(0, 1) + e.vertical.substr(0, 1)) : (e.vertical.substr(0, 1) + e.horizontal.substr(0, 1));
					$(this).css({
						left: p.left,
						top: p.top
					}).addClass("tip-pos-" + cssClass).show()
				}
			}
		};
		$.extend(true, this.options, opt);
		this.$element = $('<div id="' + this.options.tipId + '" class="tip"><div class="tip-tip clearfix"></div><div class="tip-content"></div></div>').appendTo("body").bgiframe().hide().mouseleave(function(e) {
			e.preventDefault();
			$(this).hide()
		});
		this.show = function(target, content) {
			this.$element.css({
				left: "-9999px"
			}).show();
			var $content = this.$element.find(".tip-content");
			$content.html(content);
			this.$element.width($content.outerWidth()).height($content.outerHeight());
			$.extend(true, this.options.pos, {
				of: $(target)
			});
			this.$element.position(this.options.pos)
		};
		this.setContent = function(content) {
			this.$element.css({
				width: "auto",
				height: "auto"
			}).find(".tip-content").html(content);
			this.$element.position(this.options.pos)
		};
		this.hide = function() {
			for (var i = 0; i < all_pos.length; ++i) {
				this.$element.removeClass("tip-pos-" + all_pos[i])
			}
			this.$element.css({
				left: "auto",
				top: "auto",
				right: "auto",
				bottom: "auto"
			}).hide()
		}
	}
	$.tips = {
		create: function(options) {
			var tip = new tips(options);
			$.tips.hash.push(tip);
			return tip
		},
		get: function(tipId) {
			return $.tips.hash.first(function(item) {
				return item.options.tipId == tipId
			})
		},
		hash: []
	};
	$.fn.bindTips = function(tipId, fnGetContent) {
		var tip = $.tips.hash.first(function(item) {
			return item.options.tipId == tipId
		});
		if (!tip) {
			return
		}
		var getContent = function($sender) {
				return $sender.attr("tip")
			};
		if ($.isFunction(fnGetContent)) {
			getContent = fnGetContent
		}
		$(this).mouseenter(function() {
			tip.show($(this), getContent($(this)))
		}).mouseleave(function() {
			tip.hide()
		}).each(function() {
			$(this).attr("tip", $(this).attr("title")).attr("title", "")
		})
	}
})(jQuery);
(function($) {
	function dialog(win) {
		this.$win = win;
		this.$win.attr("class").match(/jqmID(\d+)/);
		this.id = RegExp.$1;
		this.setTitle = function(title) {
			this.$win.find(".title h4").text(title)
		};
		this.hide = function() {
			try {
				this.$win.jqmHide()
			} catch (e) {}
		};
		this.resize = function(w, h) {
			var $win = this.$win,
				win_w = w,
				win_h = h + $win.find(".title").outerHeight();
			$win.animate({
				width: win_w,
				height: win_h,
				left: ($.pageWidth() - win_w) / 2 + $(window).scrollLeft(),
				top: ($.pageHeight() - win_h) / 2 + +$(window).scrollTop()
			}, {
				complete: function() {
					var $iframe = $win.find("iframe");
					$iframe.height($win.innerHeight() - $win.find(">.title").outerHeight())
				}
			})
		}
	}
	$.extend({
		messageBox: function(options) {
			var SET = {
				title: null,
				content: null,
				width: 400,
				icon: "information",
				buttons: "OK",
				localeName: "LC",
				callback: function(dlg, result) {
					dlg.hide()
				},
				drag: {
					dragable: true
				},
				resize: {
					resizeable: true,
					minWidth: undefined,
					maxWidth: undefined,
					minHeight: undefined,
					maxHeight: undefined
				}
			};
			$.extend(true, SET, options);
			SET.icon = SET.icon.toLowerCase();
			if (SET.width < SET.minWidth) {
				SET.width = SET.minWidth
			}
			if (SET.height < SET.minHeight) {
				SET.height = SET.minHeigh
			}
			var $win = $(['<div class="jqmWindow">', '<div class="title clearfix">', '<a href="javascript:;" class="close" title="' + eval(SET.localeName + ".Dlg_Close") + '"></a>', "<h4>" + (SET.title ? SET.title : eval(SET.localeName + ".Dlg_title_" + SET.icon)) + "</h4>", "</div>", '<div class="content-wrap clearfix">', '<i class="icon icon-' + SET.icon + '"></i>', '<div class="content">' + SET.content + "</div>", "</div>", '<div class="button-panel clearfix"></div>', "</div>"].join(""));
			$("body").append($win);
			var $dlg = $win.jqm({
				modal: true,
				onHide: function(e) {
					e.w.remove();
					e.o.remove();
					delete $.jqm.hash[e.s]
				},
				onShow: function(e) {
					var $win = $(e.w);
					$win.css({
						width: SET.width,
						left: ($.pageWidth() - SET.width) / 2 + $(window).scrollLeft(),
						top: ($.pageHeight() - $win.outerHeight()) / 2 + +$(window).scrollTop()
					})
				}
			});
			var dlg = new dialog($win);
			$.extend($.jqm.hash[dlg.id], {
				dlg: dlg
			});
			var $bp = $win.find(".button-panel");
			if (SET.buttons == "OKCancel") {
				$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Cancel") + "</a>").click(function() {
					SET.callback(dlg, "cancel")
				}));
				$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_OK") + "</a>").click(function() {
					SET.callback($win, "ok")
				}))
			} else {
				if (SET.buttons == "AbortRetryIgnore") {
					$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Ignore") + "</a>").click(function() {
						SET.callback(dlg, "ignore")
					}));
					$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Retry") + "</a>").click(function() {
						SET.callback(dlg, "retry")
					}));
					$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Abort") + "</a>").click(function() {
						SET.callback(dlg, "abort")
					}))
				} else {
					if (SET.buttons == "YesNoCancel") {
						$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Cancel") + "</a>").click(function() {
							SET.callback(dlg, "cancel")
						}));
						$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_No") + "</a>").click(function() {
							SET.callback(dlg, "no")
						}));
						$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Yes") + "</a>").click(function() {
							SET.callback(dlg, "yes")
						}))
					} else {
						if (SET.buttons == "YesNo") {
							$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_No") + "</a>").click(function() {
								SET.callback(dlg, "no")
							}));
							$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Yes") + "</a>").click(function() {
								SET.callback(dlg, "yes")
							}))
						} else {
							if (SET.RetryCancel == "RetryCancel") {
								$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Cancel") + "</a>").click(function() {
									SET.callback(dlg, "cancel")
								}));
								$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_Retry") + "</a>").click(function() {
									SET.callback(dlg, "retry")
								}))
							} else {
								$bp.append($('<a href="javascript:;">' + eval(SET.localeName + ".Dlg_OK") + "</a>").click(function() {
									SET.callback(dlg, "ok")
								}))
							}
						}
					}
				}
			}
			$win.find(".close").click(function() {
				SET.callback(dlg, "none")
			});
			if ($.isFunction($win.draggable) && SET.drag.dragable) {
				$win.find(".title").css({
					cursor: "move"
				});
				$win.draggable({
					handle: $win.find(".title")
				})
			}
			if (SET.resize.resizeable && $win.resizeable) {
				$win.resizable($.extend(SET.resize, {
					handlers: "n,e,s,w"
				}))
			}
			$dlg.jqmShow()
		},
		alert: function(title, content, icon, callback) {
			$.messageBox({
				icon: icon,
				buttons: "OK",
				title: title,
				content: content,
				callback: callback
			})
		},
		confirm: function(title, content, callback) {
			$.messageBox({
				icon: "question",
				buttons: "YesNo",
				title: title,
				content: content,
				callback: callback
			})
		},
		getDialog: function(dialogId) {
			if(dialogId.indexOf("#") > 0 ){
                dialogId = dialogId.replace('#', '');
            }
			return $.jqm.hash[dialogId].dlg
		},
		showDialog: function(options) {
			var SET = {
				dialogIdName: "_dialogId",
				title: null,
				url: null,
				data: {},
				localeName: "LC",
				callback: function($win, result) {
					$win.jqmHide()
				},
				width: 400,
				height: 300,
				autoResize: true,
				drag: {
					dragable: true
				},
				resize: {
					resizeable: true,
					minWidth: undefined,
					maxWidth: undefined,
					minHeight: undefined,
					maxHeight: undefined
				},
				onHide: null,
				hideTitle: false
			};
			$.extend(true, SET, options);
			var $win = $(['<div class="jqmWindow">', '<div class="title clearfix" style="' + (SET.hideTitle ? "display:none" : "") + '">', '<a href="javascript:;" class="close" title="' + eval(SET.localeName + ".Dlg_Close") + '"></a>', "<h4>" + (SET.title ? SET.title : eval(SET.localeName + ".Dlg_title_" + SET.icon)) + "</h4>", "</div>", '<div class="content" style="float:none; padding:0; margin:0">', '<iframe frameborder="0" scrolling="yes" style="width:100%;height:100%; display:none" src="about:blank"></iframe>', '<div class="loading"><img alt="Loading" src="//s.trackingmore.com/images/icons/loading.gif" />Loading...</div>', "</div>", "</div>"].join(""));
			$win.find(".close").click(function() {
				SET.callback($win, "none")
			});
			$win.find(".content").height(SET.height);
			$("body").append($win);
			$win.find("iframe").load(function() {
				var $iframe = $(this),
					$iframe_cont = $iframe.contents();
				$win.find("h4").text($iframe_cont.find("head title").text());
				$iframe.show().next("div.loading").hide()
			}).hide().next("div.loading").show();
			if ($.isFunction($win.draggable) && SET.drag.dragable) {
				$win.find(".title").css({
					cursor: "move"
				});
				$win.draggable({
					handle: $win.find(".title"),
					start: function(event, ui) {
						$(this).find("iframe").hide()
					},
					stop: function(event, ui) {
						$(this).find("iframe").show()
					}
				})
			}
			if ($.isFunction($win.resizable) && SET.resize.resizeable) {
				$win.resizable($.extend(SET.resize, {
					handlers: "n,e,s,w",
					iframeFix: true,
					start: function(event, ui) {
						$win.find(".content iframe").hide()
					},
					stop: function(event, ui) {
						$win.find(".content iframe").show();
						$win.find(".content").height($win.innerHeight() - $win.find(">.title").outerHeight())
					}
				}))
			}
			$win.jqm({
				modal: true,
				onHide: function(e) {
					e.w.remove();
					e.o.remove();
					delete $.jqm.hash[e.s];
					if (SET.onHide) {
						SET.onHide(e)
					}
				},
				onShow: function(e) {
					var $win = $(e.w);
					var win_w = SET.width,
						win_h = SET.height + $win.find(".title").outerHeight();
					$win.css({
						width: win_w,
						height: win_h,
						left: ($.pageWidth() - win_w) / 2 + $(window).scrollLeft(),
						top: ($.pageHeight() - win_h) / 2 + $(window).scrollTop()
					});
					var p = {};
					$.extend(true, p, SET.data);
					eval('$.extend(true, p, { "' + SET.dialogIdName + '": e.s});');
					var url = SET.url + "?" + decodeURIComponent($.param(p));
					e.w.find("iframe").attr("src", url);
					$("html,body").css({
						"z-index": 1
					})
				}
			});
			var dlg = new dialog($win);
			$.extend($.jqm.hash[dlg.id], {
				dlg: dlg
			});
			$win.jqmShow();
			return dlg
		}
	})
})(jQuery);
var ZeroClipboard = {
	version: "1.0.7",
	clients: {},
	moviePath: "//s.trackingmore.com/ZeroClipboard.swf",
	nextId: 1,
	$: function(thingy) {
		if (typeof(thingy) == "string") {
			thingy = document.getElementById(thingy)
		}
		if (!thingy.addClass) {
			thingy.hide = function() {
				this.style.display = "none"
			};
			thingy.show = function() {
				this.style.display = ""
			};
			thingy.addClass = function(name) {
				this.removeClass(name);
				this.className += " " + name
			};
			thingy.removeClass = function(name) {
				var classes = this.className.split(/\s+/);
				var idx = -1;
				for (var k = 0; k < classes.length; k++) {
					if (classes[k] == name) {
						idx = k;
						k = classes.length
					}
				}
				if (idx > -1) {
					classes.splice(idx, 1);
					this.className = classes.join(" ")
				}
				return this
			};
			thingy.hasClass = function(name) {
				return !!this.className.match(new RegExp("\\s*" + name + "\\s*"))
			}
		}
		return thingy
	},
	setMoviePath: function(path) {
		this.moviePath = path
	},
	dispatch: function(id, eventName, args) {
		var client = this.clients[id];
		if (client) {
			client.receiveEvent(eventName, args)
		}
	},
	register: function(id, client) {
		this.clients[id] = client
	},
	getDOMObjectPosition: function(obj, stopObj) {
		var info = {
			left: 0,
			top: 0,
			width: obj.width ? obj.width : obj.offsetWidth,
			height: obj.height ? obj.height : obj.offsetHeight
		};
		while (obj && (obj != stopObj)) {
			info.left += obj.offsetLeft;
			info.top += obj.offsetTop;
			obj = obj.offsetParent
		}
		return info
	},
	Client: function(elem) {
		this.handlers = {};
		this.id = ZeroClipboard.nextId++;
		this.movieId = "ZeroClipboardMovie_" + this.id;
		ZeroClipboard.register(this.id, this);
		if (elem) {
			this.glue(elem)
		}
	}
};
ZeroClipboard.Client.prototype = {
	id: 0,
	ready: false,
	movie: null,
	clipText: "",
	handCursorEnabled: true,
	cssEffects: true,
	handlers: null,
	glue: function(elem, appendElem, stylesToAdd) {
		this.domElement = ZeroClipboard.$(elem);
		var zIndex = 99;
		if (this.domElement.style.zIndex) {
			zIndex = parseInt(this.domElement.style.zIndex, 10) + 1
		}
		if (typeof(appendElem) == "string") {
			appendElem = ZeroClipboard.$(appendElem)
		} else {
			if (typeof(appendElem) == "undefined") {
				appendElem = document.getElementsByTagName("body")[0]
			}
		}
		var box = ZeroClipboard.getDOMObjectPosition(this.domElement, appendElem);
		this.div = document.createElement("div");
		var style = this.div.style;
		style.position = "absolute";
		style.left = "" + box.left + "px";
		style.top = "" + box.top + "px";
		style.width = "" + box.width + "px";
		style.height = "" + box.height + "px";
		style.zIndex = zIndex;
		if (typeof(stylesToAdd) == "object") {
			for (addedStyle in stylesToAdd) {
				style[addedStyle] = stylesToAdd[addedStyle]
			}
		}
		appendElem.appendChild(this.div);
		this.div.innerHTML = this.getHTML(box.width, box.height)
	},
	getHTML: function(width, height) {
		var html = "";
		var flashvars = "id=" + this.id + "&width=" + width + "&height=" + height;
		if (navigator.userAgent.match(/MSIE/)) {
			var protocol = location.href.match(/^https/i) ? "https://" : "http://";
			html += '<object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="' + protocol + 'download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0" width="' + width + '" height="' + height + '" id="' + this.movieId + '" align="middle"><param name="allowScriptAccess" value="always" /><param name="allowFullScreen" value="false" /><param name="movie" value="' + ZeroClipboard.moviePath + '" /><param name="loop" value="false" /><param name="menu" value="false" /><param name="quality" value="best" /><param name="bgcolor" value="#ffffff" /><param name="flashvars" value="' + flashvars + '"/><param name="wmode" value="transparent"/></object>'
		} else {
			html += '<embed id="' + this.movieId + '" src="' + ZeroClipboard.moviePath + '" loop="false" menu="false" quality="best" bgcolor="#ffffff" width="' + width + '" height="' + height + '" name="' + this.movieId + '" align="middle" allowScriptAccess="always" allowFullScreen="false" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer" flashvars="' + flashvars + '" wmode="transparent" />'
		}
		return html
	},
	hide: function() {
		if (this.div) {
			this.div.style.left = "-2000px"
		}
	},
	show: function() {
		this.reposition()
	},
	destroy: function() {
		if (this.domElement && this.div) {
			this.hide();
			this.div.innerHTML = "";
			var body = document.getElementsByTagName("body")[0];
			try {
				body.removeChild(this.div)
			} catch (e) {}
			this.domElement = null;
			this.div = null
		}
	},
	reposition: function(elem) {
		if (elem) {
			this.domElement = ZeroClipboard.$(elem);
			if (!this.domElement) {
				this.hide()
			}
		}
		if (this.domElement && this.div) {
			var box = ZeroClipboard.getDOMObjectPosition(this.domElement);
			var style = this.div.style;
			style.left = "" + box.left + "px";
			style.top = "" + box.top + "px"
		}
	},
	setText: function(newText) {
		this.clipText = newText;
		if (this.ready) {
			this.movie.setText(newText)
		}
	},
	addEventListener: function(eventName, func) {
		eventName = eventName.toString().toLowerCase().replace(/^on/, "");
		if (!this.handlers[eventName]) {
			this.handlers[eventName] = []
		}
		this.handlers[eventName].push(func)
	},
	setHandCursor: function(enabled) {
		this.handCursorEnabled = enabled;
		if (this.ready) {
			this.movie.setHandCursor(enabled)
		}
	},
	setCSSEffects: function(enabled) {
		this.cssEffects = !! enabled
	},
	receiveEvent: function(eventName, args) {
		eventName = eventName.toString().toLowerCase().replace(/^on/, "");
		switch (eventName) {
		case "load":
			this.movie = document.getElementById(this.movieId);
			if (!this.movie) {
				var self = this;
				setTimeout(function() {
					self.receiveEvent("load", null)
				}, 1);
				return
			}
			if (!this.ready && navigator.userAgent.match(/Firefox/) && navigator.userAgent.match(/Windows/)) {
				var self = this;
				setTimeout(function() {
					self.receiveEvent("load", null)
				}, 100);
				this.ready = true;
				return
			}
			this.ready = true;
			this.movie.setText(this.clipText);
			this.movie.setHandCursor(this.handCursorEnabled);
			break;
		case "mouseover":
			if (this.domElement && this.cssEffects) {
				this.domElement.addClass("hover");
				if (this.recoverActive) {
					this.domElement.addClass("active")
				}
			}
			break;
		case "mouseout":
			if (this.domElement && this.cssEffects) {
				this.recoverActive = false;
				if (this.domElement.hasClass("active")) {
					this.domElement.removeClass("active");
					this.recoverActive = true
				}
				this.domElement.removeClass("hover")
			}
			break;
		case "mousedown":
			if (this.domElement && this.cssEffects) {
				this.domElement.addClass("active")
			}
			break;
		case "mouseup":
			if (this.domElement && this.cssEffects) {
				this.domElement.removeClass("active");
				this.recoverActive = false
			}
			break
		}
		if (this.handlers[eventName]) {
			for (var idx = 0, len = this.handlers[eventName].length; idx < len; idx++) {
				var func = this.handlers[eventName][idx];
				if (typeof(func) == "function") {
					func(this, args)
				} else {
					if ((typeof(func) == "object") && (func.length == 2)) {
						func[0][func[1]](this, args)
					} else {
						if (typeof(func) == "string") {
							window[func](this, args)
						}
					}
				}
			}
		}
	}
};
(function($) {
	$.extend({
		_zeroClipboards: [],
		zeroClipboard: function(options) {
			if (!options) {
				options = ""
			}
			if (typeof(options) == "string") {
				var tag = navigator.userAgent.match(/MSIE/) ? "object" : "embed";
				var $swf = $("#zeroClipboard-container-" + options + " " + tag); 
				if($swf && $swf.attr("id")){
					$swf.attr("id").match(/ZeroClipboardMovie_(\d+)/);
					var id = parseInt(RegExp.$1, 10);
					for (var i = 0; i < $._zeroClipboards.length; ++i) {
						var o = $._zeroClipboards[i];
						if (o.id == id) {
							return o
						}
					}
				}
				return null
			}
			var F = undefined;
			var SET = {
				id: "",
				load: F,
				events: {
					load: F,
					mouseout: F
				}
			};
			$.extend(true, SET, options);
			var clip = new ZeroClipboard.Client();
			var containerId = "zeroClipboard-container-" + SET.id;
			var $html = $('<div id="' + containerId + '" style="position:absolute; width:100px; height:20px; left:-9999px; top:-9999px;"><a style="display:block; width:100%;height:100%; font-size:0"></a></div>').appendTo("body");
			clip.setHandCursor(true);
			clip.addEventListener("mouseout", function(client) {
				$("#" + containerId).css({
					left: "-9999px",
					top: "-9999px"
				});
				if (clip.currentTarget) {
					$(clip.currentTarget).removeClass("hover")
				}
				if (SET.events.mouseout) {
					SET.events.mouseout(client)
				}
			});
			for (var key in SET.events) {
				key = key.toLowerCase();
				var f = SET.events[key];
				if (key == "mouseout") {
					continue
				}
				clip.addEventListener(key, f)
			}
			clip.glue($html.find("a").get(0), containerId);
			$._zeroClipboards.push(clip)
		}
	});
	$.fn.bindZeroClipboard = function(clipboardId) {
		if (!clipboardId) {
			clipboardId = ""
		}
		var clip = $.zeroClipboard(clipboardId);
		$(this).mouseenter(function() {
			var p = $(this).offset();
			var w = $(this).outerWidth();
			var h = $(this).outerHeight();
			var $c = $("#zeroClipboard-container-" + clipboardId).css({
				left: p.left,
				top: p.top,
				width: w + "px",
				height: h + "px"
			});
			var t = $(this).attr("title");
			var tag = navigator.userAgent.match(/MSIE/) ? "object" : "embed";
			$c.find(tag).attr("width", w).attr("height", h).attr("title", t);
			$c.find(tag).parent().width(w).height(h);
			$(this).addClass("hover");
			clip.currentTarget = this
		})
	}
})(jQuery);


function createBookmark(sURL, sTitle, lang) {
	if (document.all && window.external) {
		window.external.AddFavorite(sURL, sTitle)
	} else {
		if (window.sidebar) {
			window.sidebar.addPanel(sTitle, sURL, "")
		} else {
			$.alert(null, LC.Err_CreateBookmarkFail)
		}
	}
}
function importNumbers(sender, lang, rule) {
	var formId = $(sender).closest("form").attr("id");
	$.showDialog({
		url: "/tools/importNumbers.php",
		title: "import numbers",
		data: {
			formId: formId,
			rule: rule,
			lang:lang
		},
		width: 820,
		height: 400
	})
}

function importFileNumbers(sender, lang) {
	var formId = 0;
	$.showDialog({
		url: "/tools/importFile.php",
		title: "import numbers",
		data: {
			formId: formId,
			lang:lang
		},
		width: 820,
		height: 589
	})
}
function importFileNumbers1(sender, lang) {
	var formId = 0;
	$.showDialog({
		url: "/tools/newParcel.php",
		title: "import numbers",
		data: {
			formId: formId,
			lang:lang
		},
		width: 900,
		height: 570
	})
}

function shipmentsFunctionNumbers(sender, lang,apikeyId) {
	var formId = 0;
	$.showDialog({
		url: "./deliver_goods/importFile.php",
		title: "import numbers",
		data: {
			formId: formId,
			lang:lang,
			apikeyId:apikeyId
		},
		width: 620,
		height: 389
	})
}
function importTrackingNumbers(sender, lang) {
	var formId = 0;
	$.showDialog({
		url: "/tools/importTrackingNumbers.php",
		title: "import numbers",
		data: {
			formId: formId
		},
		width: 980,
		height: 389
	})
}

function clearInput(sender) {
	$(sender).closest("form").find("textarea").val("");
	initInputs()
}
function submitTrack(sender, event, pt ) {
	var e = event ? event : (window.event ? window.event : null);
	if (e.preventDefault) {
		e.preventDefault()
	} else {
		e.returnValue = false
	}
	var $frm = $(sender).closest("form");
	var numbers = $.trim($frm.find("textarea").val());
	if (numbers == "") {
		$.alert(null, LC.NumbersRequired);
		return
	}
	var nums = [],
		ignoreNums = [],
		re = /^[A-Za-z0-9-_]+$/,
		lines = numbers.split("\n");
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
		$.alert(null, LC.NumbersRequired);
		return
	}
	function doSumbit() {
		var action = $frm.attr("action");
		var target = $frm.attr("target");
		var $frm2 = $('<form method="get" action="' + action + '" target="' + target + '"></form>').appendTo("body");
		if(nums.length == 1){
		    $frm2.prepend('<input type="hidden" name="expand" value="1" />');    	
		}
		$frm2.append('<input type="hidden" name="lang" value="' + CUR_LANG + '" />');
		$frm2.append('<input type="hidden" name="express" value="' + $('#expressname').val() + '" />');
		$frm2.append('<input type="hidden" name="tracknumber" value="' + nums.join(",") + '" />');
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


function bingTranslate(options) {
	function doTranslate() {
		var e = $.cookie("Bing"),
			t = ""; 
		if (e === "" || e === null || e === undefined) {
			var n = {
				oncomplete: fnCallbackName,
				onerror: fnOnErrorName,
				appId: "183607180073CD3C6AA6A9A69FDDD7FF029EF679",
				to: to,
				text: text
			};
			from && from !== "" && $.extend(n, {
				from: from
			}), t = "//api.microsofttranslator.com/V2/Ajax.svc/Translate?" + $.param(n)
		} else {
			var n = {
				oncomplete: fnCallbackName,
				onerror: fnOnErrorName,
				appId: e,
				from: "",
				to: to,
				text: text
			};
			from && from !== "" && $.extend(n, {
				from: from
			}), t = "//api.microsofttranslator.com/V2/Ajax.svc/Translate?appId=Bearer " + encodeURIComponent(e) + "&from=" + encodeURIComponent(n.from) + "&to=" + encodeURIComponent(n.to) + "&text=" + encodeURIComponent(text) + "&oncomplete=" + n.oncomplete + "&onerror=" + n.onerror
		}
		js.src = t, header.appendChild(js);
	}
	var from = options.from,
		to = options.to,
		text = options.text,
		oncomplete = options.oncomplete,
		context = options.context,
		js = document.createElement("script"),
		header = document.getElementsByTagName("head")[0],
		now = (new Date).getTime(),
		fnCallbackName = "translateCallback_" + now,
		fnOnErrorName = "translateOnError_" + now;
	window[fnCallbackName] = function(response) {
		if ($.isFunction(oncomplete)) oncomplete(response, context);
		else {
			if (typeof oncomplete != "string") throw "DEBUG:参数异常";
			eval(oncomplete + "(response, context)")
		}
		header.removeChild(js), window[fnCallbackName] = null, window[fnOnErrorName] = null
	}, window[fnOnErrorName] = function(response) {
		if ($.isFunction(oncomplete)) oncomplete(text, context);
		else {
			if (typeof oncomplete != "string") throw "DEBUG:参数异常";
			eval(oncomplete + "(text, context)")
		}
		header.removeChild(js), window[fnCallbackName] = null, window[fnOnErrorName] = null
	};
	var bing = $.cookie("Bing");
	bing ? doTranslate() : $.ajax({
		type: "get",
		dataType: "jsonp",
		url: "//my.trackingmore.com/tools/HandlerBing.php",
		crossDomain: !0,
		timeout: 14e4,
		success: doTranslate
	})
}

function getOneRestServer(absUrl) {
	var idx = parseInt(Math.random() * 100) % REST_SERVERS.length;
	return REST_SERVERS[idx] + absUrl
}
function calcNumberCount(sender) {
	var lines = $(sender).val().split("\n");
	var re = /^[A-Za-z0-9]+$/;
	var sum = 0;
	for (var i = 0; i < lines.length; ++i) {
		var line = $.trim(lines[i]);
		if (line == "") {
			continue
		}
		if (/^[A-Za-z0-9]+$/.test(line)) {
			++sum
		}
	}
	$(sender).closest("form").find(".nums-count").text("(" + sum + ")")
}
function _defaultOnFocus() {
	$(this).removeClass("blur");
	var v = $.trim($(this).val());
	var tip = $(this).attr("title");
	if (v == tip) {
		$(this).val("")
	}
}
function _defaultOnBlur() {
	var v = $.trim($(this).val());
	var t = $(this).attr("title");
	if (v == "" || v == t) {
		$(this).val(t);
		$(this).addClass("blur")
	} else {
		$(this).removeClass("blur")
	}
	if (this.tagName.toLowerCase() != "textarea") {
		return
	}
	calcNumberCount(this)
}
function _defaultOnKeypress() {
	if (this.tagName.toLowerCase() != "textarea") {
		return
	}
	calcNumberCount(this)
}
function initInputs() {
	$("input[title],textarea[title]").unbind("focus", _defaultOnFocus).unbind("blur", _defaultOnBlur).unbind("keypress", _defaultOnKeypress).bind("focus", _defaultOnFocus).bind("blur", _defaultOnBlur).bind("keypress", _defaultOnKeypress).each(_defaultOnBlur)
}


function getCookieNums(key, defaultValue) {
	try {
		var nums = $.parseJSON($.cookie("nums"));
		return eval("nums." + key + ";")
	} catch (e) {
		return defaultValue
	}
}
function setCookieNums(key, value) {
	var nums;
	try {
		nums = $.parseJSON($.cookie("nums"))
	} catch (e) {}
	if (!nums) {
		nums = {}
	}
	eval("nums." + key + "=value;");
	$.cookie("nums", JSON.stringify(nums), {
		path: "/",
		expires: 3650
	})
}
function AjaxQueue(concurrentLimit) {
	var requests = [],
		concurrentLimit = concurrentLimit,
		concurrentCount = 0;

	function runAjax(ajaxOptions) {
		concurrentCount++;
		var userComplete = ajaxOptions.complete;
		ajaxOptions.complete = function(jqXhr, textStatus) {
			if (typeof userComplete === "function") {
				userComplete(jqXhr, textStatus)
			}
			concurrentCount--;
			if (requests.length === 0) {
				return
			}
			var topAjaxOptions = requests[0];
			requests.splice(0, 1);
			runAjax(topAjaxOptions)
		};
		$.ajax(ajaxOptions)
	}
	this.add = function(ajaxOptions) {
		if (concurrentCount < concurrentLimit) {
			runAjax(ajaxOptions)
		} else {
			requests.push(ajaxOptions)
		}
	}
};
function showTranslateDialogCore(e) {
	var t = $("#languageDialog"),
		n = 0;
	$(".jqm-init").each(function() {
		var e = parseInt($(this).css("z-Index"), 10);
		e > n && (n = e)
	}), n !== 0 && t.css({
		"z-Index": n + 2
	}), $(".message-popup-close>A", t).unbind("click").click(function() {
		t.jqmHide()
	});
	var r = translateToLang();
	$("[data-lang]", t).each(function() {
		var n = $(this).parent().removeClass("on");
		parseInt($(this).attr("data-lang"), 10) === r ? n.addClass("on") : $(this).unbind("click").click(function() {
			var n = $(this).attr("data-lang");
			translateToLang(n), t.jqmHide(), e(n)
		})
	}), t.css({
		visibility: "hidden"
	}).show().position({
		my: "center",
		at: "center",
		of: window
	}).css({
		visibility: "visible"
	}).jqm({
		modal: !1
	}).jqmShow()
}

function showName(kuaidicom,self){

	var commentTR =  $(self).parent();
	var commentA = commentTR.find(".a-comment");
	var commentBox = commentTR.find(".comment-box");
	var commentInput = commentBox.find("input");
	
	if(commentA.attr("title") == LC.AddComment){
		commentInput.val("");
	}else{
		commentInput.val(commentA.attr("title"));
	}
	commentA.hide();
	commentBox.show();
	commentInput.focus();
}
String.prototype.TrimTW=function(){
	return this.replace(/(^\s*)|(\s*$)/g,"");
}
function submitName(fid,self,sid){
	var commentSpan = $(self).parent();
	var commentInput = $(self).siblings("input");
	var commentA = commentSpan.siblings(".a-comment");
	var fcomment = commentInput.val().TrimTW();
	var fsubcomment = "";
	var gCommentStrLength = 20;
	$.ajax({
		type: "POST",
	   	url: "addname.php",
	   	data: "sid="+sid+"&commentid=" + fid + "&comment=" + encodeURIComponent(fcomment),
		dataType:"json",
	   	success: function(result){
			if(result){
				if(fcomment != ""){
					if(fcomment.length > gCommentStrLength){
						fsubcomment = fcomment.substring(0,gCommentStrLength) + "...";
					}else{
						fsubcomment = fcomment+'<i class="fa fa-pencil" aria-hidden="true"></i>';
					}
					commentA.attr("title",fcomment).html(fsubcomment).removeClass("a-comment-null");
				}else{
					L.fsubcomment = LC.AddComment+'<i class="fa fa-pencil" aria-hidden="true"></i>';
					commentA.attr("title",LC.AddComment).html(L.fsubcomment).addClass("a-comment-null");
				}
			}
	   	}
	});
	commentSpan.hide();
	commentA.show();
}

function TM_copy_point(result,lang,isMember){
    alert = $(".TM_alert_style2_control");
	if(isMember == 0){
        alert.click();return;
	}
    selectedChecklist = [];
    result = $("input[name=\""+result+"\"]:checkbox");
    result.each(function(){
        if(this.checked){
        	arr = [];
            line = $(this).closest("tr").find(".TM_copy_content_list");
            courier = line.attr("data-courier")?line.attr("data-courier"):"";
            track_number = line.attr("data-number")?line.attr("data-number"):"";
            origin = line.attr("data-origin")?line.attr("data-origin"):"";
            destination = line.attr("data-destination")?line.attr("data-destination"):"";
            lastevent = line.attr("data-lastevent")?line.attr("data-lastevent"):"";
            lcstatus = line.attr("data-lcstatus")?line.attr("data-lcstatus"):"";
            itemtimelength = line.attr("data-itemtimelength")?line.attr("data-itemtimelength"):0;
            if(lang == "cn" || lang == "tw"){
                itemtimelength = "("+itemtimelength+" 天)";
			}else{
                itemtimelength = "("+itemtimelength+" Day)";
			}
            lastevent = lastevent.replace(/\n/g,"");
            lastevent = lastevent.replace(/\r/g,"");
            lastevent = lastevent.replace(/\t/g,"");
            lastevent = lastevent.replace(/\r\n/g,"");
            lastevent = lastevent.replace(/  /g,"");
            arr.push(courier);
            arr.push(track_number);
            arr.push(origin);
            arr.push(destination);
            arr.push(lastevent);
            arr.push(lcstatus);
            arr.push(itemtimelength);
            selectedChecklist.push(arr.join("\t"));
		}
	})

	if(!selectedChecklist || selectedChecklist.length < 1){
        $.message({message:LC.Import_NoChooseNumberImport,time:'2000',type:'error', showClose:false,autoClose:true});
	}else{
		selectedChecklist_str = selectedChecklist.join("\n");
        var clipboard = new ClipboardJS('.TM_copy_content_button', {
            text: function() {
                return selectedChecklist_str;
            }
        });
        clipboard.on('success', function(e) {
            $.message({message:LC.Msg_EventsCopyed,time:'2000',type:'success', showClose:false,autoClose:true});
        });
        clipboard.on('error', function(e) {
            $.message({message:LC.OperationFailure,time:'2000',type:'error', showClose:false,autoClose:true});
        });
        $(".TM_copy_content_button").click();
	}
}