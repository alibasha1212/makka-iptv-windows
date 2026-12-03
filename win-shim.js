// طبقة تشغيل البث للكمبيوتر: HLS (m3u8) و MPEG-TS عبر مكتبات بدل مشغل التلفزيون
(function(){
  var v=document.getElementById('vid'); if(!v)return;
  var cur='', hls=null, ts=null;
  function kill(){
    try{if(hls){hls.destroy();hls=null}}catch(e){}
    try{if(ts){ts.destroy();ts=null}}catch(e){}
  }
  function fail(){try{v.dispatchEvent(new Event('error'))}catch(e){}}
  Object.defineProperty(v,'src',{
    configurable:true,
    get:function(){return cur},
    set:function(u){
      kill(); cur=u||'';
      if(!cur){v.removeAttribute('src');try{v.load()}catch(e){};return}
      var path=cur.split('?')[0].toLowerCase();
      try{
        if(/\.m3u8$/.test(path)&&window.Hls&&Hls.isSupported()){
          hls=new Hls({lowLatencyMode:false});
          hls.on(Hls.Events.ERROR,function(_,d){if(d&&d.fatal)fail()});
          hls.loadSource(cur); hls.attachMedia(v); return;
        }
        if(/\.ts$/.test(path)&&window.mpegts&&mpegts.isSupported()){
          ts=mpegts.createPlayer({type:'mpegts',isLive:true,url:cur});
          ts.attachMediaElement(v);
          ts.on(mpegts.Events.ERROR,fail);
          ts.load(); return;
        }
      }catch(e){fail();return}
      v.setAttribute('src',cur);
    }
  });
})();
