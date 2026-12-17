let model
async function loadModel(){
 const {env,pipeline}=await import('./transformers.js')
 env.allowRemoteModels=false
 env.localModelPath=new URL('./',location.href).href
 env.backends.onnx.wasm.wasmPaths=env.localModelPath
 env.backends.onnx.wasm.numThreads=1
 return pipeline('feature-extraction','mini')
}
async function rank(query,rows){
 const encode=await (model??=loadModel())
 const vectors=await encode([query,...rows.map(([i])=>data[i][0]+': '+data[i][1].slice(0,150))],{pooling:'mean',normalize:true})
 const [v,...rest]=vectors.tolist()
 const max=rows[0]?.[1]||1
 return rows.map(([i,s],j)=>[i,rest[j].reduce((a,x,k)=>a+x*v[k],0)+.12*s/max]).sort((a,b)=>b[1]-a[1])
}
