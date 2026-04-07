
    window._AjaxQueue = new AjaxQueue(20);
    new Clipboard('.copy_detail', {
        text: function (e) {
            let item = $(e).attr('data-item')
            item = JSON.parse(item)
            var copyText = "";
            copyText += LC.NumberName + ': ' + item.track_number + "\r\n";
            copyText += item.comany_name ? "Courier name" + ': ' + item.comany_name + "\r\n" : '';
            copyText += "Shipment status" + ': ' + item.substatusDesc + "\r\n";
            if ((item.origin_data || item.destination_data) && (item.origin_data.trackinfo || item.destination_data.trackinfo)) {
                copyText += "Details：" + "\r\n";
            }
            if (item.destination_data && item.destination_data.trackinfo && item.destination_data.trackinfo.length) {
                for (let i = 0; i < item.destination_data.trackinfo.length; i++) {
                    copyText += item.destination_data.trackinfo[i].Date + ',' + item.destination_data.trackinfo[i].StatusDescription + ',' + item.destination_data.trackinfo[i].Details + "\r\n";
                }
            }
            if (item.origin_data && item.origin_data.trackinfo && item.origin_data.trackinfo.length) {
                for (let i = 0; i < item.origin_data.trackinfo.length; i++) {
                    copyText += item.origin_data.trackinfo[i].Date + ',' + item.origin_data.trackinfo[i].StatusDescription + ',' + item.origin_data.trackinfo[i].Details + "\r\n";
                }
            }
            copyText = copyText.replace(/([\d]{4}-[\d]{2}-[\d]{2})/g, "$1 ");
            copyText += "======================================\r\nPowered by https://www.trackingmore.com";
            $.message({message: LC.Msg_EventsCopyed, time: '2000', type: 'success', showClose: false, autoClose: true});
            return copyText;
        }
    });
    new Clipboard('.copy_link', {
        text: function (e) {
            $.message({message: LC.Msg_EventsCopyed, time: '2000', type: 'success', showClose: false, autoClose: true});
            return $(e).attr('data-link')
        }
    });
    new Clipboard('.copy_number', {
        text: function (e) {
            $.message({message: LC.Msg_EventsCopyed, time: '2000', type: 'success', showClose: false, autoClose: true});
            return $(e).attr('data-number')
        }
    });
    HISTORY_URL = "//www.trackingmore.com/track?number=9400136106196347557258";
    var app = new Vue({
        el: '#app',
        data: () => ({
            status: 'all',
            lang: 'en',
            expand: false,
            chosenIndex: null,
            show_status: 'all',
            track_numbers: ["9400136106196347557258"],
            trackEnd: [],
            courier: '',
            courierName: '',
            statusList: {
                'info_received': {'color': '#00A0AC', 'code': 8, 'tip': 'Info Received'},
                'transit': {'color': '#1E93EB', 'code': 2, 'tip': 'Transit'},
                'delivery': {'color': '#FCAF30', 'code': 3, 'tip': 'Out for Delivery'},
                'delivered': {'color': '#1BBE73', 'code': 4, 'tip': 'Delivered'},
                'expired': {'color': '#8109FF', 'code': 5, 'tip': 'Expired'},
                'exception': {'color': '#FD5749', 'code': 7, 'tip': 'Exception'},
                'fail': {'color': '#FFFFFF', 'code': 6, 'tip': 'Failed Attempt'},
                'notfound': {'color': '#6D7175', 'code': 1, 'tip': 'Pending'},
            },
            loading: true,
            search_courier_key: 1,
            courierList: [],
            special_code: '',
            token: PTK,
            SpecialList: {"deutsche-post":"tracking_ship_date","xdp-uk":"tracking_postal_code","envialia":"tracking_postal_code","belgium-post":"tracking_postal_code","arrowxl":"tracking_postal_code","postnl-3s":"tracking_postal_code,tracking_destination_country","dxdelivery":"tracking_postal_code,tracking_destination_country","asmred":"tracking_postal_code","mondialrelay":"tracking_postal_code","palletways":"tracking_postal_code","tuffnells":"tracking_postal_code,tracking_account_number","gel-express":"tracking_postal_code","geodis":"tracking_postal_code","gls-nl":"tracking_postal_code","gls-es":"tracking_postal_code","gls-pl":"tracking_postal_code","gls-ro":"tracking_postal_code","fietskoeriers":"tracking_postal_code","canpar":"tracking_postal_code","nacex":"tracking_postal_code","alliedexpress":"tracking_postal_code","dg-transporte":"tracking_postal_code","dpd":"tracking_postal_code","trackyourparcel":"tracking_postal_code,tracking_destination_country","hfd":"tracking_postal_code,tracking_account_number","yodel":"tracking_postal_code","emons":"tracking_postal_code","jtexpress-mx":"tracking_postal_code","walkersinsight":"tracking_postal_code","jt-express-th":"tracking_postal_code","jt-express":"tracking_postal_code","dhl-germany-zip":"tracking_postal_code","gls-zip":"tracking_postal_code","gls-de":"tracking_postal_code","loomis-zip":"tracking_postal_code","gw-world":"tracking_postal_code","ids-logistik":"tracking_postal_code","trunkrs-nl":"tracking_postal_code","myzufall-de":"tracking_postal_code","international-seur":"tracking_postal_code,tracking_account_number","dpd-ch":"tracking_postal_code","dpd-nl":"tracking_postal_code","dpd-cz":"tracking_postal_code","dpd-be":"tracking_postal_code","liefergruen":"tracking_postal_code","atuhoraexpress":"tracking_postal_code","jtexpress-br":"tracking_key","fleetopticsinc":"tracking_postal_code","kye":"tracking_postal_code","gls":"tracking_postal_code","gls-hr":"tracking_postal_code","bjs":"tracking_postal_code","dpd-lt":"tracking_postal_code","streck-de":"tracking_postal_code","globaltrans":"tracking_postal_code","apc-overnight":"tracking_postal_code","smartconsign":"tracking_postal_code","uc-express":"tracking_postal_code","reason-transport":"tracking_postal_code","zto":"tracking_postal_code","ontime":"tracking_postal_code","instabox":"tracking_account_number","relay-tech":"tracking_postal_code","uz-offlcial":"tracking_account_number","yimidida":"tracking_postal_code","packs":"tracking_postal_code","dpd-hu":"tracking_postal_code","jt-express-eg":"tracking_postal_code","gls-sl":"tracking_postal_code","gls-sk":"tracking_postal_code","dynalogic":"tracking_postal_code","budbee":"tracking_account_number","parcel-one":"tracking_postal_code","sps-sro":"tracking_postal_code","startrack-courier":"tracking_key","gls-hu":"tracking_postal_code","online-systemlogistik":"tracking_postal_code","colis-prive":"tracking_postal_code","inntralog":"tracking_postal_code","koorier":"tracking_postal_code","gw":"tracking_key","loggi":"tracking_key","cepra":"tracking_postal_code","dpd-sk":"tracking_postal_code","paack":"tracking_postal_code","neighbour-express":"tracking_postal_code"},
            statusArray: {
                delivered: '<svg width="100%"height="100%"viewBox="0 0 38 38"version="1.1"><g stroke="none"stroke-width="1"fill="none"fill-rule="evenodd"><g transform="translate(-616.000000, -132.000000)"><g transform="translate(616.000000, 132.000000)"><circle id="椭圆形备份"fill="#1BBE73"cx="19"cy="19"r="19"></circle><path d="M28.4009664,12.5900492 C29.1996918,13.3768791 29.1996918,14.6525146 28.4009245,15.4393027 L18.2768938,25.4115854 L18.2768938,25.4115854 C17.9405531,25.742847 17.5162349,25.93463 17.0780285,25.9869313 L16.9131843,26.0000044 L16.9131843,26.0000044 L16.7479274,26.0000044 C16.2523427,25.9803848 15.7626232,25.7842326 15.3842598,25.4115435 L9.59907545,19.7131202 C8.80030818,18.9263321 8.80030818,17.6506966 9.59903361,16.8638667 C10.3978427,16.0771205 11.6929004,16.0771205 12.4916676,16.8639086 L16.83,21.138 L25.5083324,12.5900911 C26.3070996,11.803303 27.6021573,11.803303 28.4009664,12.5900492 Z"id="形状结合"fill="#FFFFFF"></path></g></g></g></svg>',
                pickup: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#FCAF30"/><path fill-rule="evenodd"clip-rule="evenodd"d="M15.0646 7.61089V7.58857C15.0535 7.56626 15.0535 7.54394 15.0424 7.52163V7.51047C15.0313 7.48815 15.009 7.46584 14.9979 7.45468L14.9868 7.44352C14.9756 7.43236 14.9534 7.42121 14.9423 7.41005L14.9312 7.39889H14.9201L14.9089 7.38773L10.1824 5.03348C10.0935 4.98885 9.98227 4.98885 9.88218 5.03348L8.29184 5.82567L13.0406 8.26919L13.0517 8.28034C13.0628 8.28034 13.0628 8.2915 13.0739 8.2915C13.085 8.30266 13.085 8.31382 13.0962 8.32497V8.34729V8.35845V10.947C13.0962 10.9916 13.0739 11.0251 13.0406 11.0474L12.0841 11.5495C12.0286 11.583 11.9618 11.5607 11.9285 11.5049C11.9174 11.4937 11.9174 11.4714 11.9174 11.4491V8.91633L7.113 6.42818L7.1019 6.41702L5.17794 7.37658L5.16682 7.38773H5.1557L5.14455 7.39889C5.13345 7.41005 5.11121 7.42121 5.10009 7.43236L5.08897 7.44352C5.06671 7.46584 5.05561 7.48815 5.03336 7.51047V7.52163C5.02224 7.54394 5.01112 7.56626 5.01112 7.58857V7.61089C5.01112 7.6332 5 7.64436 5 7.66668V7.67783V12.8773C5 13 5.06671 13.1228 5.18906 13.1785L9.87106 15.5216C9.93779 15.5551 10.0156 15.5663 10.0935 15.544L10.1157 15.5328C10.138 15.5328 10.1491 15.5216 10.1713 15.5105L14.8867 13.1674C14.9979 13.1116 15.0758 13 15.0758 12.8661V7.67783V7.66668C15.0646 7.64436 15.0646 7.6332 15.0646 7.61089Z"fill="white"/></svg>',
                delivery: '<svg width="100%"height="100%"viewBox="0 0 38 38"version="1.1"><defs><polygon id="path-1"points="0 0 21 0 21 22 0 22"></polygon></defs><g stroke="none"stroke-width="1"fill="none"fill-rule="evenodd"><g transform="translate(-700.000000, -132.000000)"><g transform="translate(700.000000, 132.000000)"><circle fill="#FCAF30"cx="19"cy="19"r="19"></circle><g transform="translate(8.500000, 8.000000)"><mask id="mask-2"fill="white"><use xlink:href="#path-1"></use></mask><g id="Clip-2"></g><path d="M20.9768212,5.44163012 L20.9768212,5.39512046 C20.9535971,5.34861081 20.9535971,5.30210115 20.9304636,5.25559149 L20.9304636,5.23233666 C20.9072848,5.185827 20.8608819,5.13931734 20.8377483,5.11606251 L20.8145695,5.09280768 C20.7913455,5.06955285 20.7450331,5.04629802 20.721809,5.02304319 L20.6986302,4.99978836 L20.6754967,4.99978836 L20.6523179,4.97653353 L10.8012792,0.0697644888 C10.615894,-0.0232548296 10.384106,-0.0232548296 10.1754967,0.0697644888 L6.86088188,1.72085739 L16.7582329,6.81366507 L16.7814117,6.8369199 C16.8046358,6.8369199 16.8046358,6.86017473 16.8278146,6.86017473 C16.8509481,6.88342956 16.8509481,6.90668439 16.8741722,6.92993922 L16.8741722,6.97644888 L16.8741722,6.99970371 L16.8741722,12.3947788 C16.8741722,12.4878435 16.8278146,12.557608 16.7582329,12.6041176 L14.7648554,13.650585 C14.6490066,13.7203495 14.5098885,13.6738398 14.4403521,13.5575657 C14.4172185,13.5343108 14.4172185,13.4878012 14.4172185,13.4412461 L14.4172185,8.16244519 L4.40392824,2.97661819 L4.3807947,2.95336336 L0.370860927,4.9532787 L0.347682119,4.97653353 L0.324503311,4.97653353 L0.301279232,4.99978836 C0.278145695,5.02304319 0.231788079,5.04629802 0.208609272,5.06955285 L0.185430464,5.09280768 C0.139027577,5.13931734 0.11589404,5.185827 0.0695364238,5.23233666 L0.0695364238,5.25559149 C0.0463576159,5.30210115 0.0231788079,5.34861081 0.0231788079,5.39512046 L0.0231788079,5.44163012 C0.0231788079,5.48813978 0,5.51139461 0,5.55790427 L0,5.5811591 L0,16.4179097 C0,16.6736674 0.139027577,16.9295159 0.394039735,17.0457901 L10.1523179,21.9293043 C10.2913907,21.9990234 10.4536424,22.0223236 10.615894,21.975814 L10.6622064,21.9525591 C10.7086093,21.9525591 10.7317428,21.9293043 10.7781457,21.9060495 L20.6059603,17.0225353 C20.8377483,16.9062611 21,16.6736674 21,16.3946549 L21,5.5811591 L21,5.55790427 C20.9768212,5.51139461 20.9768212,5.48813978 20.9768212,5.44163012"id="Fill-1"fill="#FFFFFF"mask="url(#mask-2)"></path></g></g></g></g></svg>',
                transit: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#1E93EB"/><mask id="mask0_23_686"style="mask-type:luminance"maskUnits="userSpaceOnUse"x="4"y="5"width="12"height="10"><path fill-rule="evenodd"clip-rule="evenodd"d="M4.20001 5.8H15.825V14.2545H4.20001V5.8Z"fill="white"/></mask><g mask="url(#mask0_23_686)"><path fill-rule="evenodd"clip-rule="evenodd"d="M12.6545 10.0273V8.70627H13.9755L15.0139 10.0273H12.6545ZM12.3903 12.6693C12.3903 12.2307 12.7444 11.8767 13.183 11.8767C13.6215 11.8767 13.9756 12.2307 13.9756 12.6693C13.9756 13.1079 13.6215 13.4619 13.183 13.4619C12.7444 13.4619 12.3903 13.1079 12.3903 12.6693ZM6.04945 12.6693C6.04945 12.2307 6.40348 11.8767 6.84207 11.8767C7.28065 11.8767 7.63468 12.2307 7.63468 12.6693C7.63468 13.1079 7.28063 13.4619 6.84207 13.4619C6.40348 13.4619 6.04945 13.1079 6.04945 12.6693ZM14.2398 7.91363H12.6545C12.6545 6.7463 11.7082 5.8 10.5409 5.8H5.25684C4.67293 5.8 4.20001 6.27292 4.20001 6.85683V12.6693H5.25684C5.25684 13.5438 5.96754 14.2545 6.84206 14.2545C7.71658 14.2545 8.42729 13.5438 8.42729 12.6693H11.5977C11.5977 13.5438 12.3084 14.2545 13.183 14.2545C14.0575 14.2545 14.7682 13.5438 14.7682 12.6693H15.825V10.0273L14.2398 7.91363Z"fill="white"/></g></svg>',
                notfound: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#6D7175"/><mask id="mask0_105_441"style="mask-type:luminance"maskUnits="userSpaceOnUse"x="4"y="4"width="12"height="12"><path fill-rule="evenodd"clip-rule="evenodd"d="M4.21045 4.21045H15.7894V15.7894H4.21045V4.21045Z"fill="white"/></mask><g mask="url(#mask0_105_441)"><path fill-rule="evenodd"clip-rule="evenodd"d="M8.8891 12.1592C7.14255 12.1592 5.72655 10.7239 5.72655 8.95337C5.72655 7.18281 7.14255 5.74742 8.8891 5.74742C10.6357 5.74742 12.0516 7.18281 12.0516 8.95337C12.0516 10.7239 10.6357 12.1592 8.8891 12.1592ZM15.5152 14.1705L12.8531 11.4718C13.3054 10.7418 13.5679 9.87907 13.5679 8.95318C13.5679 6.33369 11.4731 4.21045 8.8891 4.21045C6.3051 4.21045 4.21045 6.33369 4.21045 8.95318C4.21045 11.5727 6.305 13.6958 8.8891 13.6958C9.8831 13.6958 10.8038 13.3808 11.5614 12.8455L14.1917 15.5121C14.3745 15.6972 14.6141 15.7894 14.8535 15.7894C15.0931 15.7894 15.3324 15.6972 15.5155 15.5121C15.8807 15.1415 15.8807 14.5411 15.5152 14.1705Z"fill="white"/></g></svg>',
                expired: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#8209FF"/><mask id="mask0_105_396"style="mask-type:luminance"maskUnits="userSpaceOnUse"x="4"y="4"width="12"height="12"><path fill-rule="evenodd"clip-rule="evenodd"d="M4.21045 4.21057H15.7894V15.7895H4.21045V4.21057Z"fill="white"/></mask><g mask="url(#mask0_105_396)"><path fill-rule="evenodd"clip-rule="evenodd"d="M12.7533 12.9946C12.6592 13.0887 12.5357 13.136 12.4122 13.136C12.2887 13.136 12.1651 13.0887 12.0712 12.9946L9.65884 10.5824C9.56811 10.4922 9.5175 10.3696 9.5175 10.2413V7.10531C9.5175 6.83852 9.73358 6.62288 9.99992 6.62288C10.2663 6.62288 10.4823 6.83852 10.4823 7.10531V10.0416L12.7533 12.3124C12.9419 12.5011 12.9419 12.806 12.7533 12.9946ZM9.99992 4.21057C6.80748 4.21057 4.21045 6.8076 4.21045 10C4.21045 13.1925 6.80748 15.7895 9.99992 15.7895C13.1924 15.7895 15.7894 13.1925 15.7894 10C15.7894 6.8076 13.1924 4.21057 9.99992 4.21057Z"fill="white"/></g></svg>',
                undelivered: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#8209FF"/><mask id="mask0_105_396"style="mask-type:luminance"maskUnits="userSpaceOnUse"x="4"y="4"width="12"height="12"><path fill-rule="evenodd"clip-rule="evenodd"d="M4.21045 4.21057H15.7894V15.7895H4.21045V4.21057Z"fill="white"/></mask><g mask="url(#mask0_105_396)"><path fill-rule="evenodd"clip-rule="evenodd"d="M12.7533 12.9946C12.6592 13.0887 12.5357 13.136 12.4122 13.136C12.2887 13.136 12.1651 13.0887 12.0712 12.9946L9.65884 10.5824C9.56811 10.4922 9.5175 10.3696 9.5175 10.2413V7.10531C9.5175 6.83852 9.73358 6.62288 9.99992 6.62288C10.2663 6.62288 10.4823 6.83852 10.4823 7.10531V10.0416L12.7533 12.3124C12.9419 12.5011 12.9419 12.806 12.7533 12.9946ZM9.99992 4.21057C6.80748 4.21057 4.21045 6.8076 4.21045 10C4.21045 13.1925 6.80748 15.7895 9.99992 15.7895C13.1924 15.7895 15.7894 13.1925 15.7894 10C15.7894 6.8076 13.1924 4.21057 9.99992 4.21057Z"fill="white"/></g></svg>',
                fail: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#525252"/><path fill-rule="evenodd"clip-rule="evenodd"d="M14.0938 7.39486C14.5049 6.98378 14.5049 6.31729 14.0938 5.90622C13.6827 5.49514 13.0162 5.49514 12.6051 5.90621L10 8.51135L7.39487 5.90621C6.98379 5.49514 6.3173 5.49514 5.90622 5.90621C5.49515 6.31729 5.49515 6.98378 5.90622 7.39486L8.51135 9.99999L5.90622 12.6051C5.49515 13.0162 5.49515 13.6827 5.90622 14.0938C6.3173 14.5048 6.98379 14.5048 7.39487 14.0938L10 11.4886L12.6051 14.0938C13.0162 14.5048 13.6827 14.5048 14.0938 14.0938C14.5049 13.6827 14.5049 13.0162 14.0938 12.6051L11.4886 9.99999L14.0938 7.39486Z"fill="white"/></svg>',
                exception: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_23_707)"><circle cx="10"cy="10"r="7"fill="white"/><path d="M10 20C4.477 20 0 15.523 0 10C0 4.477 4.477 0 10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20ZM10 13C9.44771 13 9 13.4477 9 14C9 14.5523 9.44771 15 10 15C10.5523 15 11 14.5523 11 14C11 13.4477 10.5523 13 10 13ZM9 5V11H11V5H9Z"fill="#FD5749"/></g><defs><clipPath id="clip0_23_707"><rect width="20"height="20"fill="white"/></clipPath></defs></svg>',
                InfoReceived: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#00A0AC"/><path d="M7.29232 6.29487V8.08974H12.6769V6.29487H13.5775C13.8234 6.29487 14.0231 6.49455 14.0231 6.74045V13.9262C14.023 14.0444 13.976 14.1576 13.8925 14.2412C13.8089 14.3247 13.6957 14.3717 13.5775 14.3718H6.39174C6.27361 14.3717 6.16034 14.3247 6.0768 14.2412C5.99327 14.1576 5.94629 14.0444 5.94617 13.9262V6.74045C5.94617 6.49455 6.14585 6.29487 6.39174 6.29487H7.29232ZM8.18976 5.39744H11.7795V7.19231H8.18976V5.39744Z"fill="white"/><path d="M10.7415 13.5C10.7415 14.7813 11.7802 15.82 13.0615 15.82C14.3429 15.82 15.3815 14.7813 15.3815 13.5C15.3815 12.2187 14.3429 11.18 13.0615 11.18C11.7802 11.18 10.7415 12.2187 10.7415 13.5Z"fill="white"stroke="#00A0AC"stroke-width="0.64"/></svg>',
                info_received: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="10"fill="#00A0AC"/><path d="M7.29232 6.29487V8.08974H12.6769V6.29487H13.5775C13.8234 6.29487 14.0231 6.49455 14.0231 6.74045V13.9262C14.023 14.0444 13.976 14.1576 13.8925 14.2412C13.8089 14.3247 13.6957 14.3717 13.5775 14.3718H6.39174C6.27361 14.3717 6.16034 14.3247 6.0768 14.2412C5.99327 14.1576 5.94629 14.0444 5.94617 13.9262V6.74045C5.94617 6.49455 6.14585 6.29487 6.39174 6.29487H7.29232ZM8.18976 5.39744H11.7795V7.19231H8.18976V5.39744Z"fill="white"/><path d="M10.7415 13.5C10.7415 14.7813 11.7802 15.82 13.0615 15.82C14.3429 15.82 15.3815 14.7813 15.3815 13.5C15.3815 12.2187 14.3429 11.18 13.0615 11.18C11.7802 11.18 10.7415 12.2187 10.7415 13.5Z"fill="white"stroke="#00A0AC"stroke-width="0.64"/></svg>',
                pending: '<svg width="100%"height="100%"viewBox="0 0 20 20"fill="none"xmlns="http://www.w3.org/2000/svg"><circle cx="10"cy="10"r="7"fill="white"/><path d="M10 20C4.477 20 0 15.523 0 10C0 4.477 4.477 0 10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20ZM11 10V6C11 5.44772 10.5523 5 10 5C9.44771 5 9 5.44772 9 6V12H14C14.5523 12 15 11.5523 15 11C15 10.4477 14.5523 10 14 10H11Z"fill="#BABEC3"/></svg>',
            },
            historyCourierList: [],
            singleCourier: {},
            singleOrAll: 1,
            singleSelectCourier: '',
            specialErrorTip: {
                tracking_account_number: false,
                tracking_postal_code: false,
                tracking_ship_date: false,
                tracking_destination_country: false
            },
            specialfiledKeyArr: [],
            specialValue: {
                tracking_account_number: '',
                tracking_postal_code: '',
                tracking_ship_date: '',
                tracking_destination_country: ''
            },
            placeholder: {
                tracking_account_number: 'The courier account',
                tracking_postal_code: 'The postal code',
                tracking_ship_date: 'The ship date',
                tracking_destination_country: 'The destination country'
            },
            showCaptcha: false,
            recaptchaIndex: null,
            recaptchaTrack: [],
            rareList: ["china-post","china-ems","star-track","australia-post","ups-freight","epacket","ups","ups-ground","auspost","ups-mi","dhl-germany"],
            translate: {
                openIndex: null,
                options: [{"value":"en","label":"English"},{"value":"pt","label":"Portugu\u00eas"},{"value":"ro","label":"Limba Rom\u00e2n\u0103"},{"value":"de","label":"Deutsch"},{"value":"zh-Hans","label":"\u7b80\u4f53\u4e2d\u6587"},{"value":"zh-Hant","label":"\u7e41\u4f53\u4e2d\u6587"},{"value":"fr","label":"Fran\u00e7ais"},{"value":"ja","label":"\u65e5\u672c\u8a9e"},{"value":"es","label":"Espa\u00f1ol"},{"value":"pl","label":"Polskie"},{"value":"it","label":"Italiano"},{"value":"nl","label":"Nederlands"},{"value":"sv","label":"Svenska"}],
                text: []
            },
        }),
        computed: {
            link_data() {
                let submitNum = '';
                if (this.trackEnd.length) {
                    for (let i = 0; i < this.trackEnd.length; i++) {
                        if (i === this.trackEnd.length - 1) {
                            submitNum += this.trackEnd[i].track_number
                        } else {
                            submitNum += this.trackEnd[i].track_number + ','
                        }
                    }
                }
                if (this.courier !== '') {
                    return "https://www.trackingmore.com" + '/track/en/' + submitNum + '?express=' + this.courier
                }
                return "https://www.trackingmore.com" + '/track/en/' + submitNum
            },
            track_data() {
                let copyText = "";
                if (this.trackEnd.length) {
                    for (let i = 0; i < this.trackEnd.length; i++) {
                        let item = this.trackEnd[i];
                        copyText += LC.NumberName + ': ' + item.track_number + "\r\n";
                        copyText += item.comany_name ? "Courier name" + ': ' + item.comany_name + "\r\n" : '';
                        copyText += "Shipment status" + ': ' + item.substatusDesc + "\r\n";
                        if ((item.origin_data || item.destination_data) && (item.origin_data.trackinfo || item.destination_data.trackinfo)) {
                            copyText += "Details：" + "\r\n";
                        }
                        if (item.destination_data && item.destination_data.trackinfo && item.destination_data.trackinfo.length) {
                            for (let i = 0; i < item.destination_data.trackinfo.length; i++) {
                                copyText += item.destination_data.trackinfo[i].Date + ',' + item.destination_data.trackinfo[i].StatusDescription + ',' + item.destination_data.trackinfo[i].Details + "\r\n";
                            }
                        }
                        if (item.origin_data && item.origin_data.trackinfo && item.origin_data.trackinfo.length) {
                            for (let i = 0; i < item.origin_data.trackinfo.length; i++) {
                                copyText += item.origin_data.trackinfo[i].Date + ',' + item.origin_data.trackinfo[i].StatusDescription + ',' + item.origin_data.trackinfo[i].Details + "\r\n";
                            }
                        }
                        copyText = copyText.replace(/([\d]{4}-[\d]{2}-[\d]{2})/g, "$1 ");
                        if (i === this.trackEnd.length - 1) {
                            copyText += "======================================\r\nPowered by https://www.trackingmore.com";
                        } else {
                            copyText += "======================================\r\n"
                        }
                    }
                }
                return copyText;
            },
            excel_data() {
                let copyText = "";
                if (this.trackEnd.length) {
                    for (let i = 0; i < this.trackEnd.length; i++) {
                        let item = this.trackEnd[i];
                        copyText += item.track_number + ' ' + item.company_name + ' ' + item.last_time + ' ' + item.last_info + '    ' + item.substatusDesc + '\r\n'
                    }
                }
                return copyText;
            },
            transitNum() {
                return (status) => {
                    let statusNum = 0;
                    if (this.trackEnd.length) {
                        for (let i = 0; i < this.trackEnd.length; i++) {
                            if (this.trackEnd[i].track_status === status) {
                                statusNum++;
                            }
                        }
                    }
                    return statusNum;
                }
            },
            EDD() {
                return (date) => {
                    return moment(date).format('DD MMM YYYY')
                }
            },
        },
        mounted() {
            new Clipboard('#copy-link', {
                text: function (e) {
                    let item = $(e).attr('data-item')
                    $.message({
                        message: LC.Msg_EventsCopyed,
                        time: '2000',
                        type: 'success',
                        showClose: false,
                        autoClose: true
                    });
                    return item;
                }
            });
            new Clipboard('#copy-to-excel', {
                text: function (e) {
                    let item = $(e).attr('data-item')
                    $.message({
                        message: LC.Msg_EventsCopyed,
                        time: '2000',
                        type: 'success',
                        showClose: false,
                        autoClose: true
                    });
                    return item;
                }
            });
            new Clipboard('#copy-detail', {
                text: function (e) {
                    let item = $(e).attr('data-item')
                    $.message({
                        message: LC.Msg_EventsCopyed,
                        time: '2000',
                        type: 'success',
                        showClose: false,
                        autoClose: true
                    });
                    return item;
                }
            });
            this.initBatchData();
            let _this = this;

            $("#search_courier").bind('input propertychange', function () {
                $("#select2-country-select-container").html('<span class="select2-selection__placeholder">All countries/ regions</span>')
                let keyword = $("#search_courier").val();
                $('.area-box').children('div').removeClass('action')
                $('.area-box').children(":last-child").addClass('action')
                _this.getCourierList(1, keyword);
            })

            $('.tab-sub-box').hover(function () {
                if (!$(this).hasClass('action')) {
                    $(this).addClass('focus_action')
                }
            }, function () {
                $(this).removeClass('focus_action')
            })


            UIkit.util.on(document, 'beforehide', '#modal-overflow', function () {
                _this.chosenIndex = null;
                $("#search_courier").val('');
            })

            $("#country-select").change(function(){
                $('#search_courier').val('')
                if ($(this).val() === '') return;
                if ($(this).val() === '0') return _this.getCourierList();
                _this.getCourierList(1,'',4,1, $(this).val());
            })

            let recentlyUse = localStorage.getItem('recentlyUse')
            if (recentlyUse) {
                this.historyCourierList = JSON.parse(localStorage.getItem('recentlyUse'));
            }

            UIkit.util.on('#special-code-modal', 'hidden', function () {
                Object.keys(_this.specialErrorTip).map(v => {
                    _this.specialErrorTip[v] = false
                    _this.specialValue[v] = ''
                })
            });

            // Listen for clicks outside the select options to close the dropdown
            document.addEventListener('click', (e) => {
                const clickedInside = Array.from(this.$refs.selectLangContainer).some(ref => ref.contains(e.target));
                if (!clickedInside) {
                    this.toggleLangDropdown();
                }
            });
        },
        beforeDestroy() {
            // Clean up the event listener when the component is destroyed
            document.removeEventListener('click', this.toggleLangDropdown);
        },
        methods: {
            switchTab(that, cate, cateValue) {
                $("#search_courier").val('');
                $(that.currentTarget).removeClass('focus_action').addClass('action').siblings().removeClass('action');
                this.getCourierList(1, '', cate, cateValue);
            },
            getCourierList(page = 1, keyword = '', cate = 10, cateValue = '', countryCode = '') {
                let _this = this;
                $.ajax({
                    type: "POST",
                    url: "/couriers_api.php",
                    data: {
                        type: "get-couriers-list",
                        page: page,
                        lang: 'en',
                        keyword: keyword,
                        cate: cate,
                        cate_value: cateValue,
                        country_code: countryCode
                    },
                    success: function (res) {
                        let ret = JSON.parse(res);
                        _this.pageStyle(keyword, cate, cateValue, ret.data.page, ret.data.total, countryCode)
                        if (ret.code == 200) {
                            if (ret.data.list.length > 0) {
                                _this.courierList = ret.data.list;
                            } else {
                                _this.courierList = []
                                $("#pages").empty();
                            }
                        }
                    }
                });
            },
            pageStyle(keyword, cate, cateValue, pageIndex = 1, total = 0, countryCode) {
                let _this = this;
                new Pagination({
                    element: '#pages',
                    type: 1,
                    layout: 'total, prev, pager, next',
                    pageIndex: pageIndex,
                    pageSize: 20,
                    pageCount: 7,
                    total: total,
                    singlePageHide: false,
                    prevText: '',
                    nextText: '',
                    ellipsis: true,
                    disabled: true,
                    currentChange: function (index, pageSize) {
                        _this.getCourierList(index, keyword, cate, cateValue, countryCode)
                    }
                });
            },
            chooseStatus(status) {
                this.show_status = status
            },
            initNumberData(number) {
                return {
                    status: 'pending',
                    substatusDesc: 'Pending',
                    loading: true,
                    show_detail: false,
                    special: false,
                    special_code: '',
                    track_number: number,
                    company_name: 'Select Courier',
                    last_info: "We haven't received any updates from the courier yet.",
                    track_status: 1,
                }
            },
            submitMultiNumbers() {
                var ev = editor.getValue();
                var numbers = ev.split("\n");
                if ($('.CodeMirror-lines .CodeMirror-code .worn-number').length > 0) return;
                if (ev === '') {
                    if (!(this.singleOrAll === 1 && this.courier != this.singleSelectCourier)) return;
                }
                var submitNum = [];
                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i].trim() !== '') {
                        submitNum.push(numbers[i])
                    }
                }
                let TM_url = "//www.trackingmore.com" + '/track/en/' + submitNum
                if (this.singleOrAll === 1) {
                    this.courier = this.singleSelectCourier
                    this.trackEnd.map((v, k) => {
                        this.$set(this.trackEnd[k], 'substatusDesc','Pending')
                        this.$set(this.trackEnd[k], 'status','pending')
                        this.$set(this.trackEnd[k], 'loading',true)
                        this.$set(this.trackEnd[k], 'show_detail',false)
                    })
                }
                if (this.courier !== '') {
                    TM_url = "//www.trackingmore.com" + '/track/en/' + submitNum + '?express=' + this.courier
                }
                var state = {
                    title: 123,
                    url: HISTORY_URL,
                    otherkey: 123
                };
                window.history.replaceState(state, document.title, TM_url);
                if (submitNum.length) {
                    this.track_numbers = submitNum;
                    let TrackList = this.trackEnd = [];
                    for (let i = 0; i < this.track_numbers.length; i++) {
                        if (!TrackList[i] || TrackList[i].track_number !== this.track_numbers[i]) {
                            TrackList[i] = this.initNumberData(this.track_numbers[i])
                        }
                    }
                    if (TrackList.length > this.track_numbers.length) {
                        TrackList.splice(this.track_numbers.length - 1, TrackList.length - this.track_numbers.length)
                    }
                    for (let i = 0; i < TrackList.length; i++) {
                        this.$set(this.trackEnd, i, TrackList[i])
                    }

                    for (let i = 0; i < this.trackEnd.length; i++) {
                        this.trackEnd[i].show_detail = false;

                        if (this.courier !== '') {
                            this.handleTrackSingle(i, this.courier, this.courierName)
                        } else if (this.trackEnd[i].courier_code !== '') {
                            this.handleTrackSingle(i, this.trackEnd[i].courier_code)
                        } else {
                            this.handleTrackSingle(i)
                        }
                    }
                }
            },
            chooseAutodetect() {
                if (this.singleOrAll === 1) {
                    this.courier = ''
                    this.courierName = ''
                    this.singleSelectCourier = ''
                    return UIkit.modal('#modal-overflow').hide()
                }
                if (this.chosenIndex !== null) {
                    this.recaptchaIndex = this.chosenIndex
                    this.trackEnd[this.chosenIndex].courier_code = '';

                    this.trackEnd[this.chosenIndex].loading = true;
                    this.trackEnd[this.chosenIndex].show_detail = false;
                    this.handleTrackSingle(this.chosenIndex)
                }
                UIkit.modal('#modal-overflow').hide()
                this.chosenIndex = null
            },
            initBatchData() {
                if (this.track_numbers.length) {

                    if (this.courier === '') {
                        this.showCaptcha = true
                    } else {
                        for (let i = 0; i < this.track_numbers.length; i++) {
                            this.trackEnd.push(this.initNumberData(this.track_numbers[i]))

                            this.handleTrackSingle(i, this.courier, this.courierName)
                        }
                    }
                }
                this.loading = false;
            },
            expandDetail(index) {
                if (this.trackEnd[index].loading) return false
                this.$set(this.trackEnd[index], 'show_detail', !this.trackEnd[index].show_detail)
            },
            searchCourier(courier) {
                var keyword = courier.target.value
                // this.getCourierList(1, keyword);
            },
            confirmCourier(courier_code, courier_name) {
                this.search_courier = '';
                this.recentlyUse(courier_code, courier_name)
                if (this.singleOrAll === 1) {
                    this.singleSelectCourier = courier_code
                    this.courierName = courier_name
                    UIkit.modal('#modal-overflow').hide()
                    return false
                }
                if (this.chosenIndex !== null && courier_code !== '') {
                    this.recaptchaIndex = this.chosenIndex
                    this.trackEnd[this.chosenIndex].courier_code = courier_code;

                    this.trackEnd[this.chosenIndex].loading = true;
                    this.trackEnd[this.chosenIndex].show_detail = false;
                    this.trackEnd[this.chosenIndex].substatusDesc = 'Pending';
                    this.trackEnd[this.chosenIndex].status = 'pending';
                    this.singleCourier[this.chosenIndex] = [];
                    this.handleTrackSingle(this.chosenIndex, courier_code, courier_name);
                }
                UIkit.modal('#modal-overflow').hide()
                this.chosenIndex = null
            },
            chooseCourier(index) {
                this.singleOrAll = 2
                $("#country-select").val("")
                $("#country-select").trigger("change");
                UIkit.modal('#modal-overflow').show()
                this.getCourierList();
                this.chosenIndex = index;
            },
            singleChooseCourier(index, courier_code, courier_name) {
                this.singleOrAll = 2
                this.chosenIndex = index;
                this.confirmCourier(courier_code, courier_name)
            },
            fillSpecialCode(index, courier_code) {
                UIkit.modal('#special-code-modal').show()
                this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                this.chosenIndex = index;
            },
            submitSpecialCode() {
                this.specialfiledKeyArr.map((v) => {
                    if (!this.specialValue[v]) this.specialErrorTip[v] = true
                })
                let key = false
                Object.keys(this.specialErrorTip).some((v) => {
                    if (this.specialErrorTip[v]) return key = true
                })
                if (key) return false
                UIkit.modal('#special-code-modal').hide();
                if (this.chosenIndex === null || !this.trackEnd[this.chosenIndex]) return $.message({message: 'Please choose courier first',time: '2000',type: 'warn',showClose: false,autoClose: true});
                let trackDao = this.trackEnd[this.chosenIndex];
                this.trackEnd[this.chosenIndex].loading = true;
                let tracm = this.specialValue.tracking_postal_code ? this.specialValue.tracking_postal_code : this.specialValue.tracking_ship_date
                let token = "";
                if (this.recaptchaTrack.length > 0 && this.chosenIndex < this.recaptchaTrack.length) {
                    token = this.recaptchaTrack[this.chosenIndex].token
                }
                return this.sendTracking(this.chosenIndex, trackDao.track_number, trackDao.courier_code, trackDao.company_name, tracm, this.specialValue.tracking_destination_country, () => {
                    this.special_code = '';
                    this.chosenIndex = null;
                },token);
                if (this.special_code !== '') {
                    if (this.chosenIndex !== null && this.trackEnd[this.chosenIndex] && this.trackEnd[this.chosenIndex].courier_code !== '') {
                        let trackDao = this.trackEnd[this.chosenIndex];
                        this.trackEnd[this.chosenIndex].loading = true;
                        let _this = this;
                        console.log(trackDao)
                        $.ajax({
                            type: "post",
                            dataType: "json",
                            url: '/tmzohocrm/trackSpecial/en',
                            crossDomain: true,
                            timeout: 30000,
                            data: {
                                track_number: trackDao.track_number,
                                special_code: _this.special_code,
                                courier_code: trackDao.courier_code
                            },
                            success: function (res) {
                                let index = _this.chosenIndex;
                                if (res.code === 200) {
                                    let Result = res.data
                                    if (Result && Result.length === 1) {
                                        Result = Result[0]
                                        _this.handleSingleData(Result, index)
                                    }
                                }
                                _this.trackEnd[_this.chosenIndex].loading = false;
                                _this.special_code = '';
                                _this.chosenIndex = null;
                            },
                            error: function (err) {
                                _this.trackEnd[_this.chosenIndex].loading = false;
                                _this.special_code = '';
                                _this.chosenIndex = null;
                            }
                        })
                    } else {
                        $.message({
                            message: 'Please choose courier first',
                            time: '2000',
                            type: 'warn',
                            showClose: false,
                            autoClose: true
                        });
                    }
                } else {
                    $.message({
                        message: 'Please fill input',
                        time: '2000',
                        type: 'warn',
                        showClose: false,
                        autoClose: true
                    });
                }
            },
            handleTrackSingle(index, courier_code = '', courier_name = '') {
                let _this = this;
                let track_number = _this.trackEnd[index].track_number;
                let params = {num: track_number, courier: courier_code};
                // if (!courier_code) return this.sendDetectNumber(track_number, (list) => {
                //     item = list ? JSON.parse(list) : [];
                //     if (!item || item.length === 0 || !item[0] || item[0].company_code === '') {
                //         return this.unrecognizedNumber(index);
                //     }
                //     courier_code = item[0].company_code;
                //     courier_name = item[0].company_name;
                //     let filed = this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                //     if (filed.length > 0) return this.specialNumber(index, filed, courier_code, courier_name);
                //     return this.sendTracking(index, track_number, courier_code, courier_name);
                // }, index);

                this.showCaptcha = true

                // this.recaptchaIndex = null
                // this.showCaptcha = false
                // let filed = this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                // if (filed.length > 0) return this.specialNumber(index, filed, courier_code, courier_name);
                // return this.sendTracking(index, track_number, courier_code, courier_name);
            },
            handleSingleData(Result, index) {
                let _this = this;
                let enRes = eval("LC.PackageState_" + Result.track_status);
                if (!enRes) {
                    enRes = 'Not Found';
                }
                _this.trackEnd[index].substatusDesc = enRes;
                let status = 'notfound'
                let progress = 0;
                switch (Result.track_status) {
                    case 2:
                        status = 'transit';
                        progress = 33;
                        break;
                    case 3:
                        status = 'delivery';
                        progress = 66;
                        break;
                    case 4:
                        status = 'delivered';
                        progress = 100;
                        break;
                    case 6:
                        status = 'exception';
                        progress = 66;
                        break;
                    case 5:
                        status = 'expired';
                        progress = 50;
                        break;
                    case 7:
                        status = 'fail';
                        progress = 77;
                        break;
                    case 8:
                        status = 'info_received';
                        progress = 15;
                        break;
                }
                _this.trackEnd[index].track_status = Result.track_status
                _this.trackEnd[index].progress = progress
                _this.trackEnd[index].status = status
                if (Result.courier_code && Result.courier_code !== '') {
                    _this.trackEnd[index].courier_code = Result.courier_code;
                }
                if (Result.company_name !== '') {
                    _this.trackEnd[index].company_name = Result.company_name;
                }
                _this.trackEnd[index].origin_data = Result.origin_data
                _this.trackEnd[index].destination_data = Result.destination_data
                _this.trackEnd[index].last_info = Result.last_info ? Result.last_info : _this.trackEnd[index].last_info
                _this.trackEnd[index].last_time = Result.last_time
                _this.trackEnd[index].company_tel = Result.company_tel
                _this.trackEnd[index].company_url = Result.company_url
                _this.trackEnd[index].company_email = Result.company_email
                _this.trackEnd[index].stayTimeLength = Result.stayTimeLength
                _this.trackEnd[index].itemTimeLength = Result.itemTimeLength
                if (_this.trackEnd.length===1) {
                    _this.trackEnd[index].show_detail = true;
                }
                _this.trackEnd[index].special = Result.special;
                if (Result.special && Result.origin_data.hasOwnProperty('trackinfo') || Result.destination_data.hasOwnProperty('trackinfo')) {
                    _this.trackEnd[index].special_code = _this.special_code;
                }
                if (Result.origin_data.hasOwnProperty('trackinfo') && Result.origin_data.trackinfo.length > 0) {
                    _this.handleCheckPointImg(_this, Result.origin_data.trackinfo, index)
                }
                if (Result.destination_data.hasOwnProperty('trackinfo') && Result.destination_data.trackinfo.length > 0) {
                    _this.handleCheckPointImg(_this, Result.destination_data.trackinfo, index, false)
                }
                if (Result.destination) {
                    if(Result.destination.length === 2 && Result.destination!=="  "){
                        Result.destination = Result.destination.toUpperCase();
                        _this.trackEnd[index].destinationcountry = eval("COUNTRY_CODE."+Result.destination);
                    }else{
                        _this.trackEnd[index].destinationcountry =Result.destination
                    }
                } else {
                    _this.trackEnd[index].destinationcountry = 'Unknown';
                }
                if (Result.origin) {
                    if(Result.origin.length === 2 && Result.origin!=="  "){
                        Result.origin = Result.origin.toUpperCase();
                        _this.trackEnd[index].countryname = eval("COUNTRY_CODE."+Result.origin);
                    }else{
                        _this.trackEnd[index].countryname =Result.origin
                    }
                } else {
                    _this.trackEnd[index].countryname = 'Unknown';
                }
            },
            handleCheckPointImg(_this, infoList, index, origin = true) {
                let infostatus = infoList[0].checkpoint_status;
                let imgstatus = 'delivered1.png';
                switch (infostatus) {
                    case "delivered":
                        imgstatus = 'delivered1.png';
                        break;
                    case "pickup":
                        imgstatus = 'delivery1.png';
                        break;
                    case "undelivered":
                        imgstatus = 'fail1.png';
                        break;
                    case "transit":
                        imgstatus = 'transit1.png';
                        break;
                    default:
                        imgstatus = 'delivered1.png';
                        break;
                }
                infoList.forEach(function (item, key) {
                    let none = 1;
                    let statusImg;
                    switch (item.checkpoint_status) {
                        case "delivered":
                            statusImg = '//s.trackingmore.com/admin/image/delivered1.png';
                            break;
                        case "pickup":
                            statusImg = '//s.trackingmore.com/admin/image/delivery1.png';
                            break;
                        case "undelivered":
                            statusImg = '//s.trackingmore.com/admin/image/fail1.png';
                            break;
                        case "exception":
                            statusImg = '//s.trackingmore.com/admin/image/exception1.png';
                            break;
                        case "InfoReceived":
                            statusImg = '//s.trackingmore.com/admin/image/info_received1.png';
                            break;
                        case "transit":
                            if (item.ItemNode) {
                                statusImg = '//s.trackingmore.com/admin/image/transit1.png';
                            } else {
                                none = 2;
                                statusImg = '//s.trackingmore.com/admin/image/none1.svg';
                            }
                            break;
                        default:
                            none = 2;
                            statusImg = '//s.trackingmore.com/admin/image/none1.svg';
                            break;
                    }
                    if (origin) {
                        _this.trackEnd[index].origin_data.trackinfo[key]['status_img'] = statusImg;
                    } else {
                        _this.trackEnd[index].destination_data.trackinfo[key]['status_img'] = statusImg;
                    }
                })
            },
            expandDetails() {
                this.expand = !this.expand;
                if (this.trackEnd.length > 0) {
                    for (let i = 0; i < this.trackEnd.length; i++) {
                        this.trackEnd[i].show_detail = this.expand
                    }
                }
            },
            sendDetectNumber(num, callback, index, sign_token) {
                let data = {num: num, lang: this.lang, token: this.token, time: new Date().getTime(), sign:sign_token};
                let key = MTS.enc.Hex.parse(this.token);
                let opinion = {iv: key, padding: MTS.pad.ZeroPadding};
                let encrypted = MTS.MET.encrypt(JSON.stringify(data), key, opinion);
                $.ajax({
                    url: "/index_ajax.php",
                    type: "get",
                    data: {params: encrypted.toString()},
                    success:  (msg) => {
                        try {
                            if(msg) msg = MCS.ETC.decrypt(msg, this.token, {format: MCSJson}).toString(MCS.enc.Utf8);
                            msg = msg ? JSON.parse(msg) : '';
                            if (msg && JSON.parse(msg).length > 0) {
                                this.singleCourier[index] = JSON.parse(msg)
                            }else {
                                this.trackEnd[index].last_info = 'No information yet.'
                            }
                            if (typeof callback === 'function') callback(msg)
                        } catch (e) {
                            console.log(e)
                            this.trackEnd[index].loading = false;
                            this.trackEnd[index].company_name = 'Select Courier';
                            this.trackEnd[index].status = 'notfound';
                            this.trackEnd[index].substatusDesc = 'Not Found';
                        }
                    }
                })
            },
            sendTracking(index, num, courier, courier_name, tracm = '', destination = '', callback = null, token = '') {
                let that = this
                window._AjaxQueue.add({
                    type: "get",
                    dataType: "jsonp",
                    url: '/gettracedetail.php?lang=' + this.lang,
                    crossDomain: true,
                    timeout: 30000,
                    data: {
                        params: bu({n: num, e: courier}, PBK, PTK),
                        express_amazon: '',
                        track_number_orderId_ge: '',
                        tracm: tracm,
                        destination: destination,
                        againtrack: '',
                        exception: 0,
                        validate: TME(TM(num), TM(courier), new Date().getTime()),
                        sign: token
                    },
                    success: (r) => {
                        try {
                            r = du(r, PTK);
                            this.handleTracking(r, index, courier, courier_name);
                            this.sendDesTracking(r, index, num, courier, courier_name, tracm, destination,'', token)
                            if (callback) callback();
                        } catch (e) {
                            console.log(e);
                            this.handleTracking({originCountryData: {}, destinationCountryData: {}}, index, courier, courier_name);
                            if (callback) callback();
                        }
                    },
                    error: function(a,e){
                        if (e === 'timeout') {
                            that.trackEnd[index].loading = false;
                            that.trackEnd[index].company_name = 'Select Courier';
                            that.trackEnd[index].status = 'notfound';
                            that.trackEnd[index].substatusDesc = 'Not Found';
                        }
                    }
                })
            },
            handleTracking(item, index, courier, courier_name) {
                this.trackEnd[index].loading = false;
                this.setTrackingStatus(item, index, false);
                this.trackEnd[index].courier_code = courier;
                this.trackEnd[index].company_name = courier_name ? courier_name : courier;
                if (item.lastEvent) {
                    let le = item.lastEvent.split(',');
                    let leLast = le.splice(-1, 1);
                    this.trackEnd[index].last_info = le.join(',');
                    this.trackEnd[index].last_time = leLast.join(',');
                }else {
                    if (item.stausDataNum == 1) {
                        this.trackEnd[index].last_time = '';
                        this.trackEnd[index].last_info = "We haven't received any updates from the courier yet.";
                    }
                }
                this.trackEnd[index].show_detail = this.trackEnd.length === 1;
                if (item.originCountryData) {
                    let ocd = item.originCountryData;
                    if (ocd.trackinfo) ocd.trackinfo = this.gainStatusImg(ocd.trackinfo);
                    this.trackEnd[index].origin_data = ocd;
                    this.trackEnd[index].company_tel = ocd.phonenum ? ocd.phonenum : '';
                    this.trackEnd[index].company_email = ocd.email ? ocd.email : '';
                    this.trackEnd[index].company_url = ocd.weblink ? ocd.weblink : '';
                    this.trackEnd[index].stayTimeLength = ocd.stayTimeLength;
                    this.trackEnd[index].itemTimeLength = ocd.itemTimeLength;
                    let des = ocd.destinationcountryname ? ocd.destinationcountryname : 'Unknown';
                    this.trackEnd[index].countryDesCode = des
                    this.trackEnd[index].destinationcountry = /^[a-z]{2}$/i.test(des) ? eval('COUNTRY_CODE.' + des.toUpperCase()) : des;
                    let ori = ocd.countryname ? ocd.countryname : 'Unknown';
                    this.trackEnd[index].countryCode = ori
                    this.trackEnd[index].countryname = /^[a-z]{2}$/i.test(ori) ? eval('COUNTRY_CODE.' + ori.toUpperCase()) : ori;
                }
                this.handleDesData(item, index);
                if (!item.needSpecialFiled) this.trackEnd[index].special = false;
                if (item.stausDataNum == 1 && this.singleCourier[index] && this.singleCourier[index].length > 1) {
                    this.trackEnd[index].company_name = 'Select Courier';
                    this.trackEnd[index].last_info = 'No information yet.'
                }
            },
            sendDesTracking(item, index, num, courier, courier_name, tracm = '', destination = '', pt = '', token = '') {
                if (!item || !item.itemkey || !item.expressType) return false;
                if (item.expressType !== 'globalpost') return false;
                if (!item.originCountryData) return false;
                if (pt && !/^[a-z]{2}$/i.test(pt)) return false;
                if (!pt) {
                    let des = item.originCountryData.destinationcountry;
                    if (!des) des = destination;
                    if (!des || !/^[a-z]{2}$/i.test(des)) return false;
                }
                window._AjaxQueue.add({
                    type: "get",
                    dataType: "jsonp",
                    url: '/gettracedetaildes.php?lang=' + this.lang,
                    crossDomain: true,
                    timeout: 60000,
                    data: {
                        itemkey: item.itemkey,
                        params: bu({n: num, e: courier}, PBK, PTK),
                        express_amazon: '',
                        track_number_orderId_ge: '',
                        pt: pt,
                        tracm: tracm,
                        destination: destination,
                        againtrack: '',
                        exception: 0,
                        validate: TME(TM(num), TM(courier), new Date().getTime()),
                        sign: token
                    },
                    success: (r) => {
                        r = du(r, PTK);
                        this.setTrackingStatus(r, index, true);
                        this.handleDesData(r, index);
                    },
                })
            },
            handleDesData(item, index) {
                console.log(item)
                if (!item.destinationCountryData) return false;
                let dcd = item.destinationCountryData;
                if (dcd.trackinfo) dcd.trackinfo = this.gainStatusImg(dcd.trackinfo);
                Vue.set(this.trackEnd[index], 'destination_data', dcd);
                return true;
            },
            setTrackingStatus(item, index, d = false) {
                let stausDataNum = item.stausDataNum ? parseInt(item.stausDataNum) : 1;
                if (d && stausDataNum === 1) return false;
                Vue.set(this.trackEnd[index], 'substatusDesc', eval('LC.PackageState_' + stausDataNum));
                Vue.set(this.trackEnd[index], 'track_status', stausDataNum);
                let status = 'notfound'
                let progress = 0;
                switch (stausDataNum) {
                    case 2:
                        status = 'transit';
                        progress = 33;
                        break;
                    case 3:
                        status = 'delivery';
                        progress = 66;
                        break;
                    case 4:
                        status = 'delivered';
                        progress = 100;
                        break;
                    case 6:
                        status = 'fail';
                        progress = 66;
                        break;
                    case 5:
                        status = 'expired';
                        progress = 50;
                        break;
                    case 7:
                        status = 'exception';
                        progress = 77;
                        break;
                    case 8:
                        status = 'info_received';
                        progress = 15;
                        break;
                }
                Vue.set(this.trackEnd[index], 'status', status);
                Vue.set(this.trackEnd[index], 'progress', progress);
            },
            gainStatusImg(info) {
                if (!info) return [];
                info.forEach((v, k) => {
                    let statusImg = '';
                    switch (v.checkpoint_status) {
                        case "delivered":
                            statusImg = '/admin/image/delivered1.png';
                            break;
                        case "pickup":
                            statusImg = '/admin/image/delivery1.png';
                            break;
                        case "undelivered":
                            statusImg = '/admin/image/fail1.png';
                            break;
                        case "exception":
                            statusImg = '/admin/image/exception1.png';
                            break;
                        case "InfoReceived":
                            statusImg = '/admin/image/info_received1.png';
                            break;
                        case "transit":
                            statusImg = '/admin/image/transit1.png';
                            break;
                        default:
                            statusImg = '/admin/image/none1.svg';
                            break;
                    }
                    info[k].status_img = '//s.trackingmore.com' + statusImg;
                });
                return info;
            },
            unrecognizedNumber(index) {
                this.trackEnd[index].loading = false;
                this.trackEnd[index].company_name = 'Select Courier';
                this.trackEnd[index].status = 'notfound';
                this.trackEnd[index].substatusDesc = 'Not Found';
            },
            specialNumber(index, fileds, courier, courier_name) {
                this.trackEnd[index].special_code = '';
                this.trackEnd[index].special = true;
                this.trackEnd[index].fileds = fileds;
                return this.handleTracking({originCountryData: {}, destinationCountryData: {}, needSpecialFiled: true}, index, courier, courier_name);
            },
            gainSpecialFileds(courier) {
                if (this.SpecialList.length === 0) return [];
                let filed = this.SpecialList[courier] ? this.SpecialList[courier] : '';
                return filed ? filed.split(',') : [];
            },
            statusIcon(status, substatus = false) {
                if (status === 'transit' && substatus === 'notfound001') return this.statusArray['InfoReceived']
                return this.statusArray[status] ? this.statusArray[status] : this.statusArray.pending
            },
            getColor(key, opacity) {
                switch (key) {
                    case 1:
                        return 'rgba(109,113,117, ' + opacity + ')'
                    case 2:
                        return 'rgba(30,147,235, ' + opacity + ')'
                    case 3:
                        return 'rgba(252,175,48, ' + opacity + ')'
                    case 4:
                        return 'rgba(27,190,115, ' + opacity + ')'
                    case 5:
                        return 'rgba(130,9,255, ' + opacity + ')'
                    case 6:
                        return 'rgba(0,0,0, ' + opacity + ')'
                    case 7:
                        return 'rgba(237,85,85, ' + opacity + ')'
                    case 8:
                        return 'rgba(0,160,172, ' + opacity + ')'
                    default:
                        return '#BABEC3'
                }
            },
            copyText(val) {
                let input = document.getElementById("copy-frame-hidden");
                input.value = val;
                input.select();
                document.execCommand("copy");
                $.message({message: LC.Msg_EventsCopyed, time: '2000', type: 'success', showClose: false, autoClose: true});
            },
            recentlyUse(k, v) {
                let results = this.historyCourierList.map((item) => item.company_code);
                if (results.includes(k)) return false
                if (this.historyCourierList.length >= 8) {
                    this.historyCourierList.pop()
                    this.historyCourierList.unshift({company_code: k, company_name: v})
                }else {
                    this.historyCourierList.unshift({company_code: k, company_name: v})
                }
                localStorage.setItem('recentlyUse',JSON.stringify(this.historyCourierList));
            },
            getSchedule(v) {
                if ([2, 3, 5, 6, 7].includes(v)) return '75%'
                if ([8].includes(v)) return '25%'
                if ([1].includes(v)) return '2%'
                if (v === 4) return '100%'
                return '2%'
            },
            getLogoUrl(code) {
                return `//s.trackingmore.com/images/icons/express/${code}.png?time=1646991320`
            },
            choosedetect() {
                this.singleOrAll = 1
                $("#country-select").val("")
                $("#country-select").trigger("change");
                this.getCourierList()
                UIkit.modal('#modal-overflow').show()
            },
            verifyCallback(response) {
                let _this = this

                const recaptchaIndex = this.recaptchaIndex;
                this.recaptchaIndex = null; // reset

                const trackNum = recaptchaIndex !== null
                    ? this.track_numbers[recaptchaIndex]
                    : this.track_numbers.join(',');

                const courierCode = recaptchaIndex !== null
                    ? this.trackEnd[recaptchaIndex].courier_code
                    : this.courier;

                const dataParams = {
                    type: 'verify-recaptcha-v2',
                    token: response,
                    t: trackNum,
                    c: courierCode,
                    mode: 1
                };

                $.ajax({
                    url: "/couriers_api.php",
                    type: "POST",
                    data: dataParams,
                    success: function (res) {
                        //grecaptcha.reset(onloadCallback)
                        _this.showCaptcha = false

                        let rs = JSON.parse(res)
                        if (rs.code === 200) {
                            _this.showCaptcha = false

                            _this.dealTrackInfoCallBack(rs.data, recaptchaIndex)
                        }
                    }
                })
            },
            dealTrackInfoCallBack(data, index) {
                // Specify item handling
                if (index !== null) {
                    this.recaptchaTrack[index].courier = data[0].courier
                    this.recaptchaTrack[index].courier_name = data[0].courier_name
                    this.recaptchaTrack[index].token = data[0].token
                    this.recaptchaTrack[index].track_number = data[0].track_number
                    this.recaptchaTrack[index].sign = data[0].sign

                    let track_number = this.recaptchaTrack[index].track_number

                    if (!this.recaptchaTrack[index].courier) {
                        this.sendDetectNumber(track_number, (list) => {
                            const item = list ? JSON.parse(list) : [];
                            if (!item || item.length === 0 || !item[0] || item[0].company_code === '') {
                                return this.unrecognizedNumber(index);
                            }
                            const courier_code = item[0].company_code;
                            const courier_name = item[0].company_name;
                            this.recaptchaTrack[index].token = item[0].token;
                            this.recaptchaTrack[index].courier = item[0].company_code;
                            this.recaptchaTrack[index].sign = item[0].sign;

                            let filed = this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                            if (filed.length > 0) return this.specialNumber(index, filed, courier_code, courier_name);
                            this.sendTracking(
                                index,
                                track_number,
                                courier_code,
                                courier_name,
                                '',
                                '',
                                null,
                                this.recaptchaTrack[index].token
                            );
                        }, index, this.recaptchaTrack[index].token);
                    } else {
                        let courier_code = this.recaptchaTrack[index].courier
                        let courier_name = this.recaptchaTrack[index].courier_name
                        let filed = this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                        if (filed.length > 0) return this.specialNumber(index, filed, courier_code, courier_name);
                        this.sendTracking(
                            index,
                            track_number,
                            courier_code,
                            courier_name,
                            '',
                            '',
                            null,
                            this.recaptchaTrack[index].token
                        );
                    }

                } else {

                    this.recaptchaTrack = data
                    this.trackEnd = [];

                    for (let i = 0; i < this.recaptchaTrack.length; i++) {
                        this.trackEnd.push(this.initNumberData(this.track_numbers[i]))

                        let track_number = this.recaptchaTrack[i].track_number

                        if (!this.recaptchaTrack[i].courier) {
                            this.sendDetectNumber(track_number, (list) => {
                                const item = list ? JSON.parse(list) : [];
                                if (!item || item.length === 0 || !item[0] || item[0].company_code === '') {
                                    return this.unrecognizedNumber(i);
                                }
                                const courier_code = item[0].company_code;
                                const courier_name = item[0].company_name;
                                this.recaptchaTrack[i].token = item[0].token;
                                this.recaptchaTrack[i].courier = item[0].company_code;
                                this.recaptchaTrack[i].sign = item[0].sign;

                                let filed = this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                                if (filed.length > 0) return this.specialNumber(i, filed, courier_code, courier_name);
                                this.sendTracking(
                                    i,
                                    track_number,
                                    courier_code,
                                    courier_name,
                                    '',
                                    '',
                                    null,
                                    this.recaptchaTrack[i].token
                                );
                            }, i, this.recaptchaTrack[i].token);
                        } else {
                            let courier_code = this.recaptchaTrack[i].courier
                            let courier_name = this.recaptchaTrack[i].courier_name ?? courier_code
                            let filed = this.specialfiledKeyArr = this.gainSpecialFileds(courier_code);
                            if (filed.length > 0) {
                                this.specialNumber(i, filed, courier_code, courier_name);
                                continue
                            }
                            this.sendTracking(
                                i,
                                track_number,
                                courier_code,
                                courier_name,
                                '',
                                '',
                                null,
                                this.recaptchaTrack[i].token
                            );
                        }
                    }
                }
            },
            loadTurnstile() {
                const turnstileContainer = document.getElementById('captcha_container');
                if (turnstileContainer) {
                    turnstile.render(turnstileContainer, {
                        sitekey: '0x4AAAAAAAgo2PH-EZFDzaTA',
                        // sitekey: '1x00000000000000000000AA', // test
                        callback: this.verifyCallback
                    });
                }
            },
            destroyTurnstile() {
                const turnstileContainer = document.getElementById('captcha_container');
                if (turnstileContainer) {
                    turnstileContainer.innerHTML = '';
                    console.log('The Turnstile instance has been destroyed')
                }
            },
            toggleLangDropdown(index) {
                this.translate.openIndex = this.translate.openIndex === index ? null : index;
            },
            selectLangOption(index, option) {
                if (this.trackEnd[index].selectTranslateLang === option.value) {
                    this.translate.openIndex = null;
                    return false;
                }
                this.$set(this.trackEnd, index, {
                    ...this.trackEnd[index],
                    selectTranslateLang: option.value,
                    selectTranslateLangName: option.label,
                    switchState: true,
                    loadingLang: true,
                });
                this.translate.openIndex = null;
                this.handleSwitchLangChange(index)
            },
            handleSwitchLangChange(index) {
                this.translate.openIndex = null;

                // Initialize old data if not already set
                if (!this.recaptchaTrack[index].old_data) {
                    let originData = JSON.parse(JSON.stringify(this.trackEnd[index].origin_data));
                    let destinationData = this.trackEnd[index].destination_data ? JSON.parse(JSON.stringify(this.trackEnd[index].destination_data)) : null;
                    this.$set(this.recaptchaTrack[index], 'old_data', {
                        origin_data: originData,
                        destination_data: destinationData,
                        last_info: this.trackEnd[index].last_info,
                    });
                }

                // Set default translation language to 'en'
                if (!this.trackEnd[index].selectTranslateLang) {
                    this.trackEnd[index].selectTranslateLang = 'en';
                }

                const lang = this.trackEnd[index].selectTranslateLang;
                const token = this.recaptchaTrack[index]?.sign;
                const courierCode = this.recaptchaTrack[index]?.courier;
                const trackNum = this.recaptchaTrack[index]?.track_number;

                // Initialize or update the selected translation language name
                if (!this.trackEnd[index].selectTranslateLangName) {
                    this.trackEnd[index].selectTranslateLangName = this.translate.options.find(item => item.value === lang)?.label;
                }

                // Set loading state for language to true
                this.trackEnd[index].loadingLang = true;

                // If switch state is active
                if (this.trackEnd[index]?.switchState) {
                    this.handleSwitchState(index, lang, token, courierCode, trackNum);
                } else {
                    // Restore old data if not in switch state
                    this.restoreOldData(index);
                }
            },
            async handleSwitchState(index, lang, token, courierCode, trackNum) {
                let lastEvent = '';
                let originEvent = [];
                let originLocal = [];
                let destinationEvent = [];
                let destinationLocal = [];

                // Get data from temporary storage if available
                if (this.recaptchaTrack[index]?.temp_data) {
                    lastEvent = this.recaptchaTrack[index]?.temp_data?.last_event ?? '';
                    originEvent = this.recaptchaTrack[index]?.temp_data?.origin_event ?? [];
                    originLocal = this.recaptchaTrack[index]?.temp_data?.origin_local ?? [];
                    destinationEvent = this.recaptchaTrack[index]?.temp_data?.destination_event ?? [];
                    destinationLocal = this.recaptchaTrack[index]?.temp_data?.destination_local ?? [];
                }

                // If originEvent is empty, populate it from trackEnd data
                if (originEvent.length === 0) {
                    let origin_data = this.trackEnd[index].origin_data?.trackinfo ?? null;
                    let destination_data = this.trackEnd[index].destination_data?.trackinfo ?? null;
                    lastEvent = this.trackEnd[index].last_info ?? '';
                    if (!origin_data) return;

                    originEvent = origin_data.map(v => v.StatusDescription);
                    originLocal = origin_data.map(v => v.Details);
                    if (destination_data) {
                        destinationEvent = destination_data.map(v => v.StatusDescription);
                        destinationLocal = destination_data.map(v => v.Details);
                    }

                    // Store the updated temporary tracking data
                    this.$set(this.recaptchaTrack[index], 'temp_data', {
                        last_event: lastEvent,
                        origin_event: originEvent,
                        origin_local: originLocal,
                        destination_event: destinationEvent,
                        destination_local: destinationLocal
                    });
                }

                // Check if originEvent is still empty
                if (originEvent.length === 0) return;

                // Generate a unique key for caching translated text
                const textKey = `${courierCode}_${trackNum}_${lang}`;
                let cacheText = this.translate.text[textKey] || null;

                // If cached text exists and matches the current data, use it
                if (cacheText) {
                    if (cacheText.origin_event.length === originEvent.length
                        && cacheText.destination_event.length === destinationEvent.length
                        && cacheText.origin_local.length === originLocal.length
                        && cacheText.destination_local.length === destinationLocal.length
                    ) {
                        this.trackEnd[index].loadingLang = false;
                        this.replaceTranslateText(this, index, cacheText);
                        return;
                    }
                }

                // Prepare data for API request
                const dataParams = {
                    type: 'get-translate-text',
                    token: token,
                    t: trackNum,
                    c: courierCode,
                    to_lang: lang,
                    last_event: lastEvent,
                    origin_event: JSON.stringify(originEvent),
                    origin_local: JSON.stringify(originLocal),
                    destination_event: JSON.stringify(destinationEvent),
                    destination_local: JSON.stringify(destinationLocal),
                };

                // Fetch translated text
                let response = await this.fetchTranslatedText(dataParams);

                this.trackEnd[index].loadingLang = false;

                if (response && response.code === 200) {
                    // Cache and replace translated text in UI
                    this.cacheTranslateText(index, courierCode, trackNum, lang, response.data);
                    this.replaceTranslateText(this, index, response.data);
                } else if (response && response.code === 400) {
                    console.log(response.msg);
                } else {
                    this.handleTrackSingle(index, courierCode);
                }
            },
            async fetchTranslatedText(dataParams) {
                try {
                    const res = await $.post("/couriers_api.php", dataParams);
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({
                        "event": "translate",
                        "trans_lang": dataParams.to_lang,
                        "courier_code": dataParams.c,
                        "tracking_number": dataParams.t
                    })
                    return JSON.parse(res);
                } catch (error) {
                    console.error(error);
                    return null;
                }
            },
            cacheTranslateText(index, courierCode, trackNum, lang, data) {
                const textKey = `${courierCode}_${trackNum}_${lang}`;
                this.$set(this.translate.text, textKey, data);
            },
            restoreOldData(index) {
                if (this.recaptchaTrack[index].old_data.origin_data) {
                    this.trackEnd[index].origin_data = JSON.parse(JSON.stringify(this.recaptchaTrack[index].old_data.origin_data));
                }
                if (this.recaptchaTrack[index].old_data.destination_data) {
                    this.trackEnd[index].destination_data = JSON.parse(JSON.stringify(this.recaptchaTrack[index].old_data.destination_data));
                }
                if (this.recaptchaTrack[index].old_data.last_info) {
                    this.trackEnd[index].last_info = this.recaptchaTrack[index].old_data.last_info;
                }
                this.trackEnd[index].loadingLang = false;
            },
            replaceTranslateText(that, index, data) {
                let lelen = data.last_event.length
                if (data.last_event && lelen > 0) {
                    that.trackEnd[index].last_info = data.last_event[0]
                }

                let oelen = data.origin_event.length
                if (data.origin_event && oelen > 0) {
                    for (let i = 0; i < oelen; i++) {
                        that.trackEnd[index].origin_data.trackinfo[i].StatusDescription = data.origin_event[i];
                    }
                }
                let ollen = data.origin_local.length
                if (data.origin_local && ollen > 0) {
                    for (let i = 0; i < ollen; i++) {
                        that.trackEnd[index].origin_data.trackinfo[i].Details = data.origin_local[i];
                    }
                }

                let delen = data.destination_event.length
                if (data.destination_event && delen > 0) {
                    for (let i = 0; i < delen; i++) {
                        that.trackEnd[index].destination_data.trackinfo[i].StatusDescription = data.destination_event[i];
                    }
                }
                let dllen = data.destination_local.length
                if (data.destination_local && dllen > 0) {
                    for (let i = 0; i < dllen; i++) {
                        that.trackEnd[index].destination_data.trackinfo[i].Details = data.destination_local[i];
                    }
                }
            }
        },
        watch: {
            'showCaptcha': {
                handler(val) {
                    if (val) {
                        this.loadTurnstile()
                    } else {
                        this.destroyTurnstile()
                    }
                },
                deep: true
            },
            'specialValue.tracking_postal_code': {
                handler(val) {
                    if (val) this.specialErrorTip['tracking_postal_code'] = false
                },
                deep: true
            },
            'specialValue.tracking_account_number': {
                handler(val) {
                    if (val) this.specialErrorTip['tracking_account_number'] = false
                },
                deep: true
            },
            'specialValue.tracking_ship_date': {
                handler(val) {
                    if (val) this.specialErrorTip['tracking_ship_date'] = false
                },
                deep: true
            },
            'specialValue.tracking_destination_country': {
                handler(val) {
                    if (val) this.specialErrorTip['tracking_destination_country'] = false
                },
                deep: true
            }
        }
    })
