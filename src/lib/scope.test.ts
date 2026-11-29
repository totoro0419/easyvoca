import {describe,it,expect} from 'vitest';
import {applyScope,scopeCounts,scopeCollection,mainVocabulary} from './scope';
import policy from '../../content/lexical-scope.json';
import type {CardSummary} from './types';
describe('公開教材の収録範囲',()=>{
 it('5,111の元IDから223件を除き、別枠と保留を通常学習から除く',()=>{
 const source:CardSummary[]=Array.from({length:5111},(_,i)=>({candidate_id:'id'+(i+1),global_order:i+1,word:'word',pos:'noun',known_meaning_ja:'既知',hidden_meaning_ja:'別義',chunk:0}));
 const filtered=applyScope(source);
 expect(filtered.length).toBe(4888);expect(mainVocabulary(filtered).length).toBe(4466);
 expect(scopeCounts).toEqual({vocabulary:4466,expressions:310,review:112});
 expect(new Set(filtered.map(c=>c.candidate_id)).size).toBe(4888);
 expect(filtered.filter(c=>c.collection==='expressions')).toHaveLength(310);
 expect(filtered.filter(c=>c.collection==='review')).toHaveLength(112);
 expect(scopeCollection(1795)).toBe('review');expect(filtered.find(c=>c.global_order===106)?.pos).toBe('verb');expect(filtered.find(c=>c.global_order===106)?.lexical_pattern).toBe('point to');
 expect(scopeCollection(1)).toBeUndefined();expect(scopeCollection(1009)).toBeUndefined();expect(scopeCollection(190)).toBe('vocabulary');expect(scopeCollection(2236)).toBe('expressions');
 expect(Object.values(policy.groups).flat()).toHaveLength(830);
 });
});
