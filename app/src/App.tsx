import { useCallback, useEffect, useState } from 'react';
import { Guide } from './components/Guide';
import { tour } from './data/tour';
import { MatchKind, NavTab, ProfileData, RequestData, Screen } from './types';
import { getMatch } from './data/matches';
import { chatThreads as initialChatThreads } from './data/chats';
import { SplashScreen } from './screens/SplashScreen';
import { IntroCarousel } from './screens/IntroCarousel';
import { LoginScreen } from './screens/LoginScreen';
import { NameScreen } from './screens/NameScreen';
import { PhotoScreen } from './screens/PhotoScreen';
import { VerifyScreen } from './screens/VerifyScreen';
import { MeetScreen } from './screens/MeetScreen';
import { DetailScreen } from './screens/DetailScreen';
import { RequestScreen } from './screens/RequestScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { ChatListScreen } from './screens/ChatListScreen';
import { ChatDetailScreen } from './screens/ChatDetailScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ProfileSetupScreen } from './screens/ProfileSetupScreen';
import { RequestWizardScreen } from './screens/RequestWizardScreen';
import {
  Documents, EditProfile, Incoming, Matched, MyRequest, Report, RequestSent, Scanning, SharePhone,
  Subscription, Verification, Viewing,
} from './screens/FlowScreens';

const initialProfile: ProfileData = {
  bio: '',
  lifestyleTags: [],
  videoIntro: false,
  job: '',
  trust: [],
};

const initialRequest: RequestData = {
  about: '',
  placeAbout: '',
  placeSize: '',
  rooms: '',
  floor: '',
  deposit: '',
  lookingFor: 'room',
  location: 'Berlin',
  budgetMin: 800,
  budgetMax: 1200,
  moveInDate: '',
  duration: 'medium',
  lifestyleTags: [],
  mustHaves: [],
  submitted: false,
  photos: 1,
  placePrice: '1200',
  placeType: 'Whole apartment',
  features: ['Furnished', 'Pets friendly'],
  visible: true,
};

function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState<NavTab>('meet');
  // step of the first-visit tour, null when it is not running
  const [tourStep, setTourStep] = useState<number | null>(null);
  // the first-request popup over the cabinet, shown once when the tour ends
  const [askRequest, setAskRequest] = useState(false);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set(['lena', 'jaimy-2']));
  const [expanded, setExpanded] = useState(false);
  const [activeFilter, setActiveFilter] = useState<MatchKind>('landlord');
  const [preloaderStage, setPreloaderStage] = useState<0 | 1>(0);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [chatThreads, setChatThreads] = useState(initialChatThreads);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [requests, setRequests] = useState<RequestData[]>([]);
  const [activeRequest, setActiveRequest] = useState(0);
  // the request open in the wizard; editing is its index, requests.length for a new one
  const [draft, setDraft] = useState<RequestData>(initialRequest);
  const [editing, setEditing] = useState(0);
  const [shown, setShown] = useState(0);
  const [setupStep, setSetupStep] = useState(0);

  useEffect(() => {
    if (screen !== 'splash') return;
    const delay = preloaderStage === 0 ? 1000 : 2000;
    const timer = window.setTimeout(() => {
      if (preloaderStage === 0) {
        setPreloaderStage(1);
      } else {
        setScreen('intro');
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [preloaderStage, screen]);

  const navigateTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'meet') setScreen('meet');
    if (tab === 'favorite') setScreen('favorites');
    if (tab === 'chat') setScreen('chatList');
    if (tab === 'profile') setScreen('profile');
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openMatch = (id: string) => {
    setSelectedMatchId(id);
    setExpanded(false);
    setScreen('detail');
  };

  // end of sign up: show the app first, tab by tab, and finish in the cabinet
  const showStep = (step: number) => {
    setTourStep(step);
    navigateTab(tour[step].tab);
  };
  const endTour = () => {
    setTourStep(null);
    setAskRequest(requests.length === 0);
    navigateTab('profile');
  };
  const scanned = useCallback(() => {
    setTourStep(0);
    setActiveTab('meet');
    setScreen('meet');
  }, []);

  const selectRequest = (index: number, list = requests) => {
    setActiveRequest(index);
    setActiveFilter(list[index]?.lookingFor === 'entire-home' ? 'tenant' : 'landlord');
  };
  const editRequest = (index: number) => {
    setDraft(requests[index] ?? initialRequest);
    setEditing(index);
    setScreen('myRequest');
  };
  const saveRequest = () => {
    const list = [...requests];
    list[editing] = { ...draft, submitted: true };
    setRequests(list);
    selectRequest(editing, list);
    setScreen('profile');
  };

  const sendRequest = () => setScreen('requestSent');
  const toChats = () => {
    setActiveTab('chat');
    setScreen('chatList');
  };

  const openThread = (id: string) => {
    setSelectedThreadId(id);
    setScreen('chatDetail');
  };

  const sendMessage = (threadId: string, text: string) => {
    setChatThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              lastMessage: text,
              time: 'Now',
              messages: [...thread.messages, { id: `${threadId}-${thread.messages.length}`, from: 'me', text, time: 'Now' }],
            }
          : thread,
      ),
    );
  };

  const view = () => {
  if (screen === 'splash') return <SplashScreen stage={preloaderStage} />;
  if (screen === 'intro') return <IntroCarousel onDone={() => setScreen('login')} />;
  if (screen === 'login') return <LoginScreen onContinue={() => setScreen('setupName')} onCancel={() => setScreen('intro')} />;
  if (screen === 'setupName') return <NameScreen onContinue={() => setScreen('setupPhoto')} />;
  if (screen === 'setupPhoto') return <PhotoScreen onContinue={() => setScreen('verify')} />;
  if (screen === 'verify') return <VerifyScreen onContinue={() => setScreen('scanning')} />;
  if (screen === 'scanning') return <Scanning onDone={scanned} />;

  const threadName = getMatch(chatThreads.find((t) => t.id === selectedThreadId)?.matchId ?? '')?.name ?? 'Marie';
  const toThread = () => setScreen(selectedThreadId ? 'chatDetail' : 'chatList');
  if (screen === 'requestSent')
    return <RequestSent name={getMatch(selectedMatchId ?? '')?.name ?? 'Marie'} onMeet={() => navigateTab('meet')} onChat={toChats} />;
  if (screen === 'incoming') return <Incoming onBack={() => navigateTab('meet')} onAccept={() => setScreen('matched')} />;
  if (screen === 'matched') return <Matched onMessage={toChats} onLater={() => navigateTab('meet')} />;
  if (screen === 'viewing') return <Viewing onBack={toThread} />;
  if (screen === 'sharePhone') return <SharePhone name={threadName} onBack={toThread} />;
  if (screen === 'documents') return <Documents name={threadName} onBack={toThread} />;
  if (screen === 'report') return <Report onBack={toThread} />;
  if (screen === 'subscription') return <Subscription onBack={() => setScreen('profile')} />;
  if (screen === 'verification')
    return (
      <Verification done={profile.trust} onBack={() => setScreen('profile')}
        onDone={(id) => setProfile((prev) => ({ ...prev, trust: [...new Set([...prev.trust, id])] }))} />
    );
  if (screen === 'editProfile')
    return <EditProfile onBack={() => setScreen('profile')} />;
  if (screen === 'requestHome' && requests[shown])
    return (
      <MyRequest
        request={requests[shown]}
        onBack={() => setScreen('profile')}
        onEdit={() => editRequest(shown)}
        onRequests={() => setScreen('incoming')}
        onToggleVisible={() => setRequests((prev) => prev.map((r, i) => (i === shown ? { ...r, visible: !r.visible } : r)))}
      />
    );

  if (screen === 'detail' && selectedMatchId) {
    const match = getMatch(selectedMatchId);
    if (match)
      return (
        <DetailScreen
          match={match}
          liked={likedIds.has(match.id)}
          onToggleLike={() => toggleLike(match.id)}
          expanded={expanded}
          setExpanded={setExpanded}
          onBack={() => setScreen('meet')}
          onRequest={() => setScreen('request')}
          onNavigate={navigateTab}
        />
      );
  }

  if (screen === 'request' && selectedMatchId) {
    const match = getMatch(selectedMatchId);
    if (match) return <RequestScreen match={match} onBack={() => setScreen('detail')} onSend={sendRequest} onNavigate={navigateTab} />;
  }

  if (screen === 'favorites')
    return (
      <FavoritesScreen
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        likedIds={likedIds}
        onToggleLike={toggleLike}
        onOpenMatch={openMatch}
        onNavigate={navigateTab}
        onImprove={() => editRequest(activeRequest)}
      />
    );

  if (screen === 'chatList') return <ChatListScreen threads={chatThreads} onOpenThread={openThread} onNavigate={navigateTab} />;

  if (screen === 'chatDetail' && selectedThreadId) {
    const thread = chatThreads.find((item) => item.id === selectedThreadId);
    if (thread)
      return (
        <ChatDetailScreen thread={thread} onBack={() => setScreen('chatList')} onSendMessage={(text) => sendMessage(thread.id, text)} onAction={(action) => {
          if (action === 'profile') openMatch(thread.matchId);
          else setScreen(action);
        }} />
      );
  }

  if (screen === 'profile')
    return (
      <ProfileScreen
        onNavigate={navigateTab}
        onOpenProfileSetup={(step) => {
          setSetupStep(step);
          setScreen('myProfile');
        }}
        requests={requests}
        activeRequest={activeRequest}
        onSelectRequest={selectRequest}
        onEditRequest={(index) => {
          setShown(index);
          setScreen('requestHome');
        }}
        onNewRequest={() => editRequest(requests.length)}
        onOpen={setScreen}
        hasBio={!!profile.bio.trim()}
        askRequest={askRequest}
        onCloseAsk={() => setAskRequest(false)}
      />
    );

  if (screen === 'myProfile')
    return <ProfileSetupScreen startAt={setupStep} profile={profile} setProfile={setProfile} onExit={() => setScreen('profile')} />;

  if (screen === 'myRequest')
    return (
      <RequestWizardScreen
        request={draft}
        setRequest={setDraft}
        onExit={() => setScreen('profile')}
        onSubmit={saveRequest}
      />
    );

  return (
    <MeetScreen
      activeFilter={activeFilter}
      setActiveFilter={setActiveFilter}
      activeTab={activeTab}
      likedIds={likedIds}
      onToggleLike={toggleLike}
      onOpenMatch={openMatch}
      onNavigate={navigateTab}
    />
  );
  };

  return (
    <>
      {view()}
      {tourStep !== null && <Guide key={tourStep} step={tourStep} onNext={() => showStep(tourStep + 1)} onDone={endTour} />}
    </>
  );
}

export default App;
