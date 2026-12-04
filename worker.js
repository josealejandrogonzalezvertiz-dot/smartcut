importScripts('engine.js');self.onmessage=e=>{try{self.postMessage({ok:true,data:SmartEngine.optimize(e.data.cfg,e.data.items)})}catch(err){self.postMessage({ok:false,error:err.message})}};
