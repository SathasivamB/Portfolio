import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const cardStyle = {
  background: '#ffffff',
  padding: '24px',
  borderRadius: '16px',
  border: '1.5px solid #e5e7eb',
  marginBottom: '20px'
};

const ContentManager = ({
  profile,
  updateProfile,
  resetProfile,
  skillGroups,
  updateSkillGroups,
  resetSkillGroups,
  educationItems,
  updateEducationItems,
  resetEducationItems
}) => {
  const [subTab, setSubTab] = useState('profile'); // 'profile' | 'skills' | 'education'

  // Profile & Bio Draft State
  const [name, setName] = useState(profile?.name || '');
  const [heroTagline, setHeroTagline] = useState(profile?.heroTagline || '');
  const [heroBio, setHeroBio] = useState(profile?.heroBio || '');
  const [aboutTitle, setAboutTitle] = useState(profile?.aboutTitle || '');
  const [aboutSubtitle, setAboutSubtitle] = useState(profile?.aboutSubtitle || '');
  const [aboutParagraphsText, setAboutParagraphsText] = useState((profile?.aboutParagraphs || []).join('\n\n'));
  const [email, setEmail] = useState(profile?.email || '');
  const [githubUrl, setGithubUrl] = useState(profile?.githubUrl || '');
  const [linkedinUrl, setLinkedinUrl] = useState(profile?.linkedinUrl || '');

  // Skills Draft State
  const [skillsSubtitle, setSkillsSubtitle] = useState(profile?.skillsSubtitle || '');
  const [skillsIntro, setSkillsIntro] = useState(profile?.skillsIntro || '');
  const [draftGroups, setDraftGroups] = useState(skillGroups || []);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategorySkills, setNewCategorySkills] = useState('');

  // Education Draft State
  const [educationSubtitle, setEducationSubtitle] = useState(profile?.educationSubtitle || '');
  const [educationParagraphsText, setEducationParagraphsText] = useState(
    (profile?.educationParagraphs || []).join('\n\n')
  );
  const [draftEducation, setDraftEducation] = useState(educationItems || []);
  const [newEduIcon, setNewEduIcon] = useState('🎓');
  const [newEduTitle, setNewEduTitle] = useState('');
  const [newEduInstitution, setNewEduInstitution] = useState('');
  const [newEduLocation, setNewEduLocation] = useState('');
  const [newEduPeriod, setNewEduPeriod] = useState('');
  const [newEduDesc, setNewEduDesc] = useState('');

  useEffect(() => {
    setName(profile?.name || '');
    setHeroTagline(profile?.heroTagline || '');
    setHeroBio(profile?.heroBio || '');
    setAboutTitle(profile?.aboutTitle || '');
    setAboutSubtitle(profile?.aboutSubtitle || '');
    setAboutParagraphsText((profile?.aboutParagraphs || []).join('\n\n'));
    setEmail(profile?.email || '');
    setGithubUrl(profile?.githubUrl || '');
    setLinkedinUrl(profile?.linkedinUrl || '');
    setSkillsSubtitle(profile?.skillsSubtitle || '');
    setSkillsIntro(profile?.skillsIntro || '');
    setEducationSubtitle(profile?.educationSubtitle || '');
    setEducationParagraphsText((profile?.educationParagraphs || []).join('\n\n'));
  }, [profile]);

  useEffect(() => {
    setDraftGroups(skillGroups || []);
  }, [skillGroups]);

  useEffect(() => {
    setDraftEducation(educationItems || []);
  }, [educationItems]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const aboutParagraphs = aboutParagraphsText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    updateProfile({
      name: name.trim(),
      heroTagline: heroTagline.trim(),
      heroBio: heroBio.trim(),
      aboutTitle: aboutTitle.trim(),
      aboutSubtitle: aboutSubtitle.trim(),
      aboutParagraphs,
      email: email.trim(),
      githubUrl: githubUrl.trim(),
      linkedinUrl: linkedinUrl.trim()
    });
    toast.success('Profile & Bio saved and synced!');
  };

  const handleSaveSkills = (e) => {
    e.preventDefault();
    const cleaned = draftGroups
      .filter((g) => g.category && g.category.trim())
      .map((g) => ({
        ...g,
        category: g.category.trim(),
        skills: Array.isArray(g.skills)
          ? g.skills.map((s) => s.trim()).filter(Boolean)
          : String(g.skills || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
      }));

    updateProfile({
      skillsSubtitle: skillsSubtitle.trim(),
      skillsIntro: skillsIntro.trim()
    });
    updateSkillGroups(cleaned);
    toast.success('Skills & Tools updated across the portfolio!');
  };

  const handleAddSkillCategory = () => {
    if (!newCategoryName.trim()) {
      toast.error('Please enter a category name.');
      return;
    }
    const skillsArr = newCategorySkills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const next = [
      ...draftGroups,
      {
        id: 'skill-' + Date.now(),
        category: newCategoryName.trim(),
        skills: skillsArr
      }
    ];
    setDraftGroups(next);
    updateSkillGroups(next);
    setNewCategoryName('');
    setNewCategorySkills('');
    toast.success(`Added "${newCategoryName.trim()}" category!`);
  };

  const handleSaveEducation = (e) => {
    e.preventDefault();
    const educationParagraphs = educationParagraphsText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    updateProfile({
      educationSubtitle: educationSubtitle.trim(),
      educationParagraphs
    });
    updateEducationItems(draftEducation);
    toast.success('Education timeline updated!');
  };

  const handleAddEducationItem = () => {
    if (!newEduTitle.trim()) {
      toast.error('Degree / Milestone title is required.');
      return;
    }
    const next = [
      {
        id: 'edu-' + Date.now(),
        icon: newEduIcon.trim() || '🎓',
        title: newEduTitle.trim(),
        institution: newEduInstitution.trim(),
        location: newEduLocation.trim(),
        period: newEduPeriod.trim(),
        description: newEduDesc.trim()
      },
      ...draftEducation
    ];
    setDraftEducation(next);
    updateEducationItems(next);
    setNewEduTitle('');
    setNewEduInstitution('');
    setNewEduLocation('');
    setNewEduPeriod('');
    setNewEduDesc('');
    toast.success('Education milestone added!');
  };

  const moveEducationItem = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= draftEducation.length) return;
    const copy = [...draftEducation];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setDraftEducation(copy);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '800', margin: 0, color: '#111827' }}>
            Site Content Studio
          </h3>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
            Edit your Hero bio, About story, Skills matrix, Education timeline, and social links without redeploying.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { id: 'profile', label: '👤 Profile & Bio' },
            { id: 'skills', label: '🛠️ Skills & Tools' },
            { id: 'education', label: '🎓 Education Timeline' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: subTab === tab.id ? '1.5px solid #7c3aed' : '1.5px solid #e5e7eb',
                background: subTab === tab.id ? '#7c3aed' : '#ffffff',
                color: subTab === tab.id ? '#ffffff' : '#374151',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: PROFILE & BIO */}
      {subTab === 'profile' && (
        <form onSubmit={handleSaveProfile} style={cardStyle}>
          <h4 style={{ fontSize: '17px', fontWeight: '700', color: '#111827', margin: '0 0 16px 0' }}>
            Hero, About & Contact Identity
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Hero Tagline</label>
              <input
                type="text"
                className="form-input"
                value={heroTagline}
                onChange={(e) => setHeroTagline(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Hero Introduction Paragraph</label>
            <textarea
              className="form-textarea"
              rows="4"
              value={heroBio}
              onChange={(e) => setHeroBio(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '15px', marginTop: '15px' }}>
            <div className="form-group">
              <label className="form-label">About Page Heading</label>
              <input
                type="text"
                className="form-input"
                value={aboutTitle}
                onChange={(e) => setAboutTitle(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">About Page Subtitle</label>
              <input
                type="text"
                className="form-input"
                value={aboutSubtitle}
                onChange={(e) => setAboutSubtitle(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">About Paragraphs (separate paragraphs with a blank line)</label>
            <textarea
              className="form-textarea"
              rows="6"
              value={aboutParagraphsText}
              onChange={(e) => setAboutParagraphsText(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '15px', marginTop: '15px' }}>
            <div className="form-group">
              <label className="form-label">Public Contact Email</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub Profile URL</label>
              <input
                type="url"
                className="form-input"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn Profile URL</label>
              <input
                type="url"
                className="form-input"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button type="submit" className="contact-submit-btn" style={{ height: '42px', fontSize: '14px' }}>
              Save Profile & Bio
            </button>
            <button
              type="button"
              className="contact-reset-btn"
              style={{ height: '42px', fontSize: '14px' }}
              onClick={() => {
                if (window.confirm('Restore default Profile & Bio text?')) {
                  resetProfile();
                  toast.info('Profile restored to defaults.');
                }
              }}
            >
              Reset Defaults
            </button>
          </div>
        </form>
      )}

      {/* SUB-TAB 2: SKILLS & TOOLS */}
      {subTab === 'skills' && (
        <div>
          <form onSubmit={handleSaveSkills} style={cardStyle}>
            <h4 style={{ fontSize: '17px', fontWeight: '700', color: '#111827', margin: '0 0 16px 0' }}>
              Skills & Tools Matrix
            </h4>

            <div className="form-group">
              <label className="form-label">Section Subtitle</label>
              <input
                type="text"
                className="form-input"
                value={skillsSubtitle}
                onChange={(e) => setSkillsSubtitle(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginTop: '14px' }}>
              <label className="form-label">Intro Summary</label>
              <textarea
                className="form-textarea"
                rows="3"
                value={skillsIntro}
                onChange={(e) => setSkillsIntro(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '20px' }}>
              {draftGroups.map((group, idx) => (
                <div
                  key={group.id || idx}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1.5px solid #e5e7eb',
                    background: '#f9fafb'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      className="form-input"
                      style={{ maxWidth: '340px', height: '40px', fontWeight: '700' }}
                      value={group.category}
                      onChange={(e) => {
                        const next = [...draftGroups];
                        next[idx] = { ...next[idx], category: e.target.value };
                        setDraftGroups(next);
                      }}
                      placeholder="Category Name"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setDraftGroups(draftGroups.filter((_, i) => i !== idx));
                      }}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '16px',
                        border: 'none',
                        background: '#fee2e2',
                        color: '#dc2626',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Remove Category
                    </button>
                  </div>

                  <label className="form-label" style={{ fontSize: '13px', marginBottom: '6px', display: 'block' }}>
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    style={{ height: '42px' }}
                    value={Array.isArray(group.skills) ? group.skills.join(', ') : group.skills}
                    onChange={(e) => {
                      const next = [...draftGroups];
                      next[idx] = {
                        ...next[idx],
                        skills: e.target.value.split(',').map((s) => s.trimStart())
                      };
                      setDraftGroups(next);
                    }}
                    placeholder="ReactJS, TypeScript, Tailwind CSS"
                  />
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button type="submit" className="contact-submit-btn" style={{ height: '42px', fontSize: '14px' }}>
                Save Skills Matrix
              </button>
              <button
                type="button"
                className="contact-reset-btn"
                style={{ height: '42px', fontSize: '14px' }}
                onClick={() => {
                  if (window.confirm('Restore default Skills & Tools?')) {
                    resetSkillGroups();
                    toast.info('Skills restored to defaults.');
                  }
                }}
              >
                Reset Defaults
              </button>
            </div>
          </form>

          {/* Add New Category Card */}
          <div style={cardStyle}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', margin: '0 0 12px 0' }}>
              + Add New Skill Category
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Category (e.g. Cloud & AI)"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <input
                type="text"
                className="form-input"
                placeholder="Skills comma separated (e.g. Supabase, Docker)"
                value={newCategorySkills}
                onChange={(e) => setNewCategorySkills(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={handleAddSkillCategory}
              className="contact-submit-btn"
              style={{ marginTop: '14px', height: '40px', fontSize: '13.5px' }}
            >
              + Add Category
            </button>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: EDUCATION TIMELINE */}
      {subTab === 'education' && (
        <div>
          <form onSubmit={handleSaveEducation} style={cardStyle}>
            <h4 style={{ fontSize: '17px', fontWeight: '700', color: '#111827', margin: '0 0 16px 0' }}>
              Education & Academic Timeline
            </h4>

            <div className="form-group">
              <label className="form-label">Section Subtitle</label>
              <input
                type="text"
                className="form-input"
                value={educationSubtitle}
                onChange={(e) => setEducationSubtitle(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginTop: '14px' }}>
              <label className="form-label">Intro Paragraphs (separate with blank line)</label>
              <textarea
                className="form-textarea"
                rows="4"
                value={educationParagraphsText}
                onChange={(e) => setEducationParagraphsText(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '20px' }}>
              {draftEducation.map((item, idx) => (
                <div
                  key={item.id || idx}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1.5px solid #e5e7eb',
                    background: '#f9fafb'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                    <strong style={{ fontSize: '14px', color: '#4b5563' }}>
                      Milestone #{idx + 1}
                    </strong>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => moveEducationItem(idx, -1)}
                        disabled={idx === 0}
                        style={{ padding: '4px 10px', borderRadius: '10px', border: '1px solid #d1d5db', background: '#fff', cursor: idx === 0 ? 'not-allowed' : 'pointer', fontSize: '12px' }}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moveEducationItem(idx, 1)}
                        disabled={idx === draftEducation.length - 1}
                        style={{ padding: '4px 10px', borderRadius: '10px', border: '1px solid #d1d5db', background: '#fff', cursor: idx === draftEducation.length - 1 ? 'not-allowed' : 'pointer', fontSize: '12px' }}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => setDraftEducation(draftEducation.filter((_, i) => i !== idx))}
                        style={{ padding: '4px 10px', borderRadius: '10px', border: 'none', background: '#fee2e2', color: '#dc2626', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: '10px' }}>
                    <input
                      type="text"
                      className="form-input"
                      style={{ height: '42px', textAlign: 'center' }}
                      value={item.icon || '🎓'}
                      onChange={(e) => {
                        const next = [...draftEducation];
                        next[idx] = { ...next[idx], icon: e.target.value };
                        setDraftEducation(next);
                      }}
                      title="Icon"
                    />
                    <input
                      type="text"
                      className="form-input"
                      style={{ height: '42px' }}
                      value={item.title || ''}
                      onChange={(e) => {
                        const next = [...draftEducation];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setDraftEducation(next);
                      }}
                      placeholder="Degree / Milestone Title"
                    />
                    <input
                      type="text"
                      className="form-input"
                      style={{ height: '42px' }}
                      value={item.institution || ''}
                      onChange={(e) => {
                        const next = [...draftEducation];
                        next[idx] = { ...next[idx], institution: e.target.value };
                        setDraftEducation(next);
                      }}
                      placeholder="School / University"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginTop: '10px' }}>
                    <input
                      type="text"
                      className="form-input"
                      style={{ height: '42px' }}
                      value={item.location || ''}
                      onChange={(e) => {
                        const next = [...draftEducation];
                        next[idx] = { ...next[idx], location: e.target.value };
                        setDraftEducation(next);
                      }}
                      placeholder="Location (e.g. Coimbatore, Tamil Nadu)"
                    />
                    <input
                      type="text"
                      className="form-input"
                      style={{ height: '42px' }}
                      value={item.period || ''}
                      onChange={(e) => {
                        const next = [...draftEducation];
                        next[idx] = { ...next[idx], period: e.target.value };
                        setDraftEducation(next);
                      }}
                      placeholder="Period / GPA (optional, e.g. 2023 – 2026)"
                    />
                  </div>

                  <input
                    type="text"
                    className="form-input"
                    style={{ height: '42px', marginTop: '10px' }}
                    value={item.description || ''}
                    onChange={(e) => {
                      const next = [...draftEducation];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraftEducation(next);
                    }}
                    placeholder="Optional highlights or coursework summary"
                  />
                </div>
              ))}
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button type="submit" className="contact-submit-btn" style={{ height: '42px', fontSize: '14px' }}>
                Save Education Timeline
              </button>
              <button
                type="button"
                className="contact-reset-btn"
                style={{ height: '42px', fontSize: '14px' }}
                onClick={() => {
                  if (window.confirm('Restore default Education items?')) {
                    resetEducationItems();
                    toast.info('Education timeline restored to defaults.');
                  }
                }}
              >
                Reset Defaults
              </button>
            </div>
          </form>

          {/* Add New Education Item */}
          <div style={cardStyle}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', margin: '0 0 12px 0' }}>
              + Add Education / Experience Entry
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: '10px' }}>
              <input
                type="text"
                className="form-input"
                value={newEduIcon}
                onChange={(e) => setNewEduIcon(e.target.value)}
                style={{ textAlign: 'center' }}
              />
              <input
                type="text"
                className="form-input"
                placeholder="Title (e.g. Frontend Intern)"
                value={newEduTitle}
                onChange={(e) => setNewEduTitle(e.target.value)}
              />
              <input
                type="text"
                className="form-input"
                placeholder="Institution / Organization"
                value={newEduInstitution}
                onChange={(e) => setNewEduInstitution(e.target.value)}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginTop: '10px' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Location"
                value={newEduLocation}
                onChange={(e) => setNewEduLocation(e.target.value)}
              />
              <input
                type="text"
                className="form-input"
                placeholder="Period (optional)"
                value={newEduPeriod}
                onChange={(e) => setNewEduPeriod(e.target.value)}
              />
            </div>
            <input
              type="text"
              className="form-input"
              style={{ marginTop: '10px' }}
              placeholder="Optional summary"
              value={newEduDesc}
              onChange={(e) => setNewEduDesc(e.target.value)}
            />
            <button
              type="button"
              onClick={handleAddEducationItem}
              className="contact-submit-btn"
              style={{ marginTop: '14px', height: '40px', fontSize: '13.5px' }}
            >
              + Add Entry
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentManager;
