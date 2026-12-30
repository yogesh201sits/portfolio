"use client";

import { useEffect, useState } from "react";
import "./LeetCodeCard.css";

const USERNAME = "yogesh_jamdade";
const PROFILE_URL = `https://leetcode.com/u/${USERNAME}/`;
const CACHE_TIME = 30 * 60 * 1000;

type Difficulty = {
  difficulty: string;
  count: number;
};

type LeetCodeData = {
  matchedUser: {
    username: string;
    profile: {
      ranking: number;
    };
    submitStats: {
      acSubmissionNum: Difficulty[];
    };
    userCalendar: {
      streak: number;
      totalActiveDays: number;
      submissionCalendar: string;
    };
  };
  userContestRanking: {
    rating: number;
    globalRanking: number;
    attendedContestsCount: number;
    topPercentage: number;
  } | null;
  allQuestionsCount: Difficulty[];
};

async function fetchLeetCodeStats(): Promise<LeetCodeData> {
  const cacheKey = `leetcode:${USERNAME}`;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const saved = JSON.parse(cached);
      if (Date.now() - saved.savedAt < CACHE_TIME) {
        return saved.data;
      }
    }
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }

  const response = await fetch("/api/leetcode");

  if (!response.ok) {
    throw new Error("Unable to fetch LeetCode statistics");
  }

  const data: LeetCodeData = await response.json();

  if (!data?.matchedUser) {
    throw new Error("LeetCode user not found");
  }

  try {
    localStorage.setItem(
      cacheKey,
      JSON.stringify({
        savedAt: Date.now(),
        data,
      })
    );
  } catch {
    // Ignore storage quota errors
  }

  return data;
}

function Heatmap({ calendar }: { calendar: string }) {
  let activity: Record<string, number> = {};

  try {
    activity = JSON.parse(calendar || "{}");
  } catch {
    activity = {};
  }

  const today = new Date();
  const todayUtc = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate()
  );

  const days = Array.from({ length: 182 }, (_, index) => {
    const utcMs = todayUtc - (181 - index) * 24 * 60 * 60 * 1000;
    const timestamp = Math.floor(utcMs / 1000);
    const date = new Date(utcMs);

    return {
      date,
      count: activity[timestamp.toString()] || 0,
    };
  });

  const months = Array.from({ length: 6 }, (_, index) => {
    const sampleDay = days[Math.min(index * 30 + 14, days.length - 1)];
    return sampleDay.date
      .toLocaleString("en-US", { month: "short", timeZone: "UTC" })
      .toUpperCase();
  });

  return (
    <div className="lc-activity">
      <div className="lc-heatmap">
        {days.map((day) => (
          <div
            key={day.date.toISOString()}
            className="lc-heat-cell"
            data-level={
              day.count === 0
                ? 0
                : day.count <= 2
                ? 1
                : day.count <= 5
                ? 2
                : day.count <= 10
                ? 3
                : 4
            }
            title={`${day.count} submission${day.count === 1 ? "" : "s"} on ${day.date.toLocaleDateString("en-US", { timeZone: "UTC" })}`}
          />
        ))}
      </div>

      <div className="lc-months">
        {months.map((month, idx) => (
          <span key={`${month}-${idx}`}>{month}</span>
        ))}
      </div>
    </div>
  );
}

const BG_BULBS = [
  { x: "8%", y: "18%", size: 150, core: "rgba(255, 240, 195, 0.34)", mid: "rgba(255, 210, 120, 0.16)", blur: 18, dur: "5.2s", delay: "0.2s" },
  { x: "28%", y: "12%", size: 110, core: "rgba(255, 224, 165, 0.28)", mid: "rgba(252, 138, 125, 0.12)", blur: 16, dur: "4.6s", delay: "1.1s" },
  { x: "52%", y: "22%", size: 170, core: "rgba(255, 232, 175, 0.24)", mid: "rgba(255, 196, 98, 0.11)", blur: 24, dur: "6.0s", delay: "1.8s" },
  { x: "78%", y: "14%", size: 135, core: "rgba(255, 200, 175, 0.3)", mid: "rgba(252, 138, 125, 0.15)", blur: 18, dur: "5.0s", delay: "0.6s" },
  { x: "94%", y: "34%", size: 160, core: "rgba(255, 238, 185, 0.32)", mid: "rgba(255, 208, 118, 0.14)", blur: 20, dur: "5.6s", delay: "2.2s" },
  { x: "14%", y: "74%", size: 155, core: "rgba(255, 192, 168, 0.28)", mid: "rgba(252, 138, 125, 0.14)", blur: 20, dur: "5.4s", delay: "1.5s" },
  { x: "42%", y: "84%", size: 125, core: "rgba(255, 236, 180, 0.26)", mid: "rgba(255, 205, 115, 0.12)", blur: 18, dur: "4.9s", delay: "0.8s" },
  { x: "69%", y: "78%", size: 145, core: "rgba(255, 224, 155, 0.28)", mid: "rgba(252, 138, 125, 0.13)", blur: 20, dur: "5.8s", delay: "2.5s" },
  { x: "90%", y: "82%", size: 120, core: "rgba(255, 240, 195, 0.3)", mid: "rgba(255, 210, 120, 0.14)", blur: 16, dur: "4.7s", delay: "1.3s" },
];

function BackgroundBulbs() {
  return (
    <div className="lc-bg-bulbs" aria-hidden="true">
      {BG_BULBS.map((bulb, idx) => (
        <span
          key={idx}
          className="lc-bg-bulb"
          style={
            {
              left: bulb.x,
              top: bulb.y,
              width: `${bulb.size}px`,
              height: `${bulb.size}px`,
              background: `radial-gradient(circle, ${bulb.core} 0%, ${bulb.mid} 42%, rgba(255, 200, 120, 0) 72%)`,
              filter: `blur(${bulb.blur}px)`,
              "--bulb-dur": bulb.dur,
              "--bulb-delay": bulb.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function LeetCodeCard() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchLeetCodeStats()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="lc-card lc-loading">
        <div className="lc-skeleton lc-skeleton-title" />
        <div className="lc-skeleton lc-skeleton-heading" />
        <div className="lc-skeleton lc-skeleton-stats" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="lc-card lc-error">
        <span>LEETCODE / PROFILE</span>
        <h2>Unable to load statistics</h2>
        <p>{error || "Please try again later."}</p>
        <a href={PROFILE_URL} target="_blank" rel="noreferrer">
          Visit LeetCode →
        </a>
      </div>
    );
  }

  const user = data.matchedUser;
  const contest = data.userContestRanking;

  const solved = user.submitStats.acSubmissionNum;
  const totalSolved =
    solved.find((item) => item.difficulty === "All")?.count || 0;

  const easy =
    solved.find((item) => item.difficulty === "Easy")?.count || 0;
  const medium =
    solved.find((item) => item.difficulty === "Medium")?.count || 0;
  const hard =
    solved.find((item) => item.difficulty === "Hard")?.count || 0;

  const format = (value: number) =>
    new Intl.NumberFormat("en-US").format(value);

  return (
    <section className="lc-card" aria-label="LeetCode statistics">
      <BackgroundBulbs />
      <div className="lc-decoration lc-decoration-top" />
      <div className="lc-decoration lc-decoration-bottom" />

      <div className="lc-header">
        <div className="lc-brand">
          <div className="lc-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
              <path
                fill="#B3B1B0"
                d="M22 14.355c0-.742-.564-1.346-1.26-1.346H10.676c-.696 0-1.26.604-1.26 1.346s.563 1.346 1.26 1.346H20.74c.696.001 1.26-.603 1.26-1.346z"
              />
              <path
                fill="#E7A41F"
                d="M3.482 18.187l4.313 4.361c.973.979 2.318 1.452 3.803 1.452 1.485 0 2.83-.512 3.805-1.494l2.588-2.637c.51-.514.492-1.365-.039-1.9-.531-.535-1.375-.553-1.884-.039l-2.676 2.607c-.462.467-1.102.662-1.809.662s-1.346-.195-1.81-.662l-4.298-4.363c-.463-.467-.696-1.15-.696-1.863 0-.713.233-1.357.696-1.824l4.285-4.38c.463-.467 1.116-.645 1.822-.645s1.346.195 1.809.662l2.676 2.606c.51.515 1.354.497 1.885-.038.531-.536.549-1.387.039-1.901l-2.588-2.636a4.994 4.994 0 0 0-2.392-1.33l-.034-.007 2.447-2.503c.512-.514.494-1.366-.037-1.901-.531-.535-1.376-.552-1.887-.038l-10.018 10.1C2.509 11.458 2 12.813 2 14.311c0 1.498.509 2.896 1.482 3.876z"
              />
              <path
                fill="#FFFFFF"
                d="M8.115 22.814a2.109 2.109 0 0 1-.474-.361c-1.327-1.333-2.66-2.66-3.984-3.997-1.989-2.008-2.302-4.937-.786-7.32a6 6 0 0 1 .839-1.004L13.333.489c.625-.626 1.498-.652 2.079-.067.56.563.527 1.455-.078 2.066-.769.776-1.539 1.55-2.309 2.325-.041.122-.14.2-.225.287-.863.876-1.75 1.729-2.601 2.618-.111.116-.262.186-.372.305-1.423 1.423-2.863 2.83-4.266 4.272-1.135 1.167-1.097 2.938.068 4.127 1.308 1.336 2.639 2.65 3.961 3.974.067.067.136.132.204.198.468.303.474 1.25.183 1.671-.321.465-.74.75-1.333.728-.199-.006-.363-.086-.529-.179z"
              />
            </svg>
          </div>
          <span>LeetCode</span>
        </div>
      </div>

      <div className="lc-identity">
        <div className="lc-identity-user">
          <h2>{user.username}</h2>
          <div className="lc-rank">
            <span className="lc-rank-icon">🏆</span>
            <div>
              <span className="lc-muted">Global Rank</span>
              <strong>{format(user.profile.ranking)}</strong>
            </div>
          </div>
        </div>

        <div className="lc-main-stats">
          <div className="lc-stat lc-stat-primary">
            <div>
              <strong>{format(totalSolved)}</strong>
              <span>Problems Solved</span>
            </div>
          </div>

          <div className="lc-stat">
            <div>
              <strong>{contest ? Math.round(contest.rating) : "—"}</strong>
              <span>Contest Rating</span>
            </div>
          </div>

          <div className="lc-stat">
            <div>
              <strong>{format(user.userCalendar.totalActiveDays)}</strong>
              <span>Active Days</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lc-divider" />

      <div className="lc-details">
        <div className="lc-difficulty">
          <div className="lc-section-heading">
            <span>PROBLEM DISTRIBUTION</span>
            <span>{format(totalSolved)} TOTAL</span>
          </div>

          <div className="lc-difficulty-row">
            <span className="easy">Easy</span>
            <strong>{easy}</strong>
          </div>
          <div className="lc-difficulty-row">
            <span className="medium">Medium</span>
            <strong>{medium}</strong>
          </div>
          <div className="lc-difficulty-row">
            <span className="hard">Hard</span>
            <strong>{hard}</strong>
          </div>

          <div className="lc-progress">
            <span
              className="easy-bar"
              style={{
                width: `${totalSolved ? (easy / totalSolved) * 100 : 0}%`,
              }}
            />
            <span
              className="medium-bar"
              style={{
                width: `${totalSolved ? (medium / totalSolved) * 100 : 0}%`,
              }}
            />
            <span
              className="hard-bar"
              style={{
                width: `${totalSolved ? (hard / totalSolved) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        <div className="lc-streak">
          <span className="lc-fire">♨</span>
          <strong>{user.userCalendar.streak}</strong>
          <span>Current Streak</span>

          {contest && (
            <div className="lc-percentile">
              <strong>Top {contest.topPercentage}%</strong>
              <span>Contest Percentile</span>
            </div>
          )}
        </div>

        <div className="lc-activity-section">
          <div className="lc-section-heading">
            <span>SUBMISSION ACTIVITY</span>
            <span>LAST 6 MONTHS</span>
          </div>

          <Heatmap calendar={user.userCalendar.submissionCalendar} />
        </div>
      </div>

      <div className="lc-footer">
        <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
          View Profile <span>↗</span>
        </a>
      </div>
    </section>
  );
}
