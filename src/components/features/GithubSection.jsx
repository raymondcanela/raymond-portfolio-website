import React from 'react';
import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import CONFIG from '../../data/config';

import Icon from '../common/Icon';
import SectionHeading from '../common/SectionHeading';
import GithubStreak from './GithubStreak';

// Loads and displays public GitHub profile, repository, and activity information.
function GithubSection() {
  const [profile, setProfile] =
    useState(null);

  const [events, setEvents] =
    useState([]);

  const [repos, setRepos] =
    useState([]);

  const [error, setError] =
    useState(false);

  const configured =
    CONFIG.github &&
    !CONFIG.github.startsWith('YOUR_');

  useEffect(() => {
    if (!configured) return;

    // Requests GitHub data and updates the section when the requests finish.
    const loadGithub = async () => {
      try {
        const [
          profileResponse,
          eventsResponse,
          reposResponse,
        ] = await Promise.all([
          fetch(
            `https://api.github.com/users/${CONFIG.github}`
          ).then((response) => {
            if (!response.ok) {
              throw new Error();
            }

            return response.json();
          }),

          fetch(
            `https://api.github.com/users/${CONFIG.github}/events/public?per_page=12`
          ).then((response) => {
            if (!response.ok) {
              throw new Error();
            }

            return response.json();
          }),

          fetch(
            `https://api.github.com/users/${CONFIG.github}/repos?sort=updated&per_page=6`
          ).then((response) => {
            if (!response.ok) {
              throw new Error();
            }

            return response.json();
          }),
        ]);

        setProfile(profileResponse);
        setEvents(eventsResponse);
        setRepos(reposResponse);
        setError(false);
      } catch {
        setError(true);
      }
    };

    loadGithub();
  }, [configured]);

  const activity = useMemo(() => {
    const eventMap = {
      PushEvent: [
        'commit',
        'commit',
      ],
      PullRequestEvent: [
        'pull request',
        'pr',
      ],
      IssuesEvent: [
        'issue',
        'issue',
      ],
      CreateEvent: [
        'created repository',
        'github',
      ],
      ForkEvent: [
        'forked repository',
        'fork',
      ],
      WatchEvent: [
        'starred repository',
        'star',
      ],
    };

    return events
      .slice(0, 8)
      .map((event) => {
        const [
          label,
          icon,
        ] =
          eventMap[event.type] || [
            'activity',
            'commit',
          ];

        return {
          ...event,
          label,
          icon,
        };
      });
  }, [events]);

  return (
    <section
      id="github"
      className="section github-section"
    >
      <SectionHeading
        number="06"
        title="github activity"
        action={
          configured ? (
            <a
              href={CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              open github
              <Icon
                name="arrow"
                size={13}
              />
            </a>
          ) : null
        }
      />

      {!configured && (
        <div className="github-setup">
          <div>
            <Icon
              name="github"
              size={20}
            />

            <strong>
              Connect your GitHub profile
            </strong>
          </div>

          <p>
            Open{' '}
            <code>
              src/data/config.js
            </code>{' '}
            and replace{' '}
            <code>
              YOUR_GITHUB_USERNAME
            </code>{' '}
            in <code>CONFIG</code>.
            Public repositories, profile
            stats, and recent activity
            will load automatically.
          </p>
        </div>
      )}

      {configured && error && (
        <div className="github-setup">
          <strong>
            GitHub data couldn't be loaded.
          </strong>

          <p>
            Check the username or try
            again later. The rest of the
            portfolio remains fully
            functional.
          </p>
        </div>
      )}

      {configured && !error && (
        <>
          <div className="github-topline">
            <div className="github-profile">
              {profile?.avatar_url && (
                <img
                  src={profile.avatar_url}
                  alt=""
                />
              )}

              <div>
                <strong>
                  {profile?.name ||
                    CONFIG.github}
                </strong>

                <span>
                  @{CONFIG.github}
                </span>
              </div>
            </div>

            <div className="github-stats">
              <span>
                <b>
                  {profile?.public_repos ??
                    '—'}
                </b>{' '}
                repos
              </span>

              <span>
                <b>
                  {profile?.followers ??
                    '—'}
                </b>{' '}
                followers
              </span>

              <span>
                <b>
                  {profile?.following ??
                    '—'}
                </b>{' '}
                following
              </span>
            </div>
          </div>

          <GithubStreak />

          <div className="github-grid">
            <div className="activity-list">
              <div className="mini-heading">
                RECENT ACTIVITY
              </div>

              {activity.length ? (
                activity.map(
                  (item, index) => (
                    <a
                      className="activity-row"
                      key={`${item.id}-${index}`}
                      href={
                        item.repo?.html_url ||
                        CONFIG.githubUrl
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon
                        name={item.icon}
                        size={16}
                      />

                      <span>
                        {item.label}
                        {' '}
                        <b>
                          {item.repo?.name}
                        </b>
                      </span>

                      <time>
                        {new Date(
                          item.created_at
                        ).toLocaleDateString(
                          undefined,
                          {
                            month: 'short',
                            day: 'numeric',
                          }
                        )}
                      </time>
                    </a>
                  )
                )
              ) : (
                <p className="muted">
                  No recent public activity.
                </p>
              )}
            </div>

            <div className="repo-list">
              <div className="mini-heading">
                RECENT REPOSITORIES
              </div>

              {repos.map((repo) => (
                <a
                  className="repo-row"
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <strong>
                      {repo.name}
                    </strong>

                    <span>
                      {repo.description ||
                        'No description'}
                    </span>
                  </div>

                  <span className="repo-meta">
                    {repo.language ||
                      'Code'}{' '}
                    · ★{' '}
                    {repo.stargazers_count}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default GithubSection;
