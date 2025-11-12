import React from 'react'
import { Box, Container, Typography, Link } from '@mui/material'

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.main',
        color: 'white',
        py: 4,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant="h6" sx={{ mb: { xs: 2, md: 0 } }}>
            JobBoard
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, mb: { xs: 2, md: 0 } }}>
            <Typography variant="body2">📘</Typography>
            <Typography variant="body2">🐦</Typography>
            <Typography variant="body2">💼</Typography>
          </Box>
          
          <Typography variant="body2" align="center">
            {'© '}
            <Link color="inherit" href="#">
              JobBoard
            </Link>{' '}
            {new Date().getFullYear()}
            {'. All rights reserved.'}
          </Typography>
        </Box>
        
        <Typography variant="body2" align="center" sx={{ mt: 2, opacity: 0.8 }}>
          Find your dream job with us - Connecting talent with opportunity
        </Typography>
      </Container>
    </Box>
  )
}

export default Footer