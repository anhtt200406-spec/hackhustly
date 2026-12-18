import { useState } from 'react';
import { AstronautPassFlow } from './components/AstronautPassFlow';
import { CosmosBackdrop } from './components/CosmosBackdrop';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LandingView } from './components/LandingView';
import { OnboardingFlow } from './components/OnboardingFlow';
import { OrganizerView } from './components/OrganizerView';
import { PeerReviewFlow } from './components/PeerReviewFlow';
import { SmartMatchFlow } from './components/SmartMatchFlow';
import { DEFAULT_PROFILE, type AstronautProfile, type FlowId } from './data/mockData';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export function App() {
  const [activeFlow, setActiveFlow] = useState<FlowId>('landing');
  const [profile, setProfile] = useState<AstronautProfile>(DEFAULT_PROFILE);
  const [joinedCrews, setJoinedCrews] = useState<string[]>([]);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useRevealOnScroll(activeFlow);

  const navigateTo = (flow: FlowId) => {
    setActiveFlow(flow);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOnboardingComplete = (nextProfile: AstronautProfile) => {
    setProfile(nextProfile);
    navigateTo('pass');
  };

  const handleJoinCrew = (crewId: string) => {
    setJoinedCrews((prev) =>
      prev.includes(crewId) ? prev.filter((id) => id !== crewId) : [...prev, crewId]
    );
  };

  const handleReviewSubmit = () => {
    if (reviewSubmitted) return;
    setReviewSubmitted(true);
    setProfile((prev) => ({
      ...prev,
      trustScore: Math.min(100, prev.trustScore + 1),
    }));
  };

  return (
    <div className="app-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <CosmosBackdrop />

      <div className="app-content">
        <Header activeFlow={activeFlow} onNavigate={navigateTo} profile={profile} />

        <main className="app-main">
          <div key={activeFlow} className="flow-stage-enter">
            {activeFlow === 'landing' && (
              <LandingView profile={profile} onNavigate={navigateTo} />
            )}

            {activeFlow === 'onboarding' && (
              <OnboardingFlow profile={profile} onComplete={handleOnboardingComplete} />
            )}

            {activeFlow === 'pass' && (
              <AstronautPassFlow
                profile={profile}
                onUpdateProfile={setProfile}
                onNavigate={navigateTo}
              />
            )}

            {activeFlow === 'match' && (
              <SmartMatchFlow
                profile={profile}
                joinedCrews={joinedCrews}
                onJoinCrew={handleJoinCrew}
                onNavigate={navigateTo}
              />
            )}

            {activeFlow === 'review' && (
              <PeerReviewFlow
                profile={profile}
                reviewSubmitted={reviewSubmitted}
                onSubmitReview={handleReviewSubmit}
                onNavigate={navigateTo}
              />
            )}

            {activeFlow === 'organizer' && <OrganizerView onNavigate={navigateTo} />}
          </div>
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </div>
  );
}

export default App;
