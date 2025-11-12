import React, { useEffect } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Divider,
  CircularProgress,
  Alert,
  Grid
} from '@mui/material'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchJobById } from '../store/slices/jobsSlice'

function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { currentJob: job, loading, error } = useSelector(state => state.jobs)

  useEffect(() => {
    if (id) {
      dispatch(fetchJobById(id))
    }
  }, [dispatch, id])

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error loading job: {error}
      </Alert>
    )
  }

  if (!job) {
    return (
      <Box textAlign="center" sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Job not found
        </Typography>
        <Button component={Link} to="/jobs" variant="contained">
          Back to Jobs
        </Button>
      </Box>
    )
  }

  return (
    <Box>
      <Button
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        ← Back
      </Button>

      <Card>
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={3}>
            <Grid xs={12} md={8}>
              <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                {job.title}
              </Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                <Chip
                  label={`🏢 ${job.company}`}
                  variant="outlined"
                  color="primary"
                />
                <Chip
                  label={`📍 ${job.location}`}
                  variant="outlined"
                />
                <Chip
                  label={`🕒 ${job.type}`}
                  color="success"
                />
                <Chip
                  label={`💰 ${job.salary}`}
                  color="warning"
                />
              </Box>

              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Job Description
              </Typography>
              <Typography variant="body1" paragraph>
                {job.description}
              </Typography>

              <Typography variant="h6" gutterBottom>
                Requirements
              </Typography>
              <Box component="ul" sx={{ pl: 2 }}>
                {job.requirements?.map((requirement, index) => (
                  <Typography component="li" variant="body1" key={index} paragraph>
                    {requirement}
                  </Typography>
                ))}
              </Box>
            </Grid>

            <Grid xs={12} md={4}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Job Overview
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2">
                      <strong>🏢 Company:</strong> {job.company}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2">
                      <strong>📍 Location:</strong> {job.location}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2">
                      <strong>🕒 Type:</strong> {job.type}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2">
                      <strong>💰 Salary:</strong> {job.salary}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2">
                      <strong>📅 Posted:</strong> {job.postedDate}
                    </Typography>
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    href={job.applicationLink}
                    sx={{ mb: 1 }}
                  >
                    Apply Now
                  </Button>
                  
                  <Button
                    component={Link}
                    to="/jobs"
                    variant="outlined"
                    fullWidth
                  >
                    Browse More Jobs
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default JobDetails