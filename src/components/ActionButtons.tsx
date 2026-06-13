"use client";

import { useState } from "react";

type Props = { likesCount: number; };
import { FaHeart } from "react-icons/fa";
import { FaCommentDots } from "react-icons/fa";
import { FaShare } from "react-icons/fa";

export default function ActionButtons({ likesCount }: Props) {
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(likesCount);

    const handleLike = () => {
        if (liked) {
            setLikes(prev => prev - 1);
        } else {
            setLikes(prev => prev + 1);
        }

        setLiked(!liked);
    };

    return (
        <div className="action-buttons">
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    handleLike();
                }}
                className={liked ? "liked" : ""}>
                <FaHeart />
                <span>{likes}</span>
            </button>
            <button onClick={(e) => e.stopPropagation()}><FaCommentDots /></button>

            <button onClick={(e) => e.stopPropagation()}><FaShare /></button>
        </div>
    );
}