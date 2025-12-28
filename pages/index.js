
import { useEffect, useState } from "react";

const DISCORD_ID = "348679714677850114";

const FLAGS = {
  1: "staff",
  2: "partner",
  4: "hypesquad_events",
  64: "bravery",
  128: "brilliance",
  256: "balance",
  512: "early",
  131072: "dev"
};

function getBadges(user) {
  const badges = [];
  for (const flag in FLAGS) {
    if ((user.public_flags & flag) === Number(flag)) {
      badges.push(FLAGS[flag]);
    }
  }
  if (user.premium_type === 2) badges.push("nitro");
  return badges;
}

export default function Home() {
  const [d, setD] = useState(null);

  useEffect(() => {
    fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`)
      .then(r => r.json())
      .then(j => setD(j.data));
  }, []);

  if (!d) return null;

  const u = d.discord_user;
  const activity = d.activities?.find(a => a.type === 0);
  const badges = getBadges(u);

  return (
    <div className="bg">
      <div className="discord-card">
        <div className="top">
          <img className="avatar"
            src={`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=256`} />
          <span className={`status ${d.discord_status}`} />
        </div>

        <div className="username">
          <span>&lt; {u.username} &gt;</span>
          <div className="badges">
            {badges.map(b => (
              <img key={b} src={`/badges/${b}.svg`} />
            ))}
          </div>
        </div>

        <p className="bio">
          All animals are equal but some animals are more equal than others
        </p>

        <span className="location">📍 Morocco</span>

        {activity && (
          <div className="activity">
            <strong>CURRENTLY PLAYING</strong>
            <p>{activity.name}</p>
            <small>{activity.details || "Idling"}</small>
          </div>
        )}
      </div>
    </div>
  );
}
