$(document).ready(function () {
  $(".animsition").animsition({
    inClass: 'fade-in',
    outClass: 'fade-out',
    inDuration: 400,
    outDuration: 350,
    linkElement: '.animsition-link',
    loading: true,
    loadingParentElement: 'body',
    loadingClass: 'animsition-loading',
    loadingInner: '',
    timeout: false,
    timeoutCountdown: 500,
    onLoadEvent: true,
    browser: ['animation-duration', '-webkit-animation-duration'],
    overlay: false,
    overlayClass: 'animsition-overlay-slide',
    overlayParentElement: 'body',
    transition: function (url) { window.location.href = url; }
  });
});
window.onload = function () {
  setTimeout(
    function () {
      $("#load-bar").attr("style", "opacity:0;");
    }, 3000);
};
document.title = "Magicavoxel Club | 一个Magicavoxel的讨论社区";
var link = document.createElement('link');
link.type = 'image/x-icon';
link.rel = 'shortcut icon';
link.href = 'img/favicon.png';
document.getElementsByTagName('head')[0].appendChild(link);

$("#footer").append(" © 2019-2020 Offline. All rights reserved. ")
// notice
$(function () {
  var noticeTitle = "通告"
  var noticeText = "抱歉，本论坛已于2020年起关闭任何发帖回复、登录注册功能，后续将会清除全部数据。感谢大家的关注！"
  var noticeStyle = "danger" // 目前主题有 primary(普通事件) danger(紧急通告) 
  $("#notice").append("<div class='box alert " + noticeStyle + "-alert'><strong>" + noticeTitle + "</strong><p>" + noticeText + "</p></div>");
});

var imgs = document.images;
for (var i = 0; i < imgs.length; i++) {
  imgs[i].onerror = function () {
    this.src = "img/erro.jpg";
  }
}