import { HabitLevel, Archetype } from './assessment-data';

export interface Scores {
  frequency: number;
  control: number;
  escalation: number;
  impact: number;
  trigger: number;
}

export interface AssessmentResult {
  scores: Scores;
  habitLevel: HabitLevel;
  archetype: Archetype;
}

export function calculateAssessment(answers: (number | null)[]): AssessmentResult {
  // Extract answered values, assuming 1-indexed for logic clarity, 0-indexed in array
  const val = (index: number) => answers[index] || 1; // Default fallback to 1 if null, though validation should prevent null

  // 1. Calculate Averages
  const frequency = (val(0) + val(1) + val(2) + val(3)) / 4;
  const control = (val(4) + val(5) + val(6) + val(7)) / 4;
  const escalation = (val(8) + val(9) + val(10)) / 3;
  const impact = (val(11) + val(12) + val(13) + val(14)) / 4;
  const trigger = (val(15) + val(16) + val(17) + val(18) + val(19)) / 5;

  const scores: Scores = { frequency, control, escalation, impact, trigger };

  // 2. Determine Habit Level
  let habitLevel: HabitLevel = 'At-Risk Pattern'; // Default Fallback
  
  const isHealthyPattern = frequency < 2.5 && control < 2.5 && impact < 2.5;
  const isAddictivePattern = control >= 3.5 || impact >= 3.5 || escalation >= 3.5;
  const isExplicitAtRiskPattern = (frequency >= 2.5 || trigger >= 3) && control < 3.5 && impact < 3.5;

  if (isAddictivePattern) {
    habitLevel = 'Addictive Pattern';
  } else if (isHealthyPattern) {
    habitLevel = 'Healthy Pattern';
  } else if (isExplicitAtRiskPattern) {
    habitLevel = 'At-Risk Pattern';
  }

  // 3. Determine Archetype
  let archetype: Archetype = 'Dopamine Drifter'; // Default fallback

  if (habitLevel === 'Addictive Pattern') {
    if (escalation >= 3.5 && control >= 3.5 && impact >= 3.5) {
      archetype = 'Escalating Seeker';
    } else if (frequency >= 3.5 && control >= 3.5 && impact >= 2.5) {
      archetype = 'Habitual Loop';
    } else {
       // fallback for addictive
       archetype = escalation >= 3.5 ? 'Escalating Seeker' : 'Habitual Loop';
    }
  } else if (habitLevel === 'At-Risk Pattern') {
    if (trigger >= 4) {
      archetype = 'Stress Escaper';
    } else if (trigger >= 3.5 && impact >= 2.5 && frequency >= 2.5) {
      archetype = 'Night Scroller';
    } else if (frequency >= 2.5 && control >= 2.5 && impact < 2.5) {
      archetype = 'Dopamine Drifter';
    } else {
      // General fallback for At-Risk
      archetype = trigger >= 3.5 ? 'Night Scroller' : 'Dopamine Drifter';
    }
  } else if (habitLevel === 'Healthy Pattern') {
    if (frequency < 1.8 && trigger < 2 && impact < 2) {
      archetype = 'Curious Observer';
    } else if (frequency >= 1.8 && frequency <= 2.5 && control < 2 && impact < 2) {
      archetype = 'Occasional Explorer';
    } else if (frequency >= 2 && frequency <= 2.8 && control < 2.5 && impact < 2.5) {
      archetype = 'Conscious User';
    } else {
       archetype = 'Conscious User';
    }
  }

  return { scores, habitLevel, archetype };
}
