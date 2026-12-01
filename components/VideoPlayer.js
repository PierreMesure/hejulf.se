import "@videojs/react/video/skin.css";
import { Video, VideoPlayer as Player, VideoSkin } from "@videojs/react/video";

export default function VideoPlayer({ src }) {
  return (
    <Player>
      <VideoSkin className="aspect-video w-full">
        <Video src={src} autoPlay playsInline />
      </VideoSkin>
    </Player>
  );
}
