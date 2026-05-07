/**
     * Extracts a Set of valid Instagram usernames from raw text.
     * Rules:
     * - Remove lines containing "profile picture" (case-insensitive)
     * - Remove the header lines starting with "Following:" / "Followers:"
     * - Keep only lines that match Instagram username format: 
     *   only letters (a‑z or A‑Z), digits, underscores, and dots.
     */
    function parseUsernames(rawText) {
      const lines = rawText.split(/\r?\n/);
      const usernames = new Set();

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;

        // Skip the leading "Followers:" / "Following:" line
        if (/^(followers|following):\s*$/i.test(trimmed)) continue;

        // Ignore any line that mentions "profile picture"
        if (/profile picture/i.test(trimmed)) continue;

        // A valid Instagram username contains only a-z, A-Z, 0-9, underscore, dot
        if (/^[a-z0-9._]+$/.test(trimmed) || (name.endsWith('.'))) {
          usernames.add(trimmed);
        }
        // Everything else (display names, emojis, · separators, etc.) is silently dropped
      }
      return usernames;
    }

    function processLists() {
      const followersRaw = document.getElementById('followersInput').value;
      const followingRaw = document.getElementById('followingInput').value;

      if (!followersRaw.trim() || !followingRaw.trim()) {
        alert('Please paste both lists before comparing.');
        return;
      }

      const followers = parseUsernames(followersRaw);
      const following = parseUsernames(followingRaw);

      // Find users in following that are NOT in followers
      const notFollowedBack = [...following].filter(user => !followers.has(user));

      const resultDiv = document.getElementById('result');
      if (notFollowedBack.length === 0) {
        resultDiv.textContent = '🎉 Everyone you follow follows you back!';
      } else {
        resultDiv.textContent = notFollowedBack.join('\n');
      }
    }