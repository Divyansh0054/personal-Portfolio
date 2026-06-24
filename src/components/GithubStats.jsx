import { profile } from "../data/content";

export default function GithubStats() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <div className="glass rounded-2xl p-4 overflow-hidden">
        <img
          src={`https://github-readme-stats.vercel.app/api?username=${profile.githubUsername}&show_icons=true&hide_border=true&bg_color=00000000&title_color=FF7733&icon_color=FF7733&text_color=A1A1AA`}
          alt={`${profile.githubUsername} GitHub stats`}
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
      <div className="glass rounded-2xl p-4 overflow-hidden">
        <img
          src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.githubUsername}&layout=compact&hide_border=true&bg_color=00000000&title_color=FF7733&text_color=A1A1AA`}
          alt={`${profile.githubUsername} most used languages`}
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
