import { readExplorerLocation, explorerHash } from './explorerLocation';
test('shared comparison URLs preserve only known, unique traditions', () => {
  const parsed = readExplorerLocation('#compare?traditions=stoicism,missing,stoicism,theravada-buddhism');
  expect(parsed).toEqual({tab:2,selected:['stoicism','theravada-buddhism']});
  expect(readExplorerLocation(explorerHash(parsed.tab,parsed.selected))).toEqual(parsed);
  expect(readExplorerLocation('#nonsense')).toEqual({tab:1,selected:[]});
});
