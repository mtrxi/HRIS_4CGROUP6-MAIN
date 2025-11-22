import { useEffect, useState, useRef } from 'react';
import RegisterModal from '../modals/RegisterModal';
import UpcomingEventsModal from '../modals/UpcomingEventsModal';
import {
  Info, Calendar, PieChart, Briefcase, IdCard, Eye, EyeOff, Clock, MapPin,
  User, Users, HeartHandshake, ChartLine, FileCheck, UserPlus, ChevronLeft, ChevronRight,
  AlarmClock, Bell, FileText, CheckSquare, Settings
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FONT = 'Poppins, sans-serif';
const PRIMARY = '#6D2323';
const SECONDARY = '#A31D1D';
const BACKGROUND = '#FEF9E1';

const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const formatTime = (timeString) => new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

const sanitizeRichHtml = (html) => {
  if (!html) return '';
  const container = document.createElement('div');
  container.innerHTML = String(html);
  const allowedTags = new Set(['B','STRONG','I','EM','U','P','BR','UL','OL','LI','A','DIV','SPAN']);
  const traverse = (node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === 1) {
        if (!allowedTags.has(child.tagName)) { child.replaceWith(...Array.from(child.childNodes)); continue; }
        const isLink = child.tagName === 'A';
        const allowedAttrs = isLink ? ['href','target','rel'] : [];
        for (const attr of Array.from(child.attributes)) {
          if (!allowedAttrs.includes(attr.name.toLowerCase())) child.removeAttribute(attr.name);
        }
        if (isLink) {
          const href = (child.getAttribute('href') || '').trim();
          if (!/^(https?:)?\/\//i.test(href)) child.removeAttribute('href');
          child.setAttribute('target', '_blank');
          child.setAttribute('rel', 'noopener noreferrer');
        }
        traverse(child);
      } else if (child.nodeType === 8) child.remove();
    }
  };
  traverse(container);
  return container.innerHTML;
};

function CalendarCard() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
 
  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();
 
  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();
 
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
 
  const getDaysArray = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };
 
  const isToday = (day) => {
    if (!day) return false;
    return (
      day === currentDate.getDate() &&
      currentMonth.getMonth() === currentDate.getMonth() &&
      currentMonth.getFullYear() === currentDate.getFullYear()
    );
  };
 
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
 
  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };
 
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: 20,
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      fontFamily: FONT,
      width: '100%',
      height: '100%',
      border: '2px solid #6d2323',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16
      }}>
        <button 
          onClick={handlePrevMonth} 
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 6,
            borderRadius: 6,
            color: PRIMARY,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(109, 35, 35, 0.1)';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <ChevronLeft size={22} />
        </button>
        <h3 style={{
          color: PRIMARY,
          fontSize: 18,
          fontWeight: 700,
          margin: 0
        }}>
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <button 
          onClick={handleNextMonth} 
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 6,
            borderRadius: 6,
            color: PRIMARY,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(109, 35, 35, 0.1)';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <ChevronRight size={22} />
        </button>
      </div>
     
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: 6,
        marginBottom: 10
      }}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <div key={index} style={{
            textAlign: 'center',
            fontSize: 13,
            fontWeight: 600,
            color: '#666',
            padding: 6
          }}>
            {day}
          </div>
        ))}
      </div>
     
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: 6,
        flex: 1
      }}>
        {getDaysArray().map((day, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 500,
            color: isToday(day) ? '#fff' : (day ? '#333' : 'transparent'),
            background: isToday(day) ? PRIMARY : (day ? 'transparent' : 'transparent'),
            cursor: day ? 'pointer' : 'default',
            minHeight: 32,
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            if (day && !isToday(day)) {
              e.currentTarget.style.backgroundColor = 'rgba(109, 35, 35, 0.1)';
            }
          }}
          onMouseLeave={(e) => {
            if (day && !isToday(day)) {
              e.currentTarget.style.backgroundColor = 'transparent';
            }
          }}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

function StatBox({ label, value, color }) {
  return (
    <div style={{ 
      textAlign: 'center', 
      background: BACKGROUND, 
      borderRadius: 10, 
      padding: 16,
      boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
      transition: 'all 0.2s ease',
      cursor: 'pointer',
      border: '1px solid rgba(109, 35, 35, 0.1)'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.05)';
    }}>
      <div style={{ fontSize: 28, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: 13, color: '#333', marginTop: 4 }}>{label}</div>
    </div>
  );
}

function InfoRow({ icon, text }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#333', marginBottom: 10 }}>{icon}<span style={{ fontSize: 14 }}>{text}</span></div>;
}

export default function HomeAdmin() {
  const [programs, setPrograms] = useState([]);
  const [jobCount, setJobCount] = useState(0);
  const [applicantCount, setApplicantCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openRegister, setOpenRegister] = useState(null);
  const [openDetails, setOpenDetails] = useState(null);
  const [employeeProfile, setEmployeeProfile] = useState(null);
  const [summary, setSummary] = useState(null);
  const [showEmployeeId, setShowEmployeeId] = useState(false);
  const [clockTime, setClockTime] = useState(new Date());
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [allUpcomingEvents, setAllUpcomingEvents] = useState([]);
  const [openUpcomingEvents, setOpenUpcomingEvents] = useState(false);
  const [currentWorkshopIndex, setCurrentWorkshopIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [programStats, setProgramStats] = useState({ pending: 0, approved: 0, declined: 0, total: 0 });
  const navigate = useNavigate();

  const handleEventClick = (event) => {
    const program = programs.find(p => p.id === event.id);
    const detailToShow = program || event;
    setOpenDetails(detailToShow);
    setOpenUpcomingEvents(false);
    setTimeout(() => {
      const element = document.querySelector(`[data-program-id="${detailToShow.id}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleNavigation = (path, fallbackMessage) => {
    try {
      navigate(path);
    } catch (error) {
      console.error('Navigation error:', error);
      alert(fallbackMessage || `The ${path} page is not available. Please contact your administrator.`);
    }
  };

  const handlePrevWorkshop = () => {
    const totalWorkshops = programs.length > 0 ? programs.length : 1;
    setCurrentWorkshopIndex((prevIndex) => (prevIndex - 1 + totalWorkshops) % totalWorkshops);
  };

  const handleNextWorkshop = () => {
    const totalWorkshops = programs.length > 0 ? programs.length : 1;
    setCurrentWorkshopIndex((prevIndex) => (prevIndex + 1) % totalWorkshops);
  };

  const handleSlideClick = (program) => {
    if (program) {
      setSelectedProgram(program);
      setOpenDetails(program);
      // Fetch stats for this program
      fetchProgramStats(program.id);
    }
  };

  const fetchProgramStats = async (programId) => {
    try {
      const res = await fetch(`http://localhost:5000/training-management/training-programs/${programId}/participants`);
      if (res.ok) {
        const list = await res.json();
        const arr = Array.isArray(list) ? list : [];
        const stats = {
          total: arr.length,
          pending: arr.filter(r => r.progress_status === 'In Progress').length,
          approved: arr.filter(r => r.progress_status === 'Completed').length,
          declined: arr.filter(r => r.progress_status === 'Incomplete').length
        };
        setProgramStats(stats);
      }
    } catch (e) {
      console.error('Error fetching program stats:', e);
    }
  };

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // Auto-play carousel
  useEffect(() => {
    if (programs.length <= 1) return;
    
    const interval = setInterval(() => {
      if (!isPaused) {
        handleNextWorkshop();
      }
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [programs.length, isPaused]);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        
        // Fetch training programs from the same endpoint as HomeEmployee
        const programsRes = await fetch('http://localhost:5000/api/home/all-training-programs');
        if (!programsRes.ok) throw new Error('Failed to load programs');
        const programsData = await programsRes.json();
        setPrograms(programsData);
        
        // If we have programs, load the first one's details and stats
        if (programsData.length > 0) {
          setSelectedProgram(programsData[0]);
          fetchProgramStats(programsData[0].id);
        }
        
        try {
          const sRes = await fetch('http://localhost:5000/api/home/summary');
          if (sRes.ok) setSummary(await sRes.json());
        } catch (e) {}
        
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        if (user?.employee_id) {
          try {
            const profileRes = await fetch(`http://localhost:5000/employee-profile/${user.employee_id}`);
            if (profileRes.ok) setEmployeeProfile(await profileRes.json());
          } catch (e) {}
        }
        
        // Fetch upcoming events
        const eventsRes = await fetch('http://localhost:5000/upcoming-events');
        if (eventsRes.ok) {
          const eventsData = await eventsRes.json();
          setUpcomingEvents(eventsData);
        }
        
        const allEventsRes = await fetch('http://localhost:5000/all-upcoming-events');
        if (allEventsRes.ok) {
          const allEventsData = await allEventsRes.json();
          setAllUpcomingEvents(allEventsData);
        }
      } catch (e) { 
        setError(e.message); 
      }
      finally { 
        setLoading(false); 
      }
    };
    load();
    
    const loadJobCount = async () => {
      try { 
        const r = await fetch('http://localhost:5000/job-postings'); 
        if (r.ok) { 
          const d = await r.json(); 
          if (Array.isArray(d)) setJobCount(d.length); 
        } 
      } catch (e) {}
    };
    
    const loadApplicantCount = async () => {
      try { 
        const r = await fetch('http://localhost:5000/applicants'); 
        if (r.ok) { 
          const d = await r.json(); 
          if (Array.isArray(d)) setApplicantCount(d.length); 
        } 
      } catch (e) {}
    };
    
    loadJobCount(); 
    loadApplicantCount();
    
    const handleTrainingUpdated = (event) => {
      load();
    };
    
    window.addEventListener('training:updated', handleTrainingUpdated);
    
    const timeInterval = setInterval(() => {
      setClockTime(new Date());
    }, 1000);
    
    return () => {
      window.removeEventListener('training:updated', handleTrainingUpdated);
      clearInterval(timeInterval);
    };
  }, []);

  // Update selected program and stats when current workshop index changes
  useEffect(() => {
    if (programs.length > 0 && programs[currentWorkshopIndex]) {
      setSelectedProgram(programs[currentWorkshopIndex]);
      fetchProgramStats(programs[currentWorkshopIndex].id);
    }
  }, [currentWorkshopIndex, programs]);

  if (loading) return <div style={{ fontFamily: FONT, padding: 24 }}>Loading...</div>;
  if (error) return <div style={{ fontFamily: FONT, padding: 24, color: '#c00' }}>{error}</div>;

  const maskEmployeeId = (employeeId, revealed) => {
    if (revealed) return employeeId;
    if (!employeeId) return '';
    return employeeId.split('').map((ch, idx, arr) => ch === '-' || idx === 0 || idx === arr.length - 1 ? ch : '*').join('');
  };

  const quickActions = [
    { key: 'add-training', icon: <Clock size={28} color={PRIMARY} />, label: 'Add Training', onClick: () => navigate('/dashboard_admin/training-programs', { state: { openAddTraining: true } }) },
    { key: 'post-job', icon: <Briefcase size={28} color={PRIMARY} />, label: 'Post Job', onClick: () => navigate('/dashboard_admin/job-categories', { state: { openPostJob: true } }) },
    { key: 'create-cert', icon: <FileCheck size={28} color={PRIMARY} />, label: 'Certificates', onClick: () => navigate('/dashboard_admin/certificates') },
    { key: 'manage-data', icon: <ChartLine size={28} color={PRIMARY} />, label: 'Manage Data', onClick: () => navigate('/dashboard_admin/data') },
    { key: 'create-account', icon: <UserPlus size={28} color={PRIMARY} />, label: 'Create Account', onClick: () => navigate('/dashboard_admin/settings', { state: { openCreateAccount: true } }) }
  ];

  return (
    <div style={{ 
      fontFamily: FONT, 
      minHeight: '100vh', 
      padding: '30px 40px', 
      boxSizing: 'border-box',
    }}>
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 30, 
        maxWidth: '1800px', 
        margin: '0 auto',
        width: '100%'
      }}>
        {/* TOP ROW - Profile and Clock */}
        <div style={{ 
          display: 'flex', 
          gap: 30,
          alignItems: 'stretch'
        }}>
          {employeeProfile && (
            <div style={{ 
              flex: 1, 
              background: '#fff', 
              borderRadius: 16, 
              padding: 24, 
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)', 
              border: '2px solid #6D2323', 
              display: 'flex', 
              alignItems: 'center', 
              gap: 20,
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 25px rgba(0,0,0,0.12)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
            }}>
              <div style={{ 
                width: 80, 
                height: 80, 
                borderRadius: '50%', 
                background: BACKGROUND, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(109, 35, 35, 0.15)'
              }}>
                <User size={40} color={PRIMARY} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ 
                  color: PRIMARY, 
                  fontSize: 22, 
                  fontWeight: 700, 
                  marginBottom: 8 
                }}>
                  {employeeProfile.first_name} {employeeProfile.middle_name && employeeProfile.middle_name !== 'NA' ? employeeProfile.middle_name + ' ' : ''}{employeeProfile.last_name}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: '#666', fontSize: 14 }}>Employee Number: {maskEmployeeId(employeeProfile.employee_id, showEmployeeId)}</span>
                  <button onClick={() => setShowEmployeeId(!showEmployeeId)} style={{ 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer', 
                    padding: 4,
                    borderRadius: 4,
                    display: 'flex',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(109, 35, 35, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}>
                    {showEmployeeId ? <Eye size={16} color="#666" /> : <EyeOff size={16} color="#666" />}
                  </button>
                </div>
              </div>
            </div>
          )}
          <div style={{ 
            flex: '0 0 auto', 
            width: 240, 
            background: '#fff', 
            borderRadius: 16, 
            border: '2px solid #6d2323', 
            padding: 24, 
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: 16,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(0,0,0,0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
          }}>
            <Clock size={48} color={PRIMARY} />
            <div style={{ 
              fontSize: 28, 
              fontWeight: 700, 
              color: PRIMARY, 
              textAlign: 'center' 
            }}>
              {clockTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
            </div>
          </div>
        </div>

        {/* STATS ROW - Demographics Section */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24
        }}>
          <StatCard 
            icon={<Clock size={32} color={PRIMARY} />} 
            label="Training Programs" 
            value={summary?.total_training_programs || programs.length} 
            sub="Total programs" 
            onClick={() => navigate('/dashboard_admin/training-programs')} 
          />
          <StatCard 
            icon={<Briefcase size={32} color={PRIMARY} />} 
            label="Job Offerings" 
            value={jobCount} 
            sub="Total jobs posted" 
            onClick={() => navigate('/dashboard_admin/job-categories')} 
          />
          <StatCard 
            icon={<IdCard size={32} color={PRIMARY} />} 
            label="Applicants" 
            value={applicantCount} 
            sub="Total applicants" 
            onClick={() => navigate('/dashboard_admin/applicants-management')} 
          />
        </div>

        {/* TRAINING PROGRAM CAROUSEL - Training and Development Section */}
        <div style={{
          display: 'flex',
          gap: 24,
          width: '100%'
        }}>
          
          {/* LEFT — CAROUSEL (WIDER) */}
          <div style={{ flex: 2.5 }}>
            <div style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 16,
              border: '2px solid #6D2323',
              height: 400,
              background: '#fff',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            >
              <div style={{
                display: 'flex',
                transition: 'transform 0.5s ease-in-out',
                transform: `translateX(-${currentWorkshopIndex * 100}%)`,
                height: '100%'
              }}>
                {programs.length > 0 ? (
                  programs.map(p => (
                    <div 
                      key={p.id} 
                      data-program-id={p.id} 
                      style={{
                        minWidth: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        position: 'relative',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleSlideClick(p)}
                    >
                      {p.upload_photo ? (
                        <>
                          <img 
                            src={`http://localhost:5000/uploads/${p.upload_photo}`} 
                            alt={p.program_name || 'Training program'} 
                            style={{ 
                              width: '100%', 
                              height: '100%',
                              objectFit: 'cover',
                              transition: 'transform 0.3s ease'
                            }} 
                          />
                          <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                            padding: 24,
                            color: '#fff',
                            transition: 'all 0.3s ease'
                          }}>
                            <div style={{
                              fontSize: 22,
                              fontWeight: 700,
                              marginBottom: 6
                            }}>
                              {p.program_name}
                            </div>
                            <div style={{
                              fontSize: 16,
                              opacity: 0.9
                            }}>
                              {formatDate(p.date)} at {formatTime(p.time)}
                            </div>
                            <div style={{
                              fontSize: 14,
                              opacity: 0.8,
                              marginTop: 6,
                              fontStyle: 'italic'
                            }}>
                              Click to view details
                            </div>
                          </div>
                        </>
                      ) : (
                        <div style={{
                          width: '100%',
                          height: '100%',
                          background: BACKGROUND,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'column',
                          padding: 24,
                          textAlign: 'center',
                          transition: 'all 0.3s ease'
                        }}>
                          <span style={{ color: '#999', fontSize: 18, marginBottom: 12 }}>No image available</span>
                          <span style={{ color: '#666', fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{p.program_name}</span>
                          <span style={{ color: '#999', fontSize: 14 }}>{formatDate(p.date)} at {formatTime(p.time)}</span>
                          <span style={{ color: PRIMARY, fontSize: 14, marginTop: 12, fontStyle: 'italic' }}>Click to view details</span>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div style={{
                    minWidth: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleSlideClick(null)}
                  >
                    <img
                      src="https://picsum.photos/seed/workshop/1200/400"
                      alt="Training program"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                      padding: 24,
                      color: '#fff'
                    }}>
                      <div style={{
                        fontSize: 22,
                        fontWeight: 700,
                        marginBottom: 6
                      }}>
                        Training Programs
                      </div>
                      <div style={{
                        fontSize: 16,
                        opacity: 0.9
                      }}>
                        Explore available training opportunities
                      </div>
                      <div style={{
                        fontSize: 14,
                        opacity: 0.8,
                        marginTop: 6,
                        fontStyle: 'italic'
                      }}>
                        Click to view details
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Buttons & Indicators */}
              {programs.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevWorkshop();
                    }}
                    style={{
                      position: 'absolute',
                      left: 20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(109, 35, 35, 0.85)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: 48,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 2,
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(109, 35, 35, 1)';
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(109, 35, 35, 0.85)';
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                    }}
                  >
                    <ChevronLeft size={28} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextWorkshop();
                    }}
                    style={{
                      position: 'absolute',
                      right: 20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(109, 35, 35, 0.85)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: 48,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 2,
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(109, 35, 35, 1)';
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(109, 35, 35, 0.85)';
                      e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                    }}
                  >
                    <ChevronRight size={28} />
                  </button>

                  {/* Carousel Dots */}
                  <div style={{
                    position: 'absolute',
                    bottom: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: 10,
                    zIndex: 2
                  }}>
                    {programs.map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentWorkshopIndex(index);
                        }}
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          background: index === currentWorkshopIndex ? '#fff' : 'rgba(255,255,255,0.5)',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* RIGHT — PROGRAM DETAILS (NARROWER) */}
          <div style={{
            flex: 1.5,
            background: '#fff',
            borderRadius: 16,
            border: '2px solid #6D2323',
            padding: 24,
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h3 style={{
              color: PRIMARY,
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 20,
              marginTop: 0
            }}>
              Program Details
            </h3>

            {selectedProgram ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <InfoRow icon={<Calendar size={18} color={PRIMARY} />} text={selectedProgram.date ? formatDate(selectedProgram.date) : '—'} />
                <InfoRow icon={<Clock size={18} color={PRIMARY} />} text={selectedProgram.time ? formatTime(selectedProgram.time) : '—'} />
                <InfoRow icon={<MapPin size={18} color={PRIMARY} />} text={selectedProgram.venue || '—'} />
                <InfoRow icon={<HeartHandshake size={18} color={PRIMARY} />} text={selectedProgram.department || '—'} />
                <InfoRow icon={<User size={18} color={PRIMARY} />} text={selectedProgram.instructor || '—'} />
                <InfoRow icon={<Users size={18} color={PRIMARY} />} text={`Max ${selectedProgram.max_participants || '—'}`} />

                <div style={{
                  backgroundColor: BACKGROUND,
                  color: PRIMARY,
                  padding: '8px 16px',
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: 600,
                  display: 'inline-block',
                  alignSelf: 'flex-start',
                  border: '1px solid rgba(109, 35, 35, 0.2)'
                }}>
                  {selectedProgram.mode || '—'}
                </div>
              </div>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                color: '#666',
                fontSize: 16,
                padding: 24
              }}>
                <PieChart size={48} color={PRIMARY} style={{ marginBottom: 12 }} />
                <div>No program selected</div>
              </div>
            )}
          </div>
        </div>

        {/* ROW FOR STATUS + STATISTICS */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 24, 
          width: '100%' 
        }}>

          {/* CARD 1 — STATUS OVERVIEW */}
          <div style={{
            background: '#fff',
            borderRadius: 16,
            border: '2px solid #6D2323',
            padding: 24,
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h3 style={{
              color: PRIMARY,
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 20,
              marginTop: 0
            }}>
              Status Overview
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 20
            }}>
              <StatBox label="Total" value={programStats.total} color={PRIMARY} />
              <StatBox label="In Progress" value={programStats.pending} color="#F59E0B" />
              <StatBox label="Completed" value={programStats.approved} color="#10B981" />
              <StatBox label="Incomplete" value={programStats.declined} color="#EF4444" />
            </div>
          </div>

          {/* CARD 2 — STATISTICS CHART / ANALYTICS */}
          <div style={{
            background: '#fff',
            borderRadius: 16,
            border: '2px solid #6D2323',
            padding: 24,
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <h3 style={{
              color: PRIMARY,
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 20,
              marginTop: 0
            }}>
              Registration Statistics
            </h3>

            <div style={{
              flex: 1,
              background: BACKGROUND,
              borderRadius: 12,
              padding: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(109, 35, 35, 0.1)'
            }}>
              {programStats.total > 0 ? (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <PieChart size={72} color={PRIMARY} style={{ marginBottom: 16 }} />
                  <div style={{
                    fontSize: 16,
                    color: '#666',
                    textAlign: 'center'
                  }}>
                    Registration Breakdown
                  </div>
                </div>
              ) : (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666',
                  fontSize: 16
                }}>
                  <PieChart size={32} color={PRIMARY} style={{ marginRight: 12 }} />
                  No statistical data
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 24
        }}>
          
          {/* LEFT: Quick Actions */}
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 24,
            border: '2px solid #6d2323',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{
              color: PRIMARY,
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 20,
              marginTop: 0
            }}>
              Quick Actions
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: 16
            }}>
              {quickActions.map(a => (
                <button
                  key={a.key}
                  onClick={a.onClick}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'transparent',
                    border: '2px solid #6d2323',
                    padding: 20,
                    borderRadius: 12,
                    cursor: 'pointer',
                    fontFamily: FONT,
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = 'rgba(109,35,35,0.1)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(109,35,35,0.15)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ marginBottom: 12 }}>{a.icon}</div>
                  <span style={{
                    color: '#333',
                    fontSize: 14,
                    fontWeight: 500,
                    textAlign: 'center'
                  }}>
                    {a.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Calendar */}
          <div style={{ flex: 1 }}>
            <CalendarCard />
          </div>
        </div>
      </div>

      <RegisterModal open={!!openRegister} onClose={() => setOpenRegister(null)} defaultEmail={user?.email} userId={user?.id} trainingId={openRegister?.id} />
      
      {/* Details Modal */}
      {openDetails && (
        <div style={{ 
          position: 'fixed', 
          inset: 0, 
          background: 'rgba(0,0,0,0.6)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          zIndex: 1000 
        }}>
          <div style={{ 
            background: '#fff', 
            borderRadius: 16, 
            padding: 32, 
            width: 800, 
            maxWidth: '90vw', 
            maxHeight: '85vh', 
            overflowY: 'auto', 
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)', 
            position: 'relative' 
          }}>
            <button 
              onClick={() => setOpenDetails(null)} 
              style={{ 
                position: 'absolute', 
                top: 20, 
                right: 20, 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer', 
                color: PRIMARY,
                fontSize: 28,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                width: 40,
                height: 40,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(109, 35, 35, 0.1)';
                e.currentTarget.style.transform = 'rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'rotate(0deg)';
              }}
            >
              ✕
            </button>
            <div style={{ color: PRIMARY, fontWeight: 700, fontSize: 28, marginBottom: 20 }}>
              {openDetails.program_name}
            </div>
            {openDetails.upload_photo && (
              <div style={{ marginBottom: 20 }}>
                <img 
                  src={`http://localhost:5000/uploads/${openDetails.upload_photo}`} 
                  alt="program" 
                  style={{ 
                    width: '100%', 
                    borderRadius: 12, 
                    border: '1px solid #eee', 
                    objectFit: 'cover' 
                  }} 
                />
              </div>
            )}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 16, 
              marginBottom: 20, 
              fontSize: 16, 
              color: '#333' 
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Calendar size={20} color={PRIMARY} />
                <div>{formatDate(openDetails.date)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Clock size={20} color={PRIMARY} />
                <div>{formatTime(openDetails.time)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <MapPin size={20} color={PRIMARY} />
                <div>{openDetails.venue || '—'}</div>
              </div>
              {openDetails.department && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <HeartHandshake size={20} color={PRIMARY} />
                  <div>{openDetails.department}</div>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <User size={20} color={PRIMARY} />
                <div>{openDetails.instructor || '—'}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Users size={20} color={PRIMARY} />
                <div>{openDetails.max_participants || '—'} max participants</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Info size={20} color={PRIMARY} />
                <div>{openDetails.mode}</div>
              </div>
            </div>
            {openDetails.description && (
              <>
                <style>{`
                  .rich-content ul { list-style: disc; padding-left: 1.25rem; margin: 0.5rem 0; }
                  .rich-content ol { list-style: decimal; padding-left: 1.25rem; margin: 0.5rem 0; }
                  .rich-content li { margin: 0.25rem 0; }
                  .rich-content a { color: #1d4ed8; text-decoration: underline; }
                  .rich-content p { margin: 0.5rem 0; }
                `}</style>
                <div
                  className="rich-content"
                  style={{ 
                    background: BACKGROUND, 
                    border: '1px solid #eee', 
                    borderRadius: 12, 
                    padding: 20 
                  }}
                  dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(openDetails.description) }}
                />
              </>
            )}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
              <button
                onClick={() => {
                  navigate('/dashboard_admin/registration-status-update', { state: { selectedProgram: openDetails } });
                  setOpenDetails(null);
                }}
                style={{
                  backgroundColor: PRIMARY,
                  color: 'white',
                  border: 'none',
                  borderRadius: 10,
                  padding: '14px 32px',
                  fontSize: 16,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = SECONDARY;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(109, 35, 35, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = PRIMARY;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                View Registration Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Events Modal */}
      <UpcomingEventsModal
        open={openUpcomingEvents}
        onClose={() => setOpenUpcomingEvents(false)}
        events={allUpcomingEvents}
        onEventClick={handleEventClick}
      />
    </div>
  );
}

function StatCard({ icon, label, value, sub, onClick }) {
  return (
    <div onClick={onClick} role="button" tabIndex={0} style={{ 
      background: '#fff', 
      borderRadius: 16, 
      padding: 24, 
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)', 
      border: '2px solid #6D2323', 
      display: 'flex', 
      alignItems: 'center', 
      cursor: 'pointer', 
      transition: 'all 0.3s ease' 
    }}
      onMouseEnter={e => { 
        e.currentTarget.style.backgroundColor = 'rgba(109,35,35,0.05)'; 
        e.currentTarget.style.transform = 'translateY(-3px)'; 
        e.currentTarget.style.boxShadow = '0 6px 25px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={e => { 
        e.currentTarget.style.backgroundColor = '#fff'; 
        e.currentTarget.style.transform = 'translateY(0)'; 
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
      }}>
      <div style={{ 
        width: 64, 
        height: 64, 
        borderRadius: 12, 
        background: BACKGROUND, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        marginRight: 20, 
        flexShrink: 0,
        boxShadow: '0 4px 12px rgba(109, 35, 35, 0.15)'
      }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ 
          fontWeight: 600, 
          color: '#333', 
          fontSize: 16, 
          marginBottom: 6 
        }}>{label}</div>
        <div style={{ 
          fontSize: 32, 
          fontWeight: 700, 
          color: PRIMARY 
        }}>{value}</div>
        <div style={{ 
          fontSize: 14,
          marginTop: 2
        }}>{sub}</div>
      </div>
    </div>
  );
}