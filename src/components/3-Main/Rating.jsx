import React from "react";

// React Rating
function StaticRating({ rating = 4, max = 5 }) {
    return (
        <div>
        {[...Array(max)].map((_, i) =>
            i < rating ? (
            <span key={i} className="text-warning">&#9733;</span> // نجمة مليانة
            ) : (
            <span key={i} className="text-secondary">&#9734;</span> // نجمة فاضية
            )
        )}
        </div>
    );
}

export default StaticRating;
