import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Box, CssBaseline, AppBar, Toolbar, Typography, Container } from '@mui/material';
import EmailList from './components/EmailList';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7D4CDB',
    },
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6">
              Inbox
            </Typography>
          </Toolbar>
        </AppBar>
        <Container maxWidth={false} sx={{ flexGrow: 1, mt: 2 }}>
          <EmailList />
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default App;
