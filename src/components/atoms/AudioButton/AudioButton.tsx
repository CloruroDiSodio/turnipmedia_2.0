"use client";

interface AudioButtonItem {
    index: number;
    url: string;
    title: string;
}

interface AudioButtonProps {
    item: AudioButtonItem;
}

const AudioButton = ({item}: AudioButtonProps) => {
    const {index, url, title} = item;

    // The Audio element is created on click: constructing it during render
    // would crash Next.js server-side prerendering (no `Audio` in Node).
    const start = () => {
        const audio = new Audio(url)
        // play() rejects when the browser blocks playback or the file fails
        // to load; swallow it instead of leaving an unhandled rejection.
        audio.play().catch(() => {})
    }

    return (
        // Alternating green and red, in the .btn styles of base.scss.
        <button
            type="button"
            className={`btn btn-lg ${index % 2 === 0 ? "btn-success" : "btn-danger"} me-1 mt-1`}
            onClick={start}
        >
            {title}
        </button>
    )
}

export default AudioButton