function processLists() {
	const followersRaw = document.getElementById('followersInput').value;
	const followingRaw = document.getElementById('followingInput').value;

	// presence check
  if (!followersRaw.trim() || !followingRaw.trim()) {
		alert('Please paste both lists before comparing.');
		return;
	}

	// clean lists
	const followers = parseUsernames(followersRaw);
	const following = parseUsernames(followingRaw);

	// Find people in following that are not in followers
	const notFollowedBack = [...following].filter(user => !followers.has(user));

	const resultDiv = document.getElementById('result');
	if (notFollowedBack.length === 0) {
		resultDiv.textContent = '🎉 Everyone you follow follows you back!';
	} else {
		resultDiv.textContent = notFollowedBack.join('\n');
	}
}

function parseUsernames(rawText) {
	const lines = rawText.split(/\r?\n/);
	const usernames = new Set();
	let lastAdded = '';  // to track the previously added username

	for (const line of lines) {
		const trimmed = line.trim();
		if (!trimmed) continue;

		// Skip the leading "Followers:" / "Following:" line
		if (/^(followers|following):\s*$/i.test(trimmed)) continue;

		// Ignore any line that mentions "profile picture"
		if (/profile picture/i.test(trimmed)) continue;

		// Valid Instagram username: only lowercase a-z, 0-9, underscore, dot
		// but does not end with a dot
		if (/^[a-z0-9._]+$/.test(trimmed) && !trimmed.endsWith('.')) {
			// skip line if this is a substring of the previously added username
			if (lastAdded && lastAdded.includes(trimmed)) {
				continue;
			}

			usernames.add(trimmed);
			lastAdded = trimmed;  // update tracker
		}
	}
	return usernames;
}