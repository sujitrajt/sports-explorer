export const BASE_URL = "https://www.thesportsdb.com/api/v1/json/3";

// League data with IDs from TheSportsDB
export const LEAGUES = [
    { id: "4328", name: "Premier League", country: "🇬🇧 England", leagueName: "Premier League" },
    { id: "4335", name: "La Liga", country: "🇪🇸 Spain", leagueName: "La Liga" },
    { id: "4332", name: "Serie A", country: "🇮🇹 Italy", leagueName: "Serie A" },
    { id: "4334", name: "Ligue 1", country: "🇫🇷 France", leagueName: "Ligue 1" },
    { id: "4331", name: "Bundesliga", country: "🇩🇪 Germany", leagueName: "Bundesliga" }
];

export async function fetchLeagueTeams(leagueId: string) {
    // Normalize fetching teams for a league.
    // Try `search_all_teams.php?l=` (league name) first, then fall back to `lookup_all_teams.php?id=`.
    const league = LEAGUES.find((l) => l.id === leagueId);
    if (!league) {
        return { teams: [] };
    }

    const parseTeams = async (resp: Response | null) => {
        if (!resp) return [];
        try {
            const json = await resp.json();
            if (Array.isArray(json.teams)) return json.teams;
            return [];
        } catch (e) {
            return [];
        }
    };

    try {
        // 1) Try by league name
        const nameUrl = `${BASE_URL}/search_all_teams.php?l=${encodeURIComponent(league.leagueName)}`;
        const nameResp = await fetch(nameUrl);
        if (nameResp.ok) {
            const teams = await parseTeams(nameResp);
            if (teams.length > 0) return { teams };
        }

        // 2) Fall back to lookup by league id
        const idUrl = `${BASE_URL}/lookup_all_teams.php?id=${leagueId}`;
        const idResp = await fetch(idUrl);
        if (idResp.ok) {
            const teams = await parseTeams(idResp);
            if (teams.length > 0) return { teams };
        }
    } catch (err) {
        // ignore and return empty below
    }

    return { teams: [] };
}

export async function searchTeams(team:string){
    const res = await fetch(`${BASE_URL}/searchteams.php?t=${team}`);
    if (!res.ok) {
        throw new Error('Failed to search teams');
    }
    const data = await res.json();
    
    // Handle error response from API
    if (typeof data.teams === 'string') {
        // API returned error message instead of teams array
        return { teams: [] };
    }
    
    return data;
}