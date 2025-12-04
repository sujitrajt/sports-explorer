export const BASE_URL = "https://www.thesportsdb.com/api/v1/json/3";

export async function fetchLeagueTeams(leagueId: string) {
    const res = await fetch(`${BASE_URL}/lookup_all_teams.php?id=${leagueId}`);
    if (!res.ok) {
        throw new Error('Failed to fetch teams');
    }
    return res.json();
}

export async function searchTeams(team:string){
    const res = await fetch(`${BASE_URL}/searchteams.php?t=${team}`);
    if (!res.ok) {
        throw new Error('Failed to search teams');
    }
    return res.json();
}