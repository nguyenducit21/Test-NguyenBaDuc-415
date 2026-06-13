import { Video } from "@/types/video";

const video1 = 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4'
export const videos: Video[] = [
    {
        id: 1,
        videoUrl: video1,
        authorName: "Nguyen Van A",
        description: "Beautiful garden",
        likesCount: 100,
    },
    {
        id: 2,
        videoUrl: "https://samplelib.com/mp4/sample-15s-720p.mp4",
        authorName: "Tran Thi B",
        description: "Park",
        likesCount: 200,
    },
    {
        id: 3,
        videoUrl: "https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4",
        authorName: "Le Van C",
        description: "Gaming",
        likesCount: 300,
    },
];