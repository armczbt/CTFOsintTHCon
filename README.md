# Intrusion alert at THCity Hospital !

## Intro

- **Title**: Intrusion alert at THCity Hospital !
- **Requires**: /
- **Description**:

  You wake up this morning, and as the CISO of THCity Hospital, you check your emails.

  Trouble! Last night, the hospital was the victim of an attack, and ransomware was deployed on all the hospital's machines.

  Your goal now is to find out who could have done this, why, how, and where to find the criminals.

  Validate the flag by typing YES if you're ready.

- **File**: /
- **Flag format**: THCON{NO}
- **Flag**: THCON{YES}

## Step 1

- **Title**: Better to sort your emails!
- **Requires**: Step0
- **Description**:

  You come across a lot of unfiltered emails, and you have to find the important information in all this clutter.

  You need to find the most important files and find a clue as to the attacker's name!

- **File**: the inbox website
- **Hint 1** : The hacker probably came to the hospital...
- **Hint 2 (big hint)** Visitors always seem to be linked to the patient they come to see
- **Flag Format**: THCON{Name_Surname}
- **Flag**: THCON{Name_Surname}

## Step 2

- **Title**: A strange man…
- **Requires**: Step1
- **Description**:

  That's it! We have a name!

  Let's dig deeper...

  It would be good to find out if he acted alone or with others. Perhaps you can find the name or the pseudonym of one of his accomplices?

- **File**: /
- **Flag Format**: THCON{@username}
- **Flag**: THCON{@zenmmth}

## Step 3

- **Title**: Is this secure?
- **Requires**: Step2
- **Description**:

  You find a strange man who seems to be close to the suspect.

  The suspect seems to have a website... Let's find its URL ! It's probably written somewhere...

- **File**: /
- **Hint 1** : Which cipher do you know that could use a key?
- **Hint 2 (big hint)** : Have you tried the vigenere code with its country of birth?
- **Flag Format**: THCON{url.fr.de.url}
- **Flag**: THCON{m4mmothslair.ctf.thcon.party}

## Step 4

- **Title**: Sound engineer
- **Requires**: Step3
- **Description**:

  You come across audio messages between Zen M4mmoth and his team.

  You then learn more about their plan.

  They nevertheless mention a secret hideout; you need to know where it is to catch their team!

- **File**: /
- **Hint 0.5** : GeoMeet's instructions state that the meeting point will be taken with the real-time locations of the 3 participants, where are they when the audios were recorded ?
- **Hint 1** : Listen carefully, can't you hear other voices or sounds in the background?
- **Hint 1.5** : You now have 3 locations, what can you do with it ? 
- **Hint 2 (big hint)** : Have you thought about taking the center of this triangle ? 
- **Flag Format**: THCON{36.765-15.987}
- **Flag**: THCON{46.077-2.931}

## Step 5

- **Title**: Secure meeting
- **Requires**: Step4
- **Description**:

    When you get there, you'll find this photo with an inscription that reads: ‘To go back, remember the leaning chapel tower located in the Var we visited in 2018, and tell me the colour of the old man's cap’.

    You're almost there! Doesn't a chapel ring a bell? 

- **File**: photo.jpeg
- **Hint 1** : The chapel is high, isn't it?
- **Hint 2** : Once we've found the place, we'll need a viewpoint from the observatory in 2018, so how do we find that?
- **Flag format**: THCON{36.765-15.987_Blue}
- **Flag**: THCON{43.185-5.805_Red}

## Side Quest

- **Title**: Is this person really just walking?
- **Requires**: Step2
- **Description**:

  During your research, you might find other persons linked to the network. Can you find the username of the damaging malware’s developer as well as the city he is living in so the Special Forces can ask him some questions?

- **File**: /
- **Flag format**: THCON{@username_Saint-Etienne}
- **Flag**: THCON{@thenetworkwalker_La-Turbie}
