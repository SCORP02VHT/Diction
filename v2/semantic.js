let worker
const pending=new Map()
function similarity(texts){
 if(!worker){
  worker=new Worker('./encoder.js',{type:'module'})
  worker.onmessage=({data:{id,scores,error}})=>{
   const job=pending.get(id)
   pending.delete(id)
   if(error)job.reject(Error(error))
   else job.resolve(scores)
  }
  worker.onerror=e=>{
   for(const job of pending.values())job.reject(e)
   pending.clear()
   worker.terminate()
   worker=null
  }
 }
 return new Promise((resolve,reject)=>{
  pending.set(revision,{resolve,reject})
  worker.postMessage({id:revision,texts})
 })
}
async function rank(query,rows){
 if(!rows.length)return []
 const sims=await similarity([query,...rows.map(([i])=>data[i][0]+': '+data[i][1].slice(0,150))])
 const max=rows[0][1]||1
 return rows.map(([i,s],j)=>[i,sims[j]+.65*s/max])
  .filter(([,score])=>score>.22).sort((a,b)=>b[1]-a[1])
}
