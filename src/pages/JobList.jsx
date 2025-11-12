import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Pagination,
  Chip,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
  Container,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchJobs } from '../store/slices/jobsSlice';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import ScheduleIcon from '@mui/icons-material/Schedule';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

function JobList() {
  const dispatch = useDispatch();
  const { items: jobs, loading, error } = useSelector(state => state.jobs);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const jobsPerPage = 6;

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  // Get unique locations and types for filters
  const locations = [...new Set(jobs.map(job => job.location))];
  const jobTypes = [...new Set(jobs.map(job => job.type))];

  // Filter jobs based on search term and filters
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || job.location === locationFilter;
    const matchesType = !typeFilter || job.type === typeFilter;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  // Pagination
  const pageCount = Math.ceil(filteredJobs.length / jobsPerPage);
  const paginatedJobs = filteredJobs.slice(
    (page - 1) * jobsPerPage,
    page * jobsPerPage
  );

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Full-time': return 'success';
      case 'Part-time': return 'warning';
      case 'Contract': return 'info';
      case 'Remote': return 'secondary';
      case 'Internship': return 'primary';
      default: return 'default';
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setTypeFilter('');
    setPage(1);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error loading jobs: {error}
      </Alert>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box textAlign="center" mb={6}>
        <Typography 
          variant="h3" 
          component="h1" 
          gutterBottom 
          fontWeight="bold"
          color="primary"
        >
          Find Your Next Career Move
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Discover {jobs.length} opportunities from top companies
        </Typography>
      </Box>

      {/* Search and Filters Section */}
      <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search jobs, companies, or keywords..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Location</InputLabel>
              <Select
                value={locationFilter}
                label="Location"
                onChange={(e) => {
                  setLocationFilter(e.target.value);
                  setPage(1);
                }}
              >
                <MenuItem value="">All Locations</MenuItem>
                {locations.map(location => (
                  <MenuItem key={location} value={location}>
                    {location}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Job Type</InputLabel>
              <Select
                value={typeFilter}
                label="Job Type"
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
              >
                <MenuItem value="">All Types</MenuItem>
                {jobTypes.map(type => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined"
              fullWidth
              onClick={clearFilters}
              sx={{ height: '56px' }}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Results Info */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h6" color="text.secondary">
          {filteredJobs.length} jobs found
          {(searchTerm || locationFilter || typeFilter) && ' matching your criteria'}
        </Typography>
        
        <Button
          component={Link}
          to="/add-job"
          variant="contained"
          color="primary"
          size="large"
        >
          Post a Job
        </Button>
      </Box>

      {/* Jobs Grid */}
      <Grid container spacing={3}>
        {paginatedJobs.map((job) => (
          <Grid item xs={12} md={6} lg={4} key={job.id}>
            <Card 
              sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease-in-out',
                border: '1px solid',
                borderColor: 'grey.200',
                '&:hover': { 
                  transform: 'translateY(-4px)',
                  boxShadow: 6,
                  borderColor: 'primary.main'
                }
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Job Title and Company */}
                <Box mb={2}>
                  <Typography variant="h6" component="h2" gutterBottom fontWeight="bold" noWrap>
                    {job.title}
                  </Typography>
                  <Typography variant="subtitle1" color="primary" fontWeight="medium" display="flex" alignItems="center">
                    <BusinessIcon sx={{ fontSize: 18, mr: 1 }} />
                    {job.company}
                  </Typography>
                </Box>

                {/* Job Details Chips */}
                <Box mb={2} display="flex" flexWrap="wrap" gap={1}>
                  <Chip
                    icon={<LocationOnIcon />}
                    label={job.location}
                    variant="outlined"
                    size="small"
                  />
                  <Chip
                    icon={<ScheduleIcon />}
                    label={job.type}
                    color={getTypeColor(job.type)}
                    size="small"
                  />
                  <Chip
                    icon={<AttachMoneyIcon />}
                    label={job.salary}
                    color="success"
                    size="small"
                    variant="outlined"
                  />
                </Box>

                {/* Job Description */}
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  sx={{ 
                    mb: 2,
                    flexGrow: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {job.description}
                </Typography>

                {/* Requirements Preview */}
                <Box mb={2}>
                  <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                    Requirements:
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={0.5}>
                    {job.requirements.slice(0, 3).map((req, index) => (
                      <Chip
                        key={index}
                        label={req}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    ))}
                    {job.requirements.length > 3 && (
                      <Chip
                        label={`+${job.requirements.length - 3} more`}
                        size="small"
                        variant="outlined"
                      />
                    )}
                  </Box>
                </Box>

                {/* Posted Date and Action Button */}
                <Box mt="auto" display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="caption" color="text.secondary">
                    Posted: {job.postedDate}
                  </Typography>
                  <Button
                    component={Link}
                    to={`/jobs/${job.id}`}
                    variant="contained"
                    size="small"
                    sx={{ borderRadius: 2 }}
                  >
                    View Details
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* No Results Message */}
      {paginatedJobs.length === 0 && (
        <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No jobs found matching your criteria
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Try adjusting your search filters or browse all jobs
          </Typography>
          <Button variant="outlined" onClick={clearFilters}>
            Show All Jobs
          </Button>
        </Paper>
      )}

      {/* Pagination */}
      {pageCount > 1 && (
        <Box display="flex" justifyContent="center" sx={{ mt: 6 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Container>
  );
}

export default JobList;