import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { toast } from 'react-toastify';

import AdminSidebar from '../components/admin/AdminSidebar';
import AdminOverview from '../components/admin/AdminOverview';
import ContentManager from '../components/admin/ContentManager';
import ProjectsManager from '../components/admin/ProjectsManager';
import CertificatesManager from '../components/admin/CertificatesManager';
import MessagesInbox from '../components/admin/MessagesInbox';
import SettingsManager from '../components/admin/SettingsManager';

const Admin = () => {
  const { logout } = useAuth();
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
    toggleProjectPublish,
    messages,
    markMessageAsRead,
    deleteMessage,
    certificates,
    addCertificate,
    updateCertificate,
    deleteCertificate,
    deleteCertificates,
    cleanCertificateDuplicates,
    resetCertificatesToDefault,
    resumeUrl,
    updateResumeUrl,
    profile,
    updateProfile,
    resetProfile,
    skillGroups,
    updateSkillGroups,
    resetSkillGroups,
    educationItems,
    updateEducationItems,
    resetEducationItems,
    vercelToken,
    setVercelToken,
    syncVercelProjects,
    vercelSyncLogs,
    discoveredDeployments,
    supabaseConfig,
    isSupabaseReady,
    isSupabaseSyncing,
    supabaseLastSynced,
    updateSupabaseCredentials,
    pushAllLocalDataToSupabase,
    refreshFromSupabase,
    testSupabaseConnection,
    SUPABASE_SCHEMA_SQL
  } = usePortfolio();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'projects' | 'certificates' | 'messages' | 'settings'
  const [showAddProjectDrawer, setShowAddProjectDrawer] = useState(false);
  const [showAddCertDrawer, setShowAddCertDrawer] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const hasProcessedImport = useRef(false);

  // Listen for bookmarklet or external import query params
  useEffect(() => {
    if (hasProcessedImport.current) return;

    try {
      const params = new URLSearchParams(window.location.search);
      const importParam = params.get('importCert');
      if (importParam) {
        hasProcessedImport.current = true;

        // Clean query param from the browser address bar immediately to prevent re-triggering loops
        try {
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete('importCert');
          window.history.replaceState({}, document.title, cleanUrl.pathname + (cleanUrl.search ? cleanUrl.search : ''));
        } catch (urlErr) {
          console.warn('Could not update history state:', urlErr);
        }

        const parsed = JSON.parse(decodeURIComponent(importParam));
        if (parsed.title) {
          addCertificate({
            title: parsed.title,
            institution: parsed.institution || parsed.issuer || 'Verified Issuer',
            category: parsed.category || 'Web Development',
            link: parsed.link || parsed.url || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
            img: parsed.img || '',
            grade: parsed.grade || 'Verified'
          });
          setActiveTab('certificates');
          toast.success(`Successfully saved "${parsed.title}" from LinkedIn!`);
        }
      }
    } catch (err) {
      console.warn('Could not parse import query params:', err);
    }
  }, [addCertificate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleTriggerVercelSync = async () => {
    setIsSyncing(true);
    const res = await syncVercelProjects();
    setIsSyncing(false);
    if (res.success) {
      toast.success(`Synced ${res.count} projects from your Vercel cloud account!`);
    } else {
      toast.error(res.error || 'Failed to sync from Vercel.');
    }
  };

  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  return (
    <div className="admin-container" style={{ fontFamily: 'inherit' }}>
      {/* Modern Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadMessagesCount={unreadMessagesCount}
        totalProjects={projects.length}
        totalCerts={certificates.length}
        onLogout={handleLogout}
      />

      {/* Main Content Workspace */}
      <main className="admin-main">
        {activeTab === 'overview' && (
          <AdminOverview
            projects={projects}
            certificates={certificates}
            messages={messages}
            discoveredDeployments={discoveredDeployments}
            vercelSyncLogs={vercelSyncLogs}
            isSupabaseReady={isSupabaseReady}
            setActiveTab={setActiveTab}
            onOpenAddProject={() => {
              setActiveTab('projects');
              setShowAddProjectDrawer(true);
            }}
            onOpenAddCert={() => {
              setActiveTab('certificates');
              setShowAddCertDrawer(true);
            }}
            onTriggerVercelSync={handleTriggerVercelSync}
            isSyncing={isSyncing}
          />
        )}

        {activeTab === 'content' && (
          <ContentManager
            profile={profile}
            updateProfile={updateProfile}
            resetProfile={resetProfile}
            skillGroups={skillGroups}
            updateSkillGroups={updateSkillGroups}
            resetSkillGroups={resetSkillGroups}
            educationItems={educationItems}
            updateEducationItems={updateEducationItems}
            resetEducationItems={resetEducationItems}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsManager
            projects={projects}
            addProject={addProject}
            updateProject={updateProject}
            deleteProject={deleteProject}
            toggleProjectPublish={toggleProjectPublish}
            discoveredDeployments={discoveredDeployments}
            syncVercelProjects={handleTriggerVercelSync}
            isSyncing={isSyncing}
            showAddDrawer={showAddProjectDrawer}
            setShowAddDrawer={setShowAddProjectDrawer}
          />
        )}

        {activeTab === 'certificates' && (
          <CertificatesManager
            certificates={certificates}
            addCertificate={addCertificate}
            updateCertificate={updateCertificate}
            deleteCertificate={deleteCertificate}
            deleteCertificates={deleteCertificates}
            cleanCertificateDuplicates={cleanCertificateDuplicates}
            resetCertificatesToDefault={resetCertificatesToDefault}
            showAddDrawer={showAddCertDrawer}
            setShowAddDrawer={setShowAddCertDrawer}
          />
        )}

        {activeTab === 'messages' && (
          <MessagesInbox
            messages={messages}
            markMessageAsRead={markMessageAsRead}
            deleteMessage={deleteMessage}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsManager
            vercelToken={vercelToken}
            setVercelToken={setVercelToken}
            syncVercelProjects={handleTriggerVercelSync}
            isSyncing={isSyncing}
            resumeUrl={resumeUrl}
            updateResumeUrl={updateResumeUrl}
            supabaseConfig={supabaseConfig}
            isSupabaseReady={isSupabaseReady}
            isSupabaseSyncing={isSupabaseSyncing}
            supabaseLastSynced={supabaseLastSynced}
            updateSupabaseCredentials={updateSupabaseCredentials}
            pushAllLocalDataToSupabase={pushAllLocalDataToSupabase}
            refreshFromSupabase={refreshFromSupabase}
            testSupabaseConnection={testSupabaseConnection}
            SUPABASE_SCHEMA_SQL={SUPABASE_SCHEMA_SQL}
          />
        )}
      </main>
    </div>
  );
};

export default Admin;
