import { useState, useEffect } from "react";
import type { Team } from "../types";

interface TeamDetailsProps {
  team: Team;
  onBack: () => void;
}

interface TeamDetailsData {
  idTeam: string;
  strTeam: string;
  strBadge: string;
  strStadium: string;
  strDescriptionEN: string;
  strYearFounded?: string;
  strCountry?: string;
  strLeague?: string;
  strWebsite?: string;
  strFacebook?: string;
  strTwitter?: string;
  strInstagram?: string;
  strYoutube?: string;
}

// Helper function to format URLs with proper protocol
const formatUrl = (url?: string): string => {
  if (!url) return "";
  const trimmedUrl = url.trim();
  if (trimmedUrl.startsWith("http://") || trimmedUrl.startsWith("https://")) {
    return trimmedUrl;
  }
  return `https://${trimmedUrl}`;
};

function TeamDetails({ team, onBack }: TeamDetailsProps) {
  const [details, setDetails] = useState<TeamDetailsData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTeamDetails = async () => {
      try {
        setLoading(true);
        const BASE_URL = "https://www.thesportsdb.com/api/v1/json/3";
        const res = await fetch(`${BASE_URL}/eventslast.php?id=${team.idTeam}`);
        if (res.ok) {
          const data = await res.json();
          if (data.results && data.results.length > 0) {
            setDetails({ ...team, ...data.results[0] });
          } else {
            setDetails(team as TeamDetailsData);
          }
        } else {
          setDetails(team as TeamDetailsData);
        }
      } catch (error) {
        console.error("Failed to fetch team details:", error);
        setDetails(team as TeamDetailsData);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamDetails();
  }, [team]);

  if (loading) {
    return (
      <div style={{ 
        width: "100vw", 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        backgroundColor: "#f8f9fa"
      }}>
        <div style={{ fontSize: "1.2rem", color: "#555" }}>Loading team details...</div>
      </div>
    );
  }

  if (!details) {
    return (
      <div style={{ 
        width: "100vw", 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        backgroundColor: "#f8f9fa"
      }}>
        <div style={{ fontSize: "1.2rem", color: "#555" }}>Team details not available</div>
      </div>
    );
  }

  return (
    <div style={{ width: "100vw", minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <div style={{
        background: "linear-gradient(135deg, #0066cc 0%, #0052a3 100%)",
        color: "white",
        padding: "2rem 2.5rem",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
      }}>
        <button
          onClick={onBack}
          style={{
            marginBottom: "1rem",
            padding: "0.75rem 1.5rem",
            fontSize: "1rem",
            cursor: "pointer",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            color: "white",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: "6px",
            fontWeight: "600",
            transition: "all 0.25s"
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255, 255, 255, 0.3)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255, 255, 255, 0.2)";
          }}
        >
          ← Back to Teams
        </button>
        <h1 style={{ margin: "1rem 0 0 0", color: "white", fontSize: "2.2rem" }}>{details.strTeam}</h1>
      </div>

      <div style={{ padding: "2.5rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          background: "white",
          borderRadius: "8px",
          padding: "2rem",
          marginBottom: "2rem",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "2rem",
          alignItems: "start"
        }}>
          {details.strBadge && (
            <div style={{ textAlign: "center" }}>
              <img
                src={details.strBadge}
                alt={details.strTeam}
                style={{ 
                  width: "200px", 
                  height: "200px", 
                  objectFit: "contain",
                  borderRadius: "8px"
                }}
              />
            </div>
          )}
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              {details.strYearFounded && (
                <div>
                  <p style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#0066cc", 
                    fontSize: "0.9rem", 
                    fontWeight: "600",
                    textTransform: "uppercase"
                  }}>Founded</p>
                  <p style={{ 
                    margin: 0, 
                    color: "#333", 
                    fontSize: "1.3rem",
                    fontWeight: "600"
                  }}>{details.strYearFounded}</p>
                </div>
              )}
              {details.strCountry && (
                <div>
                  <p style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#0066cc", 
                    fontSize: "0.9rem", 
                    fontWeight: "600",
                    textTransform: "uppercase"
                  }}>Country</p>
                  <p style={{ 
                    margin: 0, 
                    color: "#333", 
                    fontSize: "1.3rem",
                    fontWeight: "600"
                  }}>{details.strCountry}</p>
                </div>
              )}
              {details.strLeague && (
                <div>
                  <p style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#0066cc", 
                    fontSize: "0.9rem", 
                    fontWeight: "600",
                    textTransform: "uppercase"
                  }}>League</p>
                  <p style={{ 
                    margin: 0, 
                    color: "#333", 
                    fontSize: "1.3rem",
                    fontWeight: "600"
                  }}>{details.strLeague}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {details.strStadium && (
          <div style={{
            background: "white",
            borderRadius: "8px",
            padding: "2rem",
            marginBottom: "2rem",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
          }}>
            <h2 style={{ margin: "0 0 1rem 0", color: "#1a1a1a" }}>🏟 Stadium</h2>
            <p style={{ 
              margin: 0, 
              fontSize: "1.1rem", 
              color: "#333",
              lineHeight: "1.6"
            }}>{details.strStadium}</p>
          </div>
        )}

        {details.strDescriptionEN && (
          <div style={{
            background: "white",
            borderRadius: "8px",
            padding: "2rem",
            marginBottom: "2rem",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
          }}>
            <h2 style={{ margin: "0 0 1rem 0", color: "#1a1a1a" }}>About</h2>
            <p style={{ 
              margin: 0, 
              fontSize: "1rem", 
              color: "#555",
              lineHeight: "1.8"
            }}>{details.strDescriptionEN}</p>
          </div>
        )}

        <div style={{
          background: "white",
          borderRadius: "8px",
          padding: "2rem",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
        }}>
          <h2 style={{ margin: "0 0 1.5rem 0", color: "#1a1a1a" }}>Links & Social Media</h2>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {details.strWebsite && (
              <a
                href={formatUrl(details.strWebsite)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#0066cc",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  transition: "all 0.25s",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#0052a3";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#0066cc";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                🌐 Website
              </a>
            )}
            {details.strFacebook && (
              <a
                href={formatUrl(details.strFacebook)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#1877f2",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  transition: "all 0.25s",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#0a66c2";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#1877f2";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                📘 Facebook
              </a>
            )}
            {details.strTwitter && (
              <a
                href={formatUrl(details.strTwitter)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#000000",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  transition: "all 0.25s",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#1a1a1a";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#000000";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                𝕏 Twitter
              </a>
            )}
            {details.strInstagram && (
              <a
                href={formatUrl(details.strInstagram)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "0.75rem 1.5rem",
                  background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  transition: "all 0.25s",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                📷 Instagram
              </a>
            )}
            {details.strYoutube && (
              <a
                href={formatUrl(details.strYoutube)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#ff0000",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  transition: "all 0.25s",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#cc0000";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#ff0000";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                📺 YouTube
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamDetails;
