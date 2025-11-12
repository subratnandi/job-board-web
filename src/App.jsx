import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Container } from '@mui/material'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import JobList from './pages/JobList'
import JobDetails from './pages/JobDetails'
import AddJob from './pages/AddJob'

function App() {
  return (
    <>
      <Navbar />
      <Container component="main" sx={{ py: 4, minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/add-job" element={<AddJob />} />
        </Routes>
      </Container>
      <Footer />
    </>
  )
}

export default App