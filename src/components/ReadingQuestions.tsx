import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { traditions } from '../data/traditions';
export default function ReadingQuestions({ selectedTraditions }: { selectedTraditions: string[] }) {
  const selected = traditions.filter(t => selectedTraditions.includes(t.id));
  return <Paper sx={{ p: 3 }}>
    <Typography variant="h5" component="h2">Questions to take to the sources</Typography>
    <Typography sx={{ mt: 2 }}>These are reading prompts. No AI conversation or simulated representatives are running here.</Typography>
    <Box component="ol" sx={{ pl: 3, '& li': { mb: 2 } }}>
      <li>What does each source mean by self, knowledge, and a good life? Which terms resist a direct comparison?</li>
      <li>Where does a short summary hide disagreement within a tradition?</li>
      <li>Which passage supports the comparison? Note its author, translator, date, and context.</li>
      <li>What would make you revise your first interpretation?</li>
    </Box>
    {selected.map(t => <Box component="section" key={t.id} sx={{ mt: 3 }}>
      <Typography variant="h6" component="h3">{t.name}</Typography>
      <Typography variant="body2">Texts listed in this project's catalog; these are starting points, not evidence for every summary:</Typography>
      <ul>{t.primaryTexts.map((text, i) => <li key={i}>{typeof text === 'string' ? text : text.title}</li>)}</ul>
    </Box>)}
  </Paper>;
}
