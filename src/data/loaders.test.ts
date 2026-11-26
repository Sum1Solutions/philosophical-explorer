import {resolveSourceLinks,SourceLink} from './loaders';
const hebrew:SourceLink[]=[{name:'Hebrew Bible',url:'https://example.org/hebrew',description:'Fixture',source:'other'}];
const christian:SourceLink[]=[{name:'Christian Bible',url:'https://example.org/christian',description:'Fixture',source:'other'}];
const catalog={'Hebrew Bible':hebrew,'Christian Bible':christian,'Āgamas':hebrew};
test('source lookup does not silently turn ambiguous or empty text into a citation',()=>{
 expect(resolveSourceLinks('',catalog)).toEqual([]);
 expect(resolveSourceLinks('Bible',catalog)).toEqual([]);
 expect(resolveSourceLinks('Christian Bible',catalog)).toBe(christian);
 expect(resolveSourceLinks('agamas',catalog)).toBe(hebrew);
 expect(resolveSourceLinks('Missing text',catalog)).toEqual([]);
});
