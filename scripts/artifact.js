

function openArtifactScreen() {
	if (game.level >= 10) {
		document.getElementById("artifactScreen").style.left = "0"
		document.getElementById("ascensionScreen").style.left = "100%"
		document.getElementById("artifactChance").innerHTML = format(Decimal.mul(game.artifactChance, 100))
		document.getElementById("artifactBoost").innerHTML = format(game.artifactBoost)
		document.getElementById("artifactBoostCap").innerHTML = format(Decimal.mul(getUpgradeEffect("normal", 6), getUpgradeEffect("normal", 5)))
		document.getElementById("lastBoost").innerHTML = ""
	}
}

function closeArtifactScreen() {
	document.getElementById("artifactScreen").style.left = "100%"
}

function getArtifactGain(stack) {
    let gain = Decimal.pow(stack, getUpgradeEffect("normal", 22)).mul(getUpgradeEffect("normal", 12)).add(1)
    gain = gain.mul(getUpgradeEffect("reincarnation", 2));
    return gain;
}

function useArtifact(multi = 1) {
	let count = Decimal.mul(getUpgradeEffect("normal", 11), multi).min(game.artifacts);
	if (Decimal.gt(count, 0)) {
		game.artifacts = Decimal.sub(game.artifacts, count);
		game.artifactUsed = Decimal.add(game.artifactUsed, count);

		let multi = getUpgradeEffect("normal", 5);
		let maxBoost = getUpgradeEffect("normal", 6)
		let rand = Decimal.mul(1 / Math.random(), Decimal.sub(count, 1).mul(2).add(1).mul(Math.random())).pow(getUpgradeEffect("reincarnation", "15a"))
		let artifactBoost = 5 * Math.random() * (10 + rand)
		if (Decimal.gt(artifactBoost, Decimal.pow(maxBoost, 0.5))) artifactBoost = Decimal.pow(maxBoost, 0.5).mul(artifactBoost).pow(0.5)
		artifactBoost = Decimal.mul(getUpgradeEffect("normal", 19), game.artifactUsed).div(multi).add(artifactBoost);
		if (Decimal.gt(artifactBoost, maxBoost)) {
			if (getUpgradeEffect("reincarnation", 9)) {
				let strength = getUpgradeEffect("reincarnation", "9a");
				artifactBoost = Decimal.pow(maxBoost, strength).mul(artifactBoost).pow(1 - strength);
			} else {
				artifactBoost = maxBoost;
			}
		}
		artifactBoost = Decimal.mul(artifactBoost, multi);

		if (Decimal.gt(artifactBoost, game.artifactBoost)) {
			game.artifactBoost = artifactBoost
			document.getElementById("artifactBoost").innerHTML = format(game.artifactBoost)
			document.getElementById("lastBoost").style.color = "#8f8"
			document.getElementById("lastBoost").innerHTML = "Tool upgraded! (" + format(artifactBoost) + "%)"
			calculateDamage()
		}
		else {
			document.getElementById("lastBoost").style.color = "#bbb"
			document.getElementById("lastBoost").innerHTML = "Not strong enough... (" + format(artifactBoost) + "%)"
		}
		document.getElementById("gildingScreenArtifacts").innerHTML = format(game.artifacts)
	}
}