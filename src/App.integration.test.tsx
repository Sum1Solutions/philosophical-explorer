import React from 'react';
import {render,screen,fireEvent,within} from '@testing-library/react';
import App from './App';
test('real browse, comparison, and reading components mount through the visitor journey',()=>{
  window.history.replaceState(null,'','/');
  render(<App/>);
  expect(screen.getByRole('tabpanel',{name:'Browse traditions'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Try a two-tradition comparison'}));
  const comparison=screen.getByRole('tabpanel',{name:'Compare (2)'});
  expect(within(comparison).getAllByText(/Stoicism/).length).toBeGreaterThan(0);
  expect(within(comparison).queryByText(/\d+% confidence/i)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab',{name:'Reading questions'}));
  expect(screen.getByText(/No AI conversation or simulated representatives/)).toBeInTheDocument();
});
