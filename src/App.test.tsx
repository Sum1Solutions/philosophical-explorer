import React from 'react';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import App from './App';
jest.mock('./components/TimelineView', () => () => <p>Timeline fixture</p>);
jest.mock('./components/TraditionSelector', () => () => <p>Selection fixture</p>);
jest.mock('./components/ComparisonMatrix', () => ({selectedTraditions}: {selectedTraditions:string[]}) => <p>Comparison: {selectedTraditions.join(', ')}</p>);
jest.mock('./components/TraditionDetailView', () => () => null);
jest.mock('./components/BottomBar', () => () => <footer>Footer</footer>);
beforeEach(() => { window.history.replaceState(null,'','/');localStorage.clear(); });
test('offers a working comparison entry and honest reading questions without a mock debate', () => {
  render(<App/>);
  expect(screen.getByRole('heading',{level:1})).toHaveTextContent('Compare ideas');
  fireEvent.click(screen.getByRole('button',{name:'Try a two-tradition comparison'}));
  expect(screen.getByText('Comparison: stoicism, theravada-buddhism')).toBeInTheDocument();
  expect(window.location.hash).toContain('#compare?traditions=');
  fireEvent.click(screen.getByRole('tab',{name:'Reading questions'}));
  expect(screen.getByText(/No AI conversation or simulated representatives/)).toBeInTheDocument();
  expect(screen.queryByRole('tab',{name:/AI Debate/})).not.toBeInTheDocument();
});
test('loads a shared view and follows back/hash navigation with labelled panels', () => {
  window.history.replaceState(null,'','/#compare?traditions=stoicism,theravada-buddhism');
  render(<App/>);
  expect(screen.getByText(/Comparison: stoicism/)).toBeInTheDocument();
  act(()=>{window.history.replaceState(null,'','/#questions');window.dispatchEvent(new HashChangeEvent('hashchange'));});
  const panel=screen.getByRole('tabpanel',{name:'Reading questions'});
  expect(within(panel).getByRole('heading',{name:'Questions to take to the sources'})).toBeInTheDocument();
});
test('browsing works without reading or writing browser storage', () => {
  const read=jest.spyOn(Storage.prototype,'getItem').mockImplementation(()=>{throw new Error('blocked');});
  const write=jest.spyOn(Storage.prototype,'setItem').mockImplementation(()=>{throw new Error('blocked');});
  try {render(<App/>);expect(screen.getByRole('button',{name:'Choose traditions'})).toBeInTheDocument();expect(read).not.toHaveBeenCalled();expect(write).not.toHaveBeenCalled();}
  finally {read.mockRestore();write.mockRestore();}
});

test('arrow keys move tab selection and keyboard focus together',()=>{render(<App/>);const browse=screen.getByRole('tab',{name:'Browse traditions'});browse.focus();fireEvent.keyDown(browse,{key:'ArrowRight'});expect(screen.getByRole('tab',{name:'Compare (0)'})).toHaveFocus();expect(screen.getByRole('tabpanel',{name:'Compare (0)'})).toBeInTheDocument();});
