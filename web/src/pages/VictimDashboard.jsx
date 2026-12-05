import { useMemo } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useGlobeState } from '../hooks/useGlobeState';
import { useLiveTasks } from '../hooks/useLiveTasks';
import GlobeScene from '../components/globe/GlobeScene';
import Navbar from '../components/layout/Navbar';
import ScrollProgress from '../components/ui/ScrollProgress';
import HeroSection from '../components/sections/HeroSection';
import IntakeSection from '../components/sections/IntakeSection';
import TacticalMap from '../components/map/TacticalMap';
import RequestCard from '../components/dashboard/RequestCard';
import {
  haversineKm,
  isMapVisibleStatus,
  taskToCard,
  tasksToGlobePins,
} from '../lib/taskAdapter';

function formatDistance(task) {
  if (typeof task.assignedVolunteerDistanceKm === 'number') {
    return `${task.assignedVolunteerDistanceKm.toFixed(1)} km away`;
  }
  const km = haversineKm(
    task.lat,
    task.lng,
    task.assignedVolunteerLat,
    task.assignedVolunteerLng,
  );
  return typeof km === 'number' ? `${km.toFixed(1)} km away` : null;
}

export default function VictimDashboard({ profile }) {
  const scrollProgress = useScrollProgress();
  const globeState = useGlobeState(scrollProgress);
  const isScrolled = scrollProgress > 0.02;

  const { tasks: rawTasks, loading } = useLiveTasks();
  const myUid = profile?.firebaseUid || profile?.id;

  const myRequests = useMemo(
    () => rawTasks.filter((t) => t.requesterUid === myUid),
    [rawTasks, myUid],
  );

  const myRequestCards = useMemo(
    () => myRequests.map(taskToCard),
    [myRequests],
  );

  const mapTasks = useMemo(
    () => myRequests.filter((t) => isMapVisibleStatus(t.status)),
    [myRequests],
  );

  const globePins = useMemo(() => tasksToGlobePins(myRequests), [myRequests]);

  const activeAssigned = useMemo(
    () =>
      myRequests.filter(
        (t) =>
          (t.status === 'assigned' || t.status === 'dispatched') &&
          t.assignedVolunteerName,
      ),
    [myRequests],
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
          eyebrow={`Help Center · ${profile?.name ?? 'Requester'}`}
          title="Request & Track"
          subtitle={
            loading
              ? 'Loading your requests…'
              : myRequests.length > 0
                ? `${myRequests.length} request${myRequests.length === 1 ? '' : 's'} submitted. ${activeAssigned.length} responder${activeAssigned.length === 1 ? '' : 's'} currently matched.`
                : 'Submit an emergency distress signal below. Once approved, track your matched volunteer and their distance live on the map.'
          }
          ctaLabel={myRequests.length > 0 ? 'Track My Requests' : 'Request Help'}
          scrollTargetId={myRequests.length > 0 ? 'tracker' : 'intake'}
        />

        <section className="section" style={{ height: '100vh' }} />

        <IntakeSection
          eyebrow="01 // Emergency Intake"
          title="Request"
          titleAccent="Assistance"
          subtitle="Describe what you need by text or voice in any supported language. Your location is attached automatically if not specified."
          submitNote="Submitted for coordinator triage & volunteer matching"
          requester={{
            uid: myUid,
            name: profile?.name || 'Help requester',
            lat: profile?.lat ?? null,
            lng: profile?.lng ?? null,
          }}
        />

        <section className="section my-missions" id="tracker">
          <div className="missions-header">
            <span className="section-eyebrow mono">02 // Live Status</span>
            <h2 className="section-title">
              Your <span className="accent">Help Requests</span>
            </h2>
            <p className="section-subtitle">
              Track coordinator approval, matched volunteer details, and live responder distance.
            </p>
          </div>

          {myRequests.length === 0 ? (
            <div className="mission-empty mono">
              <span className="mission-empty-dot" />
              No requests submitted yet. Use the Emergency Intake form above to send a distress signal.
            </div>
          ) : (
            <>
              {activeAssigned.length > 0 && (
                <div
                  className="mission-grid"
                  style={{ marginBottom: 'var(--space-lg)' }}
                >
                  {activeAssigned.map((t) => {
                    const dist = formatDistance(t);
                    return (
                      <div
                        key={`track-${t.id}`}
                        className="request-card"
                        style={{
                          borderColor: 'var(--accent)',
                          background: 'var(--bg-elevated)',
                        }}
                      >
                        <div className="request-card-header">
                          <span className="request-badge mono" style={{ color: 'var(--accent)' }}>
                            {t.status === 'dispatched' ? 'RESPONDER EN ROUTE' : 'VOLUNTEER MATCHED'}
                          </span>
                          {dist && (
                            <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                              📍 {dist}
                            </span>
                          )}
                        </div>
                        <div style={{ marginTop: 'var(--space-sm)' }}>
                          <strong>{t.assignedVolunteerName}</strong>
                          <p className="request-meta" style={{ marginTop: '4px' }}>
                            {t.assignmentRationale || 'Matched by skill and proximity.'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mission-grid">
                {myRequestCards.map((card) => (
                  <RequestCard key={card.id} request={card} highlight />
                ))}
              </div>
            </>
          )}
        </section>

        <section className="section operations-section" id="operations">
          <div className="ops-header">
            <div className="ops-header-left">
              <span className="section-eyebrow mono">03 // Live Map Tracker</span>
              <h2 className="section-title">
                Responder <span className="accent">Distance & Location</span>
              </h2>
            </div>
          </div>

          <div className="ops-content" style={{ marginTop: 'var(--space-lg)' }}>
            <TacticalMap tasks={myRequests} includeUnapproved />
          </div>
          {myRequests.length > 0 && mapTasks.length === 0 && (
            <p className="loc-hint mono" style={{ marginTop: 'var(--space-sm)' }}>
              Your request is awaiting coordinator review. Once approved and matched, the volunteer&apos;s live pin and route distance will appear on the map.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
