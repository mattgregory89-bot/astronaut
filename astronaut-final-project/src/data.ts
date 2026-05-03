/* Temporary data storage for the application. */
export type Mission = {
  id: number;
  name: string;
  goal: string;
  destination: string;
};

export type TrainingStep = {
  id: number;
  title: string;
  description: string;
};

export const missionData: Mission[] = [
  { id: 1, name: 'Moon Base Scout', goal: 'Study possible landing sites', destination: 'Moon' },
  { id: 2, name: 'Mars Rover Support', goal: 'Help collect soil and rock samples', destination: 'Mars' },
  { id: 3, name: 'Space Station Repair', goal: 'Fix equipment outside the station', destination: 'Low Earth Orbit' }
];

export const trainingSteps: TrainingStep[] = [
  { id: 1, title: 'Science and Math', description: 'Astronauts need strong problem-solving skills and science knowledge.' },
  { id: 2, title: 'Physical Fitness', description: 'Space travel requires strength, endurance, and health.' },
  { id: 3, title: 'Teamwork', description: 'Crew members must communicate clearly and work well together.' },
  { id: 4, title: 'Flight Practice', description: 'Training helps astronauts stay calm and focused during missions.' }
];
