import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Container, AppBar, Toolbar, Typography, Box, Paper, IconButton, Button, Link, Alert } from '@mui/material';
import { DarkMode, LightMode } from '@mui/icons-material';
import TraditionSelector from './components/TraditionSelector';
import ComparisonMatrix from './components/ComparisonMatrix';
import ReadingQuestions from './components/ReadingQuestions';
import TimelineView from './components/TimelineView';
import TraditionDetailView from './components/TraditionDetailView';
import BottomBar from './components/BottomBar';
import { Tradition } from './types';
import { readExplorerLocation, explorerHash } from './utils/explorerLocation';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(() => readExplorerLocation(window.location.hash));
  const [detail, setDetail] = useState<Tradition | null>(null);
  const { tab, selected } = location;
  useEffect(() => {
    const read = () => setLocation(readExplorerLocation(window.location.hash));
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const navigate = (nextTab: number, ids = selected) => {
    const hash = explorerHash(nextTab, ids);
    setLocation(readExplorerLocation(hash));
    if (window.location.hash !== hash) window.location.hash = hash;
  };
  const add = (id: string) => navigate(tab, Array.from(new Set([...selected, id])));
  const theme = createTheme({ palette: { mode: darkMode ? 'dark' : 'light', primary: {main:'#1976d2'}, background: { default: darkMode ? '#121212' : '#fafafa' } }, typography: { body1: {lineHeight:1.7} } });
  const labels = ['Timeline', 'Browse traditions', `Compare (${selected.length})`, 'Reading questions'];
  return <ThemeProvider theme={theme}><CssBaseline />
    <a className="skip-link" href="#explorer-main" onClick={e => { e.preventDefault(); document.getElementById('explorer-main')?.focus(); }}>Skip to explorer</a>
    <AppBar position="static"><Toolbar sx={{gap:2, flexWrap:'wrap'}}>
      <Typography component="span" sx={{flexGrow:1}}>TempleAnyone · Philosophical Explorer</Typography>
      <Link href="https://sum1solutions.com/work/philosophy" color="inherit">About these explorers</Link>
      <IconButton color="inherit" aria-label={darkMode ? 'Use light theme' : 'Use dark theme'} onClick={() => setDarkMode(!darkMode)}>{darkMode ? <LightMode/> : <DarkMode/>}</IconButton>
    </Toolbar></AppBar>
    <Container maxWidth="xl" sx={{mt:3}}>
      <Box component="header" sx={{maxWidth:850,mb:3}}>
        <Typography variant="h3" component="h1">Compare ideas. Follow the sources.</Typography>
        <Typography sx={{mt:2}}>Browse a tradition, choose two to compare, or follow a question into the reading. Summaries simplify living and internally diverse traditions; dates and classifications can be contested.</Typography>
        <Typography variant="body2" sx={{mt:1}}>An independent educational project from Sum1 Solutions. These traditions are not presented as evidence for Existential Math.</Typography>
        <Box sx={{display:'flex',gap:2,flexWrap:'wrap',mt:2}}>
          <Button variant="contained" onClick={() => navigate(1)}>Choose traditions</Button>
          <Button variant="outlined" onClick={() => navigate(2, ['stoicism','theravada-buddhism'])}>Try a two-tradition comparison</Button>
        </Box>
        <Typography variant="body2" sx={{mt:2}}>Selected traditions and the current view are in the page address, so you can bookmark or share them. No account is needed.</Typography>
      </Box>
      <Paper sx={{mb:2}}><Box role="tablist" aria-label="Explorer views" sx={{display:'flex',flexWrap:'wrap'}}>
        {labels.map((label,index)=><button className="explorer-tab" key={index} role="tab" type="button" id={`explorer-tab-${index}`} aria-controls={`explorer-panel-${index}`} aria-selected={tab===index} tabIndex={tab===index?0:-1} onClick={()=>navigate(index)} onKeyDown={event=>{
          const next=event.key==='ArrowRight'?(index+1)%labels.length:event.key==='ArrowLeft'?(index+labels.length-1)%labels.length:event.key==='Home'?0:event.key==='End'?labels.length-1:null;
          if(next!==null){event.preventDefault();navigate(next);document.getElementById(`explorer-tab-${next}`)?.focus();}
        }}>{label}</button>)}
      </Box></Paper>
      <Box component="main" id="explorer-main" tabIndex={-1}>
        {labels.map((_,index)=><Box key={index} role="tabpanel" hidden={tab!==index} id={`explorer-panel-${index}`} aria-labelledby={`explorer-tab-${index}`} sx={{py:2}}>
          {tab===index && <>
            {index===0 && <TimelineView selectedTraditions={selected} onTraditionClick={setDetail}/>}
            {index===1 && <TraditionSelector selectedTraditions={selected} onSelectionChange={ids=>navigate(tab,ids)} onCompare={()=>navigate(2)}/>}
            {index===2 && (selected.length>=2 ? <ComparisonMatrix selectedTraditions={selected}/> : <Alert severity="info">Choose at least two traditions to compare. <Button onClick={()=>navigate(1)}>Browse traditions</Button></Alert>)}
            {index===3 && <ReadingQuestions selectedTraditions={selected}/>}
          </>}
        </Box>)}
      </Box>
      <Paper component="aside" sx={{p:3,mt:3}}><Typography component="h2" variant="h6">Read with care</Typography><Typography>Summaries and source lists have not received a comprehensive scholarly review. The earlier percentage confidence scores were not calibrated measures and are no longer displayed. Follow the references and check translations and context.</Typography><Link href="https://github.com/Sum1Solutions/philosophical-explorer">Inspect the source repository</Link></Paper>
    </Container>
    <BottomBar selectedTraditions={selected}/>
    <TraditionDetailView tradition={detail} isOpen={Boolean(detail)} onClose={()=>setDetail(null)} onAddToCompare={add} isAlreadySelected={Boolean(detail && selected.includes(detail.id))}/>
  </ThemeProvider>;
}
export default App;
