'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Prompt, Question, AdminSettings } from '@/types';

type DashboardTab = 'stats' | 'prompts' | 'settings' | 'feedbacks';

// SVG Icons
const StatsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="12" y1="20" x2="12" y2="4" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="6" y1="20" x2="6" y2="14" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const PromptsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const FeedbackIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

export default function AdminDashboardModal() {
  const {
    activeModal,
    setModal,
    prompts,
    adminSettings,
    visits,
    feedbacks,
    addPrompt,
    deletePrompt,
    saveAdminSettings,
    deleteFeedbackAll,
    logOut,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<DashboardTab>('stats');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Stats Calculations
  const totalCopies = useMemo(() => {
    return prompts.reduce((acc, p) => acc + (p.copies || 0), 0);
  }, [prompts]);

  const avgRating = useMemo(() => {
    if (feedbacks.length === 0) return '0.0';
    const sum = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    return (sum / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  // Form State: Add Prompt
  const [promptTitle, setPromptTitle] = useState<string>('');
  const [promptCategory, setPromptCategory] = useState<string>('love');
  const [promptTags, setPromptTags] = useState<string>('');
  const [promptDesc, setPromptDesc] = useState<string>('');
  const [promptContent, setPromptContent] = useState<string>('');
  const [uploadedImageBase64, setUploadedImageBase64] = useState<string>('');
  const [uploadedFilename, setUploadedFilename] = useState<string>('');
  const [builderRows, setBuilderRows] = useState<Question[]>([]);

  // Form State: Settings
  const [settingsName, setSettingsName] = useState<string>('');
  const [settingsHandle, setSettingsHandle] = useState<string>('');
  const [settingsLink, setSettingsLink] = useState<string>('');
  const [settingsFollowers, setSettingsFollowers] = useState<string>('');
  const [settingsPass, setSettingsPass] = useState<string>('');
  const [settingsLogoBase64, setSettingsLogoBase64] = useState<string>('');

  // Sync settings inputs when settings load
  useEffect(() => {
    if (adminSettings) {
      setSettingsName(adminSettings.adminName);
      setSettingsHandle(adminSettings.instaUsername);
      setSettingsLink(adminSettings.instaLink);
      setSettingsFollowers(adminSettings.instaFollowers);
      setSettingsLogoBase64(adminSettings.adminLogo);
      
      try {
        const storedPass = localStorage.getItem('mk_admin_password') || 'mkloveart';
        setSettingsPass(storedPass);
      } catch (e) {
        setSettingsPass('mkloveart');
      }
    }
  }, [adminSettings, activeModal]);

  if (activeModal !== 'dashboard') return null;

  const handleClose = () => {
    logOut();
    setModal(null);
    setShowAddForm(false);
    resetAddPromptForm();
  };

  const handleLogout = () => {
    logOut();
    setModal(null);
    showToast("Logged out from Creator Portal.");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFilename(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImageBase64(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSettingsLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSettingsLogoBase64(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const addBuilderRow = () => {
    if (builderRows.length >= 5) {
      showToast("Maximum of 5 custom questions reached.");
      return;
    }
    setBuilderRows(prev => [...prev, { placeholder: '', label: '', defaultValue: '' }]);
  };

  const removeBuilderRow = (idx: number) => {
    setBuilderRows(prev => prev.filter((_, i) => i !== idx));
  };

  const handleBuilderRowChange = (idx: number, key: keyof Question, value: string) => {
    setBuilderRows(prev => prev.map((row, i) => i === idx ? { ...row, [key]: value } : row));
  };

  const resetAddPromptForm = () => {
    setPromptTitle('');
    setPromptCategory('love');
    setPromptTags('');
    setPromptDesc('');
    setPromptContent('');
    setUploadedImageBase64('');
    setUploadedFilename('');
    setBuilderRows([]);
  };

  const handleAddPromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!uploadedImageBase64) {
      showToast("Please upload a preview image!");
      return;
    }

    // Parse comma-separated tags
    const tags = promptTags
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t.length > 0);

    // Validate builder rows (remove empty ones)
    const validQuestions = builderRows.filter(
      r => r.placeholder.trim().length > 0 && r.label.trim().length > 0
    );

    const newPrompt: Prompt = {
      id: "prompt_" + Date.now(),
      title: promptTitle.trim(),
      category: promptCategory,
      tags,
      description: promptDesc.trim(),
      imageUrl: uploadedImageBase64,
      originalPrompt: promptContent.trim(),
      customizationQuestions: validQuestions,
      copies: 0
    };

    addPrompt(newPrompt);
    setShowAddForm(false);
    resetAddPromptForm();
    showToast("New prompt uploaded successfully!");
  };

  const handleDeletePromptClick = (prompt: Prompt) => {
    if (confirm(`Are you sure you want to delete prompt "${prompt.title}"?`)) {
      deletePrompt(prompt.id);
      showToast("Prompt post deleted.");
    }
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedSettings: AdminSettings = {
      adminName: settingsName.trim() || 'MK PROMPTS WORLD',
      instaUsername: settingsHandle.trim() || '@mk_prompts_world',
      instaLink: settingsLink.trim() || 'https://www.instagram.com/mk_prompts_world',
      instaFollowers: settingsFollowers.trim() || '120K followers',
      adminLogo: settingsLogoBase64,
    };

    saveAdminSettings(updatedSettings, settingsPass.trim());
    showToast("Creator profile settings updated!");
  };

  const handleClearFeedbacksClick = () => {
    if (confirm("Are you sure you want to clear all user feedbacks?")) {
      deleteFeedbackAll();
      showToast("All feedbacks cleared!");
    }
  };

  const tabs: { key: DashboardTab; label: string; Icon: React.FC }[] = [
    { key: 'stats', label: 'Analytics', Icon: StatsIcon },
    { key: 'prompts', label: 'Prompts', Icon: PromptsIcon },
    { key: 'settings', label: 'Settings', Icon: SettingsIcon },
    { key: 'feedbacks', label: 'Feedbacks', Icon: FeedbackIcon },
  ];

  const handleTabChange = (tab: DashboardTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="admin-dashboard-panel">

      {/* ─── Mobile Top Header ─── */}
      <header className="admin-mobile-header">
        <div className="admin-mobile-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={adminSettings.adminLogo} alt="Admin" />
          <div>
            <span className="admin-mobile-name">{adminSettings.adminName}</span>
            <span className="admin-mobile-role">Creator / Admin</span>
          </div>
        </div>
        <button className="admin-logout-mobile" onClick={handleLogout} aria-label="Logout">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="16 17 21 12 16 7" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="21" y1="12" x2="9" y2="12" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Logout
        </button>
      </header>

      <div className="admin-dashboard-layout">

        {/* ─── Desktop Sidebar ─── */}
        <aside className="admin-sidebar">
          <div className="admin-profile-summary">
            <div className="admin-avatar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img id="dash-admin-avatar-img" src={adminSettings.adminLogo} alt="Admin Avatar" />
            </div>
            <h4 id="dash-admin-name">{adminSettings.adminName}</h4>
            <span className="role-badge">Creator / Admin</span>
          </div>

          <nav className="admin-nav" aria-label="Dashboard navigation">
            {tabs.map(({ key, label, Icon }) => (
              <button
                key={key}
                className={`admin-nav-btn ${activeTab === key ? 'active' : ''}`}
                onClick={() => handleTabChange(key)}
              >
                <span className="admin-nav-icon"><Icon /></span>
                {label}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button id="admin-logout-btn" className="logout-btn" onClick={handleLogout}>Log out</button>
          </div>
        </aside>

        {/* ─── Main Content ─── */}
        <div className="admin-main-panel">

          {/* Tab 1: Stats */}
          {activeTab === 'stats' && (
            <div id="stats-tab" className="admin-tab-content active">
              <h3 className="tab-title">Analytics Dashboard</h3>
              <p className="tab-subtitle">Real-time engagement figures for your prompts.</p>

              <div className="stats-counter-grid">
                <div className="stat-card">
                  <span className="stat-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div className="stat-data">
                    <span className="stat-num" id="stat-total-visits">{visits}</span>
                    <span className="stat-label">Total Visits</span>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div className="stat-data">
                    <span className="stat-num" id="stat-total-copies">{totalCopies}</span>
                    <span className="stat-label">Total Copies</span>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div className="stat-data">
                    <span className="stat-num" id="stat-avg-rating">{avgRating}</span>
                    <span className="stat-label">Average Rating</span>
                  </div>
                </div>
              </div>

              <div className="stat-table-container">
                <h4>Prompt Copies Analytics</h4>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Preview</th>
                        <th>Prompt Title</th>
                        <th>Category</th>
                        <th className="text-center">Copies</th>
                      </tr>
                    </thead>
                    <tbody id="stats-prompts-tbody">
                      {prompts.map((p) => (
                        <tr key={p.id}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <td><img src={p.imageUrl} alt={p.title} className="table-img" /></td>
                          <td><strong>{p.title}</strong></td>
                          <td><span className="prompt-version-badge">{p.category}</span></td>
                          <td className="text-center font-bold">{p.copies || 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Manage Prompts */}
          {activeTab === 'prompts' && (
            <div id="prompts-tab" className="admin-tab-content active">
              <div className="tab-header-actions">
                <div>
                  <h3 className="tab-title">Prompt Management</h3>
                  <p className="tab-subtitle">Create, view, and delete showcase items.</p>
                </div>
                <button
                  id="add-prompt-trigger-btn"
                  className="glowing-btn small flex-none"
                  onClick={() => setShowAddForm(!showAddForm)}
                >
                  <span>{showAddForm ? '✕ Hide Form' : '+ Add Prompt'}</span>
                </button>
              </div>

              {showAddForm && (
                <div id="add-prompt-form-container" className="admin-form-box">
                  <h4 id="form-heading">Create New Prompt Post</h4>
                  <form id="new-prompt-form" className="form-grid" onSubmit={handleAddPromptSubmit}>
                    <div className="form-group span-2">
                      <label htmlFor="prompt-title">Title *</label>
                      <input
                        type="text"
                        id="prompt-title"
                        placeholder="e.g. Dreamy Couple Long Distance Flight"
                        required
                        value={promptTitle}
                        onChange={(e) => setPromptTitle(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="prompt-category">Category *</label>
                      <select
                        id="prompt-category"
                        required
                        value={promptCategory}
                        onChange={(e) => setPromptCategory(e.target.value)}
                      >
                        <option value="love">Love & Couples</option>
                        <option value="long-distance">Long Distance</option>
                        <option value="aesthetic">Aesthetic Art</option>
                        <option value="poster">4K Posters</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="prompt-tags">Tags (comma-separated) *</label>
                      <input
                        type="text"
                        id="prompt-tags"
                        placeholder="love, flight, dream, 4k"
                        required
                        value={promptTags}
                        onChange={(e) => setPromptTags(e.target.value)}
                      />
                    </div>

                    <div className="form-group span-2">
                      <label htmlFor="prompt-desc">Short Description *</label>
                      <input
                        type="text"
                        id="prompt-desc"
                        placeholder="A gorgeous romantic digital art piece..."
                        required
                        value={promptDesc}
                        onChange={(e) => setPromptDesc(e.target.value)}
                      />
                    </div>

                    <div className="form-group span-2">
                      <label>Upload Preview Image *</label>
                      <div className="upload-dropzone">
                        <input
                          type="file"
                          id="prompt-image-upload"
                          accept="image/*"
                          className="file-input-hidden"
                          onChange={handleImageUpload}
                        />
                        <div className="dropzone-label">
                          <div className="upload-icon">
                            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round"/>
                              <circle cx="12" cy="13" r="4" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <span className="upload-text">Tap to choose an image</span>
                          <span className="upload-filename">{uploadedFilename || 'No file selected'}</span>
                        </div>
                        {uploadedImageBase64 && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img id="image-upload-preview" className="image-upload-preview" src={uploadedImageBase64} alt="Upload Preview" />
                        )}
                      </div>
                    </div>

                    <div className="form-group span-2">
                      <label htmlFor="prompt-content">Midjourney/AI Prompt Template *</label>
                      <textarea
                        id="prompt-content"
                        rows={4}
                        placeholder="e.g. A beautiful digital art of {boy_name} and {girl_name}..."
                        required
                        value={promptContent}
                        onChange={(e) => setPromptContent(e.target.value)}
                      />
                      <small className="form-help">Use curly braces <code>{`{var_name}`}</code> for customizable fields.</small>
                    </div>

                    <div className="form-group span-2">
                      <div className="section-divider">Customization Questions (Optional)</div>
                      <p className="section-divider-sub">Max 5 questions for user input variables.</p>
                      <div id="questions-builder-container" className="questions-builder-list">
                        {builderRows.map((row, idx) => (
                          <div key={idx} className="builder-row">
                            <input
                              type="text"
                              className="q-placeholder"
                              placeholder="Placeholder e.g. {boy_name}"
                              required
                              value={row.placeholder}
                              onChange={(e) => handleBuilderRowChange(idx, 'placeholder', e.target.value)}
                            />
                            <input
                              type="text"
                              className="q-label"
                              placeholder="Label for users"
                              required
                              value={row.label}
                              onChange={(e) => handleBuilderRowChange(idx, 'label', e.target.value)}
                            />
                            <input
                              type="text"
                              className="q-default"
                              placeholder="Default value"
                              required
                              value={row.defaultValue}
                              onChange={(e) => handleBuilderRowChange(idx, 'defaultValue', e.target.value)}
                            />
                            <button type="button" className="remove-builder-btn" onClick={() => removeBuilderRow(idx)}>&times;</button>
                          </div>
                        ))}
                      </div>
                      <button type="button" id="add-question-builder-btn" className="add-sub-btn" onClick={addBuilderRow}>
                        + Add Question
                      </button>
                    </div>

                    <div className="form-actions span-2">
                      <button
                        type="button"
                        id="cancel-prompt-form-btn"
                        className="form-btn cancel"
                        onClick={() => { setShowAddForm(false); resetAddPromptForm(); }}
                      >Cancel</button>
                      <button type="submit" className="form-btn submit">Save Prompt Post</button>
                    </div>
                  </form>
                </div>
              )}

              <div className="admin-prompts-grid-list" id="admin-prompts-list">
                {prompts.length === 0 && (
                  <div className="no-results">
                    <h4>No prompts yet</h4>
                    <p>Click "+ Add Prompt" to create your first prompt.</p>
                  </div>
                )}
                {prompts.map((p) => (
                  <div key={p.id} className="admin-prompt-item">
                    <div className="admin-prompt-meta">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.imageUrl} alt={p.title} />
                      <div className="admin-prompt-meta-info">
                        <h5>{p.title}</h5>
                        <p>{p.category} &middot; {p.copies || 0} copies</p>
                      </div>
                    </div>
                    <button className="admin-item-delete-btn" onClick={() => handleDeletePromptClick(p)} aria-label="Delete prompt">
                      <TrashIcon />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Settings */}
          {activeTab === 'settings' && (
            <div id="settings-tab" className="admin-tab-content active">
              <h3 className="tab-title">Profile & Settings</h3>
              <p className="tab-subtitle">Configure your public-facing creator profile details.</p>

              <form id="admin-settings-form" className="form-grid max-w-600" onSubmit={handleSettingsSubmit}>
                <div className="form-group">
                  <label htmlFor="settings-admin-name">Creator Page Name</label>
                  <input type="text" id="settings-admin-name" required value={settingsName} onChange={(e) => setSettingsName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="settings-insta-username">Instagram Handle</label>
                  <input type="text" id="settings-insta-username" required value={settingsHandle} onChange={(e) => setSettingsHandle(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="settings-insta-link">Instagram Link URL</label>
                  <input type="url" id="settings-insta-link" required value={settingsLink} onChange={(e) => setSettingsLink(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="settings-insta-followers">Followers Display Text</label>
                  <input type="text" id="settings-insta-followers" required value={settingsFollowers} onChange={(e) => setSettingsFollowers(e.target.value)} />
                </div>
                <div className="form-group">
                  <label htmlFor="settings-admin-password">Creator Access Key</label>
                  <input type="password" id="settings-admin-password" placeholder="Set a new secret password" required value={settingsPass} onChange={(e) => setSettingsPass(e.target.value)} />
                </div>
                <div className="form-group span-2">
                  <label>Logo Profile Picture</label>
                  <div className="logo-settings-upload">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img id="settings-logo-preview" className="settings-logo-preview" src={settingsLogoBase64} alt="Logo Preview" />
                    <div className="upload-btn-wrapper">
                      <button type="button" className="upload-btn">Choose Image</button>
                      <input type="file" id="settings-logo-upload" accept="image/*" onChange={handleSettingsLogoUpload} />
                    </div>
                  </div>
                </div>
                <div className="form-actions span-2">
                  <button type="submit" className="glowing-btn flex-none"><span>Save Profile Changes</span></button>
                </div>
              </form>
            </div>
          )}

          {/* Tab 4: Feedbacks */}
          {activeTab === 'feedbacks' && (
            <div id="feedbacks-tab" className="admin-tab-content active">
              <div className="tab-header-actions">
                <div>
                  <h3 className="tab-title">User Feedbacks</h3>
                  <p className="tab-subtitle">See what your followers think about your prompts.</p>
                </div>
                {feedbacks.length > 0 && (
                  <button id="clear-feedbacks-btn" className="logout-btn delete-all" onClick={handleClearFeedbacksClick}>
                    Delete All
                  </button>
                )}
              </div>

              <div className="feedback-list-container" id="admin-feedbacks-list">
                {feedbacks.length === 0 ? (
                  <div className="no-results">
                    <div className="no-results-icon">
                      <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h4>No feedbacks yet</h4>
                    <p>User comments and star ratings will appear here once submitted.</p>
                  </div>
                ) : (
                  [...feedbacks].reverse().map((f, idx) => (
                    <div key={idx} className="feedback-card">
                      <div className="feedback-card-header">
                        <div className="feedback-author">{f.name}<span>({f.date})</span></div>
                        <div className="feedback-stars">{"★".repeat(f.rating) + "☆".repeat(5 - f.rating)}</div>
                      </div>
                      <div className="feedback-comment">{f.comment ? f.comment : <i>No comment written.</i>}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── Mobile Bottom Navigation Bar ─── */}
      <nav className="admin-bottom-nav" aria-label="Mobile navigation">
        {tabs.map(({ key, label, Icon }) => (
          <button
            key={key}
            className={`admin-bottom-nav-btn ${activeTab === key ? 'active' : ''}`}
            onClick={() => handleTabChange(key)}
          >
            <span className="bottom-nav-icon"><Icon /></span>
            <span className="bottom-nav-label">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
