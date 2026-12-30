const USERNAME = "yogesh_jamdade";

const QUERY = `
  query profile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStats {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      rating
      globalRanking
      attendedContestsCount
      topPercentage
    }
    allQuestionsCount {
      difficulty
      count
    }
  }
`;

export async function GET() {
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/u/${USERNAME}/`,
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username: USERNAME },
      }),
    });

    if (!response.ok) {
      return Response.json(
        { error: "Unable to fetch LeetCode statistics" },
        { status: 502 }
      );
    }

    const result = await response.json();

    if (!result.data?.matchedUser) {
      return Response.json(
        { error: "LeetCode user not found" },
        { status: 404 }
      );
    }

    return Response.json(result.data, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch {
    return Response.json(
      { error: "Unable to fetch LeetCode statistics" },
      { status: 502 }
    );
  }
}
