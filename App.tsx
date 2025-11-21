import React, { useState } from 'react';
import { Onboarding } from './views/Onboarding';
import { Home } from './views/Home';
import { Chat } from './views/Chat';
import { TopicGame } from './views/TopicGame';
import { Notes } from './views/Notes';

const App = () => {
    const [view, setView] = useState<'onboarding' | 'home' | 'chat' | 'game' | 'notes'>('onboarding');

    const navigate = (destination: string) => {
        if(destination === 'chat') setView('chat');
        else if(destination === 'game') setView('game');
        else if(destination === 'notes') setView('notes');
        else setView('home');
    };

    return (
        <>
            {view === 'onboarding' && <Onboarding onComplete={() => setView('home')} />}
            {view === 'home' && <Home onNavigate={navigate} />}
            {view === 'chat' && <Chat onBack={() => setView('home')} />}
            {view === 'game' && <TopicGame onBack={() => setView('home')} />}
            {view === 'notes' && <Notes onBack={() => setView('home')} />}
        </>
    );
};

export default App;