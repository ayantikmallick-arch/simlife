import { GameState, FamilyMember, MCQQuestion, LifeEvent } from './types';
import { getRandomMaleName, getRandomFemaleName, DEATH_CAUSES, JOBS, UNIVERSITY_MAJORS, HIGH_SCHOOL_MCQ, UNI_MCQ, RANDOM_EVENTS, RandomEvent } from './constants';

export type GameAction = 
  | { type: 'START_GAME'; payload: { name: string; gender: 'male' | 'female' } }
  | { type: 'NEXT_YEAR' }
  | { type: 'CLOSE_YEAR_SUMMARY' }
  | { type: 'VISIT_DOCTOR' }
  | { type: 'GO_OUT' }
  | { type: 'EXERCISE' }
  | { type: 'BUY_ASSET'; payload: { type: 'house' | 'car' | 'investment'; cost: number; name: string } }
  | { type: 'SPEND_TIME_FAMILY'; payload: { id: string } }
  | { type: 'GIFT_FAMILY'; payload: { id: string; cost: number } }
  | { type: 'FUNERAL_FAMILY'; payload: { id: string; cost: number; type: string } }
  | { type: 'START_DATING'; payload: { partner: any } }
  | { type: 'SPEND_TIME_PARTNER' }
  | { type: 'GIFT_PARTNER'; payload: { cost: number } }
  | { type: 'BREAK_UP' }
  | { type: 'PROPOSE'; payload: { ringCost: number; successChance: number } }
  | { type: 'GET_MARRIED'; payload: { weddingCost: number; honeymoonCost: number; weddingType: string; location: string } }
  | { type: 'TRY_FOR_BABY' }
  | { type: 'ADOPT_BABY'; payload: { cost: number } }
  | { type: 'ADOPT_PET'; payload: { species: string; name: string; cost: number } }
  | { type: 'APPLY_JOB'; payload: { jobId: string } }
  | { type: 'QUIT_JOB' }
  | { type: 'ASK_PROMOTION' }
  | { type: 'START_UNIVERSITY'; payload: { subject: string; paymentMethod: 'parents' | 'loan' | 'cash'; cost: number; parentSuccess?: boolean } }
  | { type: 'STUDY' }
  | { type: 'ANSWER_MCQ'; payload: { correct: boolean } }
  | { type: 'CLOSE_MCQ' }
  | { type: 'RESET_GAME' };

const generateId = () => Math.random().toString(36).substr(2, 9);

function addEvent(state: GameState, description: string, category: LifeEvent['category'], icon: string): GameState {
  const event: LifeEvent = {
    id: generateId(),
    year: new Date().getFullYear() + state.character.age,
    age: state.character.age,
    description,
    category,
    icon
  };
  return {
    ...state,
    events: [event, ...state.events],
    yearSummary: [...state.yearSummary, event]
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const { name, gender } = action.payload;
      const parents: FamilyMember[] = [
        { id: generateId(), name: getRandomMaleName(), relation: 'father', age: 25 + Math.floor(Math.random() * 10), isAlive: true, relationship: 80, timeSpentThisYear: 1 },
        { id: generateId(), name: getRandomFemaleName(), relation: 'mother', age: 22 + Math.floor(Math.random() * 10), isAlive: true, relationship: 85, timeSpentThisYear: 1 }
      ];
      const siblings: FamilyMember[] = [];
      const numSiblings = Math.floor(Math.random() * 3);
      for (let i = 0; i < numSiblings; i++) {
        const isMale = Math.random() > 0.5;
        siblings.push({
          id: generateId(),
          name: isMale ? getRandomMaleName() : getRandomFemaleName(),
          relation: isMale ? 'brother' : 'sister',
          age: Math.floor(Math.random() * 10),
          isAlive: true,
          relationship: 70,
          timeSpentThisYear: 1
        });
      }

      const initialState: GameState = {
        character: {
          name,
          age: 0,
          gender,
          gpa: 0,
          health: 100,
          happiness: 100,
          money: 0,
          isAlive: true,
        },
        education: { stage: 'none', yearsCompleted: 0, gpaHistory: [] },
        career: { jobHistory: [], yearsAtJob: 0 },
        relationships: { parents, siblings, children: [], pets: [] },
        assets: [],
        events: [],
        yearSummary: [],
        showYearSummary: false
      };
      
      return addEvent(initialState, `I was born! My name is ${name}.`, 'life', '👶');
    }

    case 'NEXT_YEAR': {
      if (!state.character.isAlive) return state;

      let newState = { ...state, yearSummary: [], showYearSummary: true };
      let { character, relationships, education, career } = newState;
      
      character.age += 1;

      // Relationship decay — apply BEFORE resetting timeSpentThisYear so we use last year's flags
      const decayCloseness = (p: FamilyMember) => {
        if (p.isAlive && p.timeSpentThisYear === 0) {
          p.relationship = Math.max(0, p.relationship - Math.floor(Math.random() * 10 + 10));
        }
      };
      relationships.parents.forEach(decayCloseness);
      relationships.siblings.forEach(decayCloseness);

      if (relationships.partner && relationships.partner.timeSpentThisYear === 0) {
        relationships.partner.relationship = Math.max(0, relationships.partner.relationship - Math.floor(Math.random() * 15 + 10));
        if (relationships.partner.relationship < 20 && Math.random() > 0.5) {
          newState = addEvent(newState, `${relationships.partner.name} broke up with me.`, 'relationship', '💔');
          relationships.partner = undefined;
          character.happiness -= 40;
        }
      }

      // Now reset time-spent flags for the new year
      relationships.parents.forEach(p => { p.timeSpentThisYear = 0; });
      relationships.siblings.forEach(s => { s.timeSpentThisYear = 0; });
      relationships.children.forEach(c => { c.age += 1; });
      relationships.pets.forEach(p => { if (p.isAlive) p.age += 1; });
      if (relationships.partner) {
        relationships.partner.age += 1;
        relationships.partner.timeSpentThisYear = 0;
      }

      // Health & Death
      if (character.age > 50) {
        character.health -= Math.floor(Math.random() * 3);
      }
      if (character.age > 70) {
        character.health -= Math.floor(Math.random() * 5);
      }
      
      if (character.health <= 0 || (character.age > 80 && Math.random() < 0.05 * (character.age - 80))) {
        character.isAlive = false;
        character.health = 0;
        character.causeOfDeath = DEATH_CAUSES[Math.floor(Math.random() * DEATH_CAUSES.length)];
        return newState; // End game
      }

      // Income
      if (career.currentJob) {
        career.yearsAtJob += 1;
        character.money += career.currentJob.salary;
      }

      // Education & Loans
      if (education.loan) {
        const interest = education.loan.amount * education.loan.interestRate;
        education.loan.amount += interest;
        
        // Auto pay if we have money
        if (character.money > 0) {
          const payment = Math.min(character.money, education.loan.amount, 10000); // Pay up to 10k/yr
          character.money -= payment;
          education.loan.amount -= payment;
          if (education.loan.amount <= 0) {
            education.loan = undefined;
            newState = addEvent(newState, `I paid off my student loans!`, 'finance', '🎉');
          }
        }
      }

      // Education progression
      if (character.age >= 5 && character.age <= 11 && education.stage === 'none') {
        education.stage = 'elementary';
        newState = addEvent(newState, `Started elementary school.`, 'education', '🎒');
      } else if (character.age === 12 && education.stage === 'elementary') {
        education.stage = 'middle';
        newState = addEvent(newState, `Started middle school.`, 'education', '🏫');
      } else if (character.age === 15 && education.stage === 'middle') {
        education.stage = 'high';
        character.gpa = 3.0; // Start high school with 3.0
        newState = addEvent(newState, `Started high school.`, 'education', '📚');
      } else if (character.age === 18 && education.stage === 'high') {
        education.stage = 'none';
        newState = addEvent(newState, `Graduated high school!`, 'education', '🎓');
      }

      if (education.stage === 'university') {
        education.yearsCompleted += 1;
        const majorInfo = UNIVERSITY_MAJORS.find((m: any) => m.id === education.subject);
        if (majorInfo && education.yearsCompleted >= majorInfo.years) {
          education.stage = 'graduated';
          newState = addEvent(newState, `Graduated university with a degree in ${education.subject}!`, 'education', '🎓');
        }
      }

      // If the player didn't study this year, GPA drifts down slightly
      if ((education.stage === 'high' || education.stage === 'university') && !education.studiedThisYear) {
        character.gpa = Math.max(0, character.gpa - 0.1);
        newState = addEvent(newState, `I didn't study this year and my grades slipped a bit.`, 'education', '📉');
      }

      // Reset study flag for the new year — MCQ no longer auto-fires
      education.studiedThisYear = false;
      newState.mcqState = undefined;

      // Family deaths
      relationships.parents.forEach(p => {
        if (p.isAlive && p.age > 65) {
          if (Math.random() < 0.05 + (p.age - 65) * 0.01) {
            p.isAlive = false;
            p.causeOfDeath = DEATH_CAUSES[Math.floor(Math.random() * DEATH_CAUSES.length)];
            newState = addEvent(newState, `My ${p.relation} ${p.name} died at age ${p.age}.`, 'family', '💀');
            character.happiness -= 50;
          }
        }
        if (p.isAlive) p.age += 1;
      });

      relationships.siblings.forEach(s => {
        if (s.isAlive && Math.random() < 0.005) {
          s.isAlive = false;
          s.causeOfDeath = DEATH_CAUSES[Math.floor(Math.random() * DEATH_CAUSES.length)];
          newState = addEvent(newState, `My ${s.relation} ${s.name} died tragically at age ${s.age}.`, 'family', '💀');
          character.happiness -= 40;
        }
        if (s.isAlive) s.age += 1;
      });

      // Pet deaths
      relationships.pets.forEach(p => {
        if (p.isAlive && p.age > 10) {
          if (Math.random() < 0.2 + (p.age - 10) * 0.1) {
            p.isAlive = false;
            newState = addEvent(newState, `My pet ${p.species} ${p.name} passed away at age ${p.age}.`, 'family', '🐾');
            character.happiness -= 30;
          }
        }
      });

      // ── Rich random life events ──────────────────────────────────────────
      // Filter the pool to events that fit this character's current situation
      const eligible = RANDOM_EVENTS.filter((e: RandomEvent) => {
        if (e.minAge !== undefined && character.age < e.minAge) return false;
        if (e.maxAge !== undefined && character.age > e.maxAge) return false;
        if (e.requiresJob && !career.currentJob) return false;
        if (e.requiresMoney !== undefined && character.money < e.requiresMoney) return false;
        if (e.requiresPartner && !relationships.partner) return false;
        if (e.requiresChild && relationships.children.filter(c => c.isAlive).length === 0) return false;
        return true;
      });

      // Shuffle eligible pool
      const shuffledEvents = [...eligible].sort(() => 0.5 - Math.random());

      // Guarantee at least 1 event, up to 3 (weighted toward 1–2)
      const eventCount = Math.random() < 0.55 ? 1 : Math.random() < 0.75 ? 2 : 3;
      const pickedEvents = shuffledEvents.slice(0, Math.min(eventCount, shuffledEvents.length));

      for (const ev of pickedEvents) {
        if (ev.health)    character.health    = Math.max(0, Math.min(100, character.health    + ev.health));
        if (ev.happiness) character.happiness = Math.max(0, Math.min(100, character.happiness + ev.happiness));
        if (ev.money)     character.money     = Math.max(0, character.money + ev.money);
        newState = addEvent(newState, ev.desc, ev.cat, ev.icon);
      }

      character.happiness = Math.max(0, Math.min(100, character.happiness));
      character.health = Math.max(0, Math.min(100, character.health));

      return newState;
    }

    case 'CLOSE_YEAR_SUMMARY':
      return { ...state, showYearSummary: false };

    case 'CLOSE_MCQ':
      return { ...state, mcqState: undefined };

    case 'STUDY': {
      // Only allowed while in high school or university
      const { education, character } = state;
      if (education.stage !== 'high' && education.stage !== 'university') return state;
      if (education.studiedThisYear) return state; // already studied this year

      const possibleQs: MCQQuestion[] = education.stage === 'high'
        ? HIGH_SCHOOL_MCQ
        : ((UNI_MCQ as Record<string, MCQQuestion[]>)[education.subject || 'Default'] || (UNI_MCQ as Record<string, MCQQuestion[]>)['Default'] || HIGH_SCHOOL_MCQ);
      const shuffled = [...possibleQs].sort(() => 0.5 - Math.random());
      return {
        ...state,
        mcqState: {
          questions: shuffled.slice(0, 5),
          currentQuestionIndex: 0,
          correctAnswers: 0,
          isActive: true
        }
      };
    }

    case 'ANSWER_MCQ': {
      if (!state.mcqState) return state;
      const { correct } = action.payload;
      const newMcq = { ...state.mcqState };
      if (correct) newMcq.correctAnswers += 1;
      newMcq.currentQuestionIndex += 1;

      let newGpa = state.character.gpa;
      let newEducation = { ...state.education };
      let newChar = { ...state.character };

      if (newMcq.currentQuestionIndex >= newMcq.questions.length) {
        newMcq.isActive = false;
        const score = newMcq.correctAnswers; // out of 5
        const passed = score >= 3; // 3/5 = 60% ≥ 50% threshold → pass

        // GPA change based on score
        let gpaChange = 0;
        if (score === 5)      gpaChange =  0.3;  // perfect
        else if (score === 4) gpaChange =  0.15; // great
        else if (score === 3) gpaChange =  0.05; // just passed
        else if (score === 2) gpaChange = -0.2;  // fail
        else if (score === 1) gpaChange = -0.35; // bad fail
        else                  gpaChange = -0.5;  // complete fail

        newGpa = Math.max(0, Math.min(4.0, state.character.gpa + gpaChange));
        newEducation = {
          ...newEducation,
          studiedThisYear: true,
          lastExamScore: score,
          lastExamPassed: passed,
        };

        // Happiness bump/drop based on result
        if (passed) newChar.happiness = Math.min(100, newChar.happiness + (score >= 4 ? 10 : 5));
        else        newChar.happiness = Math.max(0,   newChar.happiness - 10);
      }

      return {
        ...state,
        character: { ...newChar, gpa: newGpa },
        education: newEducation,
        mcqState: newMcq
      };
    }

    case 'VISIT_DOCTOR': {
      if (state.character.money >= 200) {
        let newState = { ...state };
        newState.character.money -= 200;
        newState.character.health = Math.min(100, newState.character.health + 15);
        return addEvent(newState, `Visited the doctor. Feeling better.`, 'health', '🏥');
      }
      return state;
    }

    case 'GO_OUT': {
      if (state.character.money >= 50) {
        let newState = { ...state };
        newState.character.money -= 50;
        newState.character.happiness = Math.min(100, newState.character.happiness + 15);
        return addEvent(newState, `Went out to party!`, 'life', '🎉');
      }
      return state;
    }

    case 'EXERCISE': {
      let newState = { ...state };
      newState.character.health = Math.min(100, newState.character.health + 5);
      newState.character.happiness = Math.min(100, newState.character.happiness + 5);
      return addEvent(newState, `Went to the gym.`, 'health', '🏋️');
    }

    case 'SPEND_TIME_FAMILY': {
      const { id } = action.payload;
      let newState = { ...state };
      const family = [...newState.relationships.parents, ...newState.relationships.siblings].find(f => f.id === id);
      if (family) {
        family.relationship = Math.min(100, family.relationship + 15);
        family.timeSpentThisYear = 1;
        newState.character.happiness = Math.min(100, newState.character.happiness + 5);
        return addEvent(newState, `Spent quality time with my ${family.relation} ${family.name}.`, 'family', '☕');
      }
      return state;
    }

    case 'GIFT_FAMILY': {
      const { id, cost } = action.payload;
      if (state.character.money >= cost) {
        let newState = { ...state };
        newState.character.money -= cost;
        const family = [...newState.relationships.parents, ...newState.relationships.siblings].find(f => f.id === id);
        if (family) {
          family.relationship = Math.min(100, family.relationship + 25);
          return addEvent(newState, `Gave a gift to my ${family.relation} ${family.name}.`, 'family', '🎁');
        }
      }
      return state;
    }

    case 'FUNERAL_FAMILY': {
      const { id, cost, type } = action.payload;
      if (state.character.money >= cost) {
        let newState = { ...state };
        newState.character.money -= cost;
        const family = [...newState.relationships.parents, ...newState.relationships.siblings].find(f => f.id === id);
        if (family) {
          return addEvent(newState, `Held a ${type} funeral for my ${family.relation} ${family.name}.`, 'family', '⚰️');
        }
      }
      return state;
    }

    case 'START_DATING': {
      let newState = { ...state };
      newState.relationships.partner = action.payload.partner;
      newState.character.happiness = Math.min(100, newState.character.happiness + 20);
      return addEvent(newState, `Started dating ${action.payload.partner.name}.`, 'relationship', '💘');
    }

    case 'SPEND_TIME_PARTNER': {
      let newState = { ...state };
      if (newState.relationships.partner) {
        newState.relationships.partner.relationship = Math.min(100, newState.relationships.partner.relationship + 10);
        newState.relationships.partner.timeSpentThisYear = 1;
        newState.character.happiness = Math.min(100, newState.character.happiness + 5);
        return addEvent(newState, `Went on a date with ${newState.relationships.partner.name}.`, 'relationship', '🍝');
      }
      return state;
    }

    case 'GIFT_PARTNER': {
      const { cost } = action.payload;
      if (state.character.money >= cost && state.relationships.partner) {
        let newState = { ...state };
        newState.character.money -= cost;
        newState.relationships.partner!.relationship = Math.min(100, newState.relationships.partner!.relationship + 25);
        return addEvent(newState, `Bought a gift for ${newState.relationships.partner!.name}.`, 'relationship', '🎁');
      }
      return state;
    }

    case 'BREAK_UP': {
      let newState = { ...state };
      if (newState.relationships.partner) {
        const name = newState.relationships.partner.name;
        newState.relationships.partner = undefined;
        newState.character.happiness -= 30;
        return addEvent(newState, `Broke up with ${name}.`, 'relationship', '💔');
      }
      return state;
    }

    case 'PROPOSE': {
      const { ringCost, successChance } = action.payload;
      if (state.character.money >= ringCost && state.relationships.partner) {
        let newState = { ...state };
        newState.character.money -= ringCost;
        if (Math.random() < successChance) {
          newState.relationships.partner.status = 'engaged';
          newState.relationships.partner.proposalAccepted = true;
          newState.character.happiness += 30;
          return addEvent(newState, `Proposed to ${newState.relationships.partner.name} and they said YES!`, 'relationship', '💍');
        } else {
          newState.relationships.partner.relationship -= 30;
          newState.character.happiness -= 20;
          return addEvent(newState, `Proposed to ${newState.relationships.partner.name} and they said NO.`, 'relationship', '😢');
        }
      }
      return state;
    }

    case 'GET_MARRIED': {
      const { weddingCost, honeymoonCost, weddingType, location } = action.payload;
      const totalCost = weddingCost + honeymoonCost;
      if (state.character.money >= totalCost && state.relationships.partner?.status === 'engaged') {
        let newState = { ...state };
        newState.character.money -= totalCost;
        newState.relationships.partner.status = 'married';
        newState.character.happiness += 40;
        return addEvent(newState, `Got married to ${newState.relationships.partner.name} in a ${weddingType} wedding and went to ${location}.`, 'relationship', '💒');
      }
      return state;
    }

    case 'TRY_FOR_BABY': {
      let newState = { ...state };
      const chance = newState.character.age > 40 ? 0.3 : 0.6;
      if (Math.random() < chance) {
        const isBoy = Math.random() > 0.5;
        const name = isBoy ? getRandomMaleName() : getRandomFemaleName();
        newState.relationships.children.push({
          id: generateId(),
          name,
          age: 0,
          isAdopted: false,
          isAlive: true,
          relationship: 100
        });
        newState.character.happiness += 30;
        return addEvent(newState, `Had a baby ${isBoy ? 'boy' : 'girl'} named ${name}!`, 'family', '👶');
      } else {
        return addEvent(newState, `Tried for a baby but wasn't successful this year.`, 'family', '😔');
      }
    }

    case 'ADOPT_BABY': {
      const { cost } = action.payload;
      if (state.character.money >= cost) {
        let newState = { ...state };
        newState.character.money -= cost;
        const isBoy = Math.random() > 0.5;
        const name = isBoy ? getRandomMaleName() : getRandomFemaleName();
        newState.relationships.children.push({
          id: generateId(),
          name,
          age: Math.floor(Math.random() * 3),
          isAdopted: true,
          isAlive: true,
          relationship: 100
        });
        newState.character.happiness += 25;
        return addEvent(newState, `Adopted a baby ${isBoy ? 'boy' : 'girl'} named ${name}.`, 'family', '🍼');
      }
      return state;
    }

    case 'ADOPT_PET': {
      const { species, name, cost } = action.payload;
      if (state.character.money >= cost) {
        let newState = { ...state };
        newState.character.money -= cost;
        newState.relationships.pets.push({
          id: generateId(),
          name,
          species,
          age: 0,
          isAlive: true
        });
        newState.character.happiness += 15;
        return addEvent(newState, `Adopted a pet ${species} named ${name}.`, 'family', '🐾');
      }
      return state;
    }

    case 'BUY_ASSET': {
      const { type, cost, name } = action.payload;
      if (state.character.money >= cost) {
        let newState = { ...state };
        newState.character.money -= cost;
        newState.assets.push({
          id: generateId(),
          type,
          name,
          value: cost,
          purchaseYear: state.character.age
        });
        return addEvent(newState, `Bought a ${type} (${name}) for $${cost.toLocaleString()}.`, 'finance', '🏠');
      }
      return state;
    }

    case 'APPLY_JOB': {
      const { jobId } = action.payload;
      const job = JOBS.find(j => j.id === jobId);
      if (job) {
        let newState = { ...state };
        newState.career.currentJob = job;
        newState.career.jobHistory.push(job);
        newState.career.yearsAtJob = 0;
        newState.character.happiness += 10;
        return addEvent(newState, `Hired as a ${job.title} earning $${job.salary.toLocaleString()}/yr.`, 'career', '💼');
      }
      return state;
    }

    case 'QUIT_JOB': {
      let newState = { ...state };
      if (newState.career.currentJob) {
        const title = newState.career.currentJob.title;
        newState.career.currentJob = undefined;
        newState.career.yearsAtJob = 0;
        return addEvent(newState, `Quit my job as a ${title}.`, 'career', '🚪');
      }
      return state;
    }

    case 'ASK_PROMOTION': {
      let newState = { ...state };
      if (newState.career.currentJob) {
        if (Math.random() < 0.4) {
          newState.career.currentJob.salary = Math.floor(newState.career.currentJob.salary * 1.15); // 15% raise
          newState.character.happiness += 20;
          return addEvent(newState, `Got a promotion! Salary increased to $${newState.career.currentJob.salary.toLocaleString()}/yr.`, 'career', '📈');
        } else {
          newState.character.happiness -= 10;
          return addEvent(newState, `Asked for a promotion but was denied.`, 'career', '👎');
        }
      }
      return state;
    }

    case 'START_UNIVERSITY': {
      const { subject, paymentMethod, cost, parentSuccess } = action.payload;
      let newState = { ...state };

      // Parent refusal: do NOT enroll, just log the rejection and reduce closeness
      if (paymentMethod === 'parents' && !parentSuccess) {
        newState.relationships.parents.forEach(p => { p.relationship = Math.max(0, p.relationship - 15); });
        return addEvent(newState, `Asked parents to pay for university but they refused.`, 'education', '❌');
      }

      // Successful enrollment paths
      newState.education = {
        ...newState.education,
        stage: 'university',
        subject,
        yearsCompleted: 0,
      };

      if (paymentMethod === 'parents') {
        return addEvent(newState, `Started studying ${subject} at university. Parents paid tuition!`, 'education', '🎓');
      } else if (paymentMethod === 'loan') {
        newState.education = { ...newState.education, loan: { amount: cost, interestRate: 0.05 + Math.random() * 0.05 } };
        return addEvent(newState, `Took out a student loan to study ${subject}.`, 'finance', '🏦');
      } else {
        // cash
        newState.character = { ...newState.character, money: newState.character.money - cost };
        return addEvent(newState, `Paid cash to study ${subject} at university.`, 'education', '💵');
      }
    }

    case 'RESET_GAME':
      return { ...state, character: { ...state.character, age: -1 } }; // Dummy state to be handled by context

    default:
      return state;
  }
}
