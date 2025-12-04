import { useState, useEffect } from "react";
import { fetchLeagueTeams, searchTeams } from "./api/sportsApi";
import TeamDetails from "./components/TeamDetails";
import type { Team } from "./types";
import "./App.css";

function App() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const loadTeams = async () => {
    try {
      setLoading(true);
      const data = await fetchLeagueTeams("4328");
      console.log(data); // Premier League
      setTeams(data.teams);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return loadTeams();

    setLoading(true);
    const data = await searchTeams(query);
    setTeams(data.teams || []);
    setLoading(false);
  };

  useEffect(() => {
    loadTeams();
  }, []);

  // If a team is selected, show the TeamDetails component
  if (selectedTeam) {
    return <TeamDetails team={selectedTeam} onBack={() => setSelectedTeam(null)} />;
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>🏆 Sports Team Explorer</h1>
      </div>

      <div className="app-content">
        <div className="search-container">
          <input
            placeholder="Search team..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {loading && <div className="loading">Loading teams...</div>}

        {!loading && teams.length === 0 && (
          <div className="no-teams">No teams found. Try searching for another team.</div>
        )}

        {!loading && teams.length > 0 && (
          <div className="team-grid">
            {teams.map((team) => (
              <div
                key={team.idTeam}
                className="team-card"
                onClick={() => setSelectedTeam(team)}
              >
                <img src={team.strBadge} alt={team.strTeam} />
                <h3>{team.strTeam}</h3>
                <p>🏟 {team.strStadium}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
