import { useEffect, useState } from 'react';
import './TodayInfo.css';

// "On this day" facts, written daily by the wikipediaScraper job and served by the
// backend at /api/today.
export default function TodayInfo() {
  const [today, setToday] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/today')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(setToday)
      .catch((err) => {
        setError(err.message);
        console.error('Error fetching today info:', err);
      });
  }, []);

  if (error) return <p className="today__status">&gt; FEED OFFLINE</p>;
  if (!today) return <p className="today__status">&gt; RECEIVING_</p>;

  return (
    <div className="today">
      {today.sections.map((section) => (
        <section key={section.title} className="today__section">
          <h3 className="today__title">{section.title}:</h3>
          {section.eras.map((era) => (
            <div key={era.title} className="today__era">
              <h4 className="today__era-title">{era.title}</h4>
              <ul className="today__items">
                {era.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
