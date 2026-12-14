import {state} from './lens.js'
import {pages} from './reply.js'
export function letters($,music){
 const draft=$('draft'),reply=$('answer')
 let index=0,step=0,start=0,ready=false
 function begin(){
  ready=false;step=0;start=state.t+.42
  state.page=null;draft.textContent=reply.textContent=''
  delete reply.dataset.typing;draft.dataset.typing=''
  $('depart').disabled=true
  $('act').textContent='看全文'
  $('guide').textContent='正在写信…'
 }
 function enter(){
  index=Math.max(0,pages.indexOf(state.message))
  $('salute').textContent=(state.ink?.name||'朋友')+'，我们各写一句吧。'
  begin()
 }
 function complete(){
  const page=pages[index]
  draft.textContent=page.draft;reply.textContent=page.answer
  delete draft.dataset.typing;delete reply.dataset.typing
  state.message=state.page=page
  ready=true
  $('act').textContent='换一封';$('depart').disabled=false
  $('guide').textContent='信写好了。可以寄出，也可以换一封。'
  music.cue('print')
 }
 function tick(){
  if(ready||state.t<start)return
  const line=step?reply:draft
  const text=pages[index][step?'answer':'draft']
  const n=Math.floor((state.t-start)/(step?.107:.134))+1
  if(n<=text.length&&line.textContent.length!==n){
    line.textContent=text.slice(0,n)
    if(n%3===1)music.cue(step?'answer':'key')
  }
  if(n<=text.length)return
  if(step)return complete()
  draft.textContent=text;delete draft.dataset.typing;reply.dataset.typing=''
  $('guide').textContent='AI 正在回信…'
  step=1;start=state.t+.66
 }
 return {enter,tick,get ready(){return ready},exit(){delete draft.dataset.typing;delete reply.dataset.typing},
  next(){
   if(!ready)return complete()
   index=(index+1)%pages.length;begin()
  }}
}
