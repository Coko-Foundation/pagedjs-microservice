module.exports = {
  branches: ['main'],
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        releaseRules: [
          {
            type: 'revert',
            release: 'patch',
          },
          {
            type: 'refactor',
            release: 'minor',
          },
          {
            type: 'chore',
            release: 'minor',
          },
        ],
      },
    ],
    '@semantic-release/release-notes-generator',
    '@semantic-release/changelog',
    '@semantic-release/git',
    [
      '@semantic-release/exec',
      {
        prepareCmd: 'docker build -t cokoapps/pagedjs:${nextRelease.version} .',
        publishCmd: 'docker push cokoapps/pagedjs:${nextRelease.version}',
      },
    ],
  ],
}
