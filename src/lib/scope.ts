import policy from '../../content/lexical-scope.json';
import type {CardSummary,Collection} from './types';
const groupByOrder=new Map<number,string>();
for(const [group,orders] of Object.entries(policy.groups))for(const n of orders)groupByOrder.set(n,group);
export function scopeCollection(order:number):Collection|undefined{
  const group=groupByOrder.get(order);
  if(group==='function_or_grammar'||group==='compositional')return undefined;
  if(group==='supplementary'||group==='review_supplementary')return 'expressions';
  if(group==='review_pending')return 'review';
  return 'vocabulary';
}
export const scopeCounts={
  vocabulary:policy.sourceCount-policy.groups.function_or_grammar.length-policy.groups.compositional.length-policy.groups.supplementary.length-policy.groups.review_supplementary.length-policy.groups.review_pending.length,
  expressions:policy.groups.supplementary.length+policy.groups.review_supplementary.length,
  review:policy.groups.review_pending.length
};
export const collectionLabel=(c:Collection|undefined)=>c==='expressions'?'熟語・連語':c==='review'?'語義再確認中':'単語の別義';
export function applyScope(cards:CardSummary[]):CardSummary[]{
  return cards.flatMap(c=>{
    const collection=scopeCollection(c.global_order);
    return collection?[{...c,collection,scope_class:groupByOrder.get(c.global_order)||'unclassified'}]:[];
  });
}
export const mainVocabulary=(cards:CardSummary[])=>cards.filter(c=>!c.collection||c.collection==='vocabulary');
