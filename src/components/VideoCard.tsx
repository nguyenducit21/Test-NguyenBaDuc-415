"use client";

import { useRef, useState } from "react";
import { Video } from "@/types/video";
import ActionButtons from "./ActionButtons";
import useAutoPlay from "@/hooks/useAutoPlay";

type VideoCardProps = {
    video: Video;
};

export default function VideoCard({ video, }: VideoCardProps) {

    const [isPlaying, setIsPlaying] = useState(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    useAutoPlay(videoRef);

    const handleToggleVideo = () => {
        if (!videoRef.current) return;

        if (videoRef.current.paused) {
            videoRef.current.play().catch(() => { });
        } else {
            videoRef.current.pause();
        }
    };

    return (
        <div className="video-card" >
            <video
                ref={videoRef}
                src={video.videoUrl}
                muted
                loop
                playsInline
                onClick={handleToggleVideo}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />

            {!isPlaying && (
                <div className="play-icon">▶</div>
            )}

            <div className="video-info">
                <h3>{video.authorName}</h3>
                <p>{video.description}</p>
            </div>
            <ActionButtons likesCount={video.likesCount} />
        </div>
    );
}