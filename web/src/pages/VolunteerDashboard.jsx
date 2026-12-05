import { useCallback, useMemo } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useGlobeState } from '../hooks/useGlobeState';
import { useLiveTasks } from '../hooks/useLiveTasks';
import GlobeScene from '../components/globe/GlobeScene';
import Navbar from '../components/layout/Navbar';
import ScrollProgress from '../components/ui/ScrollProgress';
import HeroSection from '../components/sections/HeroSection';
import IntakeSection from '../components/sections/IntakeSection';
import OperationsSection from '../components/sections/OperationsSection';
import RequestCard from '../components/dashboard/RequestCard';
import {
  taskMatchesVolunteerSkills,
  taskToCard,
  tasksToGlobePins,
} from '../lib/taskAdapter';
import { API_BASE } from '../lib/apiBase';

const VOLUNTEER_VISIBLE_STATUSES = new Set([
  'pending',
  'assigned',
  'dispatched',
  'completed',
]);

function MyMissionsSection({
  missions,
  matchedRequests,
  profile,
  onAccept,
  onDecline,
  onComplete,
}) {
  const skills = Array.isArray(profile?.skills) ? profile.skills : [];

  return (
    <section className="section my-missions" id="missions">
      <div className="missions-header">
        <span className="section-eyebrow mono">02 // Field Briefing</span>
        <h2 className="section-title">
          Your <span className="accent">Missions</span>
        </h2>
        <p className="section-subtitle">
          Assigned missions and open help requests matching your skill profile.
        </p>

        {skills.length > 0 && (
          <div className="missions-skills">
            <span className="skills-label mono">Your skills</span>
            {skills.map((s) => (
              <span key={s} className="skill-pill mono">{s}</span>
            ))}
          </div>
        )}
      </div>

      {missions.length === 0 ? (
        <div className="mission-empty mono">
          <span className="mission-empty-dot" />
          No missions assigned yet. {matchedRequests.length > 0 ? 'Accept a skill-matched request below.' : 'Stand by — incoming requests matching your skills will appear here.'}
        </div>
      ) : (
        <div className="mission-grid">
          {missions.map((m) => (
            <RequestCard
              key={m.id}
              request={m}
              highlight
              showVolunteerActions
              onAccept={onAccept}
              onDecline={onDecline}
              onMissionComplete={onComplete}
            />
          ))}
        </div>
      )}

      {matchedRequests.length > 0 && (
        <div style={{ marginTop: 'var(--space-2xl)' }}>
          <div className="missions-header" style={{ marginBottom: 'var(--space-md)' }}>
            <span className="section-eyebrow mono">Skill-Matched Requests</span>
            <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
              Available <span className="accent">Help Requests</span> ({matchedRequests.length})
            </h3>
          </div>
          <div className="mission-grid">
            {matchedRequests.map((m) => (
              <RequestCard
                key={m.id}
                request={m}
                highlight
                showVolunteerActions
                onAccept={onAccept}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default function VolunteerDashboard({ profile }) {
  const scrollProgress = useScrollProgress();
  const globeState = useGlobeState(scrollProgress);
  const isScrolled = scrollProgress > 0.02;

  const { tasks: rawTasks, loading } = useLiveTasks();

  // Volunteers see approved/active tasks plus any victim-submitted requests
  const tasks = useMemo(
    () =>
      rawTasks.filter(
        (t) =>
          VOLUNTEER_VISIBLE_STATUSES.has(t.status) ||
          (t.status === 'needs_approval' && Boolean(t.requesterUid)),
      ),
    [rawTasks],
  );

  const myUid = profile?.firebaseUid || profile?.id;

  // Show only requests matching this volunteer's skill profile (plus any assigned to them)
  const skillMatchedTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.assignedVolunteerId === myUid ||
          taskMatchesVolunteerSkills(t, profile?.skills),
      ),
    [tasks, myUid, profile?.skills],
  );

  const myTasks = useMemo(
    () => tasks.filter((t) => t.assignedVolunteerId === myUid),
    [tasks, myUid],
  );

  const openSkillMatchedCards = useMemo(
    () =>
      skillMatchedTasks
        .filter(
          (t) =>
            !t.assignedVolunteerId &&
            (t.status === 'pending' || t.status === 'needs_approval'),
        )
        .map(taskToCard),
    [skillMatchedTasks],
  );

  const myMissionCards = useMemo(() => myTasks.map(taskToCard), [myTasks]);
  const globePins = useMemo(
    () => tasksToGlobePins(skillMatchedTasks),
    [skillMatchedTasks],
  );

  const callMissionEndpoint = useCallback(
    async (path, requestId) => {
      if (!myUid) return;
      await fetch(`${API_BASE}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId, volunteerId: myUid }),
      });
    },
    [myUid],
  );

  const handleAccept = useCallback(
    (id) => callMissionEndpoint('/accept-mission', id),
    [callMissionEndpoint],
  );
  const handleDecline = useCallback(
    (id) => callMissionEndpoint('/decline-mission', id),
    [callMissionEndpoint],
  );
  const handleComplete = useCallback(
    (id) => callMissionEndpoint('/complete-mission', id),
    [callMissionEndpoint],
  );

  return (
    <>
      <div className="star-field" />

      <Navbar scrolled={isScrolled} profile={profile} />
      <ScrollProgress progress={scrollProgress} />

      <div
        className="globe-layer"
        style={{ opacity: Math.min(0.55, globeState.opacity) }}
      >
        <GlobeScene globeState={globeState} pins={globePins} />
      </div>

      <main className="content-layer">
        <HeroSection
          eyebrow={`Volunteer · ${profile?.name ?? 'Field Operative'}`}
          title="Mission Control"
          subtitle={
            loading
              ? 'Locating your assignments…'
              : myTasks.length > 0
                ? `${myTasks.length} mission${myTasks.length === 1 ? '' : 's'} assigned. ${skillMatchedTasks.length} active signal${skillMatchedTasks.length === 1 ? '' : 's'} match your skill profile.`
                : `Standing by. ${skillMatchedTasks.length} active signal${skillMatchedTasks.length === 1 ? '' : 's'} match your skills — the matcher will route work to you.`
          }
          ctaLabel={myTasks.length > 0 ? 'View My Missions' : 'View Operations'}
          scrollTargetId={myTasks.length > 0 ? 'missions' : 'operations'}
        />

        <section className="section" style={{ height: '100vh' }} />

        <MyMissionsSection
          missions={myMissionCards}
          matchedRequests={openSkillMatchedCards}
          profile={profile}
          onAccept={handleAccept}
          onDecline={handleDecline}
          onComplete={handleComplete}
        />

        <IntakeSection
          eyebrow="04 // Field Report"
          title="Report a"
          titleAccent="Distress Signal"
          subtitle="Spotted something? File a report. It will land in the coordinator queue for review before being matched to the right responder."
          submitNote="Pending coordinator review"
        />

        <OperationsSection
          tasks={skillMatchedTasks}
          highlightVolunteerId={myUid}
          title="Skill-Matched"
          titleAccent="Operations"
          eyebrow="03 // Skill-Filtered Feed"
          defaultView="map"
        />
      </main>
    </>
  );
}
