export function memoryTags(state) {
  const tags = [];
  if (state.memory.sawPoster) tags.push('1968 POSTER');
  if (state.memory.repairedLathe) tags.push('LATHE FIXED');
  if (state.memory.warmedOskar) tags.push('ESPRESSO');
  if (state.memory.foundDedication) tags.push('SKYLIGHT NOTE');
  return tags;
}

export function buildOskarDialogue(state) {
  const { rpm, memory, flags, inventory } = state;
  const hasEspresso = inventory.includes('hot_espresso');

  let line = '';
  if (rpm === 33) {
    if (memory.repairedLathe) {
      line = "Nadia, I heard that '74 lathe roar through the groove! Check the radiator grate before we pack up.";
    } else if (memory.sawPoster) {
      line = "Ah, you spotted the Blue Alley '68 quartet poster — my horn still smells like rain and espresso.";
    } else {
      line = "Welcome to '68, kid. That espresso siphon is boiling fresh, and the cabinet key sits on the radiator.";
    }
  } else if (rpm === 45) {
    if (memory.warmedOskar && memory.repairedLathe) {
      line = "You warmed my '99 bones and rebuilt the lathe! Check the '74 Vault Amp to stamp Gold #45.";
    } else if (memory.repairedLathe) {
      line = "That Ruby Stylus hums like '74 gold! Grab Copper Wire here and visit me in 78 RPM when you're ready.";
    } else if (memory.sawPoster) {
      line = "Blue Alley nights taught us: one wire from '74, one brass key from '68, and the lathe wakes up.";
    } else {
      line = "Peak pressing noon, 1974. Copper Wire sits on the LP shelf, and the Reel Vault is right next door.";
    }
  } else {
    if (flags.tookReel) {
      line = memory.foundDedication
        ? "You found my skylight note, Nadia. Splice that Torn Reel in the Vault and finish our 45."
        : "Take good care of my '99 horn reel, Nadia. Archival tape in '74 Vault will mend its tear.";
    } else if (hasEspresso) {
      line = "Is that fresh '68 steam I smell?! Hand me that Hot Espresso and the '99 horn reel is yours.";
    } else {
      line = "Midnight '99... too cold to pull my last horn reel from the case. If only I had hot '68 espresso.";
    }
  }

  const choices = [];
  if (rpm === 78 && hasEspresso && !flags.tookReel) {
    choices.push({
      id: 'give_espresso',
      label: 'A · Give Hot Espresso for the \'99 Horn Reel',
      tone: 'accent',
    });
  }
  if (memory.sawPoster) {
    choices.push({
      id: 'ask_quartet',
      label: `${choices.length === 0 ? 'A' : 'B'} · Ask about the '68 Blue Alley Quartet`,
      tone: 'normal',
    });
  } else {
    choices.push({
      id: 'ask_lathe',
      label: `${choices.length === 0 ? 'A' : 'B'} · Ask how to press all 3 tracks`,
      tone: 'normal',
    });
  }
  choices.push({
    id: 'close_talk',
    label: `${String.fromCharCode(65 + choices.length)} · Back to studio`,
    tone: 'subtle',
  });

  return { speaker: 'OSKAR', line, choices };
}

export function buildFinaleDialogue() {
  return {
    speaker: 'OSKAR',
    line: 'All three masters are ready! Which speed seals the final Studio 45 side?',
    choices: [
      { id: 'cut_45', label: 'A · Press at 45 RPM — Warm Golden Cut', tone: 'accent' },
      { id: 'cut_33', label: 'B · Press at 33 RPM — Deep Dusk Keepsake', tone: 'normal' },
    ],
  };
}

export function computeEnding(state, cutChoice) {
  const count =
    (state.memory.sawPoster ? 1 : 0) +
    (state.memory.repairedLathe ? 1 : 0) +
    (state.memory.warmedOskar ? 1 : 0) +
    (state.memory.foundDedication ? 1 : 0);

  if (count === 4 && cutChoice === 'cut_45') {
    return {
      id: 'golden',
      title: 'GOLDEN B-SIDE ENDING',
      quote: '"Nadia, you bridged 31 years in a single groove. Every track remembers who played it."',
    };
  }
  if (count >= 3) {
    return {
      id: 'reprise',
      title: 'WARM REPRISE ENDING',
      quote: '"Listen to that needle sing — three decades spinning in harmony under one roof."',
    };
  }
  return {
    id: 'midnight',
    title: 'MIDNIGHT PRESSING ENDING',
    quote: '"The master lacquer is cut clean and sealed. Studio 45 stays on the air tonight."',
  };
}

export function currentObjectiveHint(state) {
  if (state.tracksCut >= 3) return 'Pressing #45 complete!';
  const inv = state.inventory;
  if (!state.memory.repairedLathe) {
    if (inv.includes('lathe_head')) return 'Use Lathe Head on Brass Lathe';
    if (inv.includes('ruby_stylus') && inv.includes('copper_wire')) return 'Combine Stylus + Wire';
    if (!state.flags.tookKey) return 'Shift 33 RPM: take Brass Key';
    if (!state.flags.tookStylus) return 'Unlock Cabinet in 33/45 RPM';
    return 'Shift 45 RPM: take Copper Wire';
  }
  if (!state.memory.cutHorn) {
    if (inv.includes('master_reel')) return 'Use Master Reel on Lathe';
    if (inv.includes('torn_reel') && inv.includes('splicing_tape')) return 'Combine Reel + Tape!';
    if (!state.flags.tookEspresso) return 'Shift 33 RPM: brew Espresso';
    if (!state.flags.tookReel) return 'Give Espresso to Oskar at 78';
    return 'In 45 Vault: take Splicing Tape';
  }
  if (inv.includes('gold_stamp')) return 'Use Gold Stamp on Brass Lathe';
  if (!state.flags.tookWax) return 'In 33 Vault: take Fresh Wax';
  if (!state.flags.ampWarmed) return 'In 45 Vault: flip Tube Amp ON';
  return 'In 45 Vault: stamp Wax on Press';
}
