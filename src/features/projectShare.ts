export const MAX_PROJECT_LINK_LENGTH = 8000;
const PROJECT_HASH_PREFIX = '#project=';

type ProjectWithData = {
  data: { samples: unknown[] };
};

export const createProjectLink = <T extends ProjectWithData>(pageUrl: string, project: T): string | null => {
  const url = new URL(pageUrl);
  url.hash = '';
  const link = `${url.href}${PROJECT_HASH_PREFIX}${encodeURIComponent(JSON.stringify({ version: 1, dataOmitted: false, project }))}`;
  return link.length <= MAX_PROJECT_LINK_LENGTH ? link : null;
};

export const parseProjectLink = (hash: string): { project: unknown; dataOmitted: boolean } | null => {
  if (!hash.startsWith(PROJECT_HASH_PREFIX)) return null;
  const payload: unknown = JSON.parse(decodeURIComponent(hash.slice(PROJECT_HASH_PREFIX.length)));
  if (!payload || typeof payload !== 'object' || !('version' in payload) || payload.version !== 1
      || !('dataOmitted' in payload) || typeof payload.dataOmitted !== 'boolean'
      || !('project' in payload) || !payload.project || typeof payload.project !== 'object') {
    throw new Error('Invalid or unsupported project link.');
  }
  return { project: payload.project, dataOmitted: payload.dataOmitted };
};
