import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMatches } from "../../redux/slices/matchesSlice";

const MatchListPage = () => {
    const dispatch = useDispatch();
    const { matches, status } = useSelector(state => state.matches);

    useEffect(() => {
        dispatch(fetchMatches());
    }, [dispatch]);

    if (status === "loading") return <p>Loading...</p>;
    if (status === "failed") return <p>Error loading matches.</p>;

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Match List</h2>
            <div className="list-group">
                {matches.length > 0 ? (
                    matches.map((match) => (
                        <div key={match.id} className="list-group-item">
                            <strong>{match.team1}</strong> vs <strong>{match.team2}</strong> - Score: {match.score}
                        </div>
                    ))
                ) : (
                    <p>No matches found.</p>
                )}
            </div>
        </div>
    );
};

export default MatchListPage;
