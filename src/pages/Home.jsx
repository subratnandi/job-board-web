import React from 'react'
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Container
} from '@mui/material'
import { Link } from 'react-router-dom'

function Home() {
  const stats = [
    { number: '500+', label: 'Active Jobs' },
    { number: '200+', label: 'Companies' },
    { number: '50K+', label: 'Job Seekers' },
    { number: '95%', label: 'Success Rate' }
  ]

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #004ba0 100%)',
          color: 'white',
          py: 8,
          mb: 6,
          borderRadius: 2,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
            Find Your Dream Job
          </Typography>
          <Typography variant="h5" component="p" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
            Discover thousands of job opportunities from top companies
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link}
              to="/jobs"
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'white',
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'grey.100'
                }
              }}
            >
              🔍 Browse Jobs
            </Button>
            <Button
              component={Link}
              to="/add-job"
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                '&:hover': {
                  borderColor: 'grey.300',
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              ➕ Post a Job
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Grid container spacing={4} justifyContent="center">
          {stats.map((stat, index) => (
            <Grid key={index} xs={6} md={3}>
              <Card sx={{ textAlign: 'center', boxShadow: 2 }}>
                <CardContent>
                  <Typography variant="h4" component="div" color="primary" fontWeight="bold">
                    {stat.number}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" align="center" gutterBottom fontWeight="bold">
          Why Choose JobBoard?
        </Typography>
        <Typography variant="h6" component="p" align="center" color="text.secondary" sx={{ mb: 4 }}>
          We make job hunting and hiring simple and effective
        </Typography>
        
        <Grid container spacing={4}>
          <Grid xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h2" sx={{ mb: 2 }}>🔍</Typography>
                <Typography variant="h5" component="h3" gutterBottom>
                  Smart Search
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Find the perfect job with our advanced search and filtering options
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h2" sx={{ mb: 2 }}>📈</Typography>
                <Typography variant="h5" component="h3" gutterBottom>
                  Career Growth
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Discover opportunities that match your skills and career aspirations
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h2" sx={{ mb: 2 }}>⚡</Typography>
                <Typography variant="h5" component="h3" gutterBottom>
                  Easy Posting
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Employers can post jobs quickly and reach qualified candidates
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Home