let model
async function loadModel(){
 const {env,pipeline}=await import('./transformers.js')
 env.allowRemoteModels=false
 env.localModelPath=new URL('./',location.href).href
 env.backends.onnx.wasm.wasmPaths=env.localModelPath
 env.backends.onnx.wasm.numThreads=1
 return pipeline('feature-extraction','mini')
}
const cache=new Map()
async function embed({id,texts}){
 try{
  const encode=await (model??=loadModel())
  const missing=[...new Set(texts.filter(t=>!cache.has(t)))]
  if(missing.length){
   const vectors=await encode(missing,{pooling:'mean',normalize:true})
   vectors.tolist().forEach((v,i)=>cache.set(missing[i],v))
  }
  const [query,...docs]=texts.map(t=>cache.get(t))
  postMessage({id,scores:docs.map(v=>v.reduce((sum,x,k)=>sum+x*query[k],0))})
  while(cache.size>512)cache.delete(cache.keys().next().value)
 }catch(e){model=null;postMessage({id,error:String(e)})}
}
let queue=Promise.resolve()
onmessage=({data})=>{queue=queue.then(()=>embed(data))}
