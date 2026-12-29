import { useState } from 'react';

import Header from './components/Header';
import MeetingForm from './components/MeetingForm';
import SummaryResult from './components/SummaryResult';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

import { generateSummary } from './services/api';

function App() {
  const [meetingText, setMeetingText] = useState('');
  const [result, setResult] = useState(null);
  const [night, setNight] = useState({toggle: true, name: "night"});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!meetingText.trim()) {
      setError('Введите текст встречи');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await generateSummary(meetingText);
      setResult(data);
    } catch (err) {
      setError('Не удалось обработать встречу. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header setNight={setNight} night={night}/>

      <main className="container">
        <MeetingForm
          value={meetingText}
          onChange={setMeetingText}
          onSubmit={handleSubmit}
          loading={loading}
        />

        {loading && <Loader />}

        {error && <ErrorMessage message={error} />}

        {result && !loading && (
          <SummaryResult result={result} />
        )}
      </main>
    </div>
  );
}

export default App;