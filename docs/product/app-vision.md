# App vision

## Two apps

**Admin app (shelter staff, animal control officers)**
- Animal records, people records (adopters, owners, complainants, volunteers)
- Calls and complaints, dispatch, field visits, notes and photos
- Intake, medical, kennel, adoption, licensing

**Adopter app (new pet parents)**
- Care guides: grooming, diet, pest prevention (fleas, ticks, heartworm), training, first weeks home
- Vaccine records and reminders
- Pet registration / licensing help
- Pet insurance info (referrals; actually selling insurance needs a license)

## First adopter preview

`/adopters/` is a five-topic checklist for a fictional adopted dog named Pebble. Each topic is a question for the shelter or a veterinarian: food, grooming, parasite prevention, vaccine papers, and town registration. It does not name products or doses, does not sell insurance, and does not store answers. A shelter educator or veterinarian should review it before any step becomes a care instruction.

## Adoption paperwork sheet

`/adopters/paperwork/` is a printable sheet a shelter fills from the agreement it already uses. The lines cover which adoption, which papers go home, what the adopter brings, who signs, and what staff say out loud. It is not a contract. It sets no fee, no deadline, and no required-paper list, and it stores nothing. A shelter adoption counselor should try it against a real agreement before any line becomes a form field.

## Training notes

`/adopters/training/` is a printable sheet a family or counselor fills from what the shelter or foster already said. The lines cover who knows the animal, what they already do, what to practice first, what to leave alone, and who to ask. It is not a training program. It names no method and no tool, sets no session length, and does not require a class. It stores nothing. A counselor should try it with one real animal before any line becomes a lesson.

## Insurance notes

`/adopters/insurance/` is a printable sheet a family fills from what the shelter already said. It is not a policy, not a quote, and not a referral. It is not insurance advice. Whisker & Wrench does not sell pet insurance. The page names no company and sets no price. It stores nothing. Someone who already talks with families should try it before any line becomes a recommendation.

## Food notes

`/adopters/food/` is a printable sheet a family fills from what the shelter already said. It is not a feeding plan and not veterinary advice. The page names no food, sets no amount, and sets no schedule. It does not tell anyone to change food. It stores nothing. A shelter counselor or veterinarian should try it before any line becomes a feeding instruction.

## Grooming notes

`/adopters/grooming/` is a printable sheet a family fills from what the shelter already said. It is not a grooming guide and not veterinary advice. The page names no product and sets no schedule. It does not tell anyone to bathe, brush, or trim. It stores nothing. A shelter counselor, foster, or groomer should try it before any line becomes a grooming instruction.

## Field visit notes

`/software/field-visit/` is a printable sheet an officer fills from what they already do on a visit. It is not a case record and not a dispatch procedure. The page sets no required field, no custody rule, and no receiving location. It stores nothing. A field officer should try it before any line becomes a software field.

- Adoption paperwork and shelter contact

## Open questions

- **One app per shelter vs one shared app.** Apple generally rejects near-identical apps built from a template unless each organization submits it under its own developer account. Options:
  - White-label, each shelter publishes under its own account (Apple and Google offer nonprofit fee waivers).
  - One shared adopter app where users pick their shelter. Cheaper to maintain, and a family keeps all their records in one place even across shelters.
  - Verify the current App Store Review Guidelines before deciding.
- Build on / integrate with ASM, Shelterluv, PetPoint, or build our own backend?
- Offline support for field officers (low signal areas).
- Data privacy for people records and complaint/case data.
- Revenue: per-shelter subscription on a sliding scale, insurance referrals, sponsorships.
