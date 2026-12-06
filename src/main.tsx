/// <reference types="vite/client" />

import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { Provider, Shell, useStore } from './app'
import { Landing, Demo, NotFound, Passport } from './public'
import { Profile, PortfolioPage, WorkerDashboard, WorkerJobs } from './worker'
import { CustomerDashboard, Discover, JobEditor, JobDetail } from './customer'
import { PassportLibrary } from './passport-ui'
import './style.css'

function Pages() {
  const { state } = useStore()
  return <Shell><Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/worker/onboarding" element={<Profile key="new-worker" onboarding />} />
    <Route path="/worker/profile" element={<Profile key={state.activeWorkerId} />} />
    <Route path="/worker/dashboard" element={<WorkerDashboard />} />
    <Route path="/worker/portfolio" element={<PortfolioPage key={state.activeWorkerId} />} />
    <Route path="/worker/passport" element={<Passport />} />
    <Route path="/worker/jobs" element={<WorkerJobs key={state.activeWorkerId} />} />
    <Route path="/customer/dashboard" element={<CustomerDashboard />} />
    <Route path="/customer/discover" element={<Discover />} />
    <Route path="/customer/jobs/new" element={<JobEditor key={state.activeCustomerId} />} />
    <Route path="/customer/jobs/:id" element={<JobDetail />} />
    <Route path="/passports/import" element={<PassportLibrary />} />
    <Route path="/passport/:workerId" element={<Passport publicView />} />
    <Route path="/demo" element={<Demo />} />
    <Route path="/about" element={<Demo />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Shell>
}
createRoot(document.getElementById('root')!).render(<HashRouter><Provider><Pages /></Provider></HashRouter>)
