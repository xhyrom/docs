import { repos } from "@/lib/repos.generated";

function RepoRows({ owner }: { owner: string }) {
  const list = repos.filter((repo) => repo.owner === owner);
  return (
    <div className="pixel-table-wrap">
      <table className="pixel-table">
        <thead>
          <tr>
            <th>Repository</th>
            <th>Description</th>
            <th>Language</th>
            <th>Stars</th>
          </tr>
        </thead>
        <tbody>
          {list.map((repo) => (
            <tr key={`${repo.owner}/${repo.name}`}>
              <td>
                <a href={repo.url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a>
                {repo.fork && <span className="pixel-chip">fork</span>}
                {repo.archived && <span className="pixel-chip">archived</span>}
              </td>
              <td>
                {repo.description || "—"}
                {repo.homepage && (
                  <>
                    {" "}
                    <a href={repo.homepage} target="_blank" rel="noreferrer">
                      site
                    </a>
                  </>
                )}
              </td>
              <td>{repo.language || "—"}</td>
              <td className="pixel-table__num">{repo.stars}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RepoTable({ owner }: { owner?: string }) {
  if (owner) return <RepoRows owner={owner} />;
  return (
    <>
      <h3>github.com/xhyrom</h3>
      <RepoRows owner="xhyrom" />
      <h3>github.com/xhyrom-utils</h3>
      <RepoRows owner="xhyrom-utils" />
    </>
  );
}

export function RepoStats() {
  const main = repos.filter((repo) => repo.owner === "xhyrom").length;
  const utils = repos.filter((repo) => repo.owner === "xhyrom-utils").length;
  const stars = repos.reduce((sum, repo) => sum + repo.stars, 0);
  return (
    <div className="pixel-stats">
      <div className="pixel-stat">
        <span className="pixel-stat__value">{main}</span>
        <span className="pixel-stat__label">xhyrom repos</span>
      </div>
      <div className="pixel-stat">
        <span className="pixel-stat__value">{utils}</span>
        <span className="pixel-stat__label">xhyrom-utils repos</span>
      </div>
      <div className="pixel-stat">
        <span className="pixel-stat__value">{stars}</span>
        <span className="pixel-stat__label">GitHub stars</span>
      </div>
    </div>
  );
}
