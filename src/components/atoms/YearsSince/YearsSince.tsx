"use client";

import { useEffect, useState } from "react";
import { yearsSince } from "./countYears";

interface YearsSinceProps {
    // "YYYY-MM-DD".
    date: string;
    // The count when the site was built, computed by the server component
    // that renders this (see `yearsSince`). The static export bakes it into
    // the HTML, so it would go stale between deploys: the browser recounts
    // after mount. Rendering the build value first keeps hydration in step.
    built: number;
}

const YearsSince = ({ date, built }: YearsSinceProps) => {
    const [years, setYears] = useState(built);

    useEffect(() => {
        setYears(yearsSince(date));
    }, [date]);

    return <>{years}</>;
};

export default YearsSince;
