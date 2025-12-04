import { useState, useEffect } from "react";
import { fetchLeagueTeams, searchTeams, LEAGUES } from "./api/sportsApi";
import TeamDetails from "./components/TeamDetails";
import type { Team } from "./types";
import "./App.css";

function App() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedLeague, setSelectedLeague] = useState(LEAGUES[0].id);

  const loadTeams = async (leagueId: string) => {
    try {
      setLoading(true);
      console.log("Loading teams for league ID:", leagueId);
      const data = await fetchLeagueTeams(leagueId);
      console.log("API Response:", data);
      const returnedTeams = Array.isArray(data.teams) ? data.teams : [];
      console.log("Teams returned:", returnedTeams.length);
      if (returnedTeams.length > 0) {
        console.log("First team:", returnedTeams[0].strTeam, "League:", returnedTeams[0].strLeague);
      }
      setTeams(returnedTeams);
    } finally {
      setLoading(false);
    }
  };

  const handleLeagueChange = (leagueId: string) => {
    setSelectedLeague(leagueId);
    setQuery("");
  };

  const handleSearch = async () => {
    if (!query.trim()) return loadTeams(selectedLeague);

    setLoading(true);
    const data = await searchTeams(query);
    setTeams(Array.isArray(data.teams) ? data.teams : []);
    setLoading(false);
  };

  useEffect(() => {
    loadTeams(selectedLeague);
  }, [selectedLeague]);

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
        <div className="league-selector">
          <label>Select League:</label>
          <select value={selectedLeague} onChange={(e) => handleLeagueChange(e.target.value)}>
            {LEAGUES.map((league) => (
              <option key={league.id} value={league.id}>
                {league.country} {league.name}
              </option>
            ))}
          </select>
        </div>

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
